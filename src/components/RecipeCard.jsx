import { Link } from 'react-router-dom';

const RecipeCard = ({ recipe }) => {
  return (
    <div className="recipe-card">
      <h3>{recipe.title}</h3>
      <div className="recipe-meta">
        <span>⏱ {recipe.time_minutes}m</span>
        <span>•</span>
        <span>{recipe.difficulty}</span>
        <span>•</span>
        <span style={{color: 'var(--accent-color)'}}>★ {recipe.avg_rating ? Number(recipe.avg_rating).toFixed(1) : 'New'}</span>
      </div>
      <p style={{color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1}}>
        {recipe.description.substring(0, 100)}...
      </p>
      <div className="recipe-tags">
        {recipe.tags && recipe.tags.slice(0, 3).map((tag, index) => (
          <span key={index} className="tag">{tag}</span>
        ))}
      </div>
      <div style={{marginTop: '1.5rem'}}>
        <Link to={`/recipes/${recipe.id}`} className="btn btn-outline btn-block">
          View Recipe
        </Link>
      </div>
    </div>
  );
};

export default RecipeCard;
