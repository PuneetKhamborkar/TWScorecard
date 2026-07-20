'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, PenTool, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path) => pathname === path;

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
        height: '4rem',
        position: 'relative'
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

        {/* Mobile Toggle Button */}
        <button 
          className="nav-mobile-btn" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Navigation */}
        <div className="nav-desktop">
          <Link href="/challenges" style={{
            color: isActive('/challenges') ? 'var(--accent)' : 'var(--text-secondary)',
            fontWeight: 500,
            transition: 'color 0.2s'
          }}
          onMouseOver={(e) => { if (!isActive('/challenges')) e.target.style.color = 'var(--text-primary)' }}
          onMouseOut={(e) => { if (!isActive('/challenges')) e.target.style.color = 'var(--text-secondary)' }}
          >
            Challenges
          </Link>
          <Link href="/leaderboard" style={{
            color: isActive('/leaderboard') ? 'var(--accent)' : 'var(--text-secondary)',
            fontWeight: 500,
            transition: 'color 0.2s'
          }}
          onMouseOver={(e) => { if (!isActive('/leaderboard')) e.target.style.color = 'var(--text-primary)' }}
          onMouseOut={(e) => { if (!isActive('/leaderboard')) e.target.style.color = 'var(--text-secondary)' }}
          >
            Leaderboard
          </Link>

          <div style={{ width: '1px', height: '1.5rem', background: 'var(--border)' }}></div>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <Link href="/profile" style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                color: isActive('/profile') ? 'var(--accent)' : 'var(--text-secondary)', 
                fontWeight: 500, transition: 'color 0.2s'
              }}
              onMouseOver={(e) => { if (!isActive('/profile')) e.target.style.color = 'var(--text-primary)' }}
              onMouseOut={(e) => { if (!isActive('/profile')) e.target.style.color = 'var(--text-secondary)' }}
              >
                <User size={18} />
                {user.name || user.email}
              </Link>
              <button 
                onClick={logout}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  color: 'var(--hard)', fontWeight: 500, opacity: 0.8, transition: 'opacity 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
                onMouseOut={(e) => e.currentTarget.style.opacity = '0.8'}
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link href="/login" className="btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                Log in
              </Link>
              <Link href="/signup" className="btn-primary" style={{ padding: '0.5rem 1rem' }}>
                Sign up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`mobile-menu-overlay ${isOpen ? 'open' : ''}`}>
          <Link 
            href="/challenges" 
            onClick={() => setIsOpen(false)}
            style={{
              color: isActive('/challenges') ? 'var(--accent)' : 'var(--text-primary)',
              fontWeight: 600,
              fontSize: '1.1rem'
            }}
          >
            Challenges
          </Link>
          <Link 
            href="/leaderboard" 
            onClick={() => setIsOpen(false)}
            style={{
              color: isActive('/leaderboard') ? 'var(--accent)' : 'var(--text-primary)',
              fontWeight: 600,
              fontSize: '1.1rem'
            }}
          >
            Leaderboard
          </Link>
          
          <div style={{ height: '1px', background: 'var(--border)', margin: '0.5rem 0' }}></div>

          {user ? (
            <>
              <Link 
                href="/profile" 
                onClick={() => setIsOpen(false)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  color: isActive('/profile') ? 'var(--accent)' : 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '1.1rem'
                }}
              >
                <User size={18} />
                {user.name || user.email}
              </Link>
              <button 
                onClick={() => { logout(); setIsOpen(false); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  color: 'var(--hard)', fontWeight: 600, fontSize: '1.1rem',
                  marginTop: '0.5rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer'
                }}
              >
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
              <Link 
                href="/login" 
                onClick={() => setIsOpen(false)}
                className="btn-secondary" 
                style={{ textAlign: 'center', width: '100%' }}
              >
                Log in
              </Link>
              <Link 
                href="/signup" 
                onClick={() => setIsOpen(false)}
                className="btn-primary" 
                style={{ textAlign: 'center', width: '100%' }}
              >
                Sign up
              </Link>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}
