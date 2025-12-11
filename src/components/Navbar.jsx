import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">RecipeHub AI</Link>
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/recipes" className="nav-link">Browse</Link>
          
          {user ? (
            <>
              <Link to="/ai/generate" className="nav-link">AI Chef</Link>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <Link to="/my-recipes" className="nav-link">My Recipes</Link>
              <span className={`badge ${user.user_type === 'CHEF' ? 'badge-chef' : 'badge-user'}`}>
                {user.user_type === 'CHEF' ? 'Chef' : 'User'}
              </span>
              <button onClick={handleLogout} className="btn btn-outline" style={{padding: '0.4rem 1rem'}}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="btn btn-primary">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
