import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTicketById, updateTicket, deleteTicket, getStatuses, getPriorities, getUsers } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import CommentList from '../components/CommentList';
import CommentForm from '../components/CommentForm';

function TicketDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [statuses, setStatuses] = useState([]);
    const [priorities, setPriorities] = useState([]);
    const [users, setUsers] = useState([]);
    const [editMode, setEditMode] = useState(false);

    const [tempStatus, setTempStatus] = useState('');
    const [tempPriority, setTempPriority] = useState('');
    const [tempAssigned, setTempAssigned] = useState('');

    useEffect(() => {
        async function loadTicket() {
            try {
                setLoading(true);
                const data = await getTicketById(id);
                setTicket(data);
            } catch (err) {
                setError('שגיאה בקריאת כרטיס');
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        loadTicket();
    }, [id]);

    useEffect(() => {
        if (user?.role === 'admin') {
            async function loadOptions() {
                try {
                    const [statusesData, prioritiesData, usersData] = await Promise.all([
                        getStatuses(),
                        getPriorities(),
                        getUsers()
                    ]);
                    setStatuses(statusesData);
                    setPriorities(prioritiesData);
                    setUsers(usersData);
                } catch (err) {
                    console.error('שגיאה בטעינת אפשרויות', err);
                }
            }
            loadOptions();
        }
    }, [user]);

    const handleEdit = () => {
        setTempStatus(ticket.status_id);
        setTempPriority(ticket.priority_id);
        setTempAssigned(ticket.assigned_to || '');
        setEditMode(true);
    };

    const handleSave = async () => {
        try {
            const updates = {};

            if (tempStatus !== ticket.status_id) {
                updates.status_id = Number(tempStatus);
            }

            if (tempPriority !== ticket.priority_id) {
                updates.priority_id = Number(tempPriority);
            }

            if (tempAssigned !== (ticket.assigned_to || '')) {
                updates.assigned_to = tempAssigned === '' ? '' : Number(tempAssigned);
            }

            if (Object.keys(updates).length > 0) {
                await updateTicket(id, updates);
                const updatedTicket = await getTicketById(id);
                setTicket(updatedTicket);
            }

            setEditMode(false);
        } catch (err) {
            alert('שגיאה בעדכון הטיקט: ' + err.message);
            console.error(err);
        }
    };

    const handleCancel = () => {
        setEditMode(false);
    };

    const handleDelete = async () => {
        if (!window.confirm('האם אתה בטוח שברצונך למחוק את הטיקט?')) {
            return;
        }

        try {
            await deleteTicket(id);
            alert('הטיקט נמחק בהצלחה');
            navigate('/tickets');
        } catch (err) {
            alert('שגיאה במחיקת הטיקט: ' + err.message);
            console.error('שגיאה במחיקה:', err);
        }
    };

    const getStatusClass = (statusName) => {
        if (!statusName) return '';
        const lower = statusName.toLowerCase();
        if (lower.includes('open') || lower.includes('פתוח')) return 'open';
        if (lower.includes('closed') || lower.includes('סגור')) return 'closed';
        return '';
    };

    const getPriorityClass = (priorityName) => {
        if (!priorityName) return '';
        const lower = priorityName.toLowerCase();
        if (lower.includes('high') || lower.includes('גבוה')) return 'high';
        if (lower.includes('medium') || lower.includes('בינוני')) return 'medium';
        if (lower.includes('low') || lower.includes('נמוך')) return 'low';
        return '';
    };

    return (
        <>
            <Navbar />
            <div className="dashboard-container" style={{ maxWidth: '900px' }}>
                {loading && <p className="loading-message">טוען...</p>}

                {error && <p className="error-message">{error}</p>}

                {ticket && (
                    <div className="ticket-details-card" style={{ background: 'var(--bg-card)', color: 'white', padding: '2.5rem', borderRadius: '4px' }}>
                        <div style={{ marginBottom: '2rem' }}>
                            <h1 style={{ color: 'white', marginBottom: '1rem' }}>{ticket.subject}</h1>
                            
                            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                                {ticket.status_name && (
                                    <span className={`status-badge ${getStatusClass(ticket.status_name)}`}>
                                        ⚫ {ticket.status_name}
                                    </span>
                                )}
                                {ticket.priority_name && (
                                    <span className={`status-badge ${getPriorityClass(ticket.priority_name)}`}>
                                        ⚠ {ticket.priority_name}
                                    </span>
                                )}
                                {ticket.assigned_name && (
                                    <span className="status-badge" style={{ background: 'rgba(108, 117, 125, 0.2)', color: 'var(--gray)' }}>
                                        👤 {ticket.assigned_name}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div style={{ marginBottom: '2rem', padding: '1.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '4px' }}>
                            <p style={{ color: 'var(--text-light)', lineHeight: '1.8', fontSize: '1rem' }}>
                                {ticket.description}
                            </p>
                        </div>

                        {user?.role === 'admin' && !editMode && (
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                                <button className="btn-secondary" onClick={handleEdit}>
                                    ערוך טיקט
                                </button>
                                <button
                                    onClick={handleDelete}
                                    style={{
                                        background: 'var(--red)',
                                        color: 'white',
                                        border: 'none',
                                        padding: '0.85rem 2rem',
                                        borderRadius: '4px',
                                        fontWeight: '700',
                                        cursor: 'pointer',
                                        fontFamily: 'Inter, sans-serif'
                                    }}
                                >
                                    מחק טיקט
                                </button>
                            </div>
                        )}

                        {user?.role === 'admin' && editMode && (
                            <div style={{ marginBottom: '2rem', padding: '1.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '4px' }}>
                                <h3 style={{ marginBottom: '1.5rem' }}>עריכת טיקט</h3>
                                
                                <div className="form-group">
                                    <label>סטטוס:</label>
                                    <select
                                        value={tempStatus}
                                        onChange={(e) => setTempStatus(e.target.value)}
                                        className="form-control"
                                    >
                                        {statuses.map(status => (
                                            <option key={status.id} value={status.id}>{status.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>עדיפות:</label>
                                    <select
                                        value={tempPriority}
                                        onChange={(e) => setTempPriority(e.target.value)}
                                        className="form-control"
                                    >
                                        {priorities.map(priority => (
                                            <option key={priority.id} value={priority.id}>{priority.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>הקצה ל:</label>
                                    <select
                                        value={tempAssigned}
                                        onChange={(e) => setTempAssigned(e.target.value)}
                                        className="form-control"
                                    >
                                        <option value="">לא מוקצה</option>
                                        {users.filter(u => u.role === 'agent').map(u => (
                                            <option key={u.id} value={u.id}>{u.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                                    <button className="btn-primary" onClick={handleSave}>
                                        שמור שינויים
                                    </button>
                                    <button className="btn-secondary" onClick={handleCancel}>
                                        ביטול
                                    </button>
                                </div>
                            </div>
                        )}

                        <CommentList ticketId={id} />
                        <CommentForm ticketId={id} />
                    </div>
                )}
            </div>
        </>
    );
}

export default TicketDetails;