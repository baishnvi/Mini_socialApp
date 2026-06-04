import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function CommentSection({ comments, onComment }) {
  const [text, setText] = useState('');
  const { user } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onComment(text);
    setText('');
  };

  return (
    <div className="comment-section">
      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet.</p>
        ) : (
          comments.map((c, i) => (
            <div key={c._id || i} className="comment">
              <span className="comment-author">{c.user?.name || 'Unknown'}</span>
              <span className="comment-text">{c.text}</span>
            </div>
          ))
        )}
      </div>
      <form className="comment-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment..."
        />
        <button type="submit" className="btn btn-primary btn-sm">Post</button>
      </form>
    </div>
  );
}
