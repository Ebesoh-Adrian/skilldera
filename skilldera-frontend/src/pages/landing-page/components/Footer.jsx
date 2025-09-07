import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from 'components/AppIcon';

const Footer = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const currentYear = new Date()?.getFullYear();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('skilldera-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const footerContent = {
    en: {
      tagline: "Empowering African creators to build, sell, and scale their digital businesses.",
      quickLinks: "Quick Links",
      platform: "Platform",
      support: "Support",
      legal: "Legal",
      newsletter: "Stay Updated",
      newsletterText: "Get the latest updates, tips, and success stories delivered to your inbox.",
      emailPlaceholder: "Enter your email",
      subscribeButton: "Subscribe",
      copyright: `© ${currentYear} Skilldera. All rights reserved.`,
      madeWith: "Made with ❤️ for African creators"
    },
    fr: {
      tagline: "Autonomiser les créateurs africains pour construire, vendre et développer leurs entreprises numériques.",
      quickLinks: "Liens Rapides",
      platform: "Plateforme",
      support: "Support",
      legal: "Légal",
      newsletter: "Restez Informé",
      newsletterText: "Recevez les dernières mises à jour, conseils et histoires de succès dans votre boîte de réception.",
      emailPlaceholder: "Entrez votre email",
      subscribeButton: "S\'abonner",
      copyright: `© ${currentYear} Skilldera. Tous droits réservés.`,
      madeWith: "Fait avec ❤️ pour les créateurs africains"
    }
  };

  const navigationLinks = {
    en: {
      quickLinks: [
        { label: "How it Works", href: "/how-it-works" },
        { label: "Features", href: "/features" },
        { label: "Pricing", href: "/pricing" },
        { label: "Learn", href: "/learn" }
      ],
      platform: [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Analytics", href: "/analytics" },
        { label: "Marketing Tools", href: "/marketing" },
        { label: "Affiliate Network", href: "/affiliate" }
      ],
      support: [
        { label: "Help Center", href: "/help" },
        { label: "Contact Us", href: "/contact" },
        { label: "Community", href: "/community" },
        { label: "API Documentation", href: "/api-docs" }
      ],
      legal: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Cookie Policy", href: "/cookies" },
        { label: "GDPR Compliance", href: "/gdpr" }
      ]
    },
    fr: {
      quickLinks: [
        { label: "Comment ça marche", href: "/how-it-works" },
        { label: "Fonctionnalités", href: "/features" },
        { label: "Tarification", href: "/pricing" },
        { label: "Apprendre", href: "/learn" }
      ],
      platform: [
        { label: "Tableau de bord", href: "/dashboard" },
        { label: "Analyses", href: "/analytics" },
        { label: "Outils Marketing", href: "/marketing" },
        { label: "Réseau d\'Affiliation", href: "/affiliate" }
      ],
      support: [
        { label: "Centre d\'Aide", href: "/help" },
        { label: "Nous Contacter", href: "/contact" },
        { label: "Communauté", href: "/community" },
        { label: "Documentation API", href: "/api-docs" }
      ],
      legal: [
        { label: "Politique de Confidentialité", href: "/privacy" },
        { label: "Conditions d\'Utilisation", href: "/terms" },
        { label: "Politique des Cookies", href: "/cookies" },
        { label: "Conformité RGPD", href: "/gdpr" }
      ]
    }
  };

  const socialLinks = [
    { name: "Facebook", icon: "Facebook", href: "https://facebook.com/skilldera", color: "hover:text-blue-600" },
    { name: "Twitter", icon: "Twitter", href: "https://twitter.com/skilldera", color: "hover:text-blue-400" },
    { name: "Instagram", icon: "Instagram", href: "https://instagram.com/skilldera", color: "hover:text-pink-600" },
    { name: "LinkedIn", icon: "Linkedin", href: "https://linkedin.com/company/skilldera", color: "hover:text-blue-700" },
    { name: "YouTube", icon: "Youtube", href: "https://youtube.com/skilldera", color: "hover:text-red-600" }
  ];

  const currentContent = footerContent?.[currentLanguage] || footerContent?.en;
  const currentLinks = navigationLinks?.[currentLanguage] || navigationLinks?.en;

  const handleNewsletterSubmit = (e) => {
    e?.preventDefault();
    const email = e?.target?.email?.value;
    if (email) {
      alert(currentLanguage === 'en' ?'Thank you for subscribing! You will receive updates soon.' :'Merci de vous être abonné ! Vous recevrez bientôt des mises à jour.'
      );
      e?.target?.reset();
    }
  };

  const Logo = () => (
    <Link to="/landing-page" className="flex items-center space-x-2 group">
      <div className="flex items-center space-x-1">
        <div className="w-2 h-2 bg-primary rounded-full transition-all duration-200 group-hover:scale-110"></div>
        <div className="w-2 h-2 bg-accent rounded-full transition-all duration-200 group-hover:scale-110 delay-75"></div>
        <div className="w-2 h-2 bg-secondary rounded-full transition-all duration-200 group-hover:scale-110 delay-150"></div>
        <div className="w-2 h-2 bg-primary rounded-full transition-all duration-200 group-hover:scale-110 delay-200"></div>
      </div>
      <span className="text-xl font-semibold text-foreground tracking-tight">
        Skilldera
      </span>
    </Link>
  );

  return (
    <footer className="bg-surface border-t border-border">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <Logo />
              <p className="text-muted-foreground mt-4 leading-relaxed max-w-sm">
                {currentContent?.tagline}
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4 mt-6">
                {socialLinks?.map((social) => (
                  <a
                    key={social?.name}
                    href={social?.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-muted rounded-full flex items-center justify-center text-muted-foreground transition-all duration-200 hover:bg-primary hover:text-white ${social?.color}`}
                    aria-label={social?.name}
                  >
                    <Icon name={social?.icon} size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">
                {currentContent?.quickLinks}
              </h4>
              <ul className="space-y-3">
                {currentLinks?.quickLinks?.map((link) => (
                  <li key={link?.href}>
                    <Link
                      to={link?.href}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {link?.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Platform */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">
                {currentContent?.platform}
              </h4>
              <ul className="space-y-3">
                {currentLinks?.platform?.map((link) => (
                  <li key={link?.href}>
                    <Link
                      to={link?.href}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {link?.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">
                {currentContent?.support}
              </h4>
              <ul className="space-y-3">
                {currentLinks?.support?.map((link) => (
                  <li key={link?.href}>
                    <Link
                      to={link?.href}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {link?.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">
                {currentContent?.newsletter}
              </h4>
              <p className="text-muted-foreground text-sm mb-4">
                {currentContent?.newsletterText}
              </p>
              
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <input
                  type="email"
                  name="email"
                  placeholder={currentContent?.emailPlaceholder}
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <span>{currentContent?.subscribeButton}</span>
                  <Icon name="Send" size={14} />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              {currentContent?.copyright}
            </div>
            
            <div className="flex items-center space-x-6">
              {/* Legal Links */}
              <div className="flex items-center space-x-4 text-sm">
                {currentLinks?.legal?.map((link, index) => (
                  <React.Fragment key={link?.href}>
                    <Link
                      to={link?.href}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {link?.label}
                    </Link>
                    {index < currentLinks?.legal?.length - 1 && (
                      <span className="text-muted-foreground/50">•</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
          
          {/* Made with Love */}
          <div className="text-center mt-6">
            <p className="text-sm text-muted-foreground">
              {currentContent?.madeWith}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;