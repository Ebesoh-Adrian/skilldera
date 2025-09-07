import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AdvancedSettings = ({ formData, onFormChange, productType }) => {
  const handleInputChange = (field, value) => {
    onFormChange({ ...formData, [field]: value });
  };

  const affiliateCommissionOptions = [
    { value: '5', label: '5% Commission' },
    { value: '10', label: '10% Commission' },
    { value: '15', label: '15% Commission' },
    { value: '20', label: '20% Commission' },
    { value: '25', label: '25% Commission' }
  ];

  const contentProtectionOptions = [
    { value: 'basic', label: 'Basic Protection' },
    { value: 'advanced', label: 'Advanced Protection' },
    { value: 'premium', label: 'Premium Protection' }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Advanced Settings</h2>
        <p className="text-muted-foreground">Configure additional options for your product</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* SEO Settings */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
            SEO Optimization
          </h3>
          
          <Input
            label="SEO Title"
            type="text"
            placeholder="Optimized title for search engines"
            value={formData?.seoTitle || ''}
            onChange={(e) => handleInputChange('seoTitle', e?.target?.value)}
            description="Recommended: 50-60 characters"
          />

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Meta Description</label>
            <textarea
              className="w-full min-h-24 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-vertical"
              placeholder="Brief description for search engine results"
              value={formData?.metaDescription || ''}
              onChange={(e) => handleInputChange('metaDescription', e?.target?.value)}
              maxLength={160}
            />
            <p className="text-xs text-muted-foreground">
              {(formData?.metaDescription || '')?.length}/160 characters
            </p>
          </div>

          <Input
            label="URL Slug"
            type="text"
            placeholder="product-url-slug"
            value={formData?.urlSlug || ''}
            onChange={(e) => handleInputChange('urlSlug', e?.target?.value)}
            description="Custom URL for your product page"
          />
        </div>

        {/* Marketing Settings */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
            Marketing & Sales
          </h3>

          <Checkbox
            label="Enable Affiliate Program"
            checked={formData?.enableAffiliate || false}
            onChange={(e) => handleInputChange('enableAffiliate', e?.target?.checked)}
            description="Allow others to promote your product for commission"
          />

          {formData?.enableAffiliate && (
            <Select
              label="Affiliate Commission"
              placeholder="Select commission rate"
              options={affiliateCommissionOptions}
              value={formData?.affiliateCommission || ''}
              onChange={(value) => handleInputChange('affiliateCommission', value)}
              description="Percentage of sales paid to affiliates"
            />
          )}

          <Input
            label="Discount Code"
            type="text"
            placeholder="LAUNCH20"
            value={formData?.discountCode || ''}
            onChange={(e) => handleInputChange('discountCode', e?.target?.value)}
            description="Optional promotional code for customers"
          />

          <Input
            label="Discount Percentage"
            type="number"
            placeholder="20"
            value={formData?.discountPercentage || ''}
            onChange={(e) => handleInputChange('discountPercentage', e?.target?.value)}
            min="0"
            max="100"
            description="Discount amount for the promotional code"
          />
        </div>
      </div>
      {/* Content Protection (for digital products) */}
      {['digital-content', 'course', 'ebook']?.includes(productType) && (
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
            Content Protection
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Select
              label="Protection Level"
              placeholder="Select protection level"
              options={contentProtectionOptions}
              value={formData?.contentProtection || ''}
              onChange={(value) => handleInputChange('contentProtection', value)}
              description="Choose the level of content protection"
            />

            <div className="space-y-4">
              <Checkbox
                label="Prevent Screenshots"
                checked={formData?.preventScreenshots || false}
                onChange={(e) => handleInputChange('preventScreenshots', e?.target?.checked)}
                description="Block screenshot attempts on protected content"
              />

              <Checkbox
                label="Watermark Content"
                checked={formData?.watermarkContent || false}
                onChange={(e) => handleInputChange('watermarkContent', e?.target?.checked)}
                description="Add watermarks to downloadable content"
              />

              <Checkbox
                label="Limit Downloads"
                checked={formData?.limitDownloads || false}
                onChange={(e) => handleInputChange('limitDownloads', e?.target?.checked)}
                description="Restrict number of download attempts"
              />
            </div>
          </div>

          {formData?.limitDownloads && (
            <Input
              label="Maximum Downloads"
              type="number"
              placeholder="3"
              value={formData?.maxDownloads || ''}
              onChange={(e) => handleInputChange('maxDownloads', e?.target?.value)}
              min="1"
              description="Maximum number of downloads per purchase"
            />
          )}
        </div>
      )}
      {/* Shipping Settings (for physical products) */}
      {productType === 'physical' && (
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
            Shipping Configuration
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Input
              label="Shipping Cost (XAF)"
              type="number"
              placeholder="2500"
              value={formData?.shippingCost || ''}
              onChange={(e) => handleInputChange('shippingCost', e?.target?.value)}
              min="0"
              description="Standard shipping cost within Cameroon"
            />

            <Input
              label="Processing Time (days)"
              type="number"
              placeholder="2"
              value={formData?.processingTime || ''}
              onChange={(e) => handleInputChange('processingTime', e?.target?.value)}
              min="1"
              description="Time needed to prepare order for shipping"
            />

            <div className="lg:col-span-2">
              <Checkbox
                label="Free Shipping"
                checked={formData?.freeShipping || false}
                onChange={(e) => handleInputChange('freeShipping', e?.target?.checked)}
                description="Offer free shipping for this product"
              />
            </div>

            {formData?.freeShipping && (
              <Input
                label="Minimum Order Value (XAF)"
                type="number"
                placeholder="25000"
                value={formData?.freeShippingMinimum || ''}
                onChange={(e) => handleInputChange('freeShippingMinimum', e?.target?.value)}
                min="0"
                description="Minimum order value for free shipping"
              />
            )}
          </div>
        </div>
      )}
      {/* Additional Settings */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
          Additional Options
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Checkbox
              label="Featured Product"
              checked={formData?.featured || false}
              onChange={(e) => handleInputChange('featured', e?.target?.checked)}
              description="Highlight this product in marketplace"
            />

            <Checkbox
              label="Allow Reviews"
              checked={formData?.allowReviews !== false}
              onChange={(e) => handleInputChange('allowReviews', e?.target?.checked)}
              description="Enable customer reviews and ratings"
            />

            <Checkbox
              label="Email Notifications"
              checked={formData?.emailNotifications !== false}
              onChange={(e) => handleInputChange('emailNotifications', e?.target?.checked)}
              description="Receive email alerts for new orders"
            />
          </div>

          <div className="space-y-4">
            <Input
              label="Support Email"
              type="email"
              placeholder="support@yourstore.com"
              value={formData?.supportEmail || ''}
              onChange={(e) => handleInputChange('supportEmail', e?.target?.value)}
              description="Customer support contact email"
            />

            <Input
              label="Return Policy (days)"
              type="number"
              placeholder="30"
              value={formData?.returnPolicy || ''}
              onChange={(e) => handleInputChange('returnPolicy', e?.target?.value)}
              min="0"
              description="Number of days for returns/refunds"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedSettings;