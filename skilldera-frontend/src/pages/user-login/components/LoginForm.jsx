import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const LoginForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);

  // Mock credentials for different user types
  const mockCredentials = {
    creator: { email: "creator@skilldera.com", password: "Creator123!" },
    customer: { email: "customer@skilldera.com", password: "Customer123!" },
    admin: { email: "admin@skilldera.com", password: "Admin123!" }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData?.password) {
      newErrors.password = "Password is required";
    } else if (formData?.password?.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (failedAttempts >= 3) {
      setErrors({ general: "Account temporarily locked due to multiple failed attempts. Please try again in 15 minutes." });
      return;
    }

    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const { email, password } = formData;
      
      // Check mock credentials
      if (email === mockCredentials?.creator?.email && password === mockCredentials?.creator?.password) {
        localStorage.setItem('skilldera-user', JSON.stringify({ type: 'creator', email }));
        navigate('/creator-dashboard');
      } else if (email === mockCredentials?.customer?.email && password === mockCredentials?.customer?.password) {
        localStorage.setItem('skilldera-user', JSON.stringify({ type: 'customer', email }));
        navigate('/homepage-landing');
      } else if (email === mockCredentials?.admin?.email && password === mockCredentials?.admin?.password) {
        localStorage.setItem('skilldera-user', JSON.stringify({ type: 'admin', email }));
        navigate('/admin-panel-dashboard');
      } else {
        setFailedAttempts(prev => prev + 1);
        setErrors({ 
          general: `Invalid email or password. ${3 - failedAttempts - 1} attempts remaining.\n\nDemo Credentials:\nCreator: creator@skilldera.com / Creator123!\nCustomer: customer@skilldera.com / Customer123!\nAdmin: admin@skilldera.com / Admin123!`
        });
      }
      
      setIsLoading(false);
    }, 1500);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {errors?.general && (
          <div className="p-4 bg-error/10 border border-error/20 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="AlertCircle" size={20} color="var(--color-error)" className="flex-shrink-0 mt-0.5" />
              <div className="text-sm text-error whitespace-pre-line">{errors?.general}</div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData?.email}
            onChange={handleInputChange}
            error={errors?.email}
            required
            disabled={isLoading}
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formData?.password}
              onChange={handleInputChange}
              error={errors?.password}
              required
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-3 top-9 p-1 text-muted-foreground hover:text-foreground transition-colors duration-150"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <Icon 
                name={showPassword ? "EyeOff" : "Eye"} 
                size={20} 
                color="currentColor" 
              />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Checkbox
            label="Remember me"
            name="rememberMe"
            checked={formData?.rememberMe}
            onChange={handleInputChange}
            disabled={isLoading}
          />

          <button
            type="button"
            className="text-sm text-primary hover:text-primary/80 transition-colors duration-150"
            onClick={() => {/* Handle forgot password */}}
          >
            Forgot Password?
          </button>
        </div>

        <Button
          type="submit"
          variant="default"
          size="lg"
          fullWidth
          loading={isLoading}
          disabled={failedAttempts >= 3}
        >
          Sign In
        </Button>
      </form>
    </div>
  );
};

export default LoginForm;