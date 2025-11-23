import React, { useState } from 'react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { RecipeCard } from '../components/RecipeCard';
import { useAuth } from '../context/AuthContext';
import { saveCommunityRecipe, saveRecipe, getCommunityRecipes, getRecipes } from '../utils/storage';
import { useNavigate } from 'react-router-dom';
export function CommunityPage() {
  const {
    isAuthenticated,
    user
  } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [diet, setDiet] = useState('');
  const [comments, setComments] = useState('');
  const [success, setSuccess] = useState('');
  const communityRecipes = getCommunityRecipes();
  const allRecipes = getRecipes();
  const userSubmittedRecipes = allRecipes.filter(recipe => communityRecipes.some(cr => cr.recipeId === recipe.id));
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    const newRecipe = {
      id: Date.now().toString(),
      title,
      category,
      difficulty,
      description,
      image: image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',
      createdBy: user!.id,
      cuisine,
      diet
    };
    saveRecipe(newRecipe);
    const communityEntry = {
      id: Date.now().toString(),
      recipeId: newRecipe.id,
      submittedBy: user!.id,
      comments,
      submittedAt: new Date().toISOString()
    };
    saveCommunityRecipe(communityEntry);
    setSuccess('Recipe submitted successfully!');
    setTitle('');
    setCategory('');
    setDifficulty('Easy');
    setDescription('');
    setImage('');
    setCuisine('');
    setDiet('');
    setComments('');
    setTimeout(() => setSuccess(''), 3000);
  };
  return <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Community Cookbook
          </h1>
          <p className="text-xl text-gray-600">
            Share your favorite recipes with the FoodFusion community
          </p>
        </div>

        {/* Submission Form */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Submit Your Recipe
          </h2>

          {!isAuthenticated ? <div className="text-center py-8">
              <p className="text-gray-600 mb-4">
                Please login to submit recipes
              </p>
              <Button onClick={() => navigate('/login')}>Login</Button>
            </div> : <form onSubmit={handleSubmit} className="space-y-6">
              {success && <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
                  {success}
                </div>}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Recipe Title" value={title} onChange={setTitle} required placeholder="e.g., Grandma's Apple Pie" />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select value={category} onChange={e => setCategory(e.target.value)} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                    <option value="">Select category</option>
                    <option value="Breakfast">Breakfast</option>
                    <option value="Main Course">Main Course</option>
                    <option value="Dessert">Dessert</option>
                    <option value="Appetizer">Appetizer</option>
                    <option value="Snack">Snack</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Difficulty <span className="text-red-500">*</span>
                  </label>
                  <select value={difficulty} onChange={e => setDifficulty(e.target.value as 'Easy' | 'Medium' | 'Hard')} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                <Input label="Cuisine" value={cuisine} onChange={setCuisine} placeholder="e.g., Italian, Mexican" />

                <Input label="Diet Type" value={diet} onChange={setDiet} placeholder="e.g., Vegetarian, Vegan" />

                <Input label="Image URL" value={image} onChange={setImage} placeholder="https://example.com/image.jpg (optional)" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} required rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent" placeholder="Describe your recipe..." />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Notes
                </label>
                <textarea value={comments} onChange={e => setComments(e.target.value)} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent" placeholder="Any tips or variations..." />
              </div>

              <Button type="submit" fullWidth>
                Submit Recipe
              </Button>
            </form>}
        </div>

        {/* Community Recipes */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Community Recipes
          </h2>

          {userSubmittedRecipes.length === 0 ? <div className="text-center py-12 bg-white rounded-xl">
              <p className="text-xl text-gray-600">No community recipes yet.</p>
              <p className="text-gray-500 mt-2">
                Be the first to share your recipe!
              </p>
            </div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {userSubmittedRecipes.map(recipe => <RecipeCard key={recipe.id} recipe={recipe} />)}
            </div>}
        </div>
      </div>
    </div>;
}