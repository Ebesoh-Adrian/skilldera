import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';
import Image from 'components/AppImage';

const CreatorJourney = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('skilldera-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const journeySteps = {
    en: [
      {
        id: 1,
        icon: "UserPlus",
        title: "Sign Up & Setup",
        description: "Create your creator account in under 2 minutes. Add your profile, bio, and start building your brand presence.",
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop",
        stats: "2 min setup"
      },
      {
        id: 2,
        icon: "Upload",
        title: "Upload Your Products",
        description: "Add your digital products, courses, services, or physical goods with our intuitive product creation tools.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
        stats: "Unlimited products"
      },
      {
        id: 3,
        icon: "Palette",
        title: "Customize Your Store",
        description: "Design your storefront with customizable themes, colors, and layouts that reflect your unique brand identity.",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
        stats: "50+ themes"
      },
      {
        id: 4,
        icon: "TrendingUp",
        title: "Start Selling & Growing",
        description: "Launch your store, track analytics, engage with customers, and scale your business with our marketing tools.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
        stats: "Real-time analytics"
      }
    ],
    fr: [
      {
        id: 1,
        icon: "UserPlus",
        title: "Inscription et Configuration",
        description: "Créez votre compte créateur en moins de 2 minutes. Ajoutez votre profil, bio et commencez à construire votre présence de marque.",
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop",
        stats: "Configuration 2 min"
      },
      {
        id: 2,
        icon: "Upload",
        title: "Téléchargez Vos Produits",
        description: "Ajoutez vos produits numériques, cours, services ou biens physiques avec nos outils de création de produits intuitifs.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
        stats: "Produits illimités"
      },
      {
        id: 3,
        icon: "Palette",
        title: "Personnalisez Votre Boutique",
        description: "Concevez votre vitrine avec des thèmes, couleurs et mises en page personnalisables qui reflètent votre identité de marque unique.",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
        stats: "50+ thèmes"
      },
      {
        id: 4,
        icon: "TrendingUp",
        title: "Commencez à Vendre et Grandir",
        description: "Lancez votre boutique, suivez les analyses, engagez avec les clients et développez votre entreprise avec nos outils marketing.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
        stats: "Analyses en temps réel"
      }
    ]
  };

  const sectionTitles = {
    en: {
      title: "Your Journey to Success",
      subtitle: "Follow these simple steps to transform your skills into a thriving online business"
    },
    fr: {
      title: "Votre Parcours vers le Succès",
      subtitle: "Suivez ces étapes simples pour transformer vos compétences en une entreprise en ligne prospère"
    }
  };

  const currentSteps = journeySteps?.[currentLanguage] || journeySteps?.en;
  const currentTitles = sectionTitles?.[currentLanguage] || sectionTitles?.en;

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              {currentTitles?.title}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              {currentTitles?.subtitle}
            </p>
          </div>

          {/* Journey Steps */}
          <div className="space-y-16 lg:space-y-24">
            {currentSteps?.map((step, index) => (
              <div
                key={step?.id}
                className={`flex flex-col lg:flex-row items-center gap-12 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Content Side */}
                <div className="flex-1 text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                        <Icon name={step?.icon} size={32} color="white" />
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-medium text-primary mb-1">
                          {currentLanguage === 'en' ? `Step ${step?.id}` : `Étape ${step?.id}`}
                        </div>
                        <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                          {step?.stats}
                        </div>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                    {step?.title}
                  </h3>
                  
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
                    {step?.description}
                  </p>

                  {/* Progress Indicator */}
                  <div className="mt-8 flex justify-center lg:justify-start">
                    <div className="flex space-x-2">
                      {currentSteps?.map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                            i <= index ? 'bg-primary' : 'bg-muted'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Image Side */}
                <div className="flex-1">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                    <div className="relative bg-white rounded-2xl shadow-elevation-3 p-4 transform group-hover:-rotate-1 transition-transform duration-500">
                      <Image
                        src={step?.image}
                        alt={step?.title}
                        className="w-full h-64 lg:h-80 object-cover rounded-lg"
                      />
                      
                      {/* Floating Step Number */}
                      <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg shadow-elevation-2">
                        {step?.id}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Connection Lines - Desktop Only */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent opacity-30"></div>
        </div>
      </div>
    </section>
  );
};

export default CreatorJourney;