import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from 'components/ui/Button';

import LanguageSwitcher from './LanguageSwitcher';
import MobileNavigationMenu from './MobileNavigationMenu';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { label: 'How it Works', href: '/how-it-works', key: 'howItWorks' },
    { label: 'Features', href: '/features', key: 'features' },
    { label: 'Pricing', href: '/pricing', key: 'pricing' },
    { label: 'Learn', href: '/learn', key: 'learn' },
    { label: 'Affiliate Network', href: '/affiliate', key: 'affiliate' }
  ];

  const isActiveRoute = (href) => {
    return location?.pathname === href;
  };

  const Logo = () => (
    <Link to="/landing-page" className="flex items-center space-x-2 group">
      <div className="flex items-center space-x-1">
        <div className="w-2 h-2 bg-primary rounded-full transition-all duration-200 group-hover:scale-110"></div>
        <div className="w-2 h-2 bg-accent rounded-full transition-all duration-200 group-hover:scale-110 delay-75"></div>
        <div className="w-2 h-2 bg-secondary rounded-full transition-all duration-200 group-hover:scale-110 delay-150"></div>
        <div className="w-2 h-2 bg-primary rounded-full transition-all duration-200 group-hover:scale-110 delay-200"></div>
      </div>
      <span className="text-xl font-semibold text-foreground tracking-tight">
        Skilldera
      </span>
    </Link>
  );

  return (
    <header 
      className={`sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all duration-200 ${
        isScrolled ? 'shadow-elevation-2' : ''
      }`}
    >
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems?.map((item) => (
              <Link
                key={item?.key}
                to={item?.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-primary relative ${
                  isActiveRoute(item?.href)
                    ? 'text-primary' :'text-muted-foreground'
                }`}
              >
                {item?.label}
                {isActiveRoute(item?.href) && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full animate-fade-in" />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>

            {/* Authentication Buttons - Desktop */}
            <div className="hidden lg:flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.location.href = '/login'}
                className="text-muted-foreground hover:text-foreground"
              >
                Log In
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={() => window.location.href = '/register'}
                iconName="ArrowRight"
                iconPosition="right"
                iconSize={16}
                className="shadow-elevation-1 hover:shadow-elevation-2 transition-shadow duration-200"
              >
                Start Selling
              </Button>
            </div>

            {/* Mobile Authentication Buttons */}
            <div className="flex lg:hidden items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.location.href = '/login'}
                className="text-xs px-3"
              >
                Log In
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={() => window.location.href = '/register'}
                className="text-xs px-3"
              >
                Start
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden">
              <MobileNavigationMenu navigationItems={navigationItems} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;