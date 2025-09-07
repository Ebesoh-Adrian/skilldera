import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import CreatorSidebar from '../../components/ui/CreatorSidebar';
import LanguageToggle from '../../components/ui/LanguageToggle';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import MetricsCard from './components/MetricsCard';
import SalesChart from './components/SalesChart';
import ProductsTable from './components/ProductsTable';
import RevenueBreakdown from './components/RevenueBreakdown';
import ActivityFeed from './components/ActivityFeed';
import QuickActions from './components/QuickActions';

const CreatorDashboard = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('skilldera-language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  const content = {
    en: {
      pageTitle: 'Creator Dashboard - Skilldera',
      welcomeTitle: 'Welcome back, Creator!',
      welcomeSubtitle: 'Here\'s what\'s happening with your business today',
      totalRevenue: 'Total Revenue',
      activeProducts: 'Active Products',
      recentOrders: 'Recent Orders',
      customerEngagement: 'Customer Engagement'
    },
    fr: {
      pageTitle: 'Tableau de Bord Créateur - Skilldera',
      welcomeTitle: 'Bon retour, Créateur !',
      welcomeSubtitle: 'Voici ce qui se passe avec votre entreprise aujourd\'hui',
      totalRevenue: 'Chiffre d\'Affaires Total',
      activeProducts: 'Produits Actifs',
      recentOrders: 'Commandes Récentes',
      customerEngagement: 'Engagement Client'
    }
  };

  const t = content?.[currentLanguage];

  const metricsData = [
    {
      title: t?.totalRevenue,
      value: 8572000,
      change: 12.5,
      changeType: 'positive',
      icon: 'DollarSign',
      currency: true
    },
    {
      title: t?.activeProducts,
      value: 4,
      change: 0,
      changeType: 'neutral',
      icon: 'Package'
    },
    {
      title: t?.recentOrders,
      value: 23,
      change: 8.2,
      changeType: 'positive',
      icon: 'ShoppingCart'
    },
    {
      title: t?.customerEngagement,
      value: 89,
      change: -2.1,
      changeType: 'negative',
      icon: 'Users'
    }
  ];

  return (
    <>
      <Helmet>
        <title>{t?.pageTitle}</title>
        <meta name="description" content="Manage your products, track sales, and grow your business with Skilldera's comprehensive creator dashboard." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <CreatorSidebar 
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}`}>
          {/* Header */}
          <header className="sticky top-0 z-40 bg-background border-b border-border">
            <div className="flex items-center justify-between h-16 px-4 lg:px-6">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                  className="hidden lg:flex p-2 rounded-lg hover:bg-muted transition-colors duration-150"
                  aria-label="Toggle sidebar"
                >
                  <Icon 
                    name={sidebarCollapsed ? "PanelLeftOpen" : "PanelLeftClose"} 
                    size={20} 
                    color="currentColor" 
                  />
                </button>
                <div>
                  <h1 className="text-xl font-semibold text-foreground">{t?.welcomeTitle}</h1>
                  <p className="text-sm text-muted-foreground hidden sm:block">{t?.welcomeSubtitle}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <LanguageToggle />
                <Button variant="ghost" size="icon">
                  <Icon name="Bell" size={20} color="currentColor" />
                </Button>
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} color="white" />
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="p-4 lg:p-6 pb-20 lg:pb-6">
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {metricsData?.map((metric, index) => (
                <MetricsCard
                  key={index}
                  title={metric?.title}
                  value={metric?.value}
                  change={metric?.change}
                  changeType={metric?.changeType}
                  icon={metric?.icon}
                  currency={metric?.currency}
                />
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="lg:col-span-2">
                <SalesChart />
              </div>
              <div>
                <RevenueBreakdown />
              </div>
            </div>

            {/* Products Table */}
            <div className="mb-8">
              <ProductsTable />
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ActivityFeed />
              <QuickActions />
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default CreatorDashboard;