import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTicket, getPriorities } from '../services/api';
import Navbar from '../components/Navbar';

const ticketSchema = yup.object({
  subject: yup.string().required('נושא הוא שדה חובה'),
  description: yup.string().required('תיאור הוא שדה חובה'),
  priority_id: yup.number().required('עדיפות היא שדה חובה')
});

function CreateTicket() {
  const navigate = useNavigate();
  const [priorities, setPriorities] = useState([]);
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(ticketSchema)
  });

  useEffect(() => {
    async function loadPriorities() {
      try {
        const data = await getPriorities();
        setPriorities(data);
      } catch (err) {
        console.error('שגיאה בטעינת עדיפויות', err);
      }
    }
    
    loadPriorities();
  }, []);

  const onSubmit = async (data) => {
    try {
      setError('');
      await createTicket(data);
      navigate('/tickets');
    } catch (err) {
      setError('שגיאה ביצירת הטיקט');
      console.error(err);
    }
  };

  return <>
    <Navbar />
    <div className="create-ticket-container">
      <h1>פתיחת טיקט חדש</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="ticket-form">
        <div className="form-group">
          <label>נושא:</label>
          <input
            type="text"
            {...register('subject')}
            placeholder="הכנס נושא"
            className="form-control"
          />
          {errors.subject && <p className="error-message">{errors.subject.message}</p>}
        </div>

        <div className="form-group">
          <label>תיאור:</label>
          <textarea
            {...register('description')}
            placeholder="תאר את הבעיה"
            rows="5"
            className="form-control"
          />
          {errors.description && <p className="error-message">{errors.description.message}</p>}
        </div>

        <div className="form-group">
          <label>עדיפות:</label>
          <select {...register('priority_id')} className="form-control">
            <option value="">בחר עדיפות</option>
            {priorities.map(priority => (
              <option key={priority.id} value={priority.id}>
                {priority.name}
              </option>
            ))}
          </select>
          {errors.priority_id && <p className="error-message">{errors.priority_id.message}</p>}
        </div>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" className="btn-primary">
          צור טיקט
        </button>
      </form>
    </div>
  </>
}

export default CreateTicket;