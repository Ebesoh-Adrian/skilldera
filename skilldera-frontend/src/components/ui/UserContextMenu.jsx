import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';

const UserContextMenu = ({ 
  user = { name: 'John Doe', email: 'john@example.com', avatar: null, role: 'user' },
  onProfileClick = () => {},
  onSettingsClick = () => {},
  onHelpClick = () => {},
  onLogout = () => {},
  position = 'bottom-right',
  trigger = 'click'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);

  const menuItems = [
    { 
      label: 'View Profile', 
      icon: 'User', 
      onClick: () => {
        onProfileClick();
        setIsOpen(false);
      }
    },
    { 
      label: 'Account Settings', 
      icon: 'Settings', 
      onClick: () => {
        onSettingsClick();
        setIsOpen(false);
      }
    },
    { 
      label: 'Help & Support', 
      icon: 'HelpCircle', 
      onClick: () => {
        onHelpClick();
        setIsOpen(false);
      }
    },
    { 
      type: 'divider'
    },
    { 
      label: 'Sign Out', 
      icon: 'LogOut', 
      onClick: () => {
        onLogout();
        setIsOpen(false);
      },
      variant: 'destructive'
    },
  ];

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef?.current && !menuRef?.current?.contains(event?.target) &&
          triggerRef?.current && !triggerRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event?.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleMouseEnter = () => {
    if (trigger === 'hover') {
      setIsOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (trigger === 'hover') {
      setIsOpen(false);
    }
  };

  const getInitials = (name) => {
    return name?.split(' ')?.map(n => n?.[0])?.join('')?.toUpperCase();
  };

  const getMenuPosition = () => {
    switch (position) {
      case 'bottom-left':
        return 'left-0 mt-2';
      case 'bottom-right':
        return 'right-0 mt-2';
      case 'top-left':
        return 'left-0 mb-2 bottom-full';
      case 'top-right':
        return 'right-0 mb-2 bottom-full';
      default:
        return 'right-0 mt-2';
    }
  };

  return (
    <div className="relative inline-block" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {/* Trigger Button */}
      <button
        ref={triggerRef}
        onClick={trigger === 'click' ? toggleMenu : undefined}
        className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted transition-colors duration-150 focus-ring"
        aria-label="User menu"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
          {user?.avatar ? (
            <img 
              src={user?.avatar} 
              alt={user?.name} 
              className="w-8 h-8 rounded-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          ) : null}
          <span className={user?.avatar ? 'hidden' : 'block'}>
            {getInitials(user?.name)}
          </span>
        </div>
        <div className="hidden sm:block text-left">
          <p className="text-sm font-medium text-foreground truncate max-w-32">
            {user?.name}
          </p>
          <p className="text-xs text-muted-foreground truncate max-w-32">
            {user?.email}
          </p>
        </div>
        <Icon 
          name="ChevronDown" 
          size={16} 
          className={`text-muted-foreground transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>
      {/* Dropdown Menu */}
      {isOpen && (
        <div 
          ref={menuRef}
          className={`absolute ${getMenuPosition()} w-56 bg-popover border border-border rounded-lg shadow-lg z-50 animate-slide-down`}
        >
          {/* User Info Header */}
          <div className="p-3 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                {user?.avatar ? (
                  <img 
                    src={user?.avatar} 
                    alt={user?.name} 
                    className="w-10 h-10 rounded-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <span className={user?.avatar ? 'hidden' : 'block'}>
                  {getInitials(user?.name)}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{user?.name}</p>
                <p className="text-sm text-muted-foreground truncate">{user?.email}</p>
                {user?.role === 'admin' && (
                  <span className="inline-block mt-1 px-2 py-1 text-xs bg-primary text-primary-foreground rounded-full">
                    Admin
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-1">
            {menuItems?.map((item, index) => {
              if (item?.type === 'divider') {
                return <div key={index} className="my-1 border-t border-border" />;
              }

              return (
                <button
                  key={index}
                  onClick={item?.onClick}
                  className={`w-full flex items-center space-x-2 px-3 py-2 text-left text-sm transition-colors duration-150 hover:bg-muted focus:bg-muted focus:outline-none ${
                    item?.variant === 'destructive' ?'text-error hover:bg-error/10 focus:bg-error/10' :'text-foreground'
                  }`}
                >
                  <Icon name={item?.icon} size={16} />
                  <span>{item?.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserContextMenu;