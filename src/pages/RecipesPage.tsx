import React, { useMemo, useState } from 'react';
import { RecipeCard } from '../components/RecipeCard';
import { RecipeFilter } from '../components/RecipeFilter';
import { getRecipes } from '../utils/storage';
export function RecipesPage() {
  const [cuisine, setCuisine] = useState('');
  const [diet, setDiet] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const recipes = getRecipes();
  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const matchesCuisine = !cuisine || recipe.cuisine === cuisine;
      const matchesDiet = !diet || recipe.diet === diet;
      const matchesDifficulty = !difficulty || recipe.difficulty === difficulty;
      return matchesCuisine && matchesDiet && matchesDifficulty;
    });
  }, [recipes, cuisine, diet, difficulty]);
  return <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Recipe Collection
          </h1>
          <p className="text-xl text-gray-600">
            Explore our curated collection of delicious recipes from around the
            world
          </p>
        </div>

        <RecipeFilter cuisine={cuisine} diet={diet} difficulty={difficulty} onCuisineChange={setCuisine} onDietChange={setDiet} onDifficultyChange={setDifficulty} />

        {filteredRecipes.length === 0 ? <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              No recipes found matching your filters.
            </p>
            <p className="text-gray-500 mt-2">
              Try adjusting your search criteria.
            </p>
          </div> : <>
            <div className="mb-6">
              <p className="text-gray-600">
                Showing {filteredRecipes.length}{' '}
                {filteredRecipes.length === 1 ? 'recipe' : 'recipes'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredRecipes.map(recipe => <RecipeCard key={recipe.id} recipe={recipe} />)}
            </div>
          </>}
      </div>
    </div>;
}