import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Navbar from '../components/Navbar';

const API_BASE_URL = 'http://localhost:4000';

const userSchema = yup.object({
  name: yup.string().required('שם הוא שדה חובה'),
  email: yup.string().email('אימייל לא תקין').required('אימייל הוא שדה חובה'),
  password: yup.string().min(6, 'סיסמה חייבת להכיל לפחות 6 תווים').required('סיסמה היא שדה חובה'),
  role: yup.string().required('תפקיד הוא שדה חובה')
});

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(userSchema)
  });

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_BASE_URL}/users`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) throw new Error('שגיאה בטעינת משתמשים');

      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError('שגיאה בטעינת משתמשים');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const onSubmit = async (data) => {
    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'שגיאה ביצירת משתמש');
      }

      alert('משתמש נוצר בהצלחה!');
      reset();
      setShowForm(false);
      loadUsers();
    } catch (err) {
      alert('שגיאה ביצירת משתמש: ' + err.message);
      console.error(err);
    }
  };

  return <>
    <Navbar />
    <div className="management-container">
      <h1>ניהול משתמשים</h1>

      <button 
        className="btn-primary" 
        onClick={() => setShowForm(!showForm)}
        style={{ marginBottom: '20px' }}
      >
        {showForm ? 'ביטול' : 'הוסף משתמש חדש'}
      </button>

      {showForm && (
        <div className="form-card">
          <h2>משתמש חדש</h2>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-group">
              <label>שם:</label>
              <input {...register('name')} className="form-control" />
              {errors.name && <p className="error-message">{errors.name.message}</p>}
            </div>

            <div className="form-group">
              <label>אימייל:</label>
              <input type="email" {...register('email')} className="form-control" />
              {errors.email && <p className="error-message">{errors.email.message}</p>}
            </div>

            <div className="form-group">
              <label>סיסמה:</label>
              <input type="password" {...register('password')} className="form-control" />
              {errors.password && <p className="error-message">{errors.password.message}</p>}
            </div>

            <div className="form-group">
              <label>תפקיד:</label>
              <select {...register('role')} className="form-control">
                <option value="">בחר תפקיד</option>
                <option value="customer">לקוח</option>
                <option value="agent">מזכיר</option>
                <option value="admin">מנהל</option>
              </select>
              {errors.role && <p className="error-message">{errors.role.message}</p>}
            </div>

            <button type="submit" className="btn-primary">צור משתמש</button>
          </form>
        </div>
      )}

      {loading && <p className="loading-message">טוען...</p>}
      {error && <p className="error-message">{error}</p>}

      {!loading && users.length > 0 && (
        <div className="users-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>שם</th>
                <th>אימייל</th>
                <th>תפקיד</th>
                <th>פעיל</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.is_active ? '✓' : '✗'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </>
}

export default UserManagement;