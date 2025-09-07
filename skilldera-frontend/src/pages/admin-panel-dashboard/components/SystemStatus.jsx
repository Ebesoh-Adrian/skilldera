import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemStatus = () => {
  const systemMetrics = [
    {
      name: "API Response Time",
      value: "142ms",
      status: "healthy",
      description: "Average response time"
    },
    {
      name: "Database Performance",
      value: "98.7%",
      status: "healthy",
      description: "Query success rate"
    },
    {
      name: "CDN Status",
      value: "Online",
      status: "healthy",
      description: "Content delivery network"
    },
    {
      name: "Payment Gateway",
      value: "Active",
      status: "healthy",
      description: "Transaction processing"
    },
    {
      name: "Email Service",
      value: "99.2%",
      status: "warning",
      description: "Delivery success rate"
    },
    {
      name: "Storage Usage",
      value: "67%",
      status: "healthy",
      description: "Total capacity used"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      default: return 'Circle';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">System Status</h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm text-success font-medium">All Systems Operational</span>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {systemMetrics?.map((metric, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon 
                  name={getStatusIcon(metric?.status)} 
                  size={16} 
                  color="currentColor"
                  className={getStatusColor(metric?.status)}
                />
                <div>
                  <p className="text-sm font-medium text-foreground">{metric?.name}</p>
                  <p className="text-xs text-muted-foreground">{metric?.description}</p>
                </div>
              </div>
              <span className={`text-sm font-semibold ${getStatusColor(metric?.status)}`}>
                {metric?.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SystemStatus;