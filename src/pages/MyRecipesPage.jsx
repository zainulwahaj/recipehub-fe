import { useState, useEffect } from 'react';
import { apiGet } from '../api/client';
import RecipeList from '../components/RecipeList';
import { Link } from 'react-router-dom';

const MyRecipesPage = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyRecipes = async () => {
      try {
        const data = await apiGet('/recipes', { mine: true });
        setRecipes(data);
      } catch (error) {
        console.error('Failed to fetch my recipes', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyRecipes();
  }, []);

  return (
    <div className="page my-recipes-page">
      <div className="page-header">
        <h1 className="page-title">My Recipes</h1>
        <Link to="/ai/generate" className="btn btn-primary">Generate New</Link>
      </div>

      {loading ? (
        <div className="loading-spinner">Loading...</div>
      ) : (
        <RecipeList recipes={recipes} />
      )}
    </div>
  );
};

export default MyRecipesPage;
