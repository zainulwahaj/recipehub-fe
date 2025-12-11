import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { apiGet } from '../api/client';

const DashboardPage = () => {
  const { user } = useAuth();
  const [recipeCount, setRecipeCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const recipes = await apiGet('/recipes', { mine: true });
        setRecipeCount(recipes.length);
      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="page dashboard-page">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <span className={`badge ${user?.user_type === 'CHEF' ? 'badge-chef' : 'badge-user'}`} style={{fontSize: '1rem'}}>
          {user?.user_type === 'CHEF' ? 'Chef Account' : 'User Account'}
        </span>
      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-value">{loading ? '-' : recipeCount}</div>
          <div className="stat-label">My Recipes</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">0</div>
          <div className="stat-label">Favorites</div>
        </div>
        {user?.user_type === 'CHEF' && (
          <div className="stat-card">
            <div className="stat-value">0</div>
            <div className="stat-label">Reviews</div>
          </div>
        )}
      </div>

      <div className="dashboard-actions" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem'}}>
        <div className="action-card" style={{background: 'var(--bg-surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)'}}>
          <h3 className="mb-2">Create New</h3>
          <p className="text-muted mb-4">Add your own recipe manually to your collection.</p>
          <Link to="/create-recipe" className="btn btn-outline btn-block">Create Recipe</Link>
        </div>
        
        <div className="action-card" style={{background: 'var(--bg-surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)'}}>
          <h3 className="mb-2">AI Chef</h3>
          <p className="text-muted mb-4">Generate a unique recipe based on ingredients.</p>
          <Link to="/ai/generate" className="btn btn-primary btn-block">Generate with AI</Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
