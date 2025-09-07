import React from 'react';

const PricingToggle = ({ isAnnual, onToggle }) => {
  return (
    <div className="flex items-center justify-center mb-12">
      <div className="flex items-center bg-muted rounded-lg p-1">
        <button
          onClick={() => onToggle(false)}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            !isAnnual
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => onToggle(true)}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            isAnnual
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Annual
        </button>
      </div>
      {isAnnual && (
        <div className="ml-3 px-3 py-1 bg-success/10 text-success text-sm font-medium rounded-full">
          Save 20%
        </div>
      )}
    </div>
  );
};

export default PricingToggle;