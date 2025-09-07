import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const AuthenticatedHeader = ({ 
  user = { name: 'John Doe', email: 'john@example.com', avatar: null, role: 'user' },
  notifications = [],
  onLogout = () => {},
  onNotificationClick = () => {},
  onProfileClick = () => {}
}) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const userMenuRef = useRef(null);
  const notificationsRef = useRef(null);

  const isAdmin = user?.role === 'admin';
  const unreadNotifications = notifications?.filter(n => !n?.read)?.length;

  const navigationItems = isAdmin ? [
    { label: 'Dashboard', path: '/admin-dashboard', icon: 'LayoutDashboard' },
    { label: 'Users', path: '/admin-users', icon: 'Users' },
    { label: 'Analytics', path: '/admin-analytics', icon: 'BarChart3' },
    { label: 'Settings', path: '/admin-settings', icon: 'Settings' },
  ] : [
    { label: 'Dashboard', path: '/user-dashboard', icon: 'LayoutDashboard' },
    { label: 'My Skills', path: '/user-skills', icon: 'BookOpen' },
    { label: 'Progress', path: '/user-progress', icon: 'TrendingUp' },
    { label: 'Courses', path: '/user-courses', icon: 'GraduationCap' },
  ];

  const userMenuItems = [
    { label: 'Profile', icon: 'User', onClick: onProfileClick },
    { label: 'Settings', icon: 'Settings', onClick: () => {} },
    { label: 'Help & Support', icon: 'HelpCircle', onClick: () => {} },
    { label: 'Sign Out', icon: 'LogOut', onClick: onLogout, variant: 'destructive' },
  ];

  const isActivePath = (path) => location?.pathname === path;

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef?.current && !userMenuRef?.current?.contains(event?.target)) {
        setIsUserMenuOpen(false);
      }
      if (notificationsRef?.current && !notificationsRef?.current?.contains(event?.target)) {
        setIsNotificationsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
    setIsNotificationsOpen(false);
  };

  const toggleNotifications = () => {
    setIsNotificationsOpen(!isNotificationsOpen);
    setIsUserMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const getInitials = (name) => {
    return name?.split(' ')?.map(n => n?.[0])?.join('')?.toUpperCase();
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to={isAdmin ? "/admin-dashboard" : "/user-dashboard"}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity duration-150"
            onClick={closeMobileMenu}
          >
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            <span className="text-xl font-heading font-semibold text-foreground">
              Skilldera
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.slice(0, 4)?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 hover:bg-muted ${
                  isActivePath(item?.path)
                    ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-2">
            {/* Notifications */}
            <div className="relative" ref={notificationsRef}>
              <button
                onClick={toggleNotifications}
                className="relative p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-150 focus-ring"
                aria-label="Notifications"
              >
                <Icon name="Bell" size={20} />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-error-foreground text-xs rounded-full flex items-center justify-center font-medium">
                    {unreadNotifications > 9 ? '9+' : unreadNotifications}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-popover border border-border rounded-lg shadow-lg animate-slide-down">
                  <div className="p-4 border-b border-border">
                    <h3 className="font-medium text-foreground">Notifications</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications?.length > 0 ? (
                      notifications?.slice(0, 5)?.map((notification, index) => (
                        <button
                          key={index}
                          onClick={() => onNotificationClick(notification)}
                          className="w-full p-3 text-left hover:bg-muted transition-colors duration-150 border-b border-border last:border-b-0"
                        >
                          <div className="flex items-start space-x-3">
                            <div className={`w-2 h-2 rounded-full mt-2 ${notification?.read ? 'bg-muted' : 'bg-primary'}`} />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground truncate">
                                {notification?.title}
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {notification?.message}
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {notification?.time}
                              </p>
                            </div>
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="p-4 text-center text-muted-foreground">
                        <Icon name="Bell" size={24} className="mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No notifications</p>
                      </div>
                    )}
                  </div>
                  {notifications?.length > 5 && (
                    <div className="p-3 border-t border-border">
                      <Button variant="ghost" size="sm" fullWidth>
                        View All Notifications
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* User Menu */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={toggleUserMenu}
                className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted transition-colors duration-150 focus-ring"
                aria-label="User menu"
              >
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                  {user?.avatar ? (
                    <img src={user?.avatar} alt={user?.name} className="w-8 h-8 rounded-full" />
                  ) : (
                    getInitials(user?.name)
                  )}
                </div>
                <div className="hidden xl:block text-left">
                  <p className="text-sm font-medium text-foreground">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
                <Icon name="ChevronDown" size={16} className="text-muted-foreground" />
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-popover border border-border rounded-lg shadow-lg animate-slide-down">
                  <div className="p-3 border-b border-border">
                    <p className="font-medium text-foreground">{user?.name}</p>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                    {isAdmin && (
                      <span className="inline-block mt-1 px-2 py-1 text-xs bg-primary text-primary-foreground rounded-full">
                        Admin
                      </span>
                    )}
                  </div>
                  <div className="py-1">
                    {userMenuItems?.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          item?.onClick();
                          setIsUserMenuOpen(false);
                        }}
                        className={`w-full flex items-center space-x-2 px-3 py-2 text-left text-sm transition-colors duration-150 hover:bg-muted ${
                          item?.variant === 'destructive' ?'text-error hover:bg-error/10' :'text-foreground'
                        }`}
                      >
                        <Icon name={item?.icon} size={16} />
                        <span>{item?.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-150 focus-ring"
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={24} />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border animate-slide-down">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={closeMobileMenu}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors duration-150 ${
                    isActivePath(item?.path)
                      ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={16} />
                  <span>{item?.label}</span>
                </Link>
              ))}
              
              {/* Mobile User Actions */}
              <div className="pt-4 border-t border-border">
                <div className="flex items-center space-x-3 px-3 py-2">
                  <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                    {user?.avatar ? (
                      <img src={user?.avatar} alt={user?.name} className="w-10 h-10 rounded-full" />
                    ) : (
                      getInitials(user?.name)
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{user?.name}</p>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                  </div>
                </div>
                
                <div className="mt-2 space-y-1">
                  {userMenuItems?.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        item?.onClick();
                        closeMobileMenu();
                      }}
                      className={`w-full flex items-center space-x-2 px-3 py-2 text-left text-base transition-colors duration-150 hover:bg-muted rounded-md ${
                        item?.variant === 'destructive' ?'text-error hover:bg-error/10' :'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Icon name={item?.icon} size={16} />
                      <span>{item?.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default AuthenticatedHeader;