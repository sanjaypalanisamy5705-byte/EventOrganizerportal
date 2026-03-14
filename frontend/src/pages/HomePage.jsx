// ─── HomePage.jsx ────────────────────────────────────────────
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import EventCard from '../components/events/EventCard';
import { eventService } from '../services/api';

export function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    eventService.getFeatured()
      .then(r => setFeatured(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        {/* Hero */}
        <section className="hero">
          <div className="container">
            <div className="hero-content">
              <div className="hero-eyebrow">✦ Your Event Destination</div>
              <h1 className="hero-title">
                Discover & Host <em>Extraordinary</em> Events
              </h1>
              <p className="hero-sub">
                From conferences and workshops to concerts and networking nights — find events that inspire and connect you with your community.
              </p>
              <div className="hero-actions">
                <button className="btn btn-primary" style={{ fontSize: 16, padding: '12px 28px' }} onClick={() => navigate('/events')}>
                  Browse Events →
                </button>
                <Link to="/register" className="btn btn-secondary" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.3)', fontSize: 16, padding: '12px 28px' }}>
                  Become an Organizer
                </Link>
              </div>
              <div className="hero-stats">
                {[['500+','Events Hosted'],['12K+','Attendees'],['50+','Organizers']].map(([n,l]) => (
                  <div key={l}><div className="hstat-num">{n}</div><div className="hstat-label">{l}</div></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Events */}
        <section className="section" style={{ background: 'var(--cream)' }}>
          <div className="container">
            <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <div className="section-eyebrow">✦ What's Coming Up</div>
                <h2 className="section-title">Featured Events</h2>
                <p className="section-sub">Hand-picked events across categories</p>
              </div>
              <Link to="/events" className="btn btn-secondary">View all events →</Link>
            </div>
            {loading ? (
              <div className="loading"><div className="spinner" />Loading events…</div>
            ) : (
              <div className="events-grid">
                {featured.map(e => <EventCard key={e.eventId} event={e} />)}
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="section" style={{ background: 'var(--ink)', textAlign: 'center' }}>
          <div className="container">
            <div style={{ maxWidth: 520, margin: '0 auto' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, color: '#fff', marginBottom: 12 }}>
                Ready to host your event?
              </div>
              <p style={{ color: 'rgba(255,255,255,.6)', marginBottom: 28, fontSize: 16 }}>
                Register as an organizer and start creating events that people will love.
              </p>
              <Link to="/register" className="btn btn-primary" style={{ fontSize: 15, padding: '12px 28px' }}>
                Get Started Free →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
