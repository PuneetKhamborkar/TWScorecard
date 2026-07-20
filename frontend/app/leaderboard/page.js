'use client';

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { pb } from '../lib/pocketbase';
import { useAuth } from '../lib/AuthContext';
import { Trophy, Search, Flame, Award, Loader2 } from 'lucide-react';

export default function LeaderboardPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchLeaderboard() {
      try {
        // Fetch all users sorted by XP descending
        const records = await pb.collection('users').getFullList({
          sort: '-xp',
        });
        setUsers(records);
      } catch (err) {
        console.error("Error loading leaderboard users:", err);
        // Fallback mock data for testing
        setUsers([
          { id: '1', name: 'Puneet Khamborkar', xp: 450, streak: 8, email: 'puneet@example.com' },
          { id: '2', name: 'Test Writer', xp: 280, streak: 5, email: 'test@twscorecard.io' },
          { id: '3', name: 'Alice Dev', xp: 240, streak: 3, email: 'alice@example.com' },
          { id: '4', name: 'Bob Doc', xp: 190, streak: 1, email: 'bob@example.com' },
          { id: '5', name: 'Charlie Tech', xp: 120, streak: 0, email: 'charlie@example.com' }
        ]);
      } finally {
        setLoading(false);
      }
    }
    fetchLeaderboard();
  }, []);

  // Filter users by search query
  const filteredUsers = users.filter(u => {
    const name = u.name || u.email || 'Anonymous';
    return name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getRankBadge = (rank) => {
    switch (rank) {
      case 1:
        return (
          <div style={{
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            color: '#fff',
            width: '2rem',
            height: '2rem',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: '0.9rem',
            boxShadow: '0 0 10px rgba(245, 158, 11, 0.4)'
          }}>
            1
          </div>
        );
      case 2:
        return (
          <div style={{
            background: 'linear-gradient(135deg, #94a3b8, #64748b)',
            color: '#fff',
            width: '2rem',
            height: '2rem',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: '0.9rem'
          }}>
            2
          </div>
        );
      case 3:
        return (
          <div style={{
            background: 'linear-gradient(135deg, #b45309, #78350f)',
            color: '#fff',
            width: '2rem',
            height: '2rem',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: '0.9rem'
          }}>
            3
          </div>
        );
      default:
        return (
          <div style={{
            color: 'var(--text-secondary)',
            width: '2rem',
            height: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
            fontSize: '0.95rem'
          }}>
            {rank}
          </div>
        );
    }
  };

  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: '3rem 1.5rem', maxWidth: '800px' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--xp-glow)',
            color: 'var(--xp)',
            width: '3.5rem',
            height: '3.5rem',
            borderRadius: '1rem',
            marginBottom: '1rem',
            border: '1px solid var(--xp)'
          }}>
            <Trophy size={28} />
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Global Leaderboard</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>
            See how you rank against the best technical writers in the community.
          </p>
        </div>

        {/* Controls */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem',
          alignItems: 'center'
        }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{
              position: 'absolute',
              left: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-secondary)'
            }} />
            <input
              type="text"
              placeholder="Search user name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 1rem 0.75rem 2.5rem',
                borderRadius: '0.5rem',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
            />
          </div>
        </div>

        {/* Table/List */}
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '6rem 0' }}>
            <Loader2 className="animate-spin" size={32} color="var(--accent)" style={{ animation: 'spin 2s linear infinite', marginBottom: '1rem' }} />
            <div style={{ color: 'var(--text-secondary)' }}>Loading rankings...</div>
            <style dangerouslySetInnerHTML={{__html: `@keyframes spin { 100% { transform: rotate(360deg); } }`}} />
          </div>
        ) : (
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: '1rem',
            overflow: 'hidden'
          }}>
            
            {/* Table Header */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '80px 1fr 120px 120px',
              padding: '1rem 1.5rem',
              borderBottom: '1px solid var(--border)',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--text-secondary)',
              background: 'var(--bg-elevated)'
            }}>
              <div>Rank</div>
              <div>Writer</div>
              <div style={{ textAlign: 'center' }}>Streak</div>
              <div style={{ textAlign: 'right' }}>Total XP</div>
            </div>

            {/* Table Body */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {filteredUsers.map((u, idx) => {
                const rank = idx + 1;
                const isCurrentUser = user && user.id === u.id;
                const displayName = u.name || u.email.split('@')[0];
                
                return (
                  <div
                    key={u.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '80px 1fr 120px 120px',
                      padding: '1.25rem 1.5rem',
                      borderBottom: rank === filteredUsers.length ? 'none' : '1px solid var(--border)',
                      alignItems: 'center',
                      background: isCurrentUser ? 'var(--accent-muted)' : 'transparent',
                      borderLeft: isCurrentUser ? '3px solid var(--accent)' : '3px solid transparent',
                      transition: 'background 0.2s'
                    }}
                    onMouseOver={(e) => {
                      if (!isCurrentUser) {
                        e.currentTarget.style.background = 'var(--bg-card)';
                      }
                    }}
                    onMouseOut={(e) => {
                      if (!isCurrentUser) {
                        e.currentTarget.style.background = 'transparent';
                      }
                    }}
                  >
                    {/* Rank */}
                    <div>{getRankBadge(rank)}</div>
                    
                    {/* Username */}
                    <div style={{
                      fontWeight: 600,
                      color: isCurrentUser ? 'var(--accent)' : 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      {displayName}
                      {isCurrentUser && (
                        <span style={{
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          background: 'var(--accent)',
                          color: '#000',
                          padding: '0.1rem 0.35rem',
                          borderRadius: '0.25rem'
                        }}>
                          You
                        </span>
                      )}
                    </div>
                    
                    {/* Streak */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.25rem',
                      fontWeight: 600,
                      color: u.streak > 0 ? 'var(--xp)' : 'var(--text-muted)'
                    }}>
                      <Flame size={16} />
                      {u.streak || 0}
                    </div>
                    
                    {/* XP */}
                    <div style={{
                      textAlign: 'right',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      gap: '0.25rem'
                    }}>
                      <Award size={16} color="var(--xp)" />
                      {u.xp || 0}
                    </div>
                  </div>
                );
              })}

              {filteredUsers.length === 0 && (
                <div style={{
                  padding: '3rem',
                  textAlign: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  No writers found matching your search.
                </div>
              )}
            </div>

          </div>
        )}

      </main>
    </>
  );
}
