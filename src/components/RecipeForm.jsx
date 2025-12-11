import { useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth';

const RecipeForm = ({ initialData, onSubmit, buttonText }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    ingredients: '',
    steps: '',
    time_minutes: 30,
    difficulty: 'Easy',
    tags: '',
    is_public: true
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        ingredients: Array.isArray(initialData.ingredients) ? initialData.ingredients.join('\n') : initialData.ingredients,
        steps: Array.isArray(initialData.steps) ? initialData.steps.join('\n') : initialData.steps,
        tags: Array.isArray(initialData.tags) ? initialData.tags.join(', ') : initialData.tags
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const payload = {
      ...formData,
      ingredients: formData.ingredients.split('\n').filter(line => line.trim()),
      steps: formData.steps.split('\n').filter(line => line.trim()),
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      time_minutes: parseInt(formData.time_minutes)
    };
    
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form-group">
        <label className="form-label">Title</label>
        <input
          type="text"
          name="title"
          className="form-control"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea
          name="description"
          className="form-control"
          rows="3"
          value={formData.description}
          onChange={handleChange}
          required
        ></textarea>
      </div>

      <div className="form-group">
        <label className="form-label">Ingredients (one per line)</label>
        <textarea
          name="ingredients"
          className="form-control"
          rows="5"
          value={formData.ingredients}
          onChange={handleChange}
          required
        ></textarea>
      </div>

      <div className="form-group">
        <label className="form-label">Steps (one per line)</label>
        <textarea
          name="steps"
          className="form-control"
          rows="5"
          value={formData.steps}
          onChange={handleChange}
          required
        ></textarea>
      </div>

      <div className="form-group">
        <label className="form-label">Time (minutes)</label>
        <input
          type="number"
          name="time_minutes"
          className="form-control"
          value={formData.time_minutes}
          onChange={handleChange}
          required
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
        <label className="form-label">Tags (comma separated)</label>
        <input
          type="text"
          name="tags"
          className="form-control"
          value={formData.tags}
          onChange={handleChange}
        />
      </div>

      {user?.user_type === 'CHEF' && (
        <div className="form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              name="is_public"
              checked={formData.is_public}
              onChange={handleChange}
              style={{width: '1.2rem', height: '1.2rem'}}
            />
            <span style={{fontWeight: '500'}}>Make Public</span>
            <span className="text-muted" style={{fontSize: '0.9rem'}}>(Visible to everyone)</span>
          </label>
        </div>
      )}
      
      {user?.user_type === 'REGULAR' && (
        <div className="alert alert-info" style={{ background: 'rgba(9, 132, 227, 0.1)', border: '1px solid rgba(9, 132, 227, 0.2)', color: '#0984e3', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
          <strong>Private Recipe:</strong> As a regular user, this recipe will be saved to your private collection.
        </div>
      )}

      <button type="submit" className="btn btn-primary btn-block">{buttonText || 'Save Recipe'}</button>
    </form>
  );
};

export default RecipeForm;
