import { useState, useEffect } from 'react';
import { getTickets } from '../services/api';
import Navbar from '../components/Navbar';
import TicketCard from '../components/TicketCard';

function TicketList() {
    const [tickets, setTickets] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const loadTickets = async () => {
        try {
            setLoading(true)
            const data = await getTickets()
            setTickets(data)
        }
        catch (err) {
            setError('שגיאה בקריאת טיקטים')
            console.error(err)
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadTickets()
    }, [])

    return <>
        <Navbar />
        <div>
            <h1>רשימת טיקטים:</h1>

            {loading && <p>טוען...</p>}
            {error && <p>{error}</p>}
            {!loading && !error && tickets.length === 0 && (<p>אין טיקטים</p>)}
            {!loading && !error && tickets.length > 0 && (
                <div className="tickets-list">
                    {tickets.map(ticket => (
                        <TicketCard 
                            key={ticket.id} 
                            ticket={ticket}
                            onUpdate={loadTickets}
                        />
                    ))}
                </div>)}
        </div>
    </>
}

export default TicketList; 