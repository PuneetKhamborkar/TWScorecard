'use client';

import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export default function Timer({ initialSeconds, onExpire }) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (seconds <= 0) {
      if (onExpire) onExpire();
      return;
    }

    const timer = setInterval(() => {
      setSeconds(s => s - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds, onExpire]);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  
  const isWarning = seconds <= 60; // Less than 1 min left
  const isDanger = seconds <= 10;  // Less than 10 secs left

  let color = 'var(--text-primary)';
  if (isDanger) color = 'var(--hard)';
  else if (isWarning) color = 'var(--medium)';

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontFamily: 'var(--font-mono)',
      fontWeight: 600,
      fontSize: '1.125rem',
      color,
      background: 'var(--bg-elevated)',
      padding: '0.5rem 1rem',
      borderRadius: '0.5rem',
      border: `1px solid ${isDanger ? 'var(--hard)' : 'var(--border)'}`
    }}>
      <Clock size={18} />
      {mins.toString().padStart(2, '0')}:{secs.toString().padStart(2, '0')}
    </div>
  );
}
