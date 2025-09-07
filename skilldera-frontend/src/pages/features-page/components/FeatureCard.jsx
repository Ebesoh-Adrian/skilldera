import React from 'react';
import Icon from '../../../components/AppIcon';

const FeatureCard = ({ 
  icon, 
  title, 
  description, 
  features = [], 
  isHighlighted = false,
  className = "" 
}) => {
  return (
    <div className={`group relative bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all duration-300 hover-lift ${
      isHighlighted ? 'ring-2 ring-primary/20 bg-primary/5' : ''
    } ${className}`}>
      {/* Icon */}
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors duration-300 ${
        isHighlighted 
          ? 'bg-primary text-primary-foreground' 
          : 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground'
      }`}>
        <Icon name={icon} size={24} />
      </div>
      {/* Content */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>

        {/* Feature List */}
        {features?.length > 0 && (
          <ul className="space-y-2 mt-4">
            {features?.map((feature, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none" />
    </div>
  );
};

export default FeatureCard;