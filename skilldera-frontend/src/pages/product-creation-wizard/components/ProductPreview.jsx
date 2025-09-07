import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProductPreview = ({ formData, productType }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-CM', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0
    })?.format(price || 0);
  };

  const getProductTypeLabel = () => {
    const types = {
      'digital-content': 'Digital Content',
      'course': 'Online Course',
      'ebook': 'E-book',
      'event': 'Event Ticket',
      'service': 'Service',
      'physical': 'Physical Product'
    };
    return types?.[productType] || 'Product';
  };

  const getMainImage = () => {
    if (formData?.images && formData?.images?.length > 0) {
      return formData?.images?.[0]?.url;
    }
    return 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop';
  };

  const getTags = () => {
    if (!formData?.tags) return [];
    return formData?.tags?.split(',')?.map(tag => tag?.trim())?.filter(tag => tag?.length > 0);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Product Preview</h2>
        <p className="text-muted-foreground">Review how your product will appear to customers</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Card Preview */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-foreground">Marketplace Card</h3>
          
          <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="aspect-video bg-muted overflow-hidden">
              <Image
                src={getMainImage()}
                alt={formData?.title || 'Product preview'}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-2">
                    {getProductTypeLabel()}
                  </span>
                  <h4 className="font-semibold text-foreground line-clamp-2">
                    {formData?.title || 'Product Title'}
                  </h4>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                {formData?.description || 'Product description will appear here...'}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="text-xl font-bold text-primary">
                  {formatPrice(formData?.price)}
                </div>
                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                  <Icon name="Star" size={16} color="var(--color-warning)" />
                  <span>4.8 (24)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Preview */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-foreground">Product Details</h3>
          
          <div className="bg-card border border-border rounded-xl p-6 space-y-6">
            {/* Basic Info */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Basic Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Title:</span>
                  <span className="text-foreground">{formData?.title || 'Not set'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="text-foreground">{formData?.category || 'Not set'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Price:</span>
                  <span className="text-foreground">{formatPrice(formData?.price)}</span>
                </div>
              </div>
            </div>

            {/* Tags */}
            {getTags()?.length > 0 && (
              <div>
                <h4 className="font-semibold text-foreground mb-3">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {getTags()?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Course Specific */}
            {productType === 'course' && formData?.modules && (
              <div>
                <h4 className="font-semibold text-foreground mb-3">Course Content</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Modules:</span>
                    <span className="text-foreground">{formData?.modules?.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Lessons:</span>
                    <span className="text-foreground">
                      {formData?.modules?.reduce((total, module) => total + module.lessons?.length, 0)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Event Specific */}
            {productType === 'event' && formData?.eventDate && (
              <div>
                <h4 className="font-semibold text-foreground mb-3">Event Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span className="text-foreground">
                      {new Date(formData.eventDate)?.toLocaleDateString('fr-CM')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="text-foreground">{formData?.duration || 0} hours</span>
                  </div>
                </div>
              </div>
            )}

            {/* Physical Product Specific */}
            {productType === 'physical' && (
              <div>
                <h4 className="font-semibold text-foreground mb-3">Shipping Info</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Weight:</span>
                    <span className="text-foreground">{formData?.weight || 0} kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Stock:</span>
                    <span className="text-foreground">{formData?.stock || 0} units</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping:</span>
                    <span className="text-foreground">
                      {formData?.freeShipping ? 'Free' : formatPrice(formData?.shippingCost)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Media Count */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Media</h4>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Image" size={16} color="currentColor" />
                <span>{(formData?.images || [])?.length} files uploaded</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* SEO Preview */}
      {formData?.seoTitle && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">SEO Preview</h3>
          
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="space-y-2">
              <div className="text-blue-600 text-lg hover:underline cursor-pointer">
                {formData?.seoTitle}
              </div>
              <div className="text-green-700 text-sm">
                skilldera.com/product/{formData?.urlSlug || 'product-slug'}
              </div>
              <div className="text-muted-foreground text-sm">
                {formData?.metaDescription || 'Meta description will appear here...'}
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Action Buttons Preview */}
      <div className="bg-muted rounded-xl p-6">
        <h4 className="font-semibold text-foreground mb-4">Customer Actions</h4>
        <div className="flex flex-wrap gap-3">
          <Button variant="default" iconName="ShoppingCart" iconPosition="left">
            Add to Cart - {formatPrice(formData?.price)}
          </Button>
          <Button variant="outline" iconName="Heart" iconPosition="left">
            Add to Wishlist
          </Button>
          <Button variant="ghost" iconName="Share2" iconPosition="left">
            Share
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductPreview;