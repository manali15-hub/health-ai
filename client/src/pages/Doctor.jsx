import React, { useEffect, useState } from 'react';

export default function Doctor() {
  const [patients, setPatients] = useState([]);

  // Fetch only High Risk patients (Simulated filter on frontend for hackathon speed)
  useEffect(() => {
    fetch('http://localhost:5000/api/history')
      .then(res => res.json())
      .then(data => {
        // Filter: Show only Pending High Risk cases
        const urgent = data.filter(p => p.aiResult.riskLevel === 'High' && p.status === 'Pending');
        setPatients(urgent);
      });
  }, []);

  const markConsulted = async (id) => {
    await fetch(`http://localhost:5000/api/analysis/${id}/resolve`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ actionNote: 'Doctor Appointment Scheduled' })
    });
    // Remove from list locally
    setPatients(prev => prev.filter(p => p._id !== id));
    alert("Appointment Scheduled! Patient notified.");
  };

  return (
    <div className="page-container">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>👨‍⚕️ Doctor Portal</h1>
        <span className="badge-high">Live Updates</span>
      </div>
      <p style={{marginBottom: '2rem'}}>Priority Queue: Patients requiring immediate attention.</p>

      {patients.length === 0 ? (
        <div className="form-card" style={{textAlign:'center', color:'#64748b'}}>
          <h3>All Clear</h3>
          <p>No high-risk pending cases.</p>
        </div>
      ) : (
        <div className="dashboard-table">
            <table style={{width: '100%', borderCollapse: 'collapse'}}>
            <thead>
                <tr style={{background:'#f1f5f9', textAlign:'left'}}>
                <th style={{padding:'1rem'}}>Patient ID</th>
                <th style={{padding:'1rem'}}>Age</th>
                <th style={{padding:'1rem'}}>Symptoms</th>
                <th style={{padding:'1rem'}}>Action</th>
                </tr>
            </thead>
            <tbody>
                {patients.map(p => (
                <tr key={p._id} style={{borderBottom:'1px solid #e2e8f0'}}>
                    <td style={{padding:'1rem'}}>{p._id.slice(-6)}</td>
                    <td style={{padding:'1rem'}}>{p.userInput.age}</td>
                    <td style={{padding:'1rem'}}>{p.userInput.symptoms}</td>
                    <td style={{padding:'1rem'}}>
                    <button onClick={() => markConsulted(p._id)} className="btn-primary" style={{fontSize:'0.8rem', padding:'0.5rem 1rem'}}>
                        📅 Schedule Appt
                    </button>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      )}
    </div>
  );
}