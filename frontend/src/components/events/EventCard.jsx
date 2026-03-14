import React from 'react';
import { useNavigate } from 'react-router-dom';

const CAT_ICONS = {
  CONFERENCE: '🏛️', WORKSHOP: '🛠️', SEMINAR: '📚',
  NETWORKING: '🤝', CONCERT: '🎵', SPORTS: '⚽', OTHER: '🎪'
};
const CAT_COLORS = {
  CONFERENCE: '#1a1612', WORKSHOP: '#2a3d2f', SEMINAR: '#1a2a3d',
  NETWORKING: '#3d2a1a', CONCERT: '#2a1a3d', SPORTS: '#1a3d2a', OTHER: '#1a1612'
};

export default function EventCard({ event }) {
  const navigate = useNavigate();
  const pct = event.capacity ? Math.round((event.registeredCount / event.capacity) * 100) : 0;
  const fillClass = pct >= 90 ? 'full' : pct >= 70 ? 'warn' : '';
  const isFree = !event.price || Number(event.price) === 0;
  const dateStr = event.eventDate ? new Date(event.eventDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
  const timeStr = event.eventDate ? new Date(event.eventDate).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : '';

  return (
    <div className="event-card" onClick={() => navigate(`/events/${event.eventId}`)}>
      <div className="event-card-img" style={{ background: `linear-gradient(135deg, ${CAT_COLORS[event.category] || '#1a1612'} 0%, #3d2f22 100%)` }}>
        <span className="cat-icon">{CAT_ICONS[event.category] || '🎪'}</span>
        <div className="event-card-cat">
          <span className="badge badge-cat">{event.category}</span>
        </div>
        <div className="event-card-price">
          {isFree ? <span className="badge badge-free">FREE</span> : `₹${Number(event.price).toLocaleString()}`}
        </div>
      </div>
      <div className="event-card-body">
        <div className="event-card-date">📅 {dateStr} · {timeStr}</div>
        <h3 className="event-card-title">{event.eventName}</h3>
        <div className="event-card-loc">📍 {event.location || 'TBA'}</div>
        <div className="event-card-footer">
          <div className="event-capacity">
            <div>{event.registeredCount}/{event.capacity} registered</div>
            <div className="cap-bar"><div className="cap-fill" style={{ width: `${pct}%` }} /></div>
          </div>
          <span style={{ fontSize: 12, color: 'var(--ink3)' }}>by {event.organizerName}</span>
        </div>
      </div>
    </div>
  );
}
