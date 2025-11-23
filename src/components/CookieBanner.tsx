import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const accepted = localStorage.getItem('foodfusion_cookies_accepted');
    if (!accepted) {
      setIsVisible(true);
    }
  }, []);
  const acceptCookies = () => {
    localStorage.setItem('foodfusion_cookies_accepted', 'true');
    setIsVisible(false);
  };
  if (!isVisible) return null;
  return <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm">
            We use cookies to enhance your experience. By continuing to visit
            this site you agree to our use of cookies.{' '}
            <Link to="/cookie-policy" className="underline hover:text-orange-400">
              Learn more
            </Link>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={acceptCookies} className="px-6 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg font-medium transition-colors">
            Accept
          </button>
          <button onClick={() => setIsVisible(false)} className="text-gray-400 hover:text-white transition-colors" aria-label="Close banner">
            <X size={20} />
          </button>
        </div>
      </div>
    </div>;
}