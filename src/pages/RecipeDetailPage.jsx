import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { apiGet, apiPost, apiDelete } from '../api/client';
import useAuth from '../hooks/useAuth';

const RecipeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const data = await apiGet(`/recipes/${id}`);
        setRecipe(data);
        if (data.user_rating) {
          setRating(data.user_rating);
        }
      } catch (error) {
        setError('Failed to load recipe');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this recipe?')) return;
    
    try {
      await apiDelete(`/recipes/${id}`);
      navigate('/my-recipes');
    } catch (error) {
      alert('Failed to delete recipe');
    }
  };

  const handleFavorite = async () => {
    try {
      if (recipe.is_favorite) {
        await apiDelete(`/recipes/${id}/favorite`);
        setRecipe(prev => ({ ...prev, is_favorite: false }));
      } else {
        await apiPost(`/recipes/${id}/favorite`);
        setRecipe(prev => ({ ...prev, is_favorite: true }));
      }
    } catch (error) {
      alert('Failed to update favorite status');
    }
  };

  const handleRate = async (newRating) => {
    try {
      const result = await apiPost(`/recipes/${id}/rate`, { rating: parseInt(newRating) });
      setRating(result.user_rating);
      setRecipe(prev => ({ ...prev, avg_rating: result.avg_rating, user_rating: result.user_rating }));
    } catch (error) {
      alert('Failed to submit rating');
    }
  };

  if (loading) return <div className="loading-spinner">Loading...</div>;
  if (error) return <div className="alert alert-error">{error}</div>;
  if (!recipe) return <div className="alert alert-error">Recipe not found</div>;

  return (
    <div className="page recipe-detail-page">
      <div className="page-header">
        <h1 className="page-title">{recipe.title}</h1>
        {user && (
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={handleFavorite} 
              className={`btn ${recipe.is_favorite ? 'btn-primary' : 'btn-outline'}`}
            >
              {recipe.is_favorite ? '♥ Favorited' : '♡ Favorite'}
            </button>
            
            {recipe.is_owner && (
              <>
                <Link to={`/recipes/${id}/edit`} className="btn btn-secondary">Edit</Link>
                <button onClick={handleDelete} className="btn btn-danger">Delete</button>
              </>
            )}
          </div>
        )}
      </div>

      <div className="recipe-meta mb-4" style={{ fontSize: '1.1rem' }}>
        <span className="tag" style={{ background: 'var(--primary-color)', color: 'white' }}>{recipe.difficulty}</span>
        <span>⏱ {recipe.time_minutes} mins</span>
        <span>★ {recipe.avg_rating ? Number(recipe.avg_rating).toFixed(1) : 'No ratings'}</span>
        <span>By {recipe.author?.name || 'Unknown'}</span>
      </div>

      <div className="mb-4">
        {recipe.tags && recipe.tags.map((tag, index) => (
          <span key={index} className="tag">{tag}</span>
        ))}
      </div>

      <p className="mb-4" style={{ fontSize: '1.2rem', color: '#555' }}>{recipe.description}</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="ingredients-section">
          <h2 className="mb-2">Ingredients</h2>
          <ul style={{ listStyle: 'disc', paddingLeft: '20px' }}>
            {recipe.ingredients && recipe.ingredients.map((ing, i) => (
              <li key={i} className="mb-1">{ing}</li>
            ))}
          </ul>
        </div>

        <div className="steps-section">
          <h2 className="mb-2">Instructions</h2>
          <ol style={{ listStyle: 'decimal', paddingLeft: '20px' }}>
            {recipe.steps && recipe.steps.map((step, i) => (
              <li key={i} className="mb-2">{step}</li>
            ))}
          </ol>
        </div>
      </div>

      {user && (
        <div className="rating-section mt-4 p-4" style={{ background: 'white', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <h3>Rate this recipe</h3>
          <div className="mt-2">
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                onClick={() => handleRate(star)}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  fontSize: '2rem', 
                  cursor: 'pointer',
                  color: star <= rating ? '#f1c40f' : '#ccc'
                }}
              >
                ★
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeDetailPage;
