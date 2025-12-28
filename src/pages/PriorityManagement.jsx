import { useState, useEffect } from 'react';
import { getPriorities } from '../services/api';
import Navbar from '../components/Navbar';

const API_BASE_URL = 'http://localhost:4000';

function PriorityManagement() {
  const [priorities, setPriorities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPriorityName, setNewPriorityName] = useState('');

  useEffect(() => {
    loadPriorities();
  }, []);

  async function loadPriorities() {
    try {
      setLoading(true);
      const data = await getPriorities();
      setPriorities(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate() {
    if (!newPriorityName.trim()) {
      alert('נא להזין שם עדיפות');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_BASE_URL}/priorities`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name: newPriorityName })
      });

      if (!response.ok) throw new Error('שגיאה ביצירת עדיפות');

      alert('עדיפות נוצרה בהצלחה!');
      setNewPriorityName('');
      loadPriorities();
    } catch (err) {
      alert('שגיאה ביצירת עדיפות: ' + err.message);
    }
  }

  return <>
    <Navbar />
    <div className="management-container">
      <h1>ניהול עדיפויות</h1>

      <div className="form-card">
        <h2>הוסף עדיפות חדשה</h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={newPriorityName}
            onChange={(e) => setNewPriorityName(e.target.value)}
            placeholder="שם העדיפות"
            className="form-control"
          />
          <button onClick={handleCreate} className="btn-primary">הוסף</button>
        </div>
      </div>

      {loading && <p className="loading-message">טוען...</p>}

      {!loading && priorities.length > 0 && (
        <div className="list-card">
          <h2>עדיפויות קיימות</h2>
          <ul>
            {priorities.map(priority => (
              <li key={priority.id}>
                <strong>{priority.id}</strong>
                <span style={{ flex: 1 }}>{priority.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </>
}

export default PriorityManagement;