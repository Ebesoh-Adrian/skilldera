import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const BasicInfoForm = ({ formData, onFormChange, productType }) => {
  const categoryOptions = {
    'digital-content': [
      { value: 'templates', label: 'Templates & Graphics' },
      { value: 'audio', label: 'Audio Files' },
      { value: 'software', label: 'Software & Tools' },
      { value: 'content-packs', label: 'Content Packs' }
    ],
    'course': [
      { value: 'business', label: 'Business & Marketing' },
      { value: 'technology', label: 'Technology & Programming' },
      { value: 'design', label: 'Design & Creative' },
      { value: 'personal-development', label: 'Personal Development' }
    ],
    'ebook': [
      { value: 'fiction', label: 'Fiction' },
      { value: 'non-fiction', label: 'Non-Fiction' },
      { value: 'educational', label: 'Educational' },
      { value: 'business', label: 'Business & Finance' }
    ],
    'event': [
      { value: 'workshop', label: 'Workshop' },
      { value: 'webinar', label: 'Webinar' },
      { value: 'masterclass', label: 'Masterclass' },
      { value: 'conference', label: 'Conference' }
    ],
    'service': [
      { value: 'consulting', label: 'Consulting' },
      { value: 'coaching', label: 'Coaching' },
      { value: 'design', label: 'Design Services' },
      { value: 'writing', label: 'Writing Services' }
    ],
    'physical': [
      { value: 'clothing', label: 'Clothing & Accessories' },
      { value: 'electronics', label: 'Electronics' },
      { value: 'books', label: 'Books & Media' },
      { value: 'home', label: 'Home & Garden' }
    ]
  };

  const handleInputChange = (field, value) => {
    onFormChange({ ...formData, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Basic Information</h2>
        <p className="text-muted-foreground">Tell us about your product</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-2">
          <Input
            label="Product Title"
            type="text"
            placeholder="Enter a compelling product title"
            value={formData?.title || ''}
            onChange={(e) => handleInputChange('title', e?.target?.value)}
            required
            description="Choose a clear, descriptive title that customers will find appealing"
          />
        </div>

        <div className="lg:col-span-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Product Description</label>
            <textarea
              className="w-full min-h-32 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-vertical"
              placeholder="Describe your product in detail. What makes it valuable? What problems does it solve?"
              value={formData?.description || ''}
              onChange={(e) => handleInputChange('description', e?.target?.value)}
              required
            />
            <p className="text-xs text-muted-foreground">
              Provide a detailed description to help customers understand your product's value
            </p>
          </div>
        </div>

        <Select
          label="Category"
          placeholder="Select a category"
          options={categoryOptions?.[productType] || []}
          value={formData?.category || ''}
          onChange={(value) => handleInputChange('category', value)}
          required
          description="Choose the most relevant category for your product"
        />

        <Input
          label="Price (XAF)"
          type="number"
          placeholder="0"
          value={formData?.price || ''}
          onChange={(e) => handleInputChange('price', e?.target?.value)}
          required
          min="0"
          description="Set your product price in Central African CFA francs"
        />

        <div className="lg:col-span-2">
          <Input
            label="Tags"
            type="text"
            placeholder="e.g., design, template, business (separate with commas)"
            value={formData?.tags || ''}
            onChange={(e) => handleInputChange('tags', e?.target?.value)}
            description="Add relevant tags to help customers find your product"
          />
        </div>

        {productType === 'physical' && (
          <>
            <Input
              label="Weight (kg)"
              type="number"
              placeholder="0.0"
              value={formData?.weight || ''}
              onChange={(e) => handleInputChange('weight', e?.target?.value)}
              min="0"
              step="0.1"
              description="Product weight for shipping calculations"
            />

            <Input
              label="Stock Quantity"
              type="number"
              placeholder="0"
              value={formData?.stock || ''}
              onChange={(e) => handleInputChange('stock', e?.target?.value)}
              min="0"
              description="Available inventory count"
            />
          </>
        )}

        {productType === 'event' && (
          <>
            <Input
              label="Event Date"
              type="datetime-local"
              value={formData?.eventDate || ''}
              onChange={(e) => handleInputChange('eventDate', e?.target?.value)}
              required
              description="When will your event take place?"
            />

            <Input
              label="Duration (hours)"
              type="number"
              placeholder="2"
              value={formData?.duration || ''}
              onChange={(e) => handleInputChange('duration', e?.target?.value)}
              min="0.5"
              step="0.5"
              description="How long will the event last?"
            />
          </>
        )}
      </div>
    </div>
  );
};

export default BasicInfoForm;