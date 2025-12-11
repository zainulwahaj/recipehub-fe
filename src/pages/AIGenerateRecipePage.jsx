import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiPost } from '../api/client';

const AIGenerateRecipePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [generatedRecipe, setGeneratedRecipe] = useState(null);
  const [formData, setFormData] = useState({
    ingredients: '',
    diet: '',
    cuisine: '',
    max_time_minutes: 30,
    difficulty: 'Easy',
    servings: 2
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setGeneratedRecipe(null);

    try {
      // Convert ingredients string to array
      const ingredientsArray = formData.ingredients.split(',').map(i => i.trim()).filter(i => i);
      
      const payload = {
        ...formData,
        ingredients: ingredientsArray,
        max_time_minutes: parseInt(formData.max_time_minutes),
        servings: parseInt(formData.servings)
      };

      const result = await apiPost('/ai/recipes/generate', payload);
      setGeneratedRecipe(result.recipe);
    } catch (error) {
      alert('Failed to generate recipe: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page ai-generate-page">
      <h1 className="page-title mb-4">AI Chef</h1>
      
      <div className="ai-layout">
        <div className="form-section">
          <form onSubmit={handleSubmit} className="form" style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            <div className="form-group">
              <label className="form-label">Ingredients (comma separated)</label>
              <textarea
                name="ingredients"
                className="form-control"
                rows="3"
                placeholder="e.g. chicken, rice, garlic, onions"
                value={formData.ingredients}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label className="form-label">Dietary Preference (Optional)</label>
              <input
                type="text"
                name="diet"
                className="form-control"
                placeholder="e.g. Halal, Vegan, Keto"
                value={formData.diet}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Cuisine Style (Optional)</label>
              <input
                type="text"
                name="cuisine"
                className="form-control"
                placeholder="e.g. Italian, Asian, Mexican"
                value={formData.cuisine}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Max Time (minutes)</label>
              <input
                type="number"
                name="max_time_minutes"
                className="form-control"
                value={formData.max_time_minutes}
                onChange={handleChange}
                min="5"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Difficulty</label>
              <select
                name="difficulty"
                className="form-control"
                value={formData.difficulty}
                onChange={handleChange}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Servings</label>
              <input
                type="number"
                name="servings"
                className="form-control"
                value={formData.servings}
                onChange={handleChange}
                min="1"
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'Consulting AI Chef...' : 'Generate Recipe'}
            </button>
          </form>
        </div>

        <div className="result-section">
          {loading && (
            <div className="loading-spinner">
              <div style={{fontSize: '2rem', marginBottom: '1rem'}}>👨‍🍳</div>
              <p style={{fontWeight: '600'}}>Crafting your recipe...</p>
              <p className="text-muted">This might take a few seconds.</p>
            </div>
          )}

          {generatedRecipe && (
            <div className="recipe-preview" style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--secondary-color)' }}>
              <div className="alert alert-success mb-4" style={{background: 'rgba(0, 184, 148, 0.1)', color: 'var(--secondary-color)', padding: '1rem', borderRadius: 'var(--radius-md)'}}>
                Recipe generated and saved successfully!
              </div>
              
              <h2 className="mb-2">{generatedRecipe.title}</h2>
              <p className="mb-4 text-muted">{generatedRecipe.description}</p>
              
              <div className="mb-4">
                <strong>Ingredients:</strong>
                <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginTop: '0.5rem' }}>
                  {generatedRecipe.ingredients.map((ing, i) => <li key={i} style={{marginBottom: '0.25rem'}}>{ing}</li>)}
                </ul>
              </div>

              <Link to={`/recipes/${generatedRecipe.id}`} className="btn btn-primary btn-block">
                View Full Recipe Details
              </Link>
            </div>
          )}
          
          {!loading && !generatedRecipe && (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '4rem' }}>
              <div style={{fontSize: '3rem', marginBottom: '1rem', opacity: 0.5}}>🥗</div>
              <p>Fill out the form to generate a unique recipe based on your ingredients.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIGenerateRecipePage;
