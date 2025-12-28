import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const loginSchema = yup.object({
    email: yup.string().email('כתובת אימייל לא תקינה').required('שדה חובה - אימיל'),
    password: yup.string().min(6, 'הסיסמה חייבת להכיל לפחות 6 תווים').required('שדה חובה - סיסמה')
});

function Login() {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(loginSchema)
    });

    const { login: loginUser } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [showLoginModal, setShowLoginModal] = useState(false);

    const onSubmit = async (data) => {
        try {
            setError('');
            const result = await loginUser(data.email, data.password);
            if (result.success) {
                navigate('/dashboard');
            } else {
                setError(result.error || 'התחברות נכשלה');
            }
        } catch (err) {
            setError('אירעה שגיאה בהתחברות');
        }
    };

    return (
        <div className="landing-page">
            <header className="landing-header">
                <div className="landing-logo">
                    <span className="logo-text">Helpdesk</span>
                </div>
                <div className="landing-actions">
                    <button className="btn-login" onClick={() => setShowLoginModal(true)}>
                        Login
                    </button>
                    <button className="btn-register" onClick={() => setShowLoginModal(true)}>
                        Register
                    </button>
                </div>
            </header>

            <div className="landing-content">
                <h1 className="landing-title"></h1>

                <div className="landing-buttons">
                    <button className="btn-login-large" onClick={() => setShowLoginModal(true)}>
                        LOGIN →
                    </button>
                    <button className="btn-register-large" onClick={() => setShowLoginModal(true)}>
                        REGISTER
                    </button>
                </div>

                <div className="feature-cards-grid">
                    <div className="feature-card">
                        <div className="feature-icon">⚡</div>
                        <h3 className="feature-title">ניהול יעיל ומהיר</h3>
                        <p className="feature-description">
                            מערכת מתקדמת לניהול קריאות המאפשרת טיפול מהיר ויעיל בפניות לקוחות
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🎧</div>
                        <h3 className="feature-title">תמיכה מקצועית</h3>
                        <p className="feature-description">
                            צוות תמיכה ותיקי יכולים לעקוב ולטפל בקריאות בקלות ובצורה מסודרת
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🛡</div>
                        <h3 className="feature-title">מאובטח ואמין</h3>
                        <p className="feature-description">
                            מערכת מאובטחת עם הרשאות משתמשים מתקדמות ושמירת מידע מוצפנת
                        </p>
                    </div>
                </div>
            </div>

            {showLoginModal && (
                <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2 className="modal-title">התחברות למערכת</h2>
                            <button 
                                className="modal-close" 
                                onClick={() => setShowLoginModal(false)}
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="form-group">
                                <label>אימייל:</label>
                                <input 
                                    type="email" 
                                    className="form-control"
                                    {...register('email')} 
                                    placeholder='הכנס אימייל'
                                />
                                {errors.email && <p className="error-message">{errors.email.message}</p>}
                            </div>

                            <div className="form-group">
                                <label>סיסמה:</label>
                                <input 
                                    type='password' 
                                    className="form-control"
                                    {...register('password')} 
                                    placeholder='הכנס סיסמה'
                                />
                                {errors.password && <p className="error-message">{errors.password.message}</p>}
                            </div>

                            {error && <p className="error-message">{error}</p>}

                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn-secondary"
                                    onClick={() => setShowLoginModal(false)}
                                >
                                    ביטול
                                </button>
                                <button type='submit' className="btn-primary">
                                    התחבר
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Login;