import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import UserLogin from './pages/user-login';
import AdminPanelDashboard from './pages/admin-panel-dashboard';
import ProductCreationWizard from './pages/product-creation-wizard';
import OrderManagement from './pages/order-management';
import LandingPage from './pages/landing-page';
import CreatorDashboard from './pages/creator-dashboard';
import PricingPage from './pages/pricing-page';
import FeaturesPage from './pages/features-page';
import UserAuthentication from './pages/user-authentication';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/admin-panel-dashboard" element={<AdminPanelDashboard />} />
        <Route path="/product-creation-wizard" element={<ProductCreationWizard />} />
        <Route path="/order-management" element={<OrderManagement />} />
        <Route path="/landing-page" element={<LandingPage />} />
        <Route path="/user-dashboard" element={<CreatorDashboard />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/register" element={<UserAuthentication />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
