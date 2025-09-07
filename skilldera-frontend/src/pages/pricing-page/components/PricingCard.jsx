import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PricingCard = ({ plan, isAnnual, isPopular = false, onSelectPlan }) => {
  const monthlyPrice = plan?.monthlyPrice;
  const annualPrice = plan?.annualPrice;
  const displayPrice = isAnnual ? annualPrice : monthlyPrice;
  const originalPrice = isAnnual ? monthlyPrice * 12 : null;

  return (
    <div className={`relative bg-card border rounded-xl p-6 transition-all duration-200 hover:shadow-lg ${
      isPopular ? 'border-primary shadow-md scale-105' : 'border-border hover:border-primary/50'
    }`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
            Most Popular
          </span>
        </div>
      )}
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">{plan?.name}</h3>
        <p className="text-muted-foreground text-sm mb-4">{plan?.description}</p>
        
        <div className="mb-4">
          <div className="flex items-baseline justify-center">
            <span className="text-4xl font-bold text-foreground">${displayPrice}</span>
            <span className="text-muted-foreground ml-1">/{isAnnual ? 'year' : 'month'}</span>
          </div>
          {isAnnual && originalPrice && (
            <div className="text-sm text-muted-foreground mt-1">
              <span className="line-through">${originalPrice}/year</span>
              <span className="text-success ml-2">Save ${originalPrice - annualPrice}</span>
            </div>
          )}
        </div>

        <Button
          variant={isPopular ? 'default' : 'outline'}
          fullWidth
          onClick={() => onSelectPlan(plan)}
          className="mb-6"
        >
          {plan?.cta}
        </Button>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium text-foreground text-sm uppercase tracking-wide">
          What's included:
        </h4>
        {plan?.features?.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3">
            <Icon 
              name="Check" 
              size={16} 
              className="text-success mt-0.5 flex-shrink-0" 
            />
            <span className="text-sm text-muted-foreground">{feature}</span>
          </div>
        ))}
      </div>
      {plan?.limitations && plan?.limitations?.length > 0 && (
        <div className="mt-6 pt-4 border-t border-border">
          <h4 className="font-medium text-foreground text-sm uppercase tracking-wide mb-3">
            Limitations:
          </h4>
          <div className="space-y-2">
            {plan?.limitations?.map((limitation, index) => (
              <div key={index} className="flex items-start space-x-3">
                <Icon 
                  name="X" 
                  size={16} 
                  className="text-muted-foreground mt-0.5 flex-shrink-0" 
                />
                <span className="text-sm text-muted-foreground">{limitation}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingCard;