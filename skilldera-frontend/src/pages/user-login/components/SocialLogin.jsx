import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SocialLogin = () => {
  const socialProviders = [
    {
      name: 'Google',
      icon: 'Chrome',
      color: '#4285F4',
      handler: () => console.log('Google login')
    },
    {
      name: 'Facebook',
      icon: 'Facebook',
      color: '#1877F2',
      handler: () => console.log('Facebook login')
    },
    {
      name: 'Apple',
      icon: 'Apple',
      color: '#000000',
      handler: () => console.log('Apple login')
    }
  ];

  return (
    <div className="space-y-4">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-background text-muted-foreground">Or continue with</span>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {socialProviders?.map((provider) => (
          <Button
            key={provider?.name}
            variant="outline"
            size="default"
            onClick={provider?.handler}
            className="flex items-center justify-center space-x-2 py-3"
          >
            <Icon 
              name={provider?.icon} 
              size={20} 
              color={provider?.color}
            />
            <span className="hidden sm:inline text-sm font-medium">{provider?.name}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default SocialLogin;