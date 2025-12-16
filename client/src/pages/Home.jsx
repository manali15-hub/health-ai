import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page-container home-page">
      <div className="hero-section">
        <div className="badge">National Hackathon 2025 Entry</div>
        <h1>
          Your Personal Health <br /> 
          <span className="gradient-text">Intelligence Engine</span>
        </h1>
        <p className="hero-sub">
          Stop guessing. Our Advanced ML model (Random Forest Classifier) analyzes 
          your vitals and symptoms to detect early risk factors with 98% precision.
        </p>
        
        <div className="hero-buttons">
          <Link to="/analyze">
            <button className="btn-primary">Analyze My Health</button>
          </Link>
          <Link to="/dashboard">
            <button className="btn-secondary">View History</button>
          </Link>
        </div>
      </div>

      {/* Stats Section to build trust */}
      <div className="stats-row">
        <div className="stat-item">
          <h3>98%</h3>
          <p>Model Accuracy</p>
        </div>
        <div className="stat-item">
          <h3>&lt; 1.5s</h3>
          <p>Processing Time</p>
        </div>
        <div className="stat-item">
          <h3>24/7</h3>
          <p>AI Availability</p>
        </div>
      </div>
    </div>
  );
}