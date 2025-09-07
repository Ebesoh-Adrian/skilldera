import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      text: 'SSL Encrypted'
    },
    {
      icon: 'Lock',
      text: 'Secure Authentication'
    },
    {
      icon: 'Eye',
      text: 'Privacy Protected'
    }
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 mt-8 pt-6 border-t border-border">
      {securityFeatures?.map((feature, index) => (
        <div key={index} className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name={feature?.icon} size={14} className="text-success" />
          <span>{feature?.text}</span>
        </div>
      ))}
    </div>
  );
};

export default SecurityBadges;