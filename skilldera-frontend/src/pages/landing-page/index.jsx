import React from 'react';
import Header from 'components/ui/Header';
import HeroSection from './components/HeroSection';
import FeatureShowcase from './components/FeatureShowcase';
import CreatorJourney from './components/CreatorJourney';
import TestimonialCarousel from './components/TestimonialCarousel';
import Footer from './components/Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header />
      
      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <HeroSection />
        
        {/* Feature Showcase */}
        <FeatureShowcase />
        
        {/* Creator Journey */}
        <CreatorJourney />
        
        {/* Testimonial Carousel */}
        <TestimonialCarousel />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;