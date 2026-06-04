import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import PostCard from '../components/PostCard';
import { Link } from 'react-router-dom';

export default function Feed() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = useCallback(async () => {
    try {
      const res = await axios.get('/api/posts');
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  const handleLike = async (postId) => {
    try {
      await axios.post(`/api/posts/${postId}/like`);
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async (postId, text) => {
    try {
      await axios.post(`/api/posts/${postId}/comment`, { text });
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (postId) => {
    try {
      await axios.delete(`/api/posts/${postId}`);
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="feed-page">
      <div className="feed-header">
        <h2>Feed</h2>
        <Link to="/create" className="btn btn-primary">+ New Post</Link>
      </div>
      {posts.length === 0 ? (
        <div className="empty-feed">
          <p>No posts yet. Be the first to share something!</p>
          <Link to="/create" className="btn btn-secondary">Create Post</Link>
        </div>
      ) : (
        <div className="posts-list">
          {posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              onLike={handleLike}
              onComment={handleComment}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
