import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const RevenueBreakdown = () => {
  const revenueData = [
    { name: 'Courses', value: 5715000, color: '#2563EB' },
    { name: 'Digital Products', value: 1335000, color: '#10B981' },
    { name: 'Services', value: 850000, color: '#F59E0B' },
    { name: 'Physical Goods', value: 672000, color: '#EF4444' },
    { name: 'Ebooks', value: 0, color: '#8B5CF6' }
  ];

  const totalRevenue = revenueData?.reduce((sum, item) => sum + item?.value, 0);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0];
      const percentage = ((data?.value / totalRevenue) * 100)?.toFixed(1);
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-dropdown">
          <p className="text-sm font-medium text-popover-foreground mb-1">{data?.name}</p>
          <p className="text-sm text-primary">
            {data?.value?.toLocaleString()} XAF ({percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }) => {
    return (
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {payload?.map((entry, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry?.color }}
            />
            <span className="text-sm text-muted-foreground">{entry?.value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-1">Revenue Breakdown</h3>
        <p className="text-sm text-muted-foreground">Revenue distribution by product type</p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={revenueData?.filter(item => item?.value > 0)}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              paddingAngle={2}
              dataKey="value"
            >
              {revenueData?.filter(item => item?.value > 0)?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry?.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">
              {totalRevenue?.toLocaleString()} XAF
            </p>
            <p className="text-sm text-muted-foreground">Total Revenue</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">
              {revenueData?.filter(item => item?.value > 0)?.length}
            </p>
            <p className="text-sm text-muted-foreground">Active Categories</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueBreakdown;