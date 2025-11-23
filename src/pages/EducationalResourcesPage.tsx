import React from 'react';
import { Download, FileText, Video, Leaf } from 'lucide-react';
export function EducationalResourcesPage() {
  const resources = [{
    id: 1,
    title: 'Renewable Energy in the Kitchen',
    description: 'Learn how to reduce energy consumption while cooking',
    type: 'PDF',
    icon: FileText,
    category: 'Sustainability'
  }, {
    id: 2,
    title: 'Solar Cooking Techniques',
    description: 'Harness the power of the sun for eco-friendly cooking',
    type: 'Video',
    icon: Video,
    category: 'Renewable Energy'
  }, {
    id: 3,
    title: 'Composting Food Waste Guide',
    description: 'Turn kitchen scraps into nutrient-rich compost',
    type: 'PDF',
    icon: FileText,
    category: 'Sustainability'
  }, {
    id: 4,
    title: 'Energy-Efficient Appliances',
    description: 'Video guide to choosing and using efficient kitchen equipment',
    type: 'Video',
    icon: Video,
    category: 'Renewable Energy'
  }];
  const handleDownload = (title: string) => {
    alert(`Opening: ${title}\n\nNote: This is a demo. In production, this would open/download the actual resource.`);
  };
  return <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Educational Resources
          </h1>
          <p className="text-xl text-gray-600">
            Learn about sustainable cooking and renewable energy practices
          </p>
        </div>

        {/* Featured Video Section */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-12">
          <div className="relative h-96 bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
            <div className="text-center text-white p-8">
              <Video size={64} className="mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">
                Featured: Sustainable Kitchen Practices
              </h2>
              <p className="text-xl text-green-100 mb-6">
                Discover how to create an eco-friendly kitchen that reduces
                waste and energy consumption
              </p>
              <button onClick={() => handleDownload('Sustainable Kitchen Practices Video')} className="px-8 py-3 bg-white text-green-600 rounded-lg font-medium hover:bg-green-50 transition-colors">
                Watch Now
              </button>
            </div>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Available Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resources.map(resource => {
            const Icon = resource.icon;
            return <div key={resource.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Icon className="text-green-600" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-900">
                          {resource.title}
                        </h3>
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full whitespace-nowrap ml-2">
                          {resource.type}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">
                        {resource.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-green-600 font-medium">
                          {resource.category}
                        </span>
                        <button onClick={() => handleDownload(resource.title)} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                          <Download size={16} />
                          <span className="text-sm font-medium">
                            {resource.type === 'Video' ? 'Watch' : 'Download'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>;
          })}
          </div>
        </div>

        {/* Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="flex items-center gap-3 mb-4">
              <Leaf className="text-green-600" size={32} />
              <h3 className="text-2xl font-bold text-gray-900">
                Why Sustainability Matters
              </h3>
            </div>
            <p className="text-gray-600 mb-4">
              The food industry accounts for a significant portion of global
              energy consumption and greenhouse gas emissions. By adopting
              sustainable cooking practices, we can:
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">•</span>
                <span>Reduce energy consumption and lower utility bills</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">•</span>
                <span>Minimize food waste and environmental impact</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">•</span>
                <span>Support renewable energy initiatives</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">•</span>
                <span>Create healthier cooking environments</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl shadow-md p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Get Involved</h3>
            <p className="text-green-100 mb-6">
              Join our community workshops and webinars to learn more about
              sustainable cooking practices and renewable energy solutions for
              your kitchen.
            </p>
            <button onClick={() => window.location.href = '/contact'} className="w-full px-6 py-3 bg-white text-green-600 rounded-lg font-medium hover:bg-green-50 transition-colors">
              Contact Us to Learn More
            </button>
          </div>
        </div>
      </div>
    </div>;
}