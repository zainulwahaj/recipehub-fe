import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiGet, apiPut } from '../api/client';
import RecipeForm from '../components/RecipeForm';

const EditRecipePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const data = await apiGet(`/recipes/${id}`);
        setRecipe(data);
      } catch (error) {
        alert('Failed to load recipe');
        navigate('/my-recipes');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id, navigate]);

  const handleSubmit = async (data) => {
    try {
      await apiPut(`/recipes/${id}`, data);
      navigate(`/recipes/${id}`);
    } catch (error) {
      alert('Failed to update recipe: ' + error.message);
    }
  };

  if (loading) return <div className="loading-spinner">Loading...</div>;

  return (
    <div className="page edit-recipe-page" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 className="page-title mb-4">Edit Recipe</h1>
      <RecipeForm initialData={recipe} onSubmit={handleSubmit} buttonText="Update Recipe" />
    </div>
  );
};

export default EditRecipePage;
