import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';


const RevenueChart = () => {
  const [chartType, setChartType] = useState('bar');
  const [timeRange, setTimeRange] = useState('7d');

  const revenueData = [
    { name: 'Mon', revenue: 45000, orders: 23, creators: 12 },
    { name: 'Tue', revenue: 52000, orders: 28, creators: 15 },
    { name: 'Wed', revenue: 38000, orders: 19, creators: 10 },
    { name: 'Thu', revenue: 61000, orders: 32, creators: 18 },
    { name: 'Fri', revenue: 73000, orders: 41, creators: 22 },
    { name: 'Sat', revenue: 89000, orders: 48, creators: 25 },
    { name: 'Sun', revenue: 67000, orders: 35, creators: 19 }
  ];

  const monthlyData = [
    { name: 'Jan', revenue: 1250000, orders: 680, creators: 145 },
    { name: 'Feb', revenue: 1380000, orders: 742, creators: 158 },
    { name: 'Mar', revenue: 1520000, orders: 825, creators: 172 },
    { name: 'Apr', revenue: 1680000, orders: 891, creators: 189 },
    { name: 'May', revenue: 1850000, orders: 967, creators: 203 },
    { name: 'Jun', revenue: 2100000, orders: 1124, creators: 225 },
    { name: 'Jul', revenue: 2350000, orders: 1289, creators: 248 },
    { name: 'Aug', revenue: 2580000, orders: 1456, creators: 267 }
  ];

  const getCurrentData = () => {
    return timeRange === '7d' ? revenueData : monthlyData;
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('fr-CM', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0
    })?.format(value);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-dropdown">
          <p className="text-sm font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              />
              <span className="text-sm text-muted-foreground capitalize">{entry?.dataKey}:</span>
              <span className="text-sm font-medium text-foreground">
                {entry?.dataKey === 'revenue' ? formatCurrency(entry?.value) : entry?.value}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <h3 className="text-lg font-semibold text-foreground">Revenue Analytics</h3>
          <div className="flex items-center space-x-3">
            <div className="flex items-center bg-muted rounded-lg p-1">
              <button
                onClick={() => setTimeRange('7d')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors duration-150 ${
                  timeRange === '7d' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                7 Days
              </button>
              <button
                onClick={() => setTimeRange('30d')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors duration-150 ${
                  timeRange === '30d' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                8 Months
              </button>
            </div>
            <div className="flex items-center bg-muted rounded-lg p-1">
              <button
                onClick={() => setChartType('bar')}
                className={`p-2 rounded-md transition-colors duration-150 ${
                  chartType === 'bar' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name="BarChart3" size={16} color="currentColor" />
              </button>
              <button
                onClick={() => setChartType('line')}
                className={`p-2 rounded-md transition-colors duration-150 ${
                  chartType === 'line' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name="TrendingUp" size={16} color="currentColor" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'bar' ? (
              <BarChart data={getCurrentData()} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  tickFormatter={(value) => `${(value / 1000)?.toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="revenue" 
                  fill="var(--color-primary)" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            ) : (
              <LineChart data={getCurrentData()} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  tickFormatter={(value) => `${(value / 1000)?.toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="var(--color-primary)" 
                  strokeWidth={3}
                  dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">
              {formatCurrency(getCurrentData()?.reduce((sum, item) => sum + item?.revenue, 0))}
            </p>
            <p className="text-sm text-muted-foreground">Total Revenue</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">
              {getCurrentData()?.reduce((sum, item) => sum + item?.orders, 0)?.toLocaleString()}
            </p>
            <p className="text-sm text-muted-foreground">Total Orders</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">
              {Math.max(...getCurrentData()?.map(item => item?.creators))}
            </p>
            <p className="text-sm text-muted-foreground">Active Creators</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueChart;