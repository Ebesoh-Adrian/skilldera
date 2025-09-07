import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthHeader from './components/AuthHeader';
import AuthTabs from './components/AuthTabs';
import SocialAuthButtons from './components/SocialAuthButtons';
import SignInForm from './components/SignInForm';
import SignUpForm from './components/SignUpForm';
import SecurityBadges from './components/SecurityBadges';
import TestimonialSidebar from './components/TestimonialSidebar';

const UserAuthentication = () => {
  const [activeTab, setActiveTab] = useState('signin');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', content: '' });
  const navigate = useNavigate();

  // Mock credentials for demo
  const mockCredentials = {
    admin: { email: 'admin@skilldera.com', password: 'admin123', role: 'admin' },
    user: { email: 'user@skilldera.com', password: 'user123', role: 'user' }
  };

  const handleSignIn = async (formData) => {
    setLoading(true);
    setMessage({ type: '', content: '' });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Check mock credentials
      const isAdmin = formData?.email === mockCredentials?.admin?.email && 
                     formData?.password === mockCredentials?.admin?.password;
      const isUser = formData?.email === mockCredentials?.user?.email && 
                    formData?.password === mockCredentials?.user?.password;

      if (isAdmin || isUser) {
        setMessage({ 
          type: 'success', 
          content: 'Sign in successful! Redirecting to dashboard...' 
        });
        
        // Simulate storing user session
        localStorage.setItem('user', JSON.stringify({
          email: formData?.email,
          role: isAdmin ? 'admin' : 'user',
          name: isAdmin ? 'Admin User' : 'John Doe'
        }));

        setTimeout(() => {
          navigate(isAdmin ? '/admin-dashboard' : '/user-dashboard');
        }, 1000);
      } else {
        setMessage({ 
          type: 'error', 
          content: 'Invalid credentials. Use admin@skilldera.com/admin123 or user@skilldera.com/user123' 
        });
      }
    } catch (error) {
      setMessage({ 
        type: 'error', 
        content: 'An error occurred. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (formData) => {
    setLoading(true);
    setMessage({ type: '', content: '' });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      setMessage({ 
        type: 'success', 
        content: 'Account created successfully! Please check your email for verification.' 
      });

      // Auto switch to sign in after successful registration
      setTimeout(() => {
        setActiveTab('signin');
        setMessage({ type: '', content: '' });
      }, 2000);
    } catch (error) {
      setMessage({ 
        type: 'error', 
        content: 'Registration failed. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSocialAuth = async (provider) => {
    setLoading(true);
    setMessage({ type: '', content: '' });

    try {
      // Simulate social auth
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage({ 
        type: 'success', 
        content: `${provider} authentication successful! Redirecting...` 
      });

      setTimeout(() => {
        navigate('/user-dashboard');
      }, 1000);
    } catch (error) {
      setMessage({ 
        type: 'error', 
        content: `${provider} authentication failed. Please try again.` 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AuthHeader />
      <div className="flex min-h-[calc(100vh-4rem)]">
        {/* Main Authentication Form */}
        <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
          <div className="w-full max-w-md">
            {/* Welcome Message */}
            <div className="text-center mb-8">
              <h1 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground mb-2">
                {activeTab === 'signin' ? 'Welcome back' : 'Create your account'}
              </h1>
              <p className="text-muted-foreground">
                {activeTab === 'signin' ?'Sign in to access your personalized dashboard' :'Join thousands of professionals growing their skills'
                }
              </p>
            </div>

            {/* Status Message */}
            {message?.content && (
              <div className={`mb-6 p-4 rounded-lg border ${
                message?.type === 'success' ?'bg-success/10 border-success text-success' :'bg-error/10 border-error text-error'
              }`}>
                <p className="text-sm font-medium">{message?.content}</p>
              </div>
            )}

            {/* Authentication Form */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
              <AuthTabs activeTab={activeTab} onTabChange={setActiveTab} />
              
              <SocialAuthButtons
                onGoogleAuth={() => handleSocialAuth('Google')}
                onLinkedInAuth={() => handleSocialAuth('LinkedIn')}
                loading={loading}
              />

              {activeTab === 'signin' ? (
                <SignInForm onSubmit={handleSignIn} loading={loading} />
              ) : (
                <SignUpForm onSubmit={handleSignUp} loading={loading} />
              )}
            </div>

            <SecurityBadges />
          </div>
        </div>

        {/* Testimonial Sidebar - Desktop Only */}
        <TestimonialSidebar />
      </div>
    </div>
  );
};

export default UserAuthentication;