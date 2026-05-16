'use client';

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ChallengeCard from '../components/ChallengeCard';
import { pb } from '../lib/pocketbase';

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    async function fetchChallenges() {
      try {
        const records = await pb.collection('challenges').getFullList({
          sort: 'order',
        });
        setChallenges(records);
      } catch (err) {
        console.error("Error loading challenges. Using fallback data for now.", err);
        // Fallback data for testing if PocketBase isn't seeded yet
        setChallenges([
          { id: '1', slug: 'rewrite-error', title: 'Rewrite This Error Message', difficulty: 'easy', xp_reward: 10, time_limit_sec: 300, category: 'error_message' },
          { id: '2', slug: 'api-endpoint', title: 'Document REST API Endpoint', difficulty: 'medium', xp_reward: 25, time_limit_sec: 1200, category: 'api_docs' },
          { id: '3', slug: 'simplify-jargon', title: 'Simplify Jargon-Heavy Text', difficulty: 'easy', xp_reward: 15, time_limit_sec: 600, category: 'editing' },
        ]);
      } finally {
        setLoading(false);
      }
    }
    fetchChallenges();
  }, []);

  const filteredChallenges = filter === 'all' 
    ? challenges 
    : challenges.filter(c => c.difficulty === filter);

  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: '3rem 1.5rem' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Challenges</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>
            Practice real-world technical writing scenarios.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
          {['all', 'easy', 'medium', 'hard'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                fontWeight: 500,
                textTransform: 'capitalize',
                background: filter === f ? 'var(--bg-elevated)' : 'transparent',
                color: filter === f ? 'var(--text-primary)' : 'var(--text-secondary)',
                border: `1px solid ${filter === f ? 'var(--border-hover)' : 'transparent'}`,
                transition: 'all 0.2s'
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>
            Loading challenges...
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {filteredChallenges.map(challenge => (
              <ChallengeCard key={challenge.id} challenge={challenge} />
            ))}
            {filteredChallenges.length === 0 && (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                No challenges found.
              </div>
            )}
          </div>
        )}
      </main>
    </>
  );
}
