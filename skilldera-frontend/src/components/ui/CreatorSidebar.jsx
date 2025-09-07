import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';


const CreatorSidebar = ({ isCollapsed = false, onToggleCollapse }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Overview',
      href: '/creator-dashboard',
      icon: 'LayoutDashboard',
      description: 'Dashboard overview'
    },
    {
      label: 'Products',
      href: '/product-creation-wizard',
      icon: 'Package',
      description: 'Manage your products'
    },
    {
      label: 'Orders',
      href: '/order-management',
      icon: 'ShoppingCart',
      description: 'Track and manage orders'
    },
    {
      label: 'Analytics',
      href: '#analytics',
      icon: 'BarChart3',
      description: 'View performance metrics'
    },
    {
      label: 'Marketing',
      href: '#marketing',
      icon: 'Megaphone',
      description: 'Promotional tools'
    },
    {
      label: 'Settings',
      href: '#settings',
      icon: 'Settings',
      description: 'Account and preferences'
    }
  ];

  const isActiveRoute = (href) => {
    if (href?.startsWith('#')) return false;
    return location?.pathname === href;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-1000 lg:block lg:w-${isCollapsed ? '16' : '64'} lg:bg-card lg:border-r lg:border-border transition-all duration-300`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-border">
            {!isCollapsed && (
              <Link to="/creator-dashboard" className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
                <span className="text-lg font-semibold text-foreground">Skilldera</span>
              </Link>
            )}
            {onToggleCollapse && (
              <button
                onClick={onToggleCollapse}
                className="p-2 rounded-lg hover:bg-muted transition-colors duration-150"
                aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                <Icon 
                  name={isCollapsed ? "ChevronRight" : "ChevronLeft"} 
                  size={20} 
                  color="currentColor" 
                />
              </button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigationItems?.map((item) => {
              const isActive = isActiveRoute(item?.href);
              return (
                <Link
                  key={item?.label}
                  to={item?.href?.startsWith('#') ? '#' : item?.href}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 hover:bg-muted group ${
                    isActive 
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  title={isCollapsed ? item?.description : undefined}
                >
                  <Icon 
                    name={item?.icon} 
                    size={20} 
                    color="currentColor"
                    className="flex-shrink-0"
                  />
                  {!isCollapsed && (
                    <span className="truncate">{item?.label}</span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={16} color="white" />
              </div>
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">Creator</p>
                  <p className="text-xs text-muted-foreground truncate">creator@skilldera.com</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-1100 bg-card border-t border-border">
        <nav className="flex items-center justify-around px-2 py-2">
          {navigationItems?.slice(0, 4)?.map((item) => {
            const isActive = isActiveRoute(item?.href);
            return (
              <Link
                key={item?.label}
                to={item?.href?.startsWith('#') ? '#' : item?.href}
                className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg text-xs font-medium transition-colors duration-150 ${
                  isActive 
                    ? 'text-primary' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon 
                  name={item?.icon} 
                  size={20} 
                  color="currentColor" 
                />
                <span className="truncate">{item?.label}</span>
              </Link>
            );
          })}
          <button
            onClick={toggleMobileMenu}
            className="flex flex-col items-center space-y-1 px-3 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground transition-colors duration-150"
          >
            <Icon name="MoreHorizontal" size={20} color="currentColor" />
            <span>More</span>
          </button>
        </nav>
      </div>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-1100 bg-background/80 backdrop-blur-sm">
          <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border rounded-t-xl shadow-modal">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Menu</h3>
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-lg hover:bg-muted transition-colors duration-150"
                aria-label="Close menu"
              >
                <Icon name="X" size={20} color="currentColor" />
              </button>
            </div>
            <nav className="p-4 space-y-2 max-h-80 overflow-y-auto">
              {navigationItems?.slice(4)?.map((item) => {
                const isActive = isActiveRoute(item?.href);
                return (
                  <Link
                    key={item?.label}
                    to={item?.href?.startsWith('#') ? '#' : item?.href}
                    onClick={toggleMobileMenu}
                    className={`flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors duration-150 ${
                      isActive 
                        ? 'bg-primary text-primary-foreground' 
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon 
                      name={item?.icon} 
                      size={20} 
                      color="currentColor" 
                    />
                    <div>
                      <span>{item?.label}</span>
                      <p className="text-xs opacity-70">{item?.description}</p>
                    </div>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default CreatorSidebar;