import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import OrderStatusBadge from './OrderStatusBadge';

const OrderDetailsModal = ({ order, isOpen, onClose, onUpdate }) => {
  const [activeTab, setActiveTab] = useState('details');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [newStatus, setNewStatus] = useState(order?.status || '');

  if (!isOpen || !order) return null;

  const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const tabs = [
    { id: 'details', label: 'Order Details', icon: 'FileText' },
    { id: 'customer', label: 'Customer Info', icon: 'User' },
    { id: 'timeline', label: 'Timeline', icon: 'Clock' },
    { id: 'actions', label: 'Actions', icon: 'Settings' }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-CM', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0
    })?.format(amount);
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('fr-CM', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })?.format(new Date(date));
  };

  const handleStatusUpdate = () => {
    onUpdate(order?.id, { status: newStatus, trackingNumber });
    onClose();
  };

  const timelineEvents = [
    { date: order?.orderDate, event: 'Order Placed', status: 'completed' },
    { date: order?.processedDate, event: 'Order Processed', status: order?.status === 'pending' ? 'pending' : 'completed' },
    { date: order?.shippedDate, event: 'Order Shipped', status: ['shipped', 'completed']?.includes(order?.status) ? 'completed' : 'pending' },
    { date: order?.completedDate, event: 'Order Completed', status: order?.status === 'completed' ? 'completed' : 'pending' }
  ]?.filter(event => event?.date || event?.status === 'completed');

  return (
    <div className="fixed inset-0 z-1100 bg-background/80 backdrop-blur-sm">
      <div className="fixed inset-4 md:inset-8 lg:inset-16 bg-card border border-border rounded-lg shadow-modal overflow-hidden">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div>
              <h2 className="text-xl font-semibold text-foreground">Order Details</h2>
              <p className="text-sm text-muted-foreground">Order ID: {order?.orderId}</p>
            </div>
            <div className="flex items-center space-x-3">
              <OrderStatusBadge status={order?.status} />
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                iconName="X"
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-border">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab?.id
                    ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span className="hidden sm:inline">{tab?.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'details' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Product Information</h3>
                    <div className="space-y-2">
                      <p><span className="text-muted-foreground">Product:</span> {order?.productName}</p>
                      <p><span className="text-muted-foreground">Type:</span> <span className="capitalize">{order?.productType}</span></p>
                      <p><span className="text-muted-foreground">Quantity:</span> {order?.quantity || 1}</p>
                      <p><span className="text-muted-foreground">Price:</span> {formatCurrency(order?.orderValue)}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Order Summary</h3>
                    <div className="space-y-2">
                      <p><span className="text-muted-foreground">Subtotal:</span> {formatCurrency(order?.orderValue)}</p>
                      <p><span className="text-muted-foreground">Tax:</span> {formatCurrency(order?.tax || 0)}</p>
                      <p><span className="text-muted-foreground">Shipping:</span> {formatCurrency(order?.shipping || 0)}</p>
                      <div className="pt-2 border-t border-border">
                        <p className="font-semibold"><span className="text-muted-foreground">Total:</span> {formatCurrency(order?.orderValue + (order?.tax || 0) + (order?.shipping || 0))}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {order?.productType === 'digital' && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Digital Product Access</h3>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-2">Download Analytics:</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                          <p className="text-lg font-semibold text-foreground">{order?.downloads || 0}</p>
                          <p className="text-xs text-muted-foreground">Downloads</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-semibold text-foreground">{order?.lastAccess ? formatDate(order?.lastAccess) : 'Never'}</p>
                          <p className="text-xs text-muted-foreground">Last Access</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'customer' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Customer Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <p><span className="text-muted-foreground">Name:</span> {order?.customerName}</p>
                      <p><span className="text-muted-foreground">Email:</span> {order?.customerEmail}</p>
                      <p><span className="text-muted-foreground">Phone:</span> {order?.customerPhone}</p>
                    </div>
                    <div className="space-y-2">
                      <p><span className="text-muted-foreground">Customer Type:</span> {order?.customerType || 'Regular'}</p>
                      <p><span className="text-muted-foreground">Previous Orders:</span> {order?.previousOrders || 0}</p>
                      <p><span className="text-muted-foreground">Total Spent:</span> {formatCurrency(order?.totalSpent || order?.orderValue)}</p>
                    </div>
                  </div>
                </div>

                {order?.shippingAddress && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Shipping Address</h3>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="whitespace-pre-line">{order?.shippingAddress}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'timeline' && (
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground mb-3">Order Timeline</h3>
                <div className="space-y-4">
                  {timelineEvents?.map((event, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className={`w-3 h-3 rounded-full mt-1 ${
                        event?.status === 'completed' ? 'bg-success' : 'bg-muted-foreground'
                      }`} />
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{event?.event}</p>
                        {event?.date && (
                          <p className="text-sm text-muted-foreground">{formatDate(event?.date)}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'actions' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Update Order Status</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                      label="Order Status"
                      options={statusOptions}
                      value={newStatus}
                      onChange={setNewStatus}
                    />
                    {order?.productType === 'physical' && (
                      <Input
                        label="Tracking Number"
                        placeholder="Enter tracking number"
                        value={trackingNumber}
                        onChange={(e) => setTrackingNumber(e?.target?.value)}
                      />
                    )}
                  </div>
                  <Button
                    variant="default"
                    onClick={handleStatusUpdate}
                    className="mt-4"
                  >
                    Update Order
                  </Button>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Communication</h3>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" iconName="Mail">
                      Email Customer
                    </Button>
                    <Button variant="outline" iconName="Phone">
                      Call Customer
                    </Button>
                    <Button variant="outline" iconName="MessageSquare">
                      Send SMS
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Additional Actions</h3>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" iconName="Download">
                      Generate Invoice
                    </Button>
                    <Button variant="outline" iconName="Printer">
                      Print Shipping Label
                    </Button>
                    <Button variant="destructive" iconName="RefreshCw">
                      Process Refund
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;