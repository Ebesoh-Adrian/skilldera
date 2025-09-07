import React from 'react';
import { Helmet } from 'react-helmet';
import MarketingHeader from '../../components/ui/MarketingHeader';
import NavigationBreadcrumbs from '../../components/ui/NavigationBreadcrumbs';
import HeroSection from './components/HeroSection';
import FeaturesGrid from './components/FeaturesGrid';
import ValueProposition from './components/ValueProposition';
import CallToAction from './components/CallToAction';

const FeaturesPage = () => {
  return (
    <>
      <Helmet>
        <title>Features - Skilldera | Comprehensive Learning Platform</title>
        <meta 
          name="description" 
          content="Discover Skilldera's powerful features including skill assessment, personalized learning paths, progress analytics, and AI-powered insights. Everything you need to accelerate your growth." 
        />
        <meta name="keywords" content="skill assessment, learning platform, progress tracking, AI learning, professional development, online education" />
        <meta property="og:title" content="Features - Skilldera | Comprehensive Learning Platform" />
        <meta property="og:description" content="Explore comprehensive features designed to help you think, learn, and grow. From skill tracking to personalized learning paths." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/features-page" />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <MarketingHeader />

        {/* Breadcrumbs */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <NavigationBreadcrumbs />
        </div>

        {/* Main Content */}
        <main>
          {/* Hero Section */}
          <HeroSection />

          {/* Features Grid */}
          <FeaturesGrid />

          {/* Value Proposition */}
          <ValueProposition />

          {/* Call to Action */}
          <CallToAction />
        </main>

        {/* Footer */}
        <footer className="bg-surface border-t border-border py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Company Info */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <span className="text-xl font-heading font-semibold text-foreground">
                    Skilldera
                  </span>
                </div>
                <p className="text-muted-foreground mb-4 max-w-md">
                  Think, learn, and grow all in one place. Transform your potential into measurable success with our comprehensive learning platform.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-150">
                    <span className="sr-only">Twitter</span>
                    <div className="w-5 h-5 bg-current rounded"></div>
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-150">
                    <span className="sr-only">LinkedIn</span>
                    <div className="w-5 h-5 bg-current rounded"></div>
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-150">
                    <span className="sr-only">Facebook</span>
                    <div className="w-5 h-5 bg-current rounded"></div>
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Platform</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="/features-page" className="text-muted-foreground hover:text-primary transition-colors duration-150">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="/pricing-page" className="text-muted-foreground hover:text-primary transition-colors duration-150">
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a href="/user-authentication" className="text-muted-foreground hover:text-primary transition-colors duration-150">
                      Sign In
                    </a>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Support</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-150">
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-150">
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-150">
                      Privacy Policy
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-border mt-8 pt-8 text-center">
              <p className="text-muted-foreground text-sm">
                © {new Date()?.getFullYear()} Skilldera. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default FeaturesPage;