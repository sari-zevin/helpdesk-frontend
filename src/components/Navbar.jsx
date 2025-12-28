import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return <nav className="navbar">
        <div className="navbar-links">
            <Link to="/dashboard" className="nav-link">דף הבית</Link>
            <Link to="/tickets" className="nav-link">טיקטים</Link>

            {user?.role === 'customer' && (
                <Link to="/tickets/new" className="nav-link">➕ טיקט חדש</Link>
            )}

            {user?.role === 'admin' && (
                <>
                    <Link to="/users" className="nav-link">משתמשים</Link>
                    <Link to="/statuses" className="nav-link">סטטוסים</Link>
                    <Link to="/priorities" className="nav-link">עדיפויות</Link>
                </>
            )}
        </div>

        <div className="navbar-user">
            <span className="user-info">שלום, {user?.name} ({user?.role})</span>
            <button onClick={handleLogout} className="btn-logout">יציאה</button>
        </div>
    </nav>
}

export default Navbar;