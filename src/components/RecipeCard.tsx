import React from 'react';
import { Recipe } from '../types';
import { Clock, ChefHat } from 'lucide-react';
interface RecipeCardProps {
  recipe: Recipe;
}
export function RecipeCard({
  recipe
}: RecipeCardProps) {
  const difficultyColors = {
    Easy: 'bg-green-100 text-green-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Hard: 'bg-red-100 text-red-800'
  };
  return <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
        <div className="absolute top-3 right-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyColors[recipe.difficulty]}`}>
            {recipe.difficulty}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{recipe.title}</h3>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <ChefHat size={16} />
            <span>{recipe.category}</span>
          </div>
          {recipe.cuisine && <div className="flex items-center gap-1">
              <Clock size={16} />
              <span>{recipe.cuisine}</span>
            </div>}
        </div>

        <p className="text-gray-600 text-sm line-clamp-2">
          {recipe.description}
        </p>

        {recipe.diet && <div className="mt-3">
            <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
              {recipe.diet}
            </span>
          </div>}
      </div>
    </div>;
}