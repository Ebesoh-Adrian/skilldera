import React, { useState, useEffect } from 'react';
import AdminNavigation from '../../components/ui/AdminNavigation';
import LanguageToggle from '../../components/ui/LanguageToggle';
import MetricsCard from './components/MetricsCard';
import ActivityFeed from './components/ActivityFeed';
import SystemStatus from './components/SystemStatus';
import UserManagementTable from './components/UserManagementTable';
import RevenueChart from './components/RevenueChart';
import ModerationQueue from './components/ModerationQueue';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AdminPanelDashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('skilldera-language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const translations = {
    en: {
      title: "Admin Dashboard",
      subtitle: "Platform Overview & Management",
      totalUsers: "Total Users",
      activeCreators: "Active Creators", 
      monthlyRevenue: "Monthly Revenue",
      totalOrders: "Total Orders",
      systemHealth: "System Health",
      conversionRate: "Conversion Rate",
      avgOrderValue: "Avg Order Value",
      customerSatisfaction: "Customer Satisfaction",
      quickActions: "Quick Actions",
      sendAnnouncement: "Send Announcement",
      exportData: "Export Data",
      systemMaintenance: "System Maintenance",
      viewReports: "View Reports"
    },
    fr: {
      title: "Tableau de Bord Admin",
      subtitle: "Aperçu et Gestion de la Plateforme",
      totalUsers: "Utilisateurs Totaux",
      activeCreators: "Créateurs Actifs",
      monthlyRevenue: "Revenus Mensuels", 
      totalOrders: "Commandes Totales",
      systemHealth: "Santé du Système",
      conversionRate: "Taux de Conversion",
      avgOrderValue: "Valeur Moyenne Commande",
      customerSatisfaction: "Satisfaction Client",
      quickActions: "Actions Rapides",
      sendAnnouncement: "Envoyer Annonce",
      exportData: "Exporter Données",
      systemMaintenance: "Maintenance Système",
      viewReports: "Voir Rapports"
    }
  };

  const t = translations?.[currentLanguage];

  const metricsData = [
    {
      title: t?.totalUsers,
      value: "12,847",
      change: "+12.5%",
      changeType: "positive",
      icon: "Users",
      description: "Total registered users"
    },
    {
      title: t?.activeCreators,
      value: "2,156",
      change: "+8.2%",
      changeType: "positive", 
      icon: "UserCheck",
      description: "Creators with active products"
    },
    {
      title: t?.monthlyRevenue,
      value: "2,580,000 XAF",
      change: "+15.3%",
      changeType: "positive",
      icon: "TrendingUp",
      description: "Revenue for August 2024"
    },
    {
      title: t?.totalOrders,
      value: "8,924",
      change: "+6.8%",
      changeType: "positive",
      icon: "ShoppingCart",
      description: "Orders this month"
    },
    {
      title: t?.systemHealth,
      value: "99.8%",
      change: "+0.2%",
      changeType: "positive",
      icon: "Activity",
      description: "System uptime"
    },
    {
      title: t?.conversionRate,
      value: "3.2%",
      change: "-0.4%",
      changeType: "negative",
      icon: "Target",
      description: "Visitor to customer conversion"
    },
    {
      title: t?.avgOrderValue,
      value: "89,500 XAF",
      change: "+4.1%",
      changeType: "positive",
      icon: "DollarSign",
      description: "Average order value"
    },
    {
      title: t?.customerSatisfaction,
      value: "4.7/5",
      change: "+0.1",
      changeType: "positive",
      icon: "Star",
      description: "Customer rating average"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation 
        isCollapsed={sidebarCollapsed} 
        onToggleCollapse={toggleSidebar}
      />
      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'} lg:pt-0 pt-16`}>
        {/* Header */}
        <div className="sticky top-0 z-50 bg-background border-b border-border">
          <div className="flex items-center justify-between h-16 px-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{t?.title}</h1>
              <p className="text-sm text-muted-foreground">{t?.subtitle}</p>
            </div>
            <div className="flex items-center space-x-4">
              <LanguageToggle />
              <Button variant="outline" size="sm" iconName="Bell" iconPosition="left">
                <span className="hidden sm:inline">Notifications</span>
              </Button>
              <div className="w-8 h-8 bg-destructive rounded-full flex items-center justify-center">
                <Icon name="Shield" size={16} color="white" />
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-6 space-y-6">
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {metricsData?.map((metric, index) => (
              <MetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                description={metric?.description}
              />
            ))}
          </div>

          {/* Quick Actions */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">{t?.quickActions}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button variant="outline" iconName="Megaphone" iconPosition="left" fullWidth>
                {t?.sendAnnouncement}
              </Button>
              <Button variant="outline" iconName="Download" iconPosition="left" fullWidth>
                {t?.exportData}
              </Button>
              <Button variant="outline" iconName="Settings" iconPosition="left" fullWidth>
                {t?.systemMaintenance}
              </Button>
              <Button variant="outline" iconName="BarChart3" iconPosition="left" fullWidth>
                {t?.viewReports}
              </Button>
            </div>
          </div>

          {/* Charts and Analytics */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <RevenueChart />
            </div>
            <div className="space-y-6">
              <SystemStatus />
              <ActivityFeed />
            </div>
          </div>

          {/* Management Tables */}
          <div className="space-y-6">
            <UserManagementTable />
            <ModerationQueue />
          </div>
        </div>
      </div>
      {/* Mobile Bottom Padding */}
      <div className="lg:hidden h-20"></div>
    </div>
  );
};

export default AdminPanelDashboard;