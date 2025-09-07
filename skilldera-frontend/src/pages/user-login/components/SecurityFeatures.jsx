import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityFeatures = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'Secure Login',
      description: 'Your data is protected with enterprise-grade security'
    },
    {
      icon: 'Lock',
      title: 'Encrypted Data',
      description: 'All information is encrypted and stored securely'
    },
    {
      icon: 'Eye',
      title: 'Privacy First',
      description: 'We never share your personal information'
    }
  ];

  return (
    <div className="mt-8 pt-8 border-t border-border">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="text-center space-y-2">
            <div className="flex justify-center">
              <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                <Icon 
                  name={feature?.icon} 
                  size={20} 
                  color="var(--color-success)" 
                />
              </div>
            </div>
            <h3 className="text-sm font-medium text-foreground">{feature?.title}</h3>
            <p className="text-xs text-muted-foreground">{feature?.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecurityFeatures;