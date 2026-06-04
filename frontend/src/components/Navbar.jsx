import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="nav-brand">MiniSocial</Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Feed</Link>
          <Link to="/create" className="nav-link">+ New Post</Link>
          <div className="nav-user">
            <span className="nav-username">{user?.name}</span>
            <button className="btn btn-logout" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </div>
    </nav>
  );
}
