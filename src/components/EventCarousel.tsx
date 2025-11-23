import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
const events = [{
  id: 1,
  title: 'Summer Cooking Workshop',
  date: 'June 15, 2024',
  image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800',
  description: 'Learn seasonal cooking techniques with fresh summer produce'
}, {
  id: 2,
  title: 'Sustainable Kitchen Practices',
  date: 'July 20, 2024',
  image: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800',
  description: 'Discover eco-friendly cooking methods and reduce food waste'
}, {
  id: 3,
  title: 'International Cuisine Night',
  date: 'August 10, 2024',
  image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
  description: 'Explore flavors from around the world in this special event'
}];
export function EventCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const nextSlide = () => {
    setCurrentIndex(prev => (prev + 1) % events.length);
  };
  const prevSlide = () => {
    setCurrentIndex(prev => (prev - 1 + events.length) % events.length);
  };
  return <div className="relative bg-white rounded-xl shadow-md overflow-hidden">
      <div className="relative h-80">
        <img src={events[currentIndex].image} alt={events[currentIndex].title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <p className="text-sm font-medium mb-2">
            {events[currentIndex].date}
          </p>
          <h3 className="text-2xl font-bold mb-2">
            {events[currentIndex].title}
          </h3>
          <p className="text-sm">{events[currentIndex].description}</p>
        </div>
      </div>

      <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors" aria-label="Previous event">
        <ChevronLeft size={24} className="text-gray-900" />
      </button>

      <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors" aria-label="Next event">
        <ChevronRight size={24} className="text-gray-900" />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {events.map((_, index) => <button key={index} onClick={() => setCurrentIndex(index)} className={`w-2 h-2 rounded-full transition-all ${index === currentIndex ? 'bg-white w-6' : 'bg-white/50'}`} aria-label={`Go to slide ${index + 1}`} />)}
      </div>
    </div>;
}