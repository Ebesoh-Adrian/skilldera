import React from 'react';
import { Link } from 'react-router-dom';

import Icon from '../../../components/AppIcon';

const QuickActions = () => {
  const actions = [
    {
      title: 'Add New Product',
      description: 'Create and list a new product',
      icon: 'Plus',
      color: 'bg-primary',
      textColor: 'text-primary-foreground',
      href: '/product-creation-wizard'
    },
    {
      title: 'View Orders',
      description: 'Manage customer orders',
      icon: 'ShoppingBag',
      color: 'bg-success',
      textColor: 'text-success-foreground',
      href: '/order-management'
    },
    {
      title: 'Marketing Tools',
      description: 'Promote your products',
      icon: 'Megaphone',
      color: 'bg-warning',
      textColor: 'text-warning-foreground',
      href: '#marketing'
    },
    {
      title: 'Analytics',
      description: 'View detailed reports',
      icon: 'BarChart3',
      color: 'bg-accent',
      textColor: 'text-accent-foreground',
      href: '#analytics'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-1">Quick Actions</h3>
        <p className="text-sm text-muted-foreground">Frequently used tools and features</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions?.map((action, index) => (
          <Link
            key={index}
            to={action?.href?.startsWith('#') ? '#' : action?.href}
            className="group block"
          >
            <div className="p-4 border border-border rounded-lg hover:border-primary/50 hover:shadow-sm transition-all duration-150 group-hover:bg-muted/30">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${action?.color}`}>
                  <Icon 
                    name={action?.icon} 
                    size={20} 
                    color="white"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {action?.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {action?.description}
                  </p>
                </div>
                <Icon 
                  name="ChevronRight" 
                  size={16} 
                  color="var(--color-muted-foreground)"
                  className="group-hover:text-primary transition-colors"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Need help getting started?</span>
          <button className="text-primary hover:text-primary/80 transition-colors font-medium">
            View Guide
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;