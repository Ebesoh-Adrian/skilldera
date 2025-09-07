import React from 'react';
import Icon from '../../../components/AppIcon';

const ProductTypeSelector = ({ selectedType, onTypeSelect }) => {
  const productTypes = [
    {
      id: 'digital-content',
      title: 'Digital Content',
      description: 'Sell digital downloads like templates, graphics, and content packs',
      icon: 'Download',
      examples: 'Templates, Graphics, Audio Files',
      color: 'bg-blue-50 border-blue-200 hover:bg-blue-100'
    },
    {
      id: 'course',
      title: 'Online Course',
      description: 'Create comprehensive educational courses with videos and materials',
      icon: 'GraduationCap',
      examples: 'Video Courses, Tutorials, Workshops',
      color: 'bg-green-50 border-green-200 hover:bg-green-100'
    },
    {
      id: 'ebook',
      title: 'E-book',
      description: 'Publish and sell digital books and written content',
      icon: 'BookOpen',
      examples: 'PDF Books, Guides, Manuals',
      color: 'bg-purple-50 border-purple-200 hover:bg-purple-100'
    },
    {
      id: 'event',
      title: 'Event Tickets',
      description: 'Sell tickets for workshops, masterclasses, and live events',
      icon: 'Calendar',
      examples: 'Workshops, Webinars, Masterclasses',
      color: 'bg-orange-50 border-orange-200 hover:bg-orange-100'
    },
    {
      id: 'service',
      title: 'Services',
      description: 'Offer consulting, coaching, and professional services',
      icon: 'Users',
      examples: 'Coaching, Consulting, Design Services',
      color: 'bg-indigo-50 border-indigo-200 hover:bg-indigo-100'
    },
    {
      id: 'physical',
      title: 'Physical Products',
      description: 'Sell tangible goods that require shipping',
      icon: 'Package',
      examples: 'Clothing, Electronics, Books',
      color: 'bg-red-50 border-red-200 hover:bg-red-100'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">Choose Product Type</h2>
        <p className="text-muted-foreground">Select the type of product you want to create</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {productTypes?.map((type) => (
          <button
            key={type?.id}
            onClick={() => onTypeSelect(type?.id)}
            className={`p-6 rounded-xl border-2 text-left transition-all duration-200 ${
              selectedType === type?.id 
                ? 'border-primary bg-primary/5 shadow-lg' 
                : `${type?.color} border-2`
            }`}
          >
            <div className="flex items-start space-x-4">
              <div className={`p-3 rounded-lg ${
                selectedType === type?.id ? 'bg-primary text-white' : 'bg-white'
              }`}>
                <Icon name={type?.icon} size={24} color="currentColor" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">{type?.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{type?.description}</p>
                <p className="text-xs text-muted-foreground italic">{type?.examples}</p>
              </div>
            </div>
            {selectedType === type?.id && (
              <div className="mt-4 flex items-center text-primary">
                <Icon name="Check" size={16} color="currentColor" />
                <span className="ml-2 text-sm font-medium">Selected</span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductTypeSelector;