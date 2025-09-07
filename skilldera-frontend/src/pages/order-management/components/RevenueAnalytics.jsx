import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RevenueAnalytics = () => {
  const [timeRange, setTimeRange] = useState('week');
  const [isCollapsed, setIsCollapsed] = useState(false);

  const revenueData = [
    { date: '2025-08-24', revenue: 125000, orders: 8 },
    { date: '2025-08-25', revenue: 89000, orders: 5 },
    { date: '2025-08-26', revenue: 156000, orders: 12 },
    { date: '2025-08-27', revenue: 203000, orders: 15 },
    { date: '2025-08-28', revenue: 178000, orders: 11 },
    { date: '2025-08-29', revenue: 234000, orders: 18 },
    { date: '2025-08-30', revenue: 198000, orders: 14 }
  ];

  const fulfillmentMetrics = [
    { label: 'Avg. Processing Time', value: '2.3 hours', trend: 'down', icon: 'Clock' },
    { label: 'Fulfillment Rate', value: '94.2%', trend: 'up', icon: 'CheckCircle' },
    { label: 'Customer Satisfaction', value: '4.8/5', trend: 'up', icon: 'Star' },
    { label: 'Return Rate', value: '2.1%', trend: 'down', icon: 'RotateCcw' }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-CM', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0
    })?.format(amount);
  };

  const totalRevenue = revenueData?.reduce((sum, item) => sum + item?.revenue, 0);
  const totalOrders = revenueData?.reduce((sum, item) => sum + item?.orders, 0);
  const avgOrderValue = totalRevenue / totalOrders;

  return (
    <div className={`bg-card border border-border rounded-lg transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-full lg:w-80'}`}>
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <h3 className="text-lg font-semibold text-foreground">Revenue Analytics</h3>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            iconName={isCollapsed ? "ChevronLeft" : "ChevronRight"}
          />
        </div>
      </div>
      {!isCollapsed && (
        <div className="p-4 space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-primary/5 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="text-xl font-bold text-primary">{formatCurrency(totalRevenue)}</p>
                </div>
                <Icon name="TrendingUp" size={24} color="var(--color-primary)" />
              </div>
            </div>

            <div className="bg-success/5 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Orders</p>
                  <p className="text-xl font-bold text-success">{totalOrders}</p>
                </div>
                <Icon name="ShoppingBag" size={24} color="var(--color-success)" />
              </div>
            </div>

            <div className="bg-accent/5 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Order Value</p>
                  <p className="text-xl font-bold text-accent">{formatCurrency(avgOrderValue)}</p>
                </div>
                <Icon name="Calculator" size={24} color="var(--color-accent)" />
              </div>
            </div>
          </div>

          {/* Time Range Selector */}
          <div className="flex space-x-2">
            {['week', 'month', 'quarter']?.map((range) => (
              <Button
                key={range}
                variant={timeRange === range ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTimeRange(range)}
                className="capitalize"
              >
                {range}
              </Button>
            ))}
          </div>

          {/* Revenue Chart */}
          <div>
            <h4 className="font-medium text-foreground mb-3">Revenue Trend</h4>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis 
                    dataKey="date" 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                    tickFormatter={(value) => new Date(value)?.getDate()?.toString()}
                  />
                  <YAxis 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                    tickFormatter={(value) => `${value / 1000}k`}
                  />
                  <Tooltip 
                    formatter={(value) => [formatCurrency(value), 'Revenue']}
                    labelFormatter={(label) => new Date(label)?.toLocaleDateString('fr-CM')}
                    contentStyle={{
                      backgroundColor: 'var(--color-popover)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="var(--color-primary)" 
                    strokeWidth={2}
                    dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Orders Chart */}
          <div>
            <h4 className="font-medium text-foreground mb-3">Order Volume</h4>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis 
                    dataKey="date" 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                    tickFormatter={(value) => new Date(value)?.getDate()?.toString()}
                  />
                  <YAxis 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                  />
                  <Tooltip 
                    formatter={(value) => [value, 'Orders']}
                    labelFormatter={(label) => new Date(label)?.toLocaleDateString('fr-CM')}
                    contentStyle={{
                      backgroundColor: 'var(--color-popover)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar 
                    dataKey="orders" 
                    fill="var(--color-success)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Fulfillment Metrics */}
          <div>
            <h4 className="font-medium text-foreground mb-3">Fulfillment Metrics</h4>
            <div className="space-y-3">
              {fulfillmentMetrics?.map((metric, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Icon name={metric?.icon} size={16} color="var(--color-muted-foreground)" />
                    <span className="text-sm text-muted-foreground">{metric?.label}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-foreground">{metric?.value}</span>
                    <Icon 
                      name={metric?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                      size={14} 
                      color={metric?.trend === 'up' ? 'var(--color-success)' : 'var(--color-destructive)'} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RevenueAnalytics;