import React from 'react';
import { Download, FileText, Image } from 'lucide-react';
export function CulinaryResourcesPage() {
  const resources = [{
    id: 1,
    title: 'Essential Cooking Techniques Guide',
    description: 'Master fundamental cooking methods with this comprehensive guide',
    type: 'PDF',
    icon: FileText,
    size: '2.5 MB'
  }, {
    id: 2,
    title: 'Seasonal Ingredient Chart',
    description: 'Know when to buy the freshest produce throughout the year',
    type: 'PDF',
    icon: FileText,
    size: '1.8 MB'
  }, {
    id: 3,
    title: 'Kitchen Safety Poster',
    description: 'Visual guide to maintaining a safe cooking environment',
    type: 'Image',
    icon: Image,
    size: '3.2 MB'
  }, {
    id: 4,
    title: 'Knife Skills Handbook',
    description: 'Learn proper cutting techniques for various ingredients',
    type: 'PDF',
    icon: FileText,
    size: '4.1 MB'
  }, {
    id: 5,
    title: 'Spice Pairing Guide',
    description: 'Discover which spices work best with different dishes',
    type: 'PDF',
    icon: FileText,
    size: '1.5 MB'
  }, {
    id: 6,
    title: 'Food Storage Infographic',
    description: 'Maximize freshness with proper food storage techniques',
    type: 'Image',
    icon: Image,
    size: '2.0 MB'
  }];
  const handleDownload = (title: string) => {
    alert(`Downloading: ${title}\n\nNote: This is a demo. In production, this would download the actual file.`);
  };
  return <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Culinary Resources
          </h1>
          <p className="text-xl text-gray-600">
            Download helpful guides, charts, and resources to enhance your
            cooking skills
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map(resource => {
          const Icon = resource.icon;
          return <div key={resource.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Icon className="text-orange-600" size={24} />
                  </div>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                    {resource.type}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {resource.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {resource.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{resource.size}</span>
                  <button onClick={() => handleDownload(resource.title)} className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                    <Download size={16} />
                    <span className="text-sm font-medium">Download</span>
                  </button>
                </div>
              </div>;
        })}
        </div>

        <div className="mt-12 bg-gradient-to-r from-orange-600 to-orange-700 rounded-xl shadow-md p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Need More Resources?</h2>
          <p className="text-xl text-orange-100 mb-6">
            Contact us to request specific guides or materials for your culinary
            journey
          </p>
          <button onClick={() => window.location.href = '/contact'} className="px-8 py-3 bg-white text-orange-600 rounded-lg font-medium hover:bg-orange-50 transition-colors">
            Contact Us
          </button>
        </div>
      </div>
    </div>;
}