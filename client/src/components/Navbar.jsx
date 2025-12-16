import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active-link' : '';

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/" style={{textDecoration: 'none', color: 'inherit'}}>
          Health<span className="highlight">AI</span>
        </Link>
      </div>
      
      <div className="nav-links">
        <Link to="/" className={`nav-item ${isActive('/')}`}>Home</Link>
        <Link to="/analyze" className={`nav-item ${isActive('/analyze')}`}>Analyze</Link>
        <Link to="/dashboard" className={`nav-item ${isActive('/dashboard')}`}>History</Link>
        
        {/* NEW DOCTOR LINK - Make it red to stand out */}
        <Link to="/doctor" className={`nav-item ${isActive('/doctor')}`} style={{color: '#dc2626'}}>
          Doctor Portal
        </Link>
      </div>
      
      <Link to="/analyze">
        <button className="nav-cta">Start Diagnosis</button>
      </Link>
    </nav>
  );
}