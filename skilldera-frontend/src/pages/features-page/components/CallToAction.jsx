import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CallToAction = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-accent relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon name="Rocket" size={32} className="text-white" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to accelerate your growth?
          </h2>

          {/* Description */}
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of professionals who are already transforming their careers with Skilldera. 
            Start your journey today with our free trial and experience the difference.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              variant="secondary" 
              size="lg"
              iconName="ArrowRight"
              iconPosition="right"
              onClick={() => window.location.href = '/user-authentication'}
              className="bg-white text-primary hover:bg-white/90"
            >
              Start Free Trial
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              iconName="Calendar"
              iconPosition="left"
              className="border-white/30 text-white hover:bg-white/10"
            >
              Schedule Demo
            </Button>
          </div>

          {/* Features List */}
          <div className="grid sm:grid-cols-3 gap-6 text-white/90">
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Check" size={20} className="text-white flex-shrink-0" />
              <span className="text-sm">No credit card required</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Check" size={20} className="text-white flex-shrink-0" />
              <span className="text-sm">14-day free trial</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Check" size={20} className="text-white flex-shrink-0" />
              <span className="text-sm">Cancel anytime</span>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-white/70 text-sm mb-4">Trusted by professionals at</p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-70">
              <div className="text-white font-semibold">Microsoft</div>
              <div className="text-white font-semibold">Google</div>
              <div className="text-white font-semibold">Amazon</div>
              <div className="text-white font-semibold">Apple</div>
              <div className="text-white font-semibold">Meta</div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/20 to-transparent"></div>
        <div className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      {/* Geometric Patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-4 h-4 bg-white rotate-45"></div>
        <div className="absolute top-32 left-16 w-3 h-3 bg-white rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-2 h-2 bg-white rotate-45"></div>
        <div className="absolute bottom-32 right-32 w-3 h-3 bg-white rounded-full"></div>
      </div>
    </section>
  );
};

export default CallToAction;