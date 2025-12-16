import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Analyze() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  // SOS Modal State
  const [showSOS, setShowSOS] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const [formData, setFormData] = useState({
    age: '', weight: '', height: '', symptoms: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // --- FEATURE 1: VOICE INPUT ---
  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Browser doesn't support voice. Try Chrome."); return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    setIsListening(true);
    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setFormData(prev => ({ ...prev, symptoms: prev.symptoms + " " + text }));
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.start();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      
      // --- FEATURE 2: SOS TRIGGER ---
      if (data.riskLevel === 'High') {
        setAnalysisResult(data);
        setShowSOS(true); // Show Emergency Modal
      } else {
        alert(`Analysis: ${data.riskLevel}\n${data.advice}`);
        navigate('/dashboard');
      }
    } catch (error) {
      alert("Server Offline");
    }
    setLoading(false);
  };

  return (
    <div className="page-container">
      {/* SOS MODAL */}
      {showSOS && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.box}>
            <h1 style={{color: '#dc2626', fontSize: '3rem'}}>⚠️ HIGH RISK DETECTED</h1>
            <p style={{fontSize: '1.2rem'}}>Your symptoms indicate a medical emergency.</p>
            <div style={{display:'flex', gap:'1rem', marginTop:'2rem'}}>
              <a href="https://www.google.com/maps/search/hospitals+near+me" target="_blank" style={modalStyles.btnSOS}>
                🚑 Locate Nearest Hospital
              </a>
              <button onClick={() => navigate('/dashboard')} style={modalStyles.btnSec}>
                I Understand, Continue
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="form-card">
        <h2 style={{textAlign: 'center'}}>AI Diagnostics</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Age</label>
              <input type="number" name="age" value={formData.age} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Weight (kg)</label>
              <input type="number" name="weight" value={formData.weight} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label style={{display:'flex', justifyContent:'space-between'}}>
              Symptoms 
              {/* VOICE BUTTON */}
              <span onClick={startListening} style={{cursor:'pointer', color: isListening ? 'red' : '#2563eb'}}>
                {isListening ? '🛑 Listening...' : '🎤 Speak'}
              </span>
            </label>
            <textarea name="symptoms" rows="4" value={formData.symptoms} onChange={handleChange} required></textarea>
          </div>

          <button type="submit" className="btn-primary" style={{width: '100%'}} disabled={loading}>
            {loading ? 'Analyzing...' : 'Run Diagnostics'}
          </button>
        </form>
      </div>
    </div>
  );
}

// Simple Inline Styles for the Modal
const modalStyles = {
  overlay: { position: 'fixed', top:0, left:0, right:0, bottom:0, background: 'rgba(0,0,0,0.85)', zIndex: 1000, display:'flex', alignItems:'center', justifyContent:'center' },
  box: { background: 'white', padding: '3rem', borderRadius: '16px', maxWidth: '600px', textAlign: 'center', border: '4px solid #dc2626' },
  btnSOS: { background: '#dc2626', color: 'white', padding: '1rem 2rem', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.2rem' },
  btnSec: { background: '#e2e8f0', padding: '1rem 2rem', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem' }
};