import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ModerationQueue = () => {
  const [selectedItems, setSelectedItems] = useState([]);

  const moderationItems = [
    {
      id: 1,
      type: "product",
      title: "Advanced Photography Masterclass Bundle",
      creator: "Marie Dubois",
      category: "Digital Course",
      submittedAt: "2024-08-29 14:30",
      status: "pending",
      priority: "high",
      reason: "New creator verification required",
      thumbnail: "https://images.pexels.com/photos/606541/pexels-photo-606541.jpeg?w=150",
      price: "75,000 XAF"
    },
    {
      id: 2,
      type: "content",
      title: "Marketing Strategy Ebook",
      creator: "Jean Baptiste Kamga",
      category: "Digital Product",
      submittedAt: "2024-08-29 11:15",
      status: "flagged",
      priority: "medium",
      reason: "Copyright concern reported",
      thumbnail: "https://images.pixabay.com/photo/2016/11/19/14/00/code-1839406_960_720.jpg?w=150",
      price: "25,000 XAF"
    },
    {
      id: 3,
      type: "service",
      title: "1-on-1 Business Coaching Session",
      creator: "Aminata Diallo",
      category: "Service",
      submittedAt: "2024-08-29 09:45",
      status: "pending",
      priority: "low",
      reason: "Standard review process",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=150",
      price: "50,000 XAF"
    },
    {
      id: 4,
      type: "product",
      title: "Web Development Course Bundle",
      creator: "Paul Mbeki",
      category: "Digital Course",
      submittedAt: "2024-08-28 16:20",
      status: "review",
      priority: "high",
      reason: "Content quality assessment",
      thumbnail: "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?w=150",
      price: "120,000 XAF"
    }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: 'bg-warning/10 text-warning',
      flagged: 'bg-error/10 text-error',
      review: 'bg-accent/10 text-accent',
      approved: 'bg-success/10 text-success'
    };
    return statusConfig?.[status] || 'bg-muted text-muted-foreground';
  };

  const handleSelectItem = (itemId) => {
    setSelectedItems(prev =>
      prev?.includes(itemId)
        ? prev?.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleSelectAll = () => {
    setSelectedItems(
      selectedItems?.length === moderationItems?.length
        ? []
        : moderationItems?.map(item => item?.id)
    );
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk ${action} for items:`, selectedItems);
    setSelectedItems([]);
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <h3 className="text-lg font-semibold text-foreground">Content Moderation Queue</h3>
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-warning/10 text-warning">
              {moderationItems?.filter(item => item?.status === 'pending' || item?.status === 'flagged')?.length} Pending
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="Filter" iconPosition="left">
              Filter
            </Button>
            <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
              Export
            </Button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30">
            <tr>
              <th className="text-left p-4">
                <input
                  type="checkbox"
                  checked={selectedItems?.length === moderationItems?.length && moderationItems?.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-border"
                />
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Content</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Creator</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Priority</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Submitted</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {moderationItems?.map((item) => (
              <tr key={item?.id} className="hover:bg-muted/30 transition-colors duration-150">
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedItems?.includes(item?.id)}
                    onChange={() => handleSelectItem(item?.id)}
                    className="rounded border-border"
                  />
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
                      <Image
                        src={item?.thumbnail}
                        alt={item?.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{item?.title}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs text-muted-foreground">{item?.category}</span>
                        <span className="text-xs text-primary font-medium">{item?.price}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-sm text-foreground">{item?.creator}</span>
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(item?.status)}`}>
                    {item?.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-1">
                    <Icon 
                      name="AlertCircle" 
                      size={14} 
                      color="currentColor"
                      className={getPriorityColor(item?.priority)}
                    />
                    <span className={`text-sm font-medium capitalize ${getPriorityColor(item?.priority)}`}>
                      {item?.priority}
                    </span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-sm text-muted-foreground">{item?.submittedAt}</span>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" iconName="Eye">
                      Review
                    </Button>
                    <Button variant="success" size="sm" iconName="Check">
                      Approve
                    </Button>
                    <Button variant="destructive" size="sm" iconName="X">
                      Reject
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedItems?.length > 0 && (
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              {selectedItems?.length} item(s) selected
            </span>
            <div className="flex items-center space-x-2">
              <Button 
                variant="success" 
                size="sm"
                onClick={() => handleBulkAction('approve')}
              >
                Bulk Approve
              </Button>
              <Button 
                variant="destructive" 
                size="sm"
                onClick={() => handleBulkAction('reject')}
              >
                Bulk Reject
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleBulkAction('review')}
              >
                Mark for Review
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModerationQueue;