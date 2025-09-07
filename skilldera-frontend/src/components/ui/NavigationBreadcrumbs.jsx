import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from 'components/AppIcon';

const NavigationBreadcrumbs = ({ customBreadcrumbs = null }) => {
  const location = useLocation();

  // Route mapping for breadcrumb labels
  const routeLabels = {
    '/': 'Home',
    '/landing-page': 'Home',
    '/how-it-works': 'How it Works',
    '/features': 'Features',
    '/pricing': 'Pricing',
    '/learn': 'Learn',
    '/affiliate': 'Affiliate Network',
    '/login': 'Log In',
    '/register': 'Sign Up',
    '/dashboard': 'Dashboard',
    '/profile': 'Profile',
    '/settings': 'Settings',
    '/help': 'Help',
    '/contact': 'Contact'
  };

  // Generate breadcrumbs from current path
  const generateBreadcrumbs = () => {
    if (customBreadcrumbs) {
      return customBreadcrumbs;
    }

    const pathSegments = location?.pathname?.split('/')?.filter(segment => segment);
    
    // Always start with Home
    const breadcrumbs = [
      { label: 'Home', href: '/landing-page', isActive: false }
    ];

    // If we're on the landing page, return just Home
    if (location?.pathname === '/landing-page' || location?.pathname === '/') {
      breadcrumbs[0].isActive = true;
      return breadcrumbs;
    }

    // Build breadcrumbs from path segments
    let currentPath = '';
    pathSegments?.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === pathSegments?.length - 1;
      
      breadcrumbs?.push({
        label: routeLabels?.[currentPath] || segment?.charAt(0)?.toUpperCase() + segment?.slice(1),
        href: currentPath,
        isActive: isLast
      });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Don't render breadcrumbs if there's only one item (Home) and it's active
  if (breadcrumbs?.length === 1 && breadcrumbs?.[0]?.isActive) {
    return null;
  }

  return (
    <nav 
      className="flex items-center space-x-2 text-sm text-muted-foreground mb-6"
      aria-label="Breadcrumb navigation"
    >
      <ol className="flex items-center space-x-2">
        {breadcrumbs?.map((crumb, index) => (
          <li key={crumb?.href} className="flex items-center space-x-2">
            {index > 0 && (
              <Icon 
                name="ChevronRight" 
                size={14} 
                className="text-muted-foreground/60"
                aria-hidden="true"
              />
            )}
            
            {crumb?.isActive ? (
              <span 
                className="font-medium text-foreground"
                aria-current="page"
              >
                {crumb?.label}
              </span>
            ) : (
              <Link
                to={crumb?.href}
                className="hover:text-foreground transition-colors duration-200 hover:underline"
              >
                {crumb?.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default NavigationBreadcrumbs;