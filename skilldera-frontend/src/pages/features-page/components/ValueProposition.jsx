import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ValueProposition = () => {
  const benefits = [
    {
      icon: "Zap",
      title: "Accelerated Learning",
      description: "Learn 3x faster with our AI-powered adaptive learning system that adjusts to your pace and style."
    },
    {
      icon: "Target",
      title: "Goal-Oriented",
      description: "Set clear objectives and track your progress with milestone-based learning paths."
    },
    {
      icon: "Users",
      title: "Community Driven",
      description: "Join a thriving community of learners and experts who support each other\'s growth."
    },
    {
      icon: "Award",
      title: "Industry Recognition",
      description: "Earn certificates and badges that are recognized by top employers worldwide."
    }
  ];

  const metrics = [
    { value: "85%", label: "Skill Improvement", description: "Average skill improvement within 3 months" },
    { value: "92%", label: "User Satisfaction", description: "Users report high satisfaction with learning outcomes" },
    { value: "78%", label: "Career Advancement", description: "Users advance in their careers within 6 months" },
    { value: "4.8/5", label: "Platform Rating", description: "Average rating from over 10,000 reviews" }
  ];

  return (
    <section className="py-16 lg:py-24 bg-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Value Proposition */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <Icon name="Sparkles" size={16} className="mr-2" />
                Why Choose Skilldera
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Transform your potential into 
                <span className="text-primary block lg:inline lg:ml-2">measurable success</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our platform combines cutting-edge technology with proven learning methodologies 
                to deliver personalized experiences that drive real results. Join thousands of 
                professionals who have accelerated their careers with Skilldera.
              </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {benefits?.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={benefit?.icon} size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{benefit?.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit?.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="default" 
                size="lg"
                iconName="ArrowRight"
                iconPosition="right"
                onClick={() => window.location.href = '/user-authentication'}
              >
                Start Your Journey
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                iconName="Play"
                iconPosition="left"
              >
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Visual/Metrics */}
          <div className="relative">
            {/* Background Card */}
            <div className="bg-card border border-border rounded-2xl p-8 shadow-lg">
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Proven Results
                </h3>
                <p className="text-muted-foreground">
                  Real metrics from our learning community
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-6">
                {metrics?.map((metric, index) => (
                  <div key={index} className="text-center p-4 bg-surface rounded-lg">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {metric?.value}
                    </div>
                    <div className="text-sm font-medium text-foreground mb-1">
                      {metric?.label}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {metric?.description}
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust Indicators */}
              <div className="mt-8 pt-6 border-t border-border">
                <div className="flex items-center justify-center space-x-6 text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Icon name="Shield" size={16} />
                    <span className="text-sm">SSL Secured</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Award" size={16} />
                    <span className="text-sm">Certified</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={16} />
                    <span className="text-sm">50K+ Users</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;