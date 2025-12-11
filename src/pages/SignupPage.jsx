import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const SignupPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userType, setUserType] = useState('REGULAR');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    const result = await register(name, email, password, userType);
    if (result.success) {
      navigate('/login');
    } else {
      setError(result.error || 'Registration failed');
    }
  };

  return (
    <div className="page signup-page" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 className="page-title text-center mb-4">Sign Up</h1>
      
      {error && <div className="alert alert-error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Confirm Password</label>
          <input
            type="password"
            className="form-control"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Account Type</label>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              padding: '0.75rem', 
              border: userType === 'REGULAR' ? '2px solid var(--primary-color)' : '2px solid #ddd',
              borderRadius: '8px',
              cursor: 'pointer',
              flex: 1,
              background: userType === 'REGULAR' ? '#e3f2fd' : 'white'
            }}>
              <input
                type="radio"
                name="userType"
                value="REGULAR"
                checked={userType === 'REGULAR'}
                onChange={(e) => setUserType(e.target.value)}
                style={{ margin: 0 }}
              />
              <div>
                <strong>👤 Regular User</strong>
                <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem', color: '#666' }}>
                  Create private recipes for personal use
                </p>
              </div>
            </label>
            
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              padding: '0.75rem', 
              border: userType === 'CHEF' ? '2px solid var(--primary-color)' : '2px solid #ddd',
              borderRadius: '8px',
              cursor: 'pointer',
              flex: 1,
              background: userType === 'CHEF' ? '#fff3e0' : 'white'
            }}>
              <input
                type="radio"
                name="userType"
                value="CHEF"
                checked={userType === 'CHEF'}
                onChange={(e) => setUserType(e.target.value)}
                style={{ margin: 0 }}
              />
              <div>
                <strong>👨‍🍳 Chef</strong>
                <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem', color: '#666' }}>
                  Create public recipes for everyone
                </p>
              </div>
            </label>
          </div>
        </div>
        
        <button type="submit" className="btn btn-primary btn-block">Sign Up</button>
      </form>
      
      <p className="text-center mt-2">
        Already have an account? <Link to="/login" style={{ color: 'var(--primary-color)' }}>Login</Link>
      </p>
    </div>
  );
};

export default SignupPage;
