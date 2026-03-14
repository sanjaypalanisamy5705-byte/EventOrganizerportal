import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout, isOrganizer } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const active = (path) => location.pathname === path || location.pathname.startsWith(path + '/') ? 'nav-link active' : 'nav-link';

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <header className="navbar">
      <div className="container">
        <div className="navbar-inner">
          <Link to="/" className="nav-brand">🎪 Event<span>Portal</span></Link>
          <nav className="nav-links">
            <Link to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>Home</Link>
            <Link to="/events" className={active('/events')}>Events</Link>
            {user && <Link to="/dashboard" className={active('/dashboard')}>Dashboard</Link>}
            {user && isOrganizer && <Link to="/my-events" className={active('/my-events')}>My Events</Link>}
            {user && <Link to="/my-registrations" className={active('/my-registrations')}>My Tickets</Link>}
          </nav>
          <div className="nav-right">
            {user ? (
              <>
                <span className="nav-role">{user.role}</span>
                <span className="nav-user">{user.name}</span>
                <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Sign out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Sign up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
