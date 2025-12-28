import { useState, useEffect } from 'react';
import { getComments } from '../services/api';

function CommentList({ ticketId }) {
    const [comments, setComments] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function loadComments() {
            try {
                setLoading(true)
                const data = await getComments(ticketId)
                setComments(data)
            } catch (err) {
                console.error('שגיאה בטעינת תגובות', err)
            } finally {
                setLoading(false)
            }
        }
        loadComments()
    }, [ticketId])
    return <>
        <div className="comments-section">
            <h2>תגובות:</h2>
            {loading && <p className="loading-message">טוען תגובות...</p>}
            {!loading && comments.length === 0 && <p className="no-data-message">אין תגובות</p>}
            {!loading && comments.length > 0 &&
                <div>
                    {comments.map(comment => (
                        <div key={comment.id} className="comment-item">
                            <div className="comment-header">
                                <strong>{comment.author_name}</strong>
                                <span className="comment-date">
                                    {new Date(comment.created_at).toLocaleString('he-IL')}
                                </span>
                            </div>
                            <p className="comment-content">{comment.content}</p>
                        </div>
                    ))}
                </div>
            }
        </div >
    </>
}
export default CommentList;