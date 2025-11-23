import React from 'react';
import { Users, Target, Heart, Award } from 'lucide-react';
export function AboutPage() {
  return <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-600 to-orange-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">About FoodFusion</h1>
          <p className="text-xl text-orange-100 max-w-3xl mx-auto">
            We're on a mission to bring people together through the universal
            language of food, while promoting sustainable cooking practices for
            a better tomorrow.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                FoodFusion was founded on the belief that food has the power to
                unite communities, preserve cultural heritage, and create
                positive environmental change.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                We provide a platform where home cooks and professional chefs
                can share their culinary knowledge, discover new recipes, and
                learn sustainable cooking practices that benefit both people and
                the planet.
              </p>
              <p className="text-lg text-gray-700">
                Through our community-driven approach, we're building a global
                network of food enthusiasts committed to celebrating diversity,
                reducing waste, and making cooking accessible to everyone.
              </p>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800" alt="Community cooking" className="rounded-xl shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Our Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mb-4">
                <Users className="text-orange-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Community First
              </h3>
              <p className="text-gray-600">
                We believe in the power of community and creating spaces where
                everyone feels welcome to share and learn.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
                <Target className="text-green-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Sustainability
              </h3>
              <p className="text-gray-600">
                We're committed to promoting eco-friendly cooking practices and
                reducing our environmental impact.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <Heart className="text-blue-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Inclusivity
              </h3>
              <p className="text-gray-600">
                We celebrate culinary diversity and ensure our platform is
                accessible to cooks of all skill levels.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mb-4">
                <Award className="text-purple-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Excellence
              </h3>
              <p className="text-gray-600">
                We strive for quality in everything we do, from our platform
                features to the resources we provide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Meet Our Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                Sarah Johnson
              </h3>
              <p className="text-orange-600 font-medium mb-2">Founder & CEO</p>
              <p className="text-gray-600 text-sm">
                Passionate about sustainable food systems and community building
                through culinary arts.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                Michael Chen
              </h3>
              <p className="text-orange-600 font-medium mb-2">
                Head Chef & Educator
              </p>
              <p className="text-gray-600 text-sm">
                Professional chef with 15 years of experience in international
                cuisine and culinary education.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                Emma Rodriguez
              </h3>
              <p className="text-orange-600 font-medium mb-2">
                Community Manager
              </p>
              <p className="text-gray-600 text-sm">
                Dedicated to fostering connections and creating engaging
                experiences for our community members.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>;
}