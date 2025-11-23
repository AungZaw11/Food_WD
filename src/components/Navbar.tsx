import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChefHat } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const {
    isAuthenticated,
    logout,
    user
  } = useAuth();
  const navLinks = [{
    path: '/',
    label: 'Home'
  }, {
    path: '/about',
    label: 'About Us'
  }, {
    path: '/recipes',
    label: 'Recipes'
  }, {
    path: '/community',
    label: 'Community'
  }, {
    path: '/culinary-resources',
    label: 'Culinary Resources'
  }, {
    path: '/educational-resources',
    label: 'Educational'
  }, {
    path: '/contact',
    label: 'Contact'
  }];
  const isActive = (path: string) => location.pathname === path;
  return <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <ChefHat className="text-orange-600" size={32} />
            <span className="text-2xl font-bold text-gray-900">FoodFusion</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map(link => <Link key={link.path} to={link.path} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive(link.path) ? 'bg-orange-100 text-orange-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                {link.label}
              </Link>)}
          </div>

          <div className="hidden md:flex items-center space-x-3">
            {isAuthenticated ? <>
                <span className="text-sm text-gray-700">
                  Hi, {user?.firstName}
                </span>
                <button onClick={logout} className="px-4 py-2 text-sm font-medium text-orange-600 hover:bg-orange-50 rounded-lg transition-colors">
                  Logout
                </button>
              </> : <>
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                  Login
                </Link>
                <Link to="/register" className="px-4 py-2 text-sm font-medium bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                  Sign Up
                </Link>
              </>}
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-700 hover:text-gray-900">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map(link => <Link key={link.path} to={link.path} onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-base font-medium ${isActive(link.path) ? 'bg-orange-100 text-orange-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                {link.label}
              </Link>)}
            <div className="pt-3 border-t border-gray-200 space-y-2">
              {isAuthenticated ? <>
                  <p className="px-3 text-sm text-gray-700">
                    Hi, {user?.firstName}
                  </p>
                  <button onClick={() => {
              logout();
              setIsOpen(false);
            }} className="block w-full text-left px-3 py-2 rounded-lg text-base font-medium text-orange-600 hover:bg-orange-50">
                    Logout
                  </button>
                </> : <>
                  <Link to="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 hover:bg-gray-100">
                    Login
                  </Link>
                  <Link to="/register" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg text-base font-medium bg-orange-600 text-white hover:bg-orange-700">
                    Sign Up
                  </Link>
                </>}
            </div>
          </div>
        </div>}
    </nav>;
}