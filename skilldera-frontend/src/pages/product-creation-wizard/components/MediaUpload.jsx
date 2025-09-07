import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const MediaUpload = ({ formData, onFormChange, productType }) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFiles(e?.dataTransfer?.files);
    }
  };

  const handleFiles = (files) => {
    const fileArray = Array.from(files);
    const newImages = fileArray?.map(file => ({
      id: Date.now() + Math.random(),
      name: file?.name,
      size: file?.size,
      url: URL.createObjectURL(file),
      file: file
    }));

    onFormChange({
      ...formData,
      images: [...(formData?.images || []), ...newImages]
    });
  };

  const removeImage = (imageId) => {
    const updatedImages = (formData?.images || [])?.filter(img => img?.id !== imageId);
    onFormChange({ ...formData, images: updatedImages });
  };

  const getMediaRequirements = () => {
    switch (productType) {
      case 'digital-content':
        return {
          title: 'Product Images & Preview Files',
          description: 'Upload product images and preview files to showcase your digital content',
          accept: 'image/*,.pdf,.zip,.psd,.ai',
          maxFiles: 10
        };
      case 'course':
        return {
          title: 'Course Thumbnail & Preview Video',
          description: 'Upload a compelling thumbnail and optional preview video for your course',
          accept: 'image/*,video/*',
          maxFiles: 5
        };
      case 'ebook':
        return {
          title: 'Book Cover & Preview Pages',
          description: 'Upload your book cover and sample pages to attract readers',
          accept: 'image/*,.pdf',
          maxFiles: 8
        };
      case 'event':
        return {
          title: 'Event Banner & Promotional Images',
          description: 'Upload promotional images for your event listing',
          accept: 'image/*',
          maxFiles: 6
        };
      case 'service':
        return {
          title: 'Service Portfolio Images',
          description: 'Showcase your work with portfolio images and examples',
          accept: 'image/*,.pdf',
          maxFiles: 12
        };
      case 'physical':
        return {
          title: 'Product Photos',
          description: 'Upload high-quality photos of your physical product from multiple angles',
          accept: 'image/*',
          maxFiles: 15
        };
      default:
        return {
          title: 'Product Media',
          description: 'Upload images and files for your product',
          accept: 'image/*',
          maxFiles: 8
        };
    }
  };

  const mediaReqs = getMediaRequirements();

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">{mediaReqs?.title}</h2>
        <p className="text-muted-foreground">{mediaReqs?.description}</p>
      </div>
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
          dragActive 
            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="space-y-4">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
            <Icon name="Upload" size={32} color="var(--color-muted-foreground)" />
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Drag and drop your files here
            </h3>
            <p className="text-muted-foreground mb-4">
              or click to browse from your computer
            </p>
            
            <input
              type="file"
              multiple
              accept={mediaReqs?.accept}
              onChange={(e) => handleFiles(e?.target?.files)}
              className="hidden"
              id="file-upload"
            />
            
            <label htmlFor="file-upload">
              <Button variant="outline" asChild>
                <span>Choose Files</span>
              </Button>
            </label>
          </div>
          
          <div className="text-xs text-muted-foreground">
            <p>Maximum {mediaReqs?.maxFiles} files • Max 10MB per file</p>
            <p>Supported formats: JPG, PNG, PDF, ZIP, PSD, AI, MP4</p>
          </div>
        </div>
      </div>
      {/* Uploaded Files */}
      {formData?.images && formData?.images?.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Uploaded Files</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {formData?.images?.map((image) => (
              <div key={image?.id} className="relative group">
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="aspect-video bg-muted rounded-lg mb-3 overflow-hidden">
                    {image?.url && image?.file?.type?.startsWith('image/') ? (
                      <Image
                        src={image?.url}
                        alt={image?.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Icon name="File" size={32} color="var(--color-muted-foreground)" />
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground truncate">
                      {image?.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {(image?.size / 1024 / 1024)?.toFixed(2)} MB
                    </p>
                  </div>
                  
                  <button
                    onClick={() => removeImage(image?.id)}
                    className="absolute top-2 right-2 w-6 h-6 bg-destructive text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <Icon name="X" size={14} color="white" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaUpload;