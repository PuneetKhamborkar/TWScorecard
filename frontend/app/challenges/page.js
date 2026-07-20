'use client';

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ChallengeCard from '../components/ChallengeCard';
import { pb } from '../lib/pocketbase';
import { Search, SlidersHorizontal, Trophy } from 'lucide-react';

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'api_docs', label: 'API Docs' },
    { value: 'release_notes', label: 'Release Notes' },
    { value: 'tutorials', label: 'Tutorials' },
    { value: 'editing', label: 'Editing & Rewriting' },
    { value: 'dita', label: 'DITA / XML' },
    { value: 'error_messages', label: 'Error Messages' },
    { value: 'info_arch', label: 'Info Architecture' },
    { value: 'troubleshooting', label: 'Troubleshooting' },
    { value: 'accessibility', label: 'Accessibility' },
    { value: 'ai_native', label: '🤖 AI Native' }
  ];

  const difficulties = [
    { value: 'all', label: 'All' },
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' }
  ];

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
          { id: '1', slug: 'rewrite-error', title: 'Rewrite This Error Message', difficulty: 'easy', xp_reward: 10, time_limit_sec: 300, category: 'error_messages' },
          { id: '2', slug: 'api-endpoint', title: 'Document REST API Endpoint', difficulty: 'medium', xp_reward: 25, time_limit_sec: 1200, category: 'api_docs' },
          { id: '3', slug: 'simplify-jargon', title: 'Simplify Jargon-Heavy Text', difficulty: 'easy', xp_reward: 15, time_limit_sec: 600, category: 'editing' },
        ]);
      } finally {
        setLoading(false);
      }
    }
    fetchChallenges();
  }, []);

  // Filter calculations
  const filteredChallenges = challenges.filter(c => {
    const matchesDifficulty = difficultyFilter === 'all' || c.difficulty === difficultyFilter;
    const matchesCategory = categoryFilter === 'all' || c.category === categoryFilter;
    
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = searchQuery === '' || 
      c.title.toLowerCase().includes(searchLower) || 
      (c.category || '').toLowerCase().includes(searchLower) ||
      (c.prompt_md || '').toLowerCase().includes(searchLower);
      
    return matchesDifficulty && matchesCategory && matchesSearch;
  });

  // Count helper functions
  const getDifficultyCount = (val) => {
    // respect the category filter for difficulty counts
    const temp = challenges.filter(c => categoryFilter === 'all' || c.category === categoryFilter);
    if (val === 'all') return temp.length;
    return temp.filter(c => c.difficulty === val).length;
  };

  const getCategoryCount = (val) => {
    // respect the difficulty filter for category counts
    const temp = challenges.filter(c => difficultyFilter === 'all' || c.difficulty === difficultyFilter);
    if (val === 'all') return temp.length;
    return temp.filter(c => c.category === val).length;
  };

  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: '3rem 1.5rem' }}>
        
        {/* Title */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Challenges</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>
            Practice real-world technical writing scenarios and level up your skills.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: '1rem',
          padding: '1.5rem',
          marginBottom: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}>
          
          {/* Search Row */}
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
              placeholder="Search challenges by title, instructions, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 1rem 0.75rem 2.5rem',
                borderRadius: '0.5rem',
                background: 'var(--bg-primary)',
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

          {/* Difficulty and Categories Row */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            {/* Difficulty Filters */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', minWidth: '80px' }}>
                Difficulty:
              </span>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {difficulties.map(d => {
                  const count = getDifficultyCount(d.value);
                  const isSelected = difficultyFilter === d.value;
                  return (
                    <button
                      key={d.value}
                      onClick={() => setDifficultyFilter(d.value)}
                      style={{
                        padding: '0.375rem 0.75rem',
                        borderRadius: '0.375rem',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        background: isSelected ? 'var(--bg-elevated)' : 'transparent',
                        color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                        border: `1px solid ${isSelected ? 'var(--border-hover)' : 'transparent'}`,
                        transition: 'all 0.2s',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.375rem'
                      }}
                    >
                      {d.label}
                      <span style={{
                        fontSize: '0.75rem',
                        background: isSelected ? 'var(--accent-muted)' : 'var(--bg-elevated)',
                        color: isSelected ? 'var(--accent)' : 'var(--text-secondary)',
                        padding: '0.05rem 0.35rem',
                        borderRadius: '0.25rem',
                        fontWeight: 600
                      }}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category Filters */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', minWidth: '80px', marginTop: '0.375rem' }}>
                Category:
              </span>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', flex: 1 }}>
                {categories.map(c => {
                  const count = getCategoryCount(c.value);
                  const isSelected = categoryFilter === c.value;
                  return (
                    <button
                      key={c.value}
                      onClick={() => setCategoryFilter(c.value)}
                      style={{
                        padding: '0.375rem 0.75rem',
                        borderRadius: '0.375rem',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        background: isSelected ? 'var(--bg-elevated)' : 'transparent',
                        color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                        border: `1px solid ${isSelected ? 'var(--border-hover)' : 'transparent'}`,
                        transition: 'all 0.2s',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.375rem'
                      }}
                    >
                      {c.label}
                      <span style={{
                        fontSize: '0.75rem',
                        background: isSelected ? 'var(--accent-muted)' : 'var(--bg-elevated)',
                        color: isSelected ? 'var(--accent)' : 'var(--text-secondary)',
                        padding: '0.05rem 0.35rem',
                        borderRadius: '0.25rem',
                        fontWeight: 600
                      }}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

        {/* Challenges Grid */}
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '6rem 0', color: 'var(--text-secondary)' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 500 }}>Loading challenges...</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Fetching the latest library from the backend</div>
            </div>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: '1.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Showing {filteredChallenges.length} of {challenges.length} challenges
            </div>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '1.5rem'
            }}>
              {filteredChallenges.map(challenge => (
                <ChallengeCard key={challenge.id} challenge={challenge} />
              ))}
              {filteredChallenges.length === 0 && (
                <div style={{
                  gridColumn: '1 / -1',
                  textAlign: 'center',
                  padding: '5rem 2rem',
                  background: 'var(--bg-secondary)',
                  borderRadius: '1rem',
                  border: '1px dashed var(--border)',
                  color: 'var(--text-secondary)'
                }}>
                  <SlidersHorizontal size={36} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
                    No Challenges Found
                  </h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                    Try adjusting your filters or search query to find what you are looking for.
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </>
  );
}
