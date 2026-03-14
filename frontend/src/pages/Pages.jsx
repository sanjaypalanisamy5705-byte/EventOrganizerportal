import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import EventCard from '../components/events/EventCard';
import DashboardStats from '../components/dashboard/DashboardStats';
import { eventService } from '../services/api';
import { useAuth } from '../context/AuthContext';

// ─── Dashboard ────────────────────────────────────────────────
export function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [featured, setFeatured] = useState([]);
  const { user, isOrganizer } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([eventService.getStats(), eventService.getFeatured()])
      .then(([s, f]) => { setStats(s.data); setFeatured(f.data.slice(0, 3)); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <div className="container">
          <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div className="page-title">Welcome back, {user?.name?.split(' ')[0]} 👋</div>
              <div className="page-sub">Here's what's happening on EventPortal</div>
            </div>
            {isOrganizer && (
              <button className="btn btn-primary" onClick={() => navigate('/create-event')}>+ Create Event</button>
            )}
          </div>
          <DashboardStats stats={stats} loading={loading} />
          <div style={{ marginBottom: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700 }}>Upcoming Events</div>
              <Link to="/events" className="btn btn-secondary btn-sm">See all →</Link>
            </div>
            <div className="events-grid">
              {featured.map(e => <EventCard key={e.eventId} event={e} />)}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

// ─── Events List ──────────────────────────────────────────────
export function EventsPage() {
  const [events, setEvents] = useState([]);
  const [total, setTotal]   = useState(0);
  const [pages, setPages]   = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage]       = useState(0);

  useEffect(() => {
    setLoading(true);
    eventService.getAll({ page, size: 12, search: search || undefined, category: category || undefined })
      .then(r => { setEvents(r.data.content || []); setTotal(r.data.totalElements || 0); setPages(r.data.totalPages || 0); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [page, search, category]);

  const CATS = ['CONFERENCE','WORKSHOP','SEMINAR','NETWORKING','CONCERT','SPORTS','OTHER'];

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <div className="container">
          <div className="page-header">
            <div className="page-title">All Events</div>
            <div className="page-sub">{total} events available</div>
          </div>
          <div className="table-toolbar" style={{ background: 'var(--paper)', borderRadius: 12, border: '1px solid var(--border2)', marginBottom: 24 }}>
            <input className="srch" placeholder="Search events, locations…" value={search} onChange={e => { setSearch(e.target.value); setPage(0); }} />
            <select className="fsel" value={category} onChange={e => { setCategory(e.target.value); setPage(0); }}>
              <option value="">All Categories</option>
              {CATS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          {loading ? (
            <div className="loading"><div className="spinner" />Loading events…</div>
          ) : events.length === 0 ? (
            <div className="loading">No events found. Try a different search.</div>
          ) : (
            <div className="events-grid">
              {events.map(e => <EventCard key={e.eventId} event={e} />)}
            </div>
          )}
          {pages > 1 && (
            <div className="tf" style={{ marginTop: 24, borderRadius: 12, border: '1px solid var(--border2)' }}>
              <span className="tc">{total} events</span>
              <div className="pag">
                <button disabled={page === 0} onClick={() => setPage(p => p - 1)}>← Prev</button>
                <span>Page {page + 1} of {pages}</span>
                <button disabled={page + 1 >= pages} onClick={() => setPage(p => p + 1)}>Next →</button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

// ─── Event Detail ─────────────────────────────────────────────
export function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent]       = useState(null);
  const [loading, setLoading]   = useState(true);
  const [regLoading, setReg]    = useState(false);
  const [regMsg, setRegMsg]     = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    eventService.getById(id)
      .then(r => setEvent(r.data))
      .catch(() => navigate('/events'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleRegister = async () => {
    if (!user) { navigate('/login'); return; }
    setReg(true); setRegMsg(null);
    try {
      await eventService.register({ eventId: Number(id) });
      setRegMsg({ type: 'success', text: '🎟️ Registration confirmed! Check My Tickets.' });
      const r = await eventService.getById(id);
      setEvent(r.data);
    } catch (err) {
      setRegMsg({ type: 'error', text: err.response?.data?.message || err.response?.data || 'Registration failed' });
    } finally { setReg(false); }
  };

  if (loading) return <div className="loading"><div className="spinner" />Loading event…</div>;
  if (!event)  return null;

  const isFree = !event.price || Number(event.price) === 0;
  const dateStr = new Date(event.eventDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const timeStr = new Date(event.eventDate).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const spotsLeft = event.capacity - event.registeredCount;

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <div className="event-detail-hero">
          <div className="container">
            <div className="event-detail-cat"><span className="badge badge-cat">{event.category}</span></div>
            <h1 className="event-detail-title">{event.eventName}</h1>
            <div className="event-meta">
              <div className="event-meta-item">📅 {dateStr} at {timeStr}</div>
              <div className="event-meta-item">📍 {event.location || 'TBA'}</div>
              <div className="event-meta-item">👤 {event.organizerName}</div>
              <div className="event-meta-item">🎟️ {event.registeredCount}/{event.capacity} registered</div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="event-detail-body">
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 16 }}>About this event</h2>
              <p style={{ color: 'var(--ink2)', lineHeight: 1.8 }}>{event.description || 'No description provided.'}</p>
            </div>
            <div className="event-sidebar">
              <div className="sidebar-card">
                <div className="sidebar-price">{isFree ? 'Free' : `₹${Number(event.price).toLocaleString()}`}</div>
                <div className="sidebar-spots">{spotsLeft > 0 ? `${spotsLeft} spots remaining` : 'Event is full'}</div>
                {regMsg && <div className={`alert alert-${regMsg.type}`} style={{ marginBottom: 12 }}>{regMsg.text}</div>}
                <button className="btn btn-primary btn-full" disabled={regLoading || event.full} onClick={handleRegister}>
                  {regLoading ? 'Registering…' : event.full ? 'Event Full' : user ? 'Register Now →' : 'Login to Register →'}
                </button>
              </div>
              <div className="sidebar-card">
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Event Details</div>
                {[['Date', dateStr],['Time', timeStr],['Location', event.location || 'TBA'],['Category', event.category],['Organizer', event.organizerName]].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '7px 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ color: 'var(--ink3)' }}>{k}</span>
                    <span style={{ fontWeight: 500, maxWidth: 180, textAlign: 'right' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

// ─── Create / Edit Event ──────────────────────────────────────
export function CreateEventPage({ editMode = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    eventName: '', description: '', location: '', eventDate: '', endDate: '',
    category: 'CONFERENCE', capacity: '100', price: '0', status: 'PUBLISHED'
  });
  const [error, setError]     = useState('');
  const [saving, setSaving]   = useState(false);
  const [loading, setLoading] = useState(editMode);

  useEffect(() => {
    if (!editMode || !id) return;
    eventService.getById(id).then(r => {
      const e = r.data;
      setForm({ eventName: e.eventName, description: e.description || '', location: e.location || '',
        eventDate: e.eventDate?.slice(0,16) || '', endDate: e.endDate?.slice(0,16) || '',
        category: e.category, capacity: String(e.capacity), price: String(e.price), status: e.status });
    }).finally(() => setLoading(false));
  }, [id, editMode]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setSaving(true);
    const payload = { ...form, capacity: Number(form.capacity), price: Number(form.price) };
    try {
      if (editMode) await eventService.update(id, payload);
      else await eventService.create(payload);
      navigate('/my-events');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save event');
    } finally { setSaving(false); }
  };

  if (loading) return <div className="loading"><div className="spinner" /></div>;

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <div className="container" style={{ padding: '40px 24px' }}>
          <div className="page-header"><div className="page-title">{editMode ? 'Edit Event' : 'Create New Event'}</div></div>
          <div className="form-card">
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label className="form-label">Event Name *</label>
                <input value={form.eventName} onChange={e => set('eventName', e.target.value)} required placeholder="e.g. React Summit 2026" />
              </div>
              <div className="form-grid">
                <div className="form-field">
                  <label className="form-label">Start Date & Time *</label>
                  <input type="datetime-local" value={form.eventDate} onChange={e => set('eventDate', e.target.value)} required />
                </div>
                <div className="form-field">
                  <label className="form-label">End Date & Time</label>
                  <input type="datetime-local" value={form.endDate} onChange={e => set('endDate', e.target.value)} />
                </div>
              </div>
              <div className="form-field">
                <label className="form-label">Location</label>
                <input value={form.location} onChange={e => set('location', e.target.value)} placeholder="e.g. Chennai Convention Centre" />
              </div>
              <div className="form-grid">
                <div className="form-field">
                  <label className="form-label">Category</label>
                  <select value={form.category} onChange={e => set('category', e.target.value)}>
                    {['CONFERENCE','WORKSHOP','SEMINAR','NETWORKING','CONCERT','SPORTS','OTHER'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-field">
                  <label className="form-label">Status</label>
                  <select value={form.status} onChange={e => set('status', e.target.value)}>
                    {['DRAFT','PUBLISHED','CANCELLED','COMPLETED'].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-field">
                  <label className="form-label">Capacity</label>
                  <input type="number" min="1" value={form.capacity} onChange={e => set('capacity', e.target.value)} />
                </div>
                <div className="form-field">
                  <label className="form-label">Price (₹) — 0 for free</label>
                  <input type="number" min="0" step="0.01" value={form.price} onChange={e => set('price', e.target.value)} />
                </div>
              </div>
              <div className="form-field">
                <label className="form-label">Description</label>
                <textarea rows={4} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Describe your event…" />
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => navigate('/my-events')}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving…' : editMode ? 'Update Event' : 'Create Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

// ─── My Events ────────────────────────────────────────────────
export function MyEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => {
    setLoading(true);
    eventService.myEvents().then(r => setEvents(r.data)).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    await eventService.delete(id);
    load();
  };

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <div className="container">
          <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div><div className="page-title">My Events</div><div className="page-sub">{events.length} events created</div></div>
            <button className="btn btn-primary" onClick={() => navigate('/create-event')}>+ New Event</button>
          </div>
          <div className="table-wrap">
            {loading ? <div className="loading"><div className="spinner" /></div> : (
              <div className="tscroll">
                <table>
                  <thead>
                    <tr><th>Event</th><th>Date</th><th>Location</th><th>Category</th><th>Registered</th><th>Status</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {events.length === 0
                      ? <tr><td colSpan={7} className="te">No events yet. Create your first event!</td></tr>
                      : events.map(e => (
                        <tr key={e.eventId}>
                          <td style={{ fontWeight: 500, maxWidth: 200 }}>{e.eventName}</td>
                          <td style={{ fontSize: 13, color: 'var(--ink3)' }}>{new Date(e.eventDate).toLocaleDateString()}</td>
                          <td style={{ fontSize: 13 }}>{e.location || '—'}</td>
                          <td><span className="badge badge-cat">{e.category}</span></td>
                          <td style={{ fontSize: 13 }}>{e.registeredCount}/{e.capacity}</td>
                          <td><span className={`badge ${e.status === 'PUBLISHED' ? 'badge-pub' : e.status === 'CANCELLED' ? 'badge-canc' : 'badge-draft'}`}>{e.status}</span></td>
                          <td style={{ display: 'flex', gap: 6 }}>
                            <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/events/${e.eventId}/edit`)}>Edit</button>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(e.eventId)}>Del</button>
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

// ─── My Registrations ─────────────────────────────────────────
export function MyRegistrationsPage() {
  const [regs, setRegs]       = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => {
    setLoading(true);
    eventService.myRegs().then(r => setRegs(r.data)).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this registration?')) return;
    await eventService.cancelReg(id);
    load();
  };

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <div className="container">
          <div className="page-header">
            <div className="page-title">My Tickets</div>
            <div className="page-sub">Your event registrations</div>
          </div>
          <div className="table-wrap">
            {loading ? <div className="loading"><div className="spinner" /></div> : (
              <div className="tscroll">
                <table>
                  <thead>
                    <tr><th>Event</th><th>Ticket Code</th><th>Registered On</th><th>Status</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {regs.length === 0
                      ? <tr><td colSpan={5} className="te">No registrations yet. <span style={{ color: 'var(--accent)', cursor: 'pointer' }} onClick={() => navigate('/events')}>Browse events →</span></td></tr>
                      : regs.map(r => (
                        <tr key={r.registrationId}>
                          <td style={{ fontWeight: 500 }}>{r.eventName}</td>
                          <td style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--ink3)' }}>{r.ticketCode}</td>
                          <td style={{ fontSize: 13, color: 'var(--ink3)' }}>{r.registrationDate ? new Date(r.registrationDate).toLocaleDateString() : '—'}</td>
                          <td><span className={`badge ${r.status === 'CONFIRMED' ? 'badge-pub' : 'badge-canc'}`}>{r.status}</span></td>
                          <td>
                            {r.status === 'CONFIRMED' && (
                              <button className="btn btn-danger btn-sm" onClick={() => handleCancel(r.registrationId)}>Cancel</button>
                            )}
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
