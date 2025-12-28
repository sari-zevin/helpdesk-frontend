import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Dashboard() {
    const { user } = useAuth();

    return (
        <>
            <Navbar />
            <div className="dashboard-container">
                <h1>שלום  {user?.name}!</h1>

                {user?.role === 'customer' && (
                    <div className="role-section">
                        <p>אתה לקוח אתה יכול:</p>
                        <ul>
                            <li>לפתוח טיקט חדש</li>
                            <li>לראות את הטיקטים שלך</li>
                            <li>להוסיף תגובות</li>
                        </ul>
                        <div className="role-actions">
                            <Link to="/tickets/new">
                                <button className="btn-primary">פתח טיקט חדש</button>
                            </Link>
                        </div>
                    </div>
                )}

                {user?.role === 'agent' && (
                    <div className="role-section">
                        <p>אתה מזכיר אתה יכול:</p>
                        <ul>
                            <li>לראות טיקטים שהוקצו לך</li>
                            <li>לעדכן סטטוס טיקטים</li>
                            <li>להוסיף תגובות</li>
                        </ul>
                        <div className="role-actions">
                            <Link to="/tickets">
                                <button className="btn-primary">צפה בטיקטים</button>
                            </Link>
                        </div>
                    </div>
                )}

                {user?.role === 'admin' && (
                    <div className="role-section">
                        <p>אתה מנהל אתה יכול:</p>
                        <ul>
                            <li>לראות את כל הטיקטים</li>
                            <li>להקצות טיקטים למזכירים</li>
                            <li>לשנות סטטוסים ועדיפויות</li>
                            <li>לנהל משתמשים</li>
                        </ul>

                        <div className="admin-actions">
                            <Link to="/tickets">
                                <button className="btn-primary">צפה בכל הטיקטים</button>
                            </Link>
                            <Link to="/users">
                                <button className="btn-secondary">ניהול משתמשים</button>
                            </Link>
                            <Link to="/statuses">
                                <button className="btn-secondary">ניהול סטטוסים</button>
                            </Link>
                            <Link to="/priorities">
                                <button className="btn-secondary">ניהול עדיפויות</button>
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

export default Dashboard;

