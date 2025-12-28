import { useState } from 'react';
import { addComment } from '../services/api';

function CommentForm({ ticketId, onCommentAdded }) {
    const [content, setContent] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!content.trim()) {
            setError('התגובה לא יכולה להיות ריקה');
            return;
        }

        try {
            setSubmitting(true);
            setError('');
            const newComment = await addComment(ticketId, content);
            setContent('');
            setIsModalOpen(false); // סגירת המודל אחרי שליחה
            
            if (onCommentAdded) {
                onCommentAdded(newComment);
            }
        } catch (err) {
            setError('שגיאה בהוספת התגובה: ' + err.message);
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <button 
                className="btn-primary" 
                onClick={() => setIsModalOpen(true)}
                style={{ marginTop: '1rem' }}
            >
                + הוסף תגובה
            </button>

            {isModalOpen && (
                <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2 className="modal-title">הוסף תגובה חדשה</h2>
                            <button 
                                className="modal-close" 
                                onClick={() => setIsModalOpen(false)}
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>תוכן התגובה</label>
                                <textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    placeholder="כתוב תגובה..."
                                    rows="6"
                                    className="form-control"
                                    disabled={submitting}
                                />
                            </div>

                            {error && <p className="error-message">{error}</p>}

                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn-secondary"
                                    onClick={() => setIsModalOpen(false)}
                                    disabled={submitting}
                                >
                                    ביטול
                                </button>
                                <button
                                    type="submit"
                                    className="btn-primary"
                                    disabled={submitting}
                                >
                                    {submitting ? 'שולח...' : 'שלח תגובה'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

export default CommentForm;