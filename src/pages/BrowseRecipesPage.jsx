import { useState, useEffect } from 'react';
import { apiGet } from '../api/client';
import RecipeList from '../components/RecipeList';

const BrowseRecipesPage = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    diet: '',
    max_time: ''
  });

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.diet) params.diet = filters.diet;
      if (filters.max_time) params.max_time = filters.max_time;
      
      const data = await apiGet('/recipes', params);
      setRecipes(data);
    } catch (error) {
      console.error('Failed to fetch recipes', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRecipes();
  };

  return (
    <div className="page browse-page">
      <h1 className="page-title mb-4">Browse Recipes</h1>
      <div className="alert alert-info mb-4" style={{ background: 'rgba(253, 203, 110, 0.1)', border: '1px solid rgba(253, 203, 110, 0.3)', color: '#d35400', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
        <strong>👨‍🍳 Chef's Collection:</strong> Explore public recipes created by our community chefs.
      </div>

      <form onSubmit={handleSearch} className="mb-4" style={{ background: 'var(--bg-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', alignItems: 'end' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Search</label>
            <input
              type="text"
              name="search"
              className="form-control"
              placeholder="Recipe name..."
              value={filters.search}
              onChange={handleFilterChange}
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Diet</label>
            <select
              name="diet"
              className="form-control"
              value={filters.diet}
              onChange={handleFilterChange}
            >
              <option value="">All Diets</option>
              <option value="vegan">Vegan</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="halal">Halal</option>
              <option value="gluten-free">Gluten Free</option>
              <option value="keto">Keto</option>
            </select>
          </div>
          
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Max Time (min)</label>
            <input
              type="number"
              name="max_time"
              className="form-control"
              placeholder="e.g. 30"
              value={filters.max_time}
              onChange={handleFilterChange}
            />
          </div>
          
          <button type="submit" className="btn btn-primary">Filter</button>
        </div>
      </form>

      {loading ? (
        <div className="loading-spinner">Loading recipes...</div>
      ) : (
        <RecipeList recipes={recipes} />
      )}
    </div>
  );
};

export default BrowseRecipesPage;
