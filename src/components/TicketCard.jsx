import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getStatuses, getPriorities, updateTicket } from '../services/api';

function TicketCard({ ticket, onUpdate }) {
    const navigate = useNavigate();
    const [statuses, setStatuses] = useState([]);
    const [priorities, setPriorities] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchDropdownData();
    }, []);

    const fetchDropdownData = async () => {
        try {
            const [statusesData, prioritiesData] = await Promise.all([
                getStatuses(),
                getPriorities()
            ]);
            setStatuses(statusesData);
            setPriorities(prioritiesData);
        } catch (error) {
            console.error('שגיאה בטעינת נתונים:', error);
        }
    };

    const handleStatusChange = async (e) => {
        e.stopPropagation();
        const newStatusId = parseInt(e.target.value);
        setLoading(true);
        try {
            await updateTicket(ticket.id, { status_id: newStatusId });
            if (onUpdate) onUpdate();
        } catch (error) {
            console.error('שגיאה בעדכון סטטוס:', error);
        }
        setLoading(false);
    };

    const handlePriorityChange = async (e) => {
        e.stopPropagation();
        const newPriorityId = parseInt(e.target.value);
        setLoading(true);
        try {
            await updateTicket(ticket.id, { priority_id: newPriorityId });
            if (onUpdate) onUpdate();
        } catch (error) {
            console.error('שגיאה בעדכון עדיפות:', error);
        }
        setLoading(false);
    };

    const handleCardClick = () => {
        navigate(`/tickets/${ticket.id}`);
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

    const currentStatus = statuses.find(s => s.id === ticket.status_id);
    const currentPriority = priorities.find(p => p.id === ticket.priority_id);

    return (
        <div className="ticket-card" onClick={handleCardClick}>
            <div>
                <h3 className="ticket-title">{ticket.subject}</h3>
                
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                    {currentStatus && (
                        <span className={`status-badge ${getStatusClass(currentStatus.name)}`}>
                            ⚫ {currentStatus.name}
                        </span>
                    )}
                    {currentPriority && (
                        <span className={`status-badge ${getPriorityClass(currentPriority.name)}`}>
                            ⚠ {currentPriority.name}
                        </span>
                    )}
                </div>

                <p className="ticket-description">
                    {ticket.description.substring(0, 100)}...
                </p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                <select 
                    className="form-control" 
                    value={ticket.status_id} 
                    onChange={handleStatusChange}
                    onClick={(e) => e.stopPropagation()}
                    disabled={loading}
                    style={{ fontSize: '0.9rem' }}
                >
                    {statuses.map(status => (
                        <option key={status.id} value={status.id}>
                            ✓ סטטוס: {status.name}
                        </option>
                    ))}
                </select>

                <select 
                    className="form-control" 
                    value={ticket.priority_id} 
                    onChange={handlePriorityChange}
                    onClick={(e) => e.stopPropagation()}
                    disabled={loading}
                    style={{ fontSize: '0.9rem' }}
                >
                    {priorities.map(priority => (
                        <option key={priority.id} value={priority.id}>
                            ! עדיפות: {priority.name}
                        </option>
                    ))}
                </select>

                <button 
                    className="btn-view-details"
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/tickets/${ticket.id}`);
                    }}
                >
                    צפה בפרטים
                </button>
            </div>
        </div>
    );
}

export default TicketCard;