import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import CommentSection from './CommentSection';

export default function PostCard({ post, onLike, onComment, onDelete }) {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);

  const isLiked = post.likes.includes(user?.id);
  const isOwner = post.user?._id === user?.id;

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-avatar">
          {post.user?.name?.charAt(0).toUpperCase()}
        </div>
        <div className="post-user-info">
          <span className="post-username">{post.user?.name}</span>
          <span className="post-time">{new Date(post.createdAt).toLocaleString()}</span>
        </div>
        {isOwner && (
          <button className="btn-delete" onClick={() => onDelete(post._id)} title="Delete post">
            &times;
          </button>
        )}
      </div>

      {post.text && <p className="post-text">{post.text}</p>}
      {post.image && (
        <div className="post-image">
          <img src={post.image} alt="Post content" />
        </div>
      )}

      <div className="post-actions">
        <button
          className={`btn-action ${isLiked ? 'liked' : ''}`}
          onClick={() => onLike(post._id)}
        >
          {isLiked ? '❤️' : '🤍'} {post.likes.length}
        </button>
        <button
          className="btn-action"
          onClick={() => setShowComments(!showComments)}
        >
          💬 {post.comments?.length || 0}
        </button>
      </div>

      {showComments && (
        <CommentSection
          comments={post.comments || []}
          onComment={(text) => onComment(post._id, text)}
        />
      )}
    </div>
  );
}
