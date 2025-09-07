import React from 'react';
import Icon from '../../../components/AppIcon';

const ActivityFeed = () => {
  const activities = [
    {
      id: 1,
      type: "user_registration",
      user: "Marie Dubois",
      action: "New creator account registered",
      timestamp: "2 minutes ago",
      icon: "UserPlus",
      color: "text-success"
    },
    {
      id: 2,
      type: "order_completed",
      user: "Jean Baptiste",
      action: "Completed purchase of Digital Marketing Course",
      amount: "45,000 XAF",
      timestamp: "5 minutes ago",
      icon: "ShoppingCart",
      color: "text-primary"
    },
    {
      id: 3,
      type: "content_moderation",
      user: "System",
      action: "Product flagged for review: Advanced Photography Bundle",
      timestamp: "12 minutes ago",
      icon: "AlertTriangle",
      color: "text-warning"
    },
    {
      id: 4,
      type: "payout_processed",
      user: "Creator Payout",
      action: "Monthly payout processed for 23 creators",
      amount: "2,340,000 XAF",
      timestamp: "1 hour ago",
      icon: "CreditCard",
      color: "text-success"
    },
    {
      id: 5,
      type: "system_alert",
      user: "System Monitor",
      action: "High traffic detected - scaling resources",
      timestamp: "2 hours ago",
      icon: "Server",
      color: "text-accent"
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
          <button className="text-sm text-primary hover:text-primary/80 transition-colors duration-150">
            View All
          </button>
        </div>
      </div>
      <div className="divide-y divide-border">
        {activities?.map((activity) => (
          <div key={activity?.id} className="p-4 hover:bg-muted/50 transition-colors duration-150">
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg bg-muted ${activity?.color}`}>
                <Icon name={activity?.icon} size={16} color="currentColor" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-foreground truncate">
                    {activity?.user}
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {activity?.timestamp}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {activity?.action}
                </p>
                {activity?.amount && (
                  <p className="text-sm font-medium text-success mt-1">
                    {activity?.amount}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;