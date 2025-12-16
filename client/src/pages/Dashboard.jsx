import React, { useEffect, useState } from 'react';

export default function Dashboard() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/history')
      .then(res => res.json())
      .then(data => setHistory(data));
  }, []);

  const handleResolve = async (id) => {
    // Optimistic Update
    setHistory(prev => prev.map(item => item._id === id ? { ...item, status: 'Resolved' } : item));
    await fetch(`http://localhost:5000/api/analysis/${id}/resolve`, { method: 'PUT' });
  };

  return (
    <div className="page-container">
      <h2>Patient History</h2>
      <table className="dashboard-table">
        <thead>
          <tr><th>Date</th><th>Risk</th><th>Status</th><th>Action</th></tr>
        </thead>
        <tbody>
          {history.map(item => (
            <tr key={item._id}>
              <td>{new Date(item.createdAt).toLocaleDateString()}</td>
              <td><span className={`badge-${item.aiResult.riskLevel.toLowerCase()}`}>{item.aiResult.riskLevel}</span></td>
              <td>{item.status}</td>
              <td>
                {item.status === 'Pending' ? (
                  <button onClick={() => handleResolve(item._id)} className="btn-primary" style={{padding: '0.5rem'}}>Mark Resolved</button>
                ) : <span style={{color:'green'}}>✔ Complete</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}