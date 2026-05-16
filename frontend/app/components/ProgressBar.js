export default function ProgressBar({ current, max, color = 'var(--xp)' }) {
  const percentage = Math.min(100, Math.max(0, (current / max) * 100));

  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>
        <span>{current} XP</span>
        <span style={{ color: 'var(--text-secondary)' }}>{max} XP</span>
      </div>
      <div style={{ 
        width: '100%', 
        height: '0.5rem', 
        background: 'var(--bg-elevated)', 
        borderRadius: '1rem',
        overflow: 'hidden'
      }}>
        <div style={{
          width: `${percentage}%`,
          height: '100%',
          background: color,
          borderRadius: '1rem',
          transition: 'width 0.5s ease-in-out'
        }} />
      </div>
    </div>
  );
}
