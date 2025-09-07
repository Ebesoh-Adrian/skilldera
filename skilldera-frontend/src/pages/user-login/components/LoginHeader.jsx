import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center space-y-4 mb-8">
      <div className="flex justify-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
          <Icon name="LogIn" size={32} color="var(--color-primary)" />
        </div>
      </div>
      
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Welcome Back</h1>
        <p className="text-muted-foreground">
          Sign in to your Skilldera account to continue
        </p>
      </div>

      <div className="text-sm text-muted-foreground">
        Don't have an account?{' '}
        <Link 
          to="/homepage-landing" 
          className="text-primary hover:text-primary/80 font-medium transition-colors duration-150"
        >
          Get started for free
        </Link>
      </div>
    </div>
  );
};

export default LoginHeader;