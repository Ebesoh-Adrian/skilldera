import React, { useState, useEffect } from 'react';
import Button from 'components/ui/Button';
import Image from 'components/AppImage';

const HeroSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('skilldera-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const content = {
    en: {
      headline: "Think, learn, and grow all in one place",
      subtitle: "Empower your creativity and turn your skills into a thriving business with Africa\'s most comprehensive creator marketplace platform.",
      ctaButton: "Get Free Demo",
      trustBadge: "Trusted by 10,000+ creators across Africa"
    },
    fr: {
      headline: "Pensez, apprenez et grandissez en un seul endroit",
      subtitle: "Libérez votre créativité et transformez vos compétences en une entreprise prospère avec la plateforme de marché créateur la plus complète d\'Afrique.",
      ctaButton: "Obtenir une démo gratuite",
      trustBadge: "Approuvé par plus de 10 000 créateurs à travers l\'Afrique"
    }
  };

  const currentContent = content?.[currentLanguage] || content?.en;

  const handleGetDemo = () => {
    // Mock demo request functionality
    alert('Demo request submitted! We will contact you within 24 hours.');
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 py-16 lg:py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-secondary rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content Section */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                {currentContent?.headline}
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
                {currentContent?.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <Button
                  variant="default"
                  size="lg"
                  onClick={handleGetDemo}
                  iconName="Play"
                  iconPosition="left"
                  iconSize={20}
                  className="shadow-elevation-2 hover:shadow-elevation-3 transition-all duration-300 px-8 py-4"
                >
                  {currentContent?.ctaButton}
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => window.location.href = '/features'}
                  iconName="ArrowRight"
                  iconPosition="right"
                  iconSize={20}
                  className="px-8 py-4"
                >
                  {currentLanguage === 'en' ? 'Explore Features' : 'Explorer les fonctionnalités'}
                </Button>
              </div>

              {/* Trust Badge */}
              <div className="flex items-center justify-center lg:justify-start space-x-2 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
                    alt="Creator 1"
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                  <Image
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face"
                    alt="Creator 2"
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                  <Image
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
                    alt="Creator 3"
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                </div>
                <span>{currentContent?.trustBadge}</span>
              </div>
            </div>

            {/* Hero Image Section */}
            <div className="relative">
              <div className="relative bg-white rounded-2xl shadow-elevation-4 p-8 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <Image
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
                  alt="Creators collaborating on digital projects"
                  className="w-full h-64 lg:h-80 object-cover rounded-lg"
                />
                
                {/* Floating Stats Cards */}
                <div className="absolute -top-4 -left-4 bg-primary text-white px-4 py-2 rounded-lg shadow-elevation-2 transform -rotate-12">
                  <div className="text-xs font-medium">Active Creators</div>
                  <div className="text-lg font-bold">10K+</div>
                </div>
                
                <div className="absolute -bottom-4 -right-4 bg-accent text-white px-4 py-2 rounded-lg shadow-elevation-2 transform rotate-12">
                  <div className="text-xs font-medium">Products Sold</div>
                  <div className="text-lg font-bold">50K+</div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-8 right-8 w-4 h-4 bg-primary rounded-full animate-pulse"></div>
              <div className="absolute bottom-8 left-8 w-6 h-6 bg-accent rounded-full animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;