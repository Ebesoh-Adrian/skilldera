import React from 'react';

const OrderStatusBadge = ({ status, size = 'default' }) => {
  const getStatusConfig = (status) => {
    const configs = {
      pending: {
        label: 'Pending',
        className: 'bg-warning/10 text-warning border-warning/20',
        icon: '⏳'
      },
      processing: {
        label: 'Processing',
        className: 'bg-primary/10 text-primary border-primary/20',
        icon: '⚡'
      },
      shipped: {
        label: 'Shipped',
        className: 'bg-accent/10 text-accent border-accent/20',
        icon: '🚚'
      },
      completed: {
        label: 'Completed',
        className: 'bg-success/10 text-success border-success/20',
        icon: '✅'
      },
      cancelled: {
        label: 'Cancelled',
        className: 'bg-destructive/10 text-destructive border-destructive/20',
        icon: '❌'
      }
    };
    return configs?.[status] || configs?.pending;
  };

  const config = getStatusConfig(status);
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    default: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  return (
    <span className={`inline-flex items-center space-x-1 rounded-full border font-medium ${config?.className} ${sizeClasses?.[size]}`}>
      <span>{config?.icon}</span>
      <span>{config?.label}</span>
    </span>
  );
};

export default OrderStatusBadge;