import React from 'react';

export default function DashboardStats({ stats, loading }) {
  const cards = [
    { label: 'Total Events',        value: stats?.totalEvents       ?? 0, ico: '🎪', cls: 'stat-ico-accent' },
    { label: 'My Events',           value: stats?.myEvents          ?? 0, ico: '📋', cls: 'stat-ico-teal' },
    { label: 'My Registrations',    value: stats?.totalRegistrations?? 0, ico: '🎟️', cls: 'stat-ico-gold' },
    { label: 'Upcoming Events',     value: stats?.upcomingEvents    ?? 0, ico: '🔔', cls: 'stat-ico-ink' },
  ];

  if (loading) return (
    <div className="stats-grid">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="stat-card" style={{ minHeight: 120 }}>
          <div style={{ height: 80, background: 'var(--warm)', borderRadius: 8, animation: 'pulse 1.5s infinite' }} />
        </div>
      ))}
    </div>
  );

  return (
    <div className="stats-grid">
      {cards.map(c => (
        <div key={c.label} className="stat-card">
          <div className={`stat-ico ${c.cls}`}>{c.ico}</div>
          <div className="stat-label">{c.label}</div>
          <div className="stat-val">{Number(c.value).toLocaleString()}</div>
        </div>
      ))}
    </div>
  );
}
