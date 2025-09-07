import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const AdminNavigation = ({ isCollapsed = false, onToggleCollapse }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Dashboard',
      href: '/admin-panel-dashboard',
      icon: 'LayoutDashboard',
      description: 'System overview'
    },
    {
      label: 'Users',
      href: '#users',
      icon: 'Users',
      description: 'Manage user accounts'
    },
    {
      label: 'Orders',
      href: '#admin-orders',
      icon: 'ShoppingBag',
      description: 'Monitor all orders'
    },
    {
      label: 'Products',
      href: '#admin-products',
      icon: 'Package',
      description: 'Product oversight'
    },
    {
      label: 'Analytics',
      href: '#admin-analytics',
      icon: 'TrendingUp',
      description: 'Platform metrics'
    },
    {
      label: 'Content Moderation',
      href: '#moderation',
      icon: 'Shield',
      description: 'Review content'
    },
    {
      label: 'System Settings',
      href: '#system-settings',
      icon: 'Settings',
      description: 'Platform configuration'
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
              <Link to="/admin-panel-dashboard" className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
                <span className="text-lg font-semibold text-foreground">Admin Panel</span>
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

          {/* System Status Indicator */}
          {!isCollapsed && (
            <div className="px-4 py-3 border-b border-border">
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse-gentle"></div>
                <span className="text-muted-foreground">System Status: Online</span>
              </div>
            </div>
          )}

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
              <div className="w-8 h-8 bg-destructive rounded-full flex items-center justify-center">
                <Icon name="Shield" size={16} color="white" />
              </div>
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">Admin</p>
                  <p className="text-xs text-muted-foreground truncate">admin@skilldera.com</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-1100 bg-card border-b border-border">
        <div className="flex items-center justify-between h-16 px-4">
          <Link to="/admin-panel-dashboard" className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <div className="w-2 h-2 bg-primary rounded-full"></div>
            </div>
            <span className="text-lg font-semibold text-foreground">Admin</span>
          </Link>
          <button
            onClick={toggleMobileMenu}
            className="p-2 rounded-lg hover:bg-muted transition-colors duration-150"
            aria-label="Toggle mobile menu"
          >
            <Icon 
              name={isMobileMenuOpen ? "X" : "Menu"} 
              size={24} 
              color="currentColor" 
            />
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-1100 bg-background/80 backdrop-blur-sm pt-16">
          <div className="bg-card border-b border-border shadow-modal max-h-screen overflow-y-auto">
            <div className="p-4 border-b border-border">
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse-gentle"></div>
                <span className="text-muted-foreground">System Status: Online</span>
              </div>
            </div>
            <nav className="p-4 space-y-2">
              {navigationItems?.map((item) => {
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

export default AdminNavigation;