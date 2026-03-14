import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const [email, setEmail]       = useState('organizer@eventportal.com');
  const [password, setPassword] = useState('Admin@123');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const { login } = useAuth();
  const navigate  = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try { await login(email, password); navigate('/dashboard'); }
    catch { setError('Invalid email or password'); }
    finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">🎪 Event<span>Portal</span></div>
        <div className="auth-sub">Welcome back — sign in to continue</div>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="form-label">Email address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-field">
            <label className="form-label">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 8 }} disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in →'}
          </button>
        </form>
        <div className="auth-switch">
          Don't have an account? <Link to="/register" style={{ color: 'var(--accent)' }}>Sign up</Link>
        </div>
        <div style={{ marginTop: 16, padding: 12, background: 'var(--warm)', borderRadius: 8, fontSize: 12, color: 'var(--ink3)' }}>
          Demo logins: organizer@eventportal.com / Admin@123<br />
          admin@eventportal.com / Admin@123
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const [form, setForm]       = useState({ name: '', email: '', password: '', role: 'ATTENDEE', phone: '' });
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      await register(form);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">🎪 Event<span>Portal</span></div>
        <div className="auth-sub">Create your account to get started</div>
        {error   && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">Account created! Redirecting to login…</div>}
        <form onSubmit={handleSubmit}>
          {[['name','Full name','text'],['email','Email address','email'],['password','Password','password'],['phone','Phone (optional)','tel']].map(([k,lbl,type]) => (
            <div key={k} className="form-field">
              <label className="form-label">{lbl}</label>
              <input type={type} value={form[k]} onChange={e => set(k, e.target.value)} required={k !== 'phone'} />
            </div>
          ))}
          <div className="form-field">
            <label className="form-label">I want to</label>
            <select value={form.role} onChange={e => set('role', e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, fontFamily: 'var(--font)', background: 'var(--warm)', border: '1px solid var(--border2)', color: 'var(--ink)', outline: 'none', width: '100%' }}>
              <option value="ATTENDEE">Attend events</option>
              <option value="ORGANIZER">Organise events</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 8 }} disabled={loading || success}>
            {loading ? 'Creating account…' : 'Create account →'}
          </button>
        </form>
        <div className="auth-switch">
          Already have an account? <Link to="/login" style={{ color: 'var(--accent)' }}>Sign in</Link>
        </div>
      </div>
    </div>
  );
}
