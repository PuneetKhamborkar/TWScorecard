export default function BadgeCard({ name, description, icon, earned = false }) {
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: `1px solid ${earned ? 'var(--xp)' : 'var(--border)'}`,
      borderRadius: '0.75rem',
      padding: '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      opacity: earned ? 1 : 0.5,
      filter: earned ? 'none' : 'grayscale(100%)',
      transition: 'all 0.2s'
    }}>
      <div style={{
        fontSize: '2rem',
        width: '3.5rem',
        height: '3.5rem',
        background: earned ? 'var(--xp-glow)' : 'var(--bg-elevated)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '0.5rem'
      }}>
        {icon}
      </div>
      <div>
        <h4 style={{ fontWeight: 600, margin: 0, color: 'var(--text-primary)' }}>{name}</h4>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0 0' }}>
          {description}
        </p>
      </div>
    </div>
  );
}
