import { useState, useEffect } from 'react';
import { getStatuses } from '../services/api';
import Navbar from '../components/Navbar';

const API_BASE_URL = 'http://localhost:4000';

function StatusManagement() {
  const [statuses, setStatuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newStatusName, setNewStatusName] = useState('');

  useEffect(() => {
    loadStatuses();
  }, []);

  async function loadStatuses() {
    try {
      setLoading(true);
      const data = await getStatuses();
      setStatuses(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate() {
    if (!newStatusName.trim()) {
      alert('נא להזין שם סטטוס');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_BASE_URL}/statuses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name: newStatusName })
      });

      if (!response.ok) throw new Error('שגיאה ביצירת סטטוס');

      alert('סטטוס נוצר בהצלחה!');
      setNewStatusName('');
      loadStatuses();
    } catch (err) {
      alert('שגיאה ביצירת סטטוס: ' + err.message);
    }
  }

  return <>
    <Navbar />
    <div className="management-container">
      <h1>ניהול סטטוסים</h1>

      <div className="form-card">
        <h2>הוסף סטטוס חדש</h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={newStatusName}
            onChange={(e) => setNewStatusName(e.target.value)}
            placeholder="שם הסטטוס"
            className="form-control"
          />
          <button onClick={handleCreate} className="btn-primary">הוסף</button>
        </div>
      </div>

      {loading && <p className="loading-message">טוען...</p>}

      {!loading && statuses.length > 0 && (
        <div className="list-card">
          <h2>סטטוסים קיימים</h2>
          <ul>
            {statuses.map(status => (
              <li key={status.id}>
                <strong>#{status.id}</strong>
                <span style={{ flex: 1 }}>{status.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </>
}

export default StatusManagement;