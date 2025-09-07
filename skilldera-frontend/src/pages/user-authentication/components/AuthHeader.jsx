import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const AuthHeader = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/landing-page" 
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity duration-150"
          >
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            <span className="text-xl font-heading font-semibold text-foreground">
              Skilldera
            </span>
          </Link>

          {/* Back to Home Link */}
          <Link
            to="/landing-page"
            className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-150"
          >
            <Icon name="ArrowLeft" size={16} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default AuthHeader;