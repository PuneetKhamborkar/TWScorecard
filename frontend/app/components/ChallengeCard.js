import Link from 'next/link';
import { Clock, Award, ChevronRight } from 'lucide-react';

export default function ChallengeCard({ challenge }) {
  const getDifficultyColor = (diff) => {
    switch (diff) {
      case 'easy': return 'var(--easy)';
      case 'medium': return 'var(--medium)';
      case 'hard': return 'var(--hard)';
      default: return 'var(--text-secondary)';
    }
  };

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: '0.75rem',
      padding: '1.5rem',
      transition: 'all 0.2s',
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.borderColor = 'var(--border-hover)';
      e.currentTarget.style.transform = 'translateY(-2px)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.borderColor = 'var(--border)';
      e.currentTarget.style.transform = 'translateY(0)';
    }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
          {challenge.title}
        </h3>
        <span style={{
          fontSize: '0.75rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          padding: '0.25rem 0.5rem',
          borderRadius: '1rem',
          background: 'var(--bg-elevated)',
          color: getDifficultyColor(challenge.difficulty)
        }}>
          {challenge.difficulty}
        </span>
      </div>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.75rem',
        fontSize: '0.8125rem',
        color: 'var(--text-secondary)',
        marginBottom: '1.5rem',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', background: 'var(--bg-elevated)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', color: 'var(--xp)', fontWeight: 600 }}>
          <Award size={14} />
          <span>{challenge.xp_reward} XP</span>
        </div>
        {challenge.time_limit_sec > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', background: 'var(--bg-elevated)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}>
            <Clock size={14} />
            <span>{Math.round(challenge.time_limit_sec / 60)} mins</span>
          </div>
        )}
        <div style={{ 
          fontSize: '0.75rem', 
          background: 'var(--accent-muted)', 
          color: 'var(--accent)', 
          padding: '0.25rem 0.5rem', 
          borderRadius: '0.25rem',
          textTransform: 'uppercase',
          fontWeight: 600
        }}>
          {challenge.category?.replace('_', ' ')}
        </div>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <Link href={`/challenges/${challenge.slug}`} style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          width: '100%',
          padding: '0.75rem',
          background: 'var(--bg-elevated)',
          color: 'var(--text-primary)',
          borderRadius: '0.5rem',
          fontWeight: 500,
          transition: 'background 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.background = 'var(--accent-muted)'}
        onMouseOut={(e) => e.currentTarget.style.background = 'var(--bg-elevated)'}
        >
          Solve Challenge
          <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  );
}
