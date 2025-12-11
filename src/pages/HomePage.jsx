import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { apiGet } from '../api/client';
import RecipeList from '../components/RecipeList';

const HomePage = () => {
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const data = await apiGet('/recipes', { limit: 6 });
        setFeaturedRecipes(data);
      } catch (error) {
        console.error('Failed to fetch recipes', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  return (
    <div className="page home-page">
      <section className="hero text-center" style={{padding: '4rem 0'}}>
        <h1 className="page-title mb-4" style={{fontSize: '3.5rem'}}>Welcome to RecipeHub AI</h1>
        <p className="text-muted mb-4" style={{ maxWidth: '700px', margin: '0 auto 2.5rem', fontSize: '1.1rem' }}>
          Generate unique recipes with AI based on your ingredients, or explore a curated collection from our community of chefs.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/ai/generate" className="btn btn-primary" style={{padding: '0.8rem 2rem', fontSize: '1.1rem'}}>Try AI Chef</Link>
          <Link to="/recipes" className="btn btn-outline" style={{padding: '0.8rem 2rem', fontSize: '1.1rem'}}>Browse Collection</Link>
        </div>
      </section>

      <section className="featured-recipes mt-4">
        <div className="flex justify-between items-center mb-4">
          <h2>Featured Recipes</h2>
          <Link to="/recipes" className="btn btn-outline">View All</Link>
        </div>
        
        {loading ? (
          <div className="loading-spinner">Loading...</div>
        ) : (
          <RecipeList recipes={featuredRecipes} />
        )}
      </section>
    </div>
  );
};

export default HomePage;
