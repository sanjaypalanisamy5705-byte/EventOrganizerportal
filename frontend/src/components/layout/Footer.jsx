import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-brand">🎪 Event<span>Portal</span></div>
        <p style={{ fontSize: 14, maxWidth: 400, marginTop: 8 }}>
          The modern platform for creating, discovering, and attending events that matter.
        </p>
        <div className="footer-copy">
          © {new Date().getFullYear()} EventPortal. Built with React + Spring Boot + MySQL.
        </div>
      </div>
    </footer>
  );
}
