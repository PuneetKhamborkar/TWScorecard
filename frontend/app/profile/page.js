'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../lib/AuthContext';
import { pb } from '../lib/pocketbase';
import Navbar from '../components/Navbar';
import ProgressBar from '../components/ProgressBar';
import BadgeCard from '../components/BadgeCard';
import { Target, Flame, Trophy, Calendar } from 'lucide-react';

function calculateStreak(submissions) {
  if (!submissions || submissions.length === 0) return 0;
  const dates = submissions.map(sub => {
    const d = new Date(sub.created);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  });
  const uniqueDates = Array.from(new Set(dates)).sort().reverse();
  if (uniqueDates.length === 0) return 0;
  
  const today = new Date();
  const formatLocalDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const todayStr = formatLocalDate(today);
  
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = formatLocalDate(yesterday);
  
  const latestDate = uniqueDates[0];
  if (latestDate !== todayStr && latestDate !== yesterdayStr) {
    return 0;
  }
  
  let streak = 1;
  let currentDate = new Date(latestDate);
  for (let i = 1; i < uniqueDates.length; i++) {
    const prevDate = new Date(currentDate);
    prevDate.setDate(prevDate.getDate() - 1);
    const prevDateStr = formatLocalDate(prevDate);
    if (uniqueDates[i] === prevDateStr) {
      streak++;
      currentDate = prevDate;
    } else {
      break;
    }
  }
  return streak;
}

export default function Profile() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;

    async function loadData() {
      try {
        // Fetch user's submissions
        const result = await pb.collection('submissions').getList(1, 20, {
          filter: `user="${user.id}"`,
          expand: 'challenge',
          sort: '-created'
        });
        setSubmissions(result.items);
      } catch (err) {
        console.error("Error loading profile data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [user]);

  if (authLoading || loading) {
    return (
      <>
        <Navbar />
        <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Loading profile...
        </div>
      </>
    );
  }

  if (!user) return null;

  // Level Logic
  const userXP = user.xp ?? 0;
  const level = Math.floor(userXP / 100) + 1;
  const xpCurrentLevel = userXP % 100;
  const xpNextLevel = 100;
  
  const streak = calculateStreak(submissions);

  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: '3rem 1.5rem' }}>
        
        <div className="profile-grid">
          
          {/* Main Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            
            <section>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>
                {user.name || user.email}
              </h1>
              <p style={{ color: 'var(--text-secondary)' }}>Member since {new Date(user.created).toLocaleDateString()}</p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                Recent Submissions
              </h2>
              {submissions.length === 0 ? (
                <div style={{ color: 'var(--text-secondary)', background: 'var(--bg-card)', padding: '2rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                  No challenges completed yet. <a href="/challenges" style={{ color: 'var(--accent)' }}>Start practicing!</a>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {submissions.map(sub => (
                    <div key={sub.id} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: 'var(--bg-card)',
                      padding: '1rem 1.5rem',
                      borderRadius: '0.5rem',
                      border: '1px solid var(--border)'
                    }}>
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                          {sub.expand?.challenge?.title || 'Unknown Challenge'}
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', gap: '1rem', marginTop: '0.25rem' }}>
                          <span>{new Date(sub.created).toLocaleDateString()}</span>
                          <span>Score: {sub.score}/{sub.max_score}</span>
                        </div>
                      </div>
                      <a 
                        href={`/challenges/${sub.expand?.challenge?.slug}/results`}
                        style={{ color: 'var(--accent)', fontSize: '0.875rem', fontWeight: 500 }}
                      >
                        View Results
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                Badges & Achievements
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                <BadgeCard name="First Step" description="Completed your first challenge." icon="👶" earned={submissions.length > 0} />
                <BadgeCard name="3-Day Streak" description="Practiced 3 days in a row." icon="🔥" earned={streak >= 3} />
                <BadgeCard name="API Master" description="Scored full points on an API docs challenge." icon="🔌" earned={submissions.some(sub => sub.expand?.challenge?.category === 'api_docs' && sub.score >= sub.max_score)} />
                <BadgeCard name="Centurion" description="Earned 100 XP total." icon="💯" earned={userXP >= 100} />
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Stats Card */}
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '1rem',
              padding: '1.5rem'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                  Current Level
                </div>
                <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--accent)', lineHeight: 1.2 }}>
                  {level}
                </div>
              </div>
              
              <ProgressBar current={xpCurrentLevel} max={xpNextLevel} />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2rem' }}>
                <div style={{ background: 'var(--bg-elevated)', padding: '1rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                  <Flame size={24} color="var(--xp)" style={{ margin: '0 auto 0.5rem' }} />
                  <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{streak}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Day Streak</div>
                </div>
                <div style={{ background: 'var(--bg-elevated)', padding: '1rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                  <Trophy size={24} color="var(--easy)" style={{ margin: '0 auto 0.5rem' }} />
                  <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{userXP}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Total XP</div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>
    </>
  );
}
