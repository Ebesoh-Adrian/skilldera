import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const PublicHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { label: 'How it Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Features', href: '#features' },
    { label: 'Learn', href: '#learn' }
  ];

  const isLoginPage = location?.pathname === '/user-login';

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-1000 bg-background border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo */}
        <Link to="/homepage-landing" className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <div className="w-2 h-2 bg-primary rounded-full"></div>
          </div>
          <span className="text-xl font-semibold text-foreground">Skilldera</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navigationItems?.map((item) => (
            <a
              key={item?.label}
              href={item?.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-150"
            >
              {item?.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          {!isLoginPage ? (
            <>
              <Link to="/user-login">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link to="/user-login">
                <Button variant="default" size="sm">
                  Get Started
                </Button>
              </Link>
            </>
          ) : (
            <Link to="/homepage-landing">
              <Button variant="ghost" size="sm">
                Back to Home
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors duration-150"
          aria-label="Toggle mobile menu"
        >
          <Icon 
            name={isMobileMenuOpen ? "X" : "Menu"} 
            size={24} 
            color="currentColor" 
          />
        </button>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-border shadow-dropdown">
          <nav className="px-4 py-4 space-y-4">
            {navigationItems?.map((item) => (
              <a
                key={item?.label}
                href={item?.href}
                className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-150"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item?.label}
              </a>
            ))}
            <div className="pt-4 border-t border-border space-y-3">
              {!isLoginPage ? (
                <>
                  <Link to="/user-login" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="ghost" size="sm" fullWidth>
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/user-login" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="default" size="sm" fullWidth>
                      Get Started
                    </Button>
                  </Link>
                </>
              ) : (
                <Link to="/homepage-landing" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="ghost" size="sm" fullWidth>
                    Back to Home
                  </Button>
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default PublicHeader;