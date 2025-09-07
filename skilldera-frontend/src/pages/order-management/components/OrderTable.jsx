import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import OrderStatusBadge from './OrderStatusBadge';
import OrderDetailsModal from './OrderDetailsModal';

const OrderTable = ({ orders, onBulkAction, onOrderUpdate }) => {
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'orderDate', direction: 'desc' });
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [selectedOrderDetails, setSelectedOrderDetails] = useState(null);

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedOrders(orders?.map(order => order?.id));
    } else {
      setSelectedOrders([]);
    }
  };

  const handleSelectOrder = (orderId, checked) => {
    if (checked) {
      setSelectedOrders([...selectedOrders, orderId]);
    } else {
      setSelectedOrders(selectedOrders?.filter(id => id !== orderId));
    }
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedOrders = [...orders]?.sort((a, b) => {
    if (sortConfig?.direction === 'asc') {
      return a?.[sortConfig?.key] > b?.[sortConfig?.key] ? 1 : -1;
    }
    return a?.[sortConfig?.key] < b?.[sortConfig?.key] ? 1 : -1;
  });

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

  const getSortIcon = (key) => {
    if (sortConfig?.key !== key) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  return (
    <>
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        {/* Bulk Actions Bar */}
        {selectedOrders?.length > 0 && (
          <div className="bg-primary/5 border-b border-border p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">
                {selectedOrders?.length} order{selectedOrders?.length > 1 ? 's' : ''} selected
              </span>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onBulkAction('processing', selectedOrders)}
                >
                  Mark Processing
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onBulkAction('shipped', selectedOrders)}
                >
                  Mark Shipped
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onBulkAction('completed', selectedOrders)}
                >
                  Mark Completed
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="w-12 p-4">
                  <Checkbox
                    checked={selectedOrders?.length === orders?.length && orders?.length > 0}
                    onChange={(e) => handleSelectAll(e?.target?.checked)}
                  />
                </th>
                <th className="text-left p-4">
                  <button
                    onClick={() => handleSort('orderId')}
                    className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary"
                  >
                    <span>Order ID</span>
                    <Icon name={getSortIcon('orderId')} size={16} />
                  </button>
                </th>
                <th className="text-left p-4">
                  <button
                    onClick={() => handleSort('customerName')}
                    className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary"
                  >
                    <span>Customer</span>
                    <Icon name={getSortIcon('customerName')} size={16} />
                  </button>
                </th>
                <th className="text-left p-4">
                  <span className="text-sm font-medium text-foreground">Product</span>
                </th>
                <th className="text-left p-4">
                  <button
                    onClick={() => handleSort('orderValue')}
                    className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary"
                  >
                    <span>Value</span>
                    <Icon name={getSortIcon('orderValue')} size={16} />
                  </button>
                </th>
                <th className="text-left p-4">
                  <span className="text-sm font-medium text-foreground">Status</span>
                </th>
                <th className="text-left p-4">
                  <button
                    onClick={() => handleSort('orderDate')}
                    className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary"
                  >
                    <span>Date</span>
                    <Icon name={getSortIcon('orderDate')} size={16} />
                  </button>
                </th>
                <th className="w-24 p-4">
                  <span className="text-sm font-medium text-foreground">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sortedOrders?.map((order) => (
                <React.Fragment key={order?.id}>
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <Checkbox
                        checked={selectedOrders?.includes(order?.id)}
                        onChange={(e) => handleSelectOrder(order?.id, e?.target?.checked)}
                      />
                    </td>
                    <td className="p-4">
                      <span className="font-mono text-sm text-primary">{order?.orderId}</span>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="font-medium text-foreground">{order?.customerName}</p>
                        <p className="text-sm text-muted-foreground">{order?.customerEmail}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="font-medium text-foreground">{order?.productName}</p>
                        <p className="text-sm text-muted-foreground capitalize">{order?.productType}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-semibold text-foreground">{formatCurrency(order?.orderValue)}</span>
                    </td>
                    <td className="p-4">
                      <OrderStatusBadge status={order?.status} />
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-muted-foreground">{formatDate(order?.orderDate)}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setExpandedOrder(expandedOrder === order?.id ? null : order?.id)}
                          iconName={expandedOrder === order?.id ? "ChevronUp" : "ChevronDown"}
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedOrderDetails(order)}
                          iconName="Eye"
                        />
                      </div>
                    </td>
                  </tr>
                  {expandedOrder === order?.id && (
                    <tr>
                      <td colSpan="8" className="p-4 bg-muted/20">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <h4 className="font-medium text-foreground mb-2">Customer Details</h4>
                            <p className="text-sm text-muted-foreground">{order?.customerPhone}</p>
                            <p className="text-sm text-muted-foreground">{order?.shippingAddress}</p>
                          </div>
                          <div>
                            <h4 className="font-medium text-foreground mb-2">Order Timeline</h4>
                            <div className="space-y-1">
                              <p className="text-sm text-muted-foreground">Placed: {formatDate(order?.orderDate)}</p>
                              {order?.processedDate && (
                                <p className="text-sm text-muted-foreground">Processed: {formatDate(order?.processedDate)}</p>
                              )}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium text-foreground mb-2">Quick Actions</h4>
                            <div className="flex flex-wrap gap-2">
                              <Button variant="outline" size="sm">Update Status</Button>
                              <Button variant="outline" size="sm">Contact Customer</Button>
                              {order?.productType === 'physical' && (
                                <Button variant="outline" size="sm">Add Tracking</Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden divide-y divide-border">
          {sortedOrders?.map((order) => (
            <div key={order?.id} className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    checked={selectedOrders?.includes(order?.id)}
                    onChange={(e) => handleSelectOrder(order?.id, e?.target?.checked)}
                  />
                  <div>
                    <p className="font-mono text-sm text-primary">{order?.orderId}</p>
                    <p className="text-sm text-muted-foreground">{formatDate(order?.orderDate)}</p>
                  </div>
                </div>
                <OrderStatusBadge status={order?.status} size="sm" />
              </div>
              
              <div className="space-y-2">
                <div>
                  <p className="font-medium text-foreground">{order?.customerName}</p>
                  <p className="text-sm text-muted-foreground">{order?.customerEmail}</p>
                </div>
                
                <div>
                  <p className="font-medium text-foreground">{order?.productName}</p>
                  <p className="text-sm text-muted-foreground capitalize">{order?.productType}</p>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">{formatCurrency(order?.orderValue)}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedOrderDetails(order)}
                    iconName="Eye"
                  >
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedOrderDetails && (
        <OrderDetailsModal
          order={selectedOrderDetails}
          isOpen={!!selectedOrderDetails}
          onClose={() => setSelectedOrderDetails(null)}
          onUpdate={onOrderUpdate}
        />
      )}
    </>
  );
};

export default OrderTable;