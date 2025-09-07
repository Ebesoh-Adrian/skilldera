import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';
import LanguageSwitcher from './LanguageSwitcher';

const MobileNavigationMenu = ({ navigationItems }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef?.current && !menuRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location?.pathname]);

  const isActiveRoute = (href) => {
    return location?.pathname === href;
  };

  const handleKeyDown = (event) => {
    if (event?.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        className="flex items-center justify-center w-10 h-10 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors duration-200"
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
      >
        <Icon 
          name={isOpen ? "X" : "Menu"} 
          size={20} 
          className="transition-transform duration-200"
        />
      </button>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
          onClick={() => setIsOpen(false)}
        />
      )}
      {/* Mobile Menu */}
      {isOpen && (
        <div 
          id="mobile-menu"
          className="absolute right-0 top-12 w-80 max-w-[calc(100vw-2rem)] bg-card border border-border rounded-lg shadow-elevation-4 z-50 animate-slide-down lg:hidden"
        >
          <div className="p-4">
            {/* Language Switcher - Mobile */}
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-border">
              <span className="text-sm font-medium text-muted-foreground">Language</span>
              <LanguageSwitcher />
            </div>

            {/* Navigation Links */}
            <nav className="space-y-1 mb-6">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.key}
                  to={item?.href}
                  className={`flex items-center justify-between px-3 py-3 rounded-md text-sm font-medium transition-colors duration-200 ${
                    isActiveRoute(item?.href)
                      ? 'text-primary bg-muted/50' :'text-card-foreground hover:text-primary hover:bg-muted/30'
                  }`}
                >
                  <span>{item?.label}</span>
                  {isActiveRoute(item?.href) && (
                    <Icon name="Check" size={16} className="text-primary" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Authentication Actions */}
            <div className="space-y-3 pt-4 border-t border-border">
              <Button
                variant="outline"
                fullWidth
                onClick={() => {
                  setIsOpen(false);
                  window.location.href = '/login';
                }}
                iconName="LogIn"
                iconPosition="left"
                iconSize={16}
              >
                Log In
              </Button>
              <Button
                variant="default"
                fullWidth
                onClick={() => {
                  setIsOpen(false);
                  window.location.href = '/register';
                }}
                iconName="ArrowRight"
                iconPosition="right"
                iconSize={16}
                className="shadow-elevation-1"
              >
                Start Selling
              </Button>
            </div>

            {/* Additional Links */}
            <div className="mt-6 pt-4 border-t border-border">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <Link 
                  to="/help" 
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center space-x-2"
                >
                  <Icon name="HelpCircle" size={14} />
                  <span>Help</span>
                </Link>
                <Link 
                  to="/contact" 
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center space-x-2"
                >
                  <Icon name="MessageCircle" size={14} />
                  <span>Contact</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileNavigationMenu;