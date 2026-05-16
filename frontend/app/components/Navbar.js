'use client';
import Link from 'next/link';
import { User, PenTool } from 'lucide-react';

export default function Navbar() {
  return (
    <nav style={{
      borderBottom: '1px solid var(--border)',
      background: 'var(--bg-primary)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '4rem'
      }}>
        <Link href="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontWeight: 700,
          fontSize: '1.25rem',
          color: 'var(--text-primary)'
        }}>
          <PenTool size={24} color="var(--accent)" />
          TWScorecard
        </Link>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.5rem'
        }}>
          <Link href="/challenges" style={{
            color: 'var(--text-secondary)',
            fontWeight: 500,
            transition: 'color 0.2s'
          }}
          onMouseOver={(e) => e.target.style.color = 'var(--text-primary)'}
          onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
          >
            Challenges
          </Link>
          <Link href="/leaderboard" style={{
            color: 'var(--text-secondary)',
            fontWeight: 500,
            transition: 'color 0.2s'
          }}
          onMouseOver={(e) => e.target.style.color = 'var(--text-primary)'}
          onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
          >
            Leaderboard
          </Link>

          <div style={{ width: '1px', height: '1.5rem', background: 'var(--border)' }}></div>

          <Link href="/login" className="btn-secondary" style={{ padding: '0.5rem 1rem' }}>
            Log in
          </Link>
          <Link href="/signup" className="btn-primary" style={{ padding: '0.5rem 1rem' }}>
            Sign up
          </Link>
        </div>
      </div>
    </nav>
  );
}
