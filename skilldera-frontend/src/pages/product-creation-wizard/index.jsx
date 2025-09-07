import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CreatorSidebar from '../../components/ui/CreatorSidebar';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import ProductTypeSelector from './components/ProductTypeSelector';
import WizardProgress from './components/WizardProgress';
import BasicInfoForm from './components/BasicInfoForm';
import MediaUpload from './components/MediaUpload';
import CourseBuilder from './components/CourseBuilder';
import AdvancedSettings from './components/AdvancedSettings';
import ProductPreview from './components/ProductPreview';

const ProductCreationWizard = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [productType, setProductType] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const stepTitles = [
    'Type',
    'Info',
    'Media',
    'Content',
    'Advanced',
    'Preview'
  ];

  const totalSteps = stepTitles?.length;

  // Load saved draft from localStorage
  useEffect(() => {
    const savedDraft = localStorage.getItem('skilldera-product-draft');
    if (savedDraft) {
      try {
        const draft = JSON.parse(savedDraft);
        setFormData(draft?.formData || {});
        setProductType(draft?.productType || '');
        setCurrentStep(draft?.currentStep || 1);
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, []);

  // Save draft to localStorage
  const saveDraft = () => {
    const draft = {
      formData,
      productType,
      currentStep,
      lastSaved: new Date()?.toISOString()
    };
    localStorage.setItem('skilldera-product-draft', JSON.stringify(draft));
  };

  const handleFormChange = (newData) => {
    setFormData(newData);
  };

  const handleTypeSelect = (type) => {
    setProductType(type);
    setFormData({ ...formData, productType: type });
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return productType !== '';
      case 2:
        return formData?.title && formData?.description && formData?.price && formData?.category;
      case 3:
        return true; // Media is optional
      case 4:
        if (productType === 'course') {
          return formData?.modules && formData?.modules?.length > 0;
        }
        return true;
      case 5:
        return true; // Advanced settings are optional
      case 6:
        return true; // Preview step
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateCurrentStep() && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      saveDraft();
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePublish = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Clear draft
    localStorage.removeItem('skilldera-product-draft');
    
    // Navigate to creator dashboard
    navigate('/creator-dashboard');
    
    setIsLoading(false);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <ProductTypeSelector
            selectedType={productType}
            onTypeSelect={handleTypeSelect}
          />
        );
      case 2:
        return (
          <BasicInfoForm
            formData={formData}
            onFormChange={handleFormChange}
            productType={productType}
          />
        );
      case 3:
        return (
          <MediaUpload
            formData={formData}
            onFormChange={handleFormChange}
            productType={productType}
          />
        );
      case 4:
        if (productType === 'course') {
          return (
            <CourseBuilder
              formData={formData}
              onFormChange={handleFormChange}
            />
          );
        }
        return (
          <div className="text-center py-12">
            <Icon name="CheckCircle" size={48} color="var(--color-success)" className="mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Content Setup Complete</h3>
            <p className="text-muted-foreground">No additional content configuration needed for this product type.</p>
          </div>
        );
      case 5:
        return (
          <AdvancedSettings
            formData={formData}
            onFormChange={handleFormChange}
            productType={productType}
          />
        );
      case 6:
        return (
          <ProductPreview
            formData={formData}
            productType={productType}
          />
        );
      default:
        return null;
    }
  };

  const getStepTitle = () => {
    const titles = {
      1: 'Select Product Type',
      2: 'Basic Information',
      3: 'Upload Media',
      4: productType === 'course' ? 'Build Course Curriculum' : 'Content Configuration',
      5: 'Advanced Settings',
      6: 'Review & Publish'
    };
    return titles?.[currentStep] || 'Product Creation';
  };

  return (
    <div className="min-h-screen bg-background">
      <CreatorSidebar 
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      
      <div className={`transition-all duration-300 ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'} pb-20 lg:pb-0`}>
        {/* Header */}
        <div className="sticky top-0 z-50 bg-background border-b border-border">
          <div className="flex items-center justify-between h-16 px-4 lg:px-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/creator-dashboard')}
                className="p-2 rounded-lg hover:bg-muted transition-colors duration-150"
                aria-label="Back to dashboard"
              >
                <Icon name="ArrowLeft" size={20} color="currentColor" />
              </button>
              <div>
                <h1 className="text-xl font-semibold text-foreground">{getStepTitle()}</h1>
                <p className="text-sm text-muted-foreground">Create and publish your product</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={saveDraft}
                iconName="Save"
                iconPosition="left"
              >
                Save Draft
              </Button>
              
              {currentStep === totalSteps && (
                <Button
                  variant="default"
                  size="sm"
                  onClick={handlePublish}
                  loading={isLoading}
                  iconName="Rocket"
                  iconPosition="left"
                >
                  Publish Product
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 lg:px-6 py-8">
          <WizardProgress
            currentStep={currentStep}
            totalSteps={totalSteps}
            stepTitles={stepTitles}
          />

          <div className="bg-card border border-border rounded-xl p-6 lg:p-8 mb-8">
            {renderStepContent()}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              iconName="ChevronLeft"
              iconPosition="left"
            >
              Previous
            </Button>

            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="Info" size={16} color="currentColor" />
              <span>Your progress is automatically saved</span>
            </div>

            {currentStep < totalSteps ? (
              <Button
                variant="default"
                onClick={nextStep}
                disabled={!validateCurrentStep()}
                iconName="ChevronRight"
                iconPosition="right"
              >
                Next
              </Button>
            ) : (
              <Button
                variant="default"
                onClick={handlePublish}
                loading={isLoading}
                iconName="Rocket"
                iconPosition="left"
              >
                Publish Product
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCreationWizard;