import React, { useState, useEffect } from 'react';
import CreatorSidebar from '../../components/ui/CreatorSidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import OrderFilters from './components/OrderFilters';
import OrderTable from './components/OrderTable';
import RevenueAnalytics from './components/RevenueAnalytics';

const OrderManagement = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [filters, setFilters] = useState({});
  const [notifications, setNotifications] = useState([]);

  // Mock orders data
  const mockOrders = [
    {
      id: 'ORD-001',
      orderId: 'SKD-2025-001',
      customerName: 'Marie Dubois',
      customerEmail: 'marie.dubois@email.com',
      customerPhone: '+237 6 78 90 12 34',
      customerType: 'VIP',
      previousOrders: 5,
      totalSpent: 450000,
      productName: 'Complete Web Development Course',
      productType: 'course',
      orderValue: 89000,
      tax: 8900,
      shipping: 0,
      quantity: 1,
      status: 'completed',
      orderDate: '2025-08-28T10:30:00Z',
      processedDate: '2025-08-28T11:15:00Z',
      completedDate: '2025-08-28T12:00:00Z',
      shippingAddress: null,
      downloads: 3,
      lastAccess: '2025-08-30T08:20:00Z'
    },
    {
      id: 'ORD-002',
      orderId: 'SKD-2025-002',
      customerName: 'Jean-Paul Kamga',
      customerEmail: 'jp.kamga@email.com',
      customerPhone: '+237 6 55 44 33 22',
      customerType: 'Regular',
      previousOrders: 2,
      totalSpent: 156000,
      productName: 'Digital Marketing Ebook Bundle',
      productType: 'ebook',
      orderValue: 45000,
      tax: 4500,
      shipping: 0,
      quantity: 1,
      status: 'processing',
      orderDate: '2025-08-29T14:20:00Z',
      processedDate: '2025-08-29T15:00:00Z',
      shippingAddress: null,
      downloads: 0,
      lastAccess: null
    },
    {
      id: 'ORD-003',
      orderId: 'SKD-2025-003',
      customerName: 'Fatima Nkomo',
      customerEmail: 'fatima.nkomo@email.com',
      customerPhone: '+237 6 99 88 77 66',
      customerType: 'New',
      previousOrders: 0,
      totalSpent: 125000,
      productName: 'Business Consultation Session',
      productType: 'service',
      orderValue: 125000,
      tax: 12500,
      shipping: 0,
      quantity: 1,
      status: 'pending',
      orderDate: '2025-08-30T09:45:00Z',
      shippingAddress: null
    },
    {
      id: 'ORD-004',
      orderId: 'SKD-2025-004',
      customerName: 'Pierre Mballa',
      customerEmail: 'pierre.mballa@email.com',
      customerPhone: '+237 6 77 66 55 44',
      customerType: 'Regular',
      previousOrders: 3,
      totalSpent: 234000,
      productName: 'Skilldera Branded T-Shirt',
      productType: 'physical',
      orderValue: 25000,
      tax: 2500,
      shipping: 5000,
      quantity: 2,
      status: 'shipped',
      orderDate: '2025-08-27T16:30:00Z',
      processedDate: '2025-08-28T09:00:00Z',
      shippedDate: '2025-08-29T14:30:00Z',
      shippingAddress: `Pierre Mballa\nQuartier Bastos\nYaoundé, Cameroun\n+237 6 77 66 55 44`,
      trackingNumber: 'TRK123456789'
    },
    {
      id: 'ORD-005',
      orderId: 'SKD-2025-005',
      customerName: 'Aminata Sow',
      customerEmail: 'aminata.sow@email.com',
      customerPhone: '+237 6 88 99 00 11',
      customerType: 'VIP',
      previousOrders: 8,
      totalSpent: 567000,
      productName: 'Masterclass: Advanced Photography',
      productType: 'event',
      orderValue: 75000,
      tax: 7500,
      shipping: 0,
      quantity: 1,
      status: 'completed',
      orderDate: '2025-08-26T11:15:00Z',
      processedDate: '2025-08-26T11:30:00Z',
      completedDate: '2025-08-29T18:00:00Z',
      shippingAddress: null
    },
    {
      id: 'ORD-006',
      orderId: 'SKD-2025-006',
      customerName: 'Claude Essomba',
      customerEmail: 'claude.essomba@email.com',
      customerPhone: '+237 6 44 33 22 11',
      customerType: 'Regular',
      previousOrders: 1,
      totalSpent: 89000,
      productName: 'Graphic Design Templates Pack',
      productType: 'digital',
      orderValue: 35000,
      tax: 3500,
      shipping: 0,
      quantity: 1,
      status: 'cancelled',
      orderDate: '2025-08-25T13:20:00Z',
      shippingAddress: null,
      downloads: 0,
      lastAccess: null
    }
  ];

  useEffect(() => {
    setOrders(mockOrders);
    setFilteredOrders(mockOrders);
    
    // Mock notifications for new orders
    const newOrderNotifications = [
      {
        id: 1,
        type: 'new_order',
        message: 'New order from Marie Dubois - SKD-2025-001',
        timestamp: new Date(Date.now() - 300000),
        read: false
      },
      {
        id: 2,
        type: 'status_update',
        message: 'Order SKD-2025-004 has been shipped',
        timestamp: new Date(Date.now() - 900000),
        read: false
      }
    ];
    setNotifications(newOrderNotifications);
  }, []);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    
    let filtered = [...orders];
    
    // Apply search filter
    if (newFilters?.search) {
      const searchTerm = newFilters?.search?.toLowerCase();
      filtered = filtered?.filter(order => 
        order?.orderId?.toLowerCase()?.includes(searchTerm) ||
        order?.customerName?.toLowerCase()?.includes(searchTerm) ||
        order?.customerEmail?.toLowerCase()?.includes(searchTerm) ||
        order?.productName?.toLowerCase()?.includes(searchTerm)
      );
    }
    
    // Apply status filter
    if (newFilters?.status) {
      filtered = filtered?.filter(order => order?.status === newFilters?.status);
    }
    
    // Apply product type filter
    if (newFilters?.productType) {
      filtered = filtered?.filter(order => order?.productType === newFilters?.productType);
    }
    
    // Apply customer segment filter
    if (newFilters?.customerSegment) {
      filtered = filtered?.filter(order => {
        switch (newFilters?.customerSegment) {
          case 'new':
            return order?.customerType === 'New';
          case 'returning':
            return order?.customerType === 'Regular';
          case 'vip':
            return order?.customerType === 'VIP';
          default:
            return true;
        }
      });
    }
    
    setFilteredOrders(filtered);
  };

  const handleBulkAction = (action, orderIds) => {
    const updatedOrders = orders?.map(order => {
      if (orderIds?.includes(order?.id)) {
        return { ...order, status: action };
      }
      return order;
    });
    
    setOrders(updatedOrders);
    setFilteredOrders(updatedOrders?.filter(order => 
      filteredOrders?.some(fo => fo?.id === order?.id)
    ));
    
    // Show success notification
    const notification = {
      id: Date.now(),
      type: 'success',
      message: `${orderIds?.length} order(s) updated to ${action}`,
      timestamp: new Date(),
      read: false
    };
    setNotifications(prev => [notification, ...prev]);
  };

  const handleOrderUpdate = (orderId, updates) => {
    const updatedOrders = orders?.map(order => {
      if (order?.id === orderId) {
        return { ...order, ...updates };
      }
      return order;
    });
    
    setOrders(updatedOrders);
    setFilteredOrders(updatedOrders?.filter(order => 
      filteredOrders?.some(fo => fo?.id === order?.id)
    ));
  };

  const unreadNotifications = notifications?.filter(n => !n?.read)?.length;

  return (
    <div className="min-h-screen bg-background">
      <CreatorSidebar 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'} pb-20 lg:pb-0`}>
        {/* Header */}
        <div className="sticky top-0 z-50 bg-background border-b border-border">
          <div className="flex items-center justify-between h-16 px-4 lg:px-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Order Management</h1>
              <p className="text-sm text-muted-foreground">Track and manage customer orders</p>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Bell"
                  className="relative"
                >
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center">
                      {unreadNotifications}
                    </span>
                  )}
                </Button>
              </div>
              
              {/* Quick Actions */}
              <Button
                variant="outline"
                size="sm"
                iconName="Download"
                iconPosition="left"
              >
                Export Orders
              </Button>
              
              <Button
                variant="default"
                size="sm"
                iconName="Plus"
                iconPosition="left"
              >
                Manual Order
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-6 p-4 lg:p-6">
          {/* Orders Section */}
          <div className="flex-1 space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <p className="text-2xl font-bold text-foreground">{orders?.length}</p>
                  </div>
                  <Icon name="ShoppingBag" size={24} color="var(--color-primary)" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending</p>
                    <p className="text-2xl font-bold text-warning">
                      {orders?.filter(o => o?.status === 'pending')?.length}
                    </p>
                  </div>
                  <Icon name="Clock" size={24} color="var(--color-warning)" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Processing</p>
                    <p className="text-2xl font-bold text-primary">
                      {orders?.filter(o => o?.status === 'processing')?.length}
                    </p>
                  </div>
                  <Icon name="Zap" size={24} color="var(--color-primary)" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Completed</p>
                    <p className="text-2xl font-bold text-success">
                      {orders?.filter(o => o?.status === 'completed')?.length}
                    </p>
                  </div>
                  <Icon name="CheckCircle" size={24} color="var(--color-success)" />
                </div>
              </div>
            </div>

            {/* Filters */}
            <OrderFilters 
              onFiltersChange={handleFiltersChange}
              activeFilters={filters}
            />

            {/* Orders Table */}
            <OrderTable 
              orders={filteredOrders}
              onBulkAction={handleBulkAction}
              onOrderUpdate={handleOrderUpdate}
            />
          </div>

          {/* Analytics Sidebar */}
          <RevenueAnalytics />
        </div>
      </div>
    </div>
  );
};

export default OrderManagement;