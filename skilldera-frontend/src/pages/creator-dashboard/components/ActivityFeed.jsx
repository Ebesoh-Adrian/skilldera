import React from 'react';
import Icon from '../../../components/AppIcon';

const ActivityFeed = () => {
  const activities = [
    {
      id: 1,
      type: 'sale',
      title: 'New course purchase',
      description: 'Digital Marketing Masterclass sold to John Doe',
      amount: 45000,
      time: '2 minutes ago',
      icon: 'ShoppingCart',
      iconColor: 'text-success'
    },
    {
      id: 2,
      type: 'review',
      title: 'New 5-star review',
      description: 'Logo Design Bundle received excellent feedback',
      time: '15 minutes ago',
      icon: 'Star',
      iconColor: 'text-warning'
    },
    {
      id: 3,
      type: 'order',
      title: 'Order shipped',
      description: 'Skilldera T-Shirt order #SK-2024-0892 shipped',
      time: '1 hour ago',
      icon: 'Truck',
      iconColor: 'text-primary'
    },
    {
      id: 4,
      type: 'message',
      title: 'Customer inquiry',
      description: 'Question about 1-on-1 Coaching Session availability',
      time: '2 hours ago',
      icon: 'MessageCircle',
      iconColor: 'text-accent'
    },
    {
      id: 5,
      type: 'sale',
      title: 'Service booking',
      description: '1-on-1 Coaching Session booked for next week',
      amount: 25000,
      time: '3 hours ago',
      icon: 'Calendar',
      iconColor: 'text-success'
    },
    {
      id: 6,
      type: 'system',
      title: 'Product updated',
      description: 'Business Strategy Ebook status changed to Draft',
      time: '4 hours ago',
      icon: 'Settings',
      iconColor: 'text-muted-foreground'
    }
  ];

  const getActivityIcon = (activity) => {
    return (
      <div className={`p-2 rounded-full bg-muted ${activity?.iconColor}`}>
        <Icon name={activity?.icon} size={16} color="currentColor" />
      </div>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Recent Activity</h3>
          <p className="text-sm text-muted-foreground">Latest updates and notifications</p>
        </div>
        <button className="text-sm text-primary hover:text-primary/80 transition-colors">
          View All
        </button>
      </div>
      <div className="space-y-4">
        {activities?.map((activity, index) => (
          <div key={activity?.id} className="flex items-start space-x-3">
            {getActivityIcon(activity)}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-foreground truncate">
                  {activity?.title}
                </p>
                <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                  {activity?.time}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {activity?.description}
              </p>
              {activity?.amount && (
                <p className="text-sm font-medium text-success mt-1">
                  +{activity?.amount?.toLocaleString()} XAF
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <button className="w-full text-sm text-primary hover:text-primary/80 transition-colors font-medium">
          Load More Activities
        </button>
      </div>
    </div>
  );
};

export default ActivityFeed;