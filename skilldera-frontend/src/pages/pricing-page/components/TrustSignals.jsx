import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustFeatures = [
    {
      icon: "Shield",
      title: "SSL Secured",
      description: "Your data is protected with 256-bit SSL encryption"
    },
    {
      icon: "CreditCard",
      title: "Secure Payments",
      description: "PCI DSS compliant payment processing"
    },
    {
      icon: "RotateCcw",
      title: "30-Day Money Back",
      description: "Full refund if you're not satisfied"
    },
    {
      icon: "Users",
      title: "10,000+ Happy Users",
      description: "Join thousands of professionals growing their skills"
    }
  ];

  return (
    <div className="bg-muted/30 rounded-xl p-8">
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Why Choose Skilldera?
        </h3>
        <p className="text-muted-foreground">
          Trusted by professionals worldwide
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {trustFeatures?.map((feature, index) => (
          <div key={index} className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name={feature?.icon} size={24} className="text-primary" />
            </div>
            <h4 className="font-medium text-foreground mb-2">{feature?.title}</h4>
            <p className="text-sm text-muted-foreground">{feature?.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustSignals;