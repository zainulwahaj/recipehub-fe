import { useNavigate } from 'react-router-dom';
import { apiPost } from '../api/client';
import RecipeForm from '../components/RecipeForm';

const CreateRecipePage = () => {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await apiPost('/recipes', data);
      navigate('/my-recipes');
    } catch (error) {
      alert('Failed to create recipe: ' + error.message);
    }
  };

  return (
    <div className="page create-recipe-page" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 className="page-title mb-4">Create New Recipe</h1>
      <RecipeForm onSubmit={handleSubmit} buttonText="Create Recipe" />
    </div>
  );
};

export default CreateRecipePage;
