import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const LanguageToggle = ({ className = "" }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' }
  ];

  useEffect(() => {
    const savedLanguage = localStorage.getItem('skilldera-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const handleLanguageChange = (languageCode) => {
    setCurrentLanguage(languageCode);
    localStorage.setItem('skilldera-language', languageCode);
    setIsOpen(false);
    
    // Trigger language change event for i18next integration
    window.dispatchEvent(new CustomEvent('languageChanged', { 
      detail: { language: languageCode } 
    }));
  };

  const currentLang = languages?.find(lang => lang?.code === currentLanguage);

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-150"
        aria-label="Change language"
        aria-expanded={isOpen}
      >
        <span className="text-base">{currentLang?.flag}</span>
        <span className="hidden sm:inline">{currentLang?.label}</span>
        <Icon 
          name={isOpen ? "ChevronUp" : "ChevronDown"} 
          size={16} 
          color="currentColor" 
        />
      </button>
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-1020" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg shadow-dropdown z-1030">
            <div className="py-2">
              {languages?.map((language) => (
                <button
                  key={language?.code}
                  onClick={() => handleLanguageChange(language?.code)}
                  className={`w-full flex items-center space-x-3 px-4 py-2 text-sm text-left hover:bg-muted transition-colors duration-150 ${
                    currentLanguage === language?.code 
                      ? 'text-primary font-medium' :'text-popover-foreground'
                  }`}
                >
                  <span className="text-base">{language?.flag}</span>
                  <span>{language?.label}</span>
                  {currentLanguage === language?.code && (
                    <Icon 
                      name="Check" 
                      size={16} 
                      color="currentColor" 
                      className="ml-auto"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageToggle;