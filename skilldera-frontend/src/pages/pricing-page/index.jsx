import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MarketingHeader from '../../components/ui/MarketingHeader';
import NavigationBreadcrumbs from '../../components/ui/NavigationBreadcrumbs';
import PricingToggle from './components/PricingToggle';
import PricingCard from './components/PricingCard';
import ComparisonTable from './components/ComparisonTable';
import TrustSignals from './components/TrustSignals';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const PricingPage = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const navigate = useNavigate();

  const pricingPlans = [
    {
      id: 'free',
      name: 'Free',
      description: 'Perfect for getting started with skill development',
      monthlyPrice: 0,
      annualPrice: 0,
      cta: 'Get Started Free',
      features: [
        'Access to basic courses',
        'Progress tracking',
        'Community forums',
        'Mobile app access',
        'Basic skill assessments'
      ],
      limitations: [
        'Limited to 3 courses per month',
        'No certificates',
        'Basic support only'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      description: 'Ideal for professionals serious about growth',
      monthlyPrice: 29,
      annualPrice: 279,
      cta: 'Start Pro Trial',
      isPopular: true,
      features: [
        'Unlimited course access',
        'Advanced progress analytics',
        'Personalized learning paths',
        'Industry certificates',
        'Priority support',
        'Offline content download',
        'Advanced skill assessments',
        'Career guidance tools'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Comprehensive solution for teams and organizations',
      monthlyPrice: 99,
      annualPrice: 949,
      cta: 'Contact Sales',
      features: [
        'Everything in Pro',
        'Team management dashboard',
        'Bulk user management',
        'Advanced team analytics',
        'Custom learning paths',
        'SSO integration',
        'Dedicated account manager',
        'Custom integrations',
        'White-label options',
        'Advanced reporting'
      ]
    }
  ];

  const comparisonFeatures = [
    {
      name: 'Course Access',
      description: 'Number of courses you can access',
      values: {
        free: '3 per month',
        pro: 'Unlimited',
        enterprise: 'Unlimited'
      }
    },
    {
      name: 'Progress Tracking',
      description: 'Track your learning progress',
      values: {
        free: true,
        pro: true,
        enterprise: true
      }
    },
    {
      name: 'Certificates',
      description: 'Industry-recognized certificates',
      values: {
        free: false,
        pro: true,
        enterprise: true
      }
    },
    {
      name: 'Advanced Analytics',
      description: 'Detailed progress and performance analytics',
      values: {
        free: false,
        pro: true,
        enterprise: true
      }
    },
    {
      name: 'Team Management',
      description: 'Manage team members and their progress',
      values: {
        free: false,
        pro: false,
        enterprise: true
      }
    },
    {
      name: 'Custom Learning Paths',
      description: 'Create personalized learning journeys',
      values: {
        free: false,
        pro: 'Basic',
        enterprise: 'Advanced'
      }
    },
    {
      name: 'Support Level',
      description: 'Level of customer support provided',
      values: {
        free: 'Community',
        pro: 'Priority',
        enterprise: 'Dedicated'
      }
    },
    {
      name: 'API Access',
      description: 'Access to our developer API',
      values: {
        free: false,
        pro: false,
        enterprise: true
      }
    }
  ];

  const handleSelectPlan = (plan) => {
    if (plan?.id === 'free') {
      navigate('/user-authentication');
    } else if (plan?.id === 'enterprise') {
      // In a real app, this would open a contact form or redirect to sales
      alert('Redirecting to sales team...');
    } else {
      navigate('/user-authentication');
    }
  };

  const handleToggleBilling = (annual) => {
    setIsAnnual(annual);
  };

  return (
    <div className="min-h-screen bg-background">
      <MarketingHeader />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <NavigationBreadcrumbs />
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Choose Your Learning Journey
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Unlock your potential with flexible pricing plans designed for every stage of your career. 
            Start free and scale as you grow.
          </p>
          
          <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Icon name="Check" size={16} className="text-success mr-2" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center">
              <Icon name="Check" size={16} className="text-success mr-2" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center">
              <Icon name="Check" size={16} className="text-success mr-2" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>

        {/* Pricing Toggle */}
        <PricingToggle isAnnual={isAnnual} onToggle={handleToggleBilling} />

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {pricingPlans?.map((plan) => (
            <PricingCard
              key={plan?.id}
              plan={plan}
              isAnnual={isAnnual}
              isPopular={plan?.isPopular}
              onSelectPlan={handleSelectPlan}
            />
          ))}
        </div>

        {/* Trust Signals */}
        <div className="mb-16">
          <TrustSignals />
        </div>

        {/* Comparison Table */}
        <div className="mb-16">
          <ComparisonTable plans={pricingPlans} features={comparisonFeatures} />
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <TestimonialsSection />
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <FAQSection />
        </div>

        {/* Final CTA Section */}
        <div className="text-center bg-primary/5 rounded-xl p-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who have accelerated their growth with Skilldera. 
            Start your free trial today and see the difference personalized learning can make.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="default"
              size="lg"
              onClick={() => navigate('/user-authentication')}
              iconName="ArrowRight"
              iconPosition="right"
            >
              Start Free Trial
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/features-page')}
            >
              Explore Features
            </Button>
          </div>
          
          <div className="flex items-center justify-center mt-6 text-sm text-muted-foreground">
            <Icon name="Shield" size={16} className="mr-2" />
            <span>30-day money-back guarantee • No long-term contracts</span>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-muted/30 border-t border-border mt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
              <span className="text-xl font-heading font-semibold text-foreground">
                Skilldera
              </span>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} Skilldera. All rights reserved.
              </p>
              <div className="flex items-center justify-center md:justify-end space-x-4 mt-2">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-150">
                  <Icon name="Twitter" size={16} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-150">
                  <Icon name="Linkedin" size={16} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-150">
                  <Icon name="Facebook" size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PricingPage;