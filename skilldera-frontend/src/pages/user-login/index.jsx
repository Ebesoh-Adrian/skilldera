import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PublicHeader from '../../components/ui/PublicHeader';
import LanguageToggle from '../../components/ui/LanguageToggle';
import LoginForm from './components/LoginForm';
import SocialLogin from './components/SocialLogin';
import LoginHeader from './components/LoginHeader';
import SecurityFeatures from './components/SecurityFeatures';

const UserLogin = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const user = localStorage.getItem('skilldera-user');
    if (user) {
      const userData = JSON.parse(user);
      if (userData?.type === 'creator') {
        navigate('/creator-dashboard');
      } else if (userData?.type === 'admin') {
        navigate('/admin-panel-dashboard');
      } else {
        navigate('/homepage-landing');
      }
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <main className="pt-16">
        <div className="min-h-screen flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md">
            {/* Language Toggle */}
            <div className="flex justify-end mb-6">
              <LanguageToggle />
            </div>

            {/* Login Card */}
            <div className="bg-card border border-border rounded-xl shadow-modal p-8">
              <LoginHeader />
              <LoginForm />
              <div className="mt-6">
                <SocialLogin />
              </div>
              <SecurityFeatures />
            </div>

            {/* Footer Links */}
            <div className="mt-8 text-center space-y-4">
              <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
                <a href="#privacy" className="hover:text-foreground transition-colors duration-150">
                  Privacy Policy
                </a>
                <a href="#terms" className="hover:text-foreground transition-colors duration-150">
                  Terms of Service
                </a>
                <a href="#support" className="hover:text-foreground transition-colors duration-150">
                  Support
                </a>
              </div>
              
              <p className="text-xs text-muted-foreground">
                © {new Date()?.getFullYear()} Skilldera. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserLogin;