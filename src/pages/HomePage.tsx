import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, Users, BookOpen, Leaf } from 'lucide-react';
import { SignupModal } from '../components/SignupModal';
import { EventCarousel } from '../components/EventCarousel';
import { RecipeCard } from '../components/RecipeCard';
import { Button } from '../components/Button';
import { getRecipes } from '../utils/storage';
export function HomePage() {
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const recipes = getRecipes().slice(0, 3);
  return <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Welcome to <span className="text-orange-600">FoodFusion</span>
            </h1>
            <p className="text-xl text-gray-700 mb-8">
              Bringing communities together through the love of food and
              sustainable cooking practices. Share recipes, learn new
              techniques, and join a global community of food enthusiasts.
            </p>
            <Button onClick={() => setIsSignupOpen(true)} className="text-lg px-8 py-4">
              Join Us Today
            </Button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Mission
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              FoodFusion is dedicated to promoting sustainable cooking
              practices, celebrating cultural diversity through food, and
              building a supportive community of passionate home cooks and
              professional chefs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <ChefHat className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Share Recipes
              </h3>
              <p className="text-gray-600">
                Contribute your favorite recipes and discover new ones from
                around the world
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <Leaf className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Sustainable Cooking
              </h3>
              <p className="text-gray-600">
                Learn eco-friendly cooking methods and reduce your environmental
                impact
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Users className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Join Community
              </h3>
              <p className="text-gray-600">
                Connect with fellow food lovers and share your culinary journey
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                <BookOpen className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Learn & Grow
              </h3>
              <p className="text-gray-600">
                Access educational resources and improve your cooking skills
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Featured Recipes
            </h2>
            <Link to="/recipes" className="text-orange-600 hover:text-orange-700 font-medium">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map(recipe => <RecipeCard key={recipe.id} recipe={recipe} />)}
          </div>
        </div>
      </section>

      {/* Events Carousel */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Upcoming Events
          </h2>
          <EventCarousel />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Start Your Culinary Journey?
          </h2>
          <p className="text-xl mb-8 text-orange-100">
            Join thousands of food enthusiasts sharing recipes and cooking tips
          </p>
          <Button onClick={() => setIsSignupOpen(true)} variant="outline" className="bg-white text-orange-600 hover:bg-orange-50 border-white text-lg px-8 py-4">
            Sign Up Now
          </Button>
        </div>
      </section>

      <SignupModal isOpen={isSignupOpen} onClose={() => setIsSignupOpen(false)} />
    </div>;
}