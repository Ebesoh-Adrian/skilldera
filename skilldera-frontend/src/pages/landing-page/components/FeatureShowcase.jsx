import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';

const FeatureShowcase = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('skilldera-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const features = {
    en: [
      {
        id: 1,
        icon: "FileText",
        title: "Digital Products",
        description: "Sell digital content, design packs, templates, and creative bundles with instant delivery and secure downloads.",
        color: "bg-blue-500"
      },
      {
        id: 2,
        icon: "BookOpen",
        title: "Ebooks & Publications",
        description: "Distribute your written works with both downloadable and protected reading options for maximum reach.",
        color: "bg-green-500"
      },
      {
        id: 3,
        icon: "GraduationCap",
        title: "Courses & Memberships",
        description: "Host unlimited video courses with content security, student management, and progress tracking.",
        color: "bg-purple-500"
      },
      {
        id: 4,
        icon: "Calendar",
        title: "Event Tickets",
        description: "Sell tickets for masterclasses, workshops, and training sessions with automated booking management.",
        color: "bg-orange-500"
      },
      {
        id: 5,
        icon: "Users",
        title: "Services & Coaching",
        description: "Offer consultations, coaching sessions, and professional services with integrated scheduling tools.",
        color: "bg-red-500"
      },
      {
        id: 6,
        icon: "Package",
        title: "Physical Goods",
        description: "Expand your marketplace with physical products from clothing to electronics with inventory management.",
        color: "bg-indigo-500"
      }
    ],
    fr: [
      {
        id: 1,
        icon: "FileText",
        title: "Produits Numériques",
        description: "Vendez du contenu numérique, des packs de design, des modèles et des bundles créatifs avec livraison instantanée.",
        color: "bg-blue-500"
      },
      {
        id: 2,
        icon: "BookOpen",
        title: "Ebooks et Publications",
        description: "Distribuez vos œuvres écrites avec des options de lecture téléchargeables et protégées pour une portée maximale.",
        color: "bg-green-500"
      },
      {
        id: 3,
        icon: "GraduationCap",
        title: "Cours et Adhésions",
        description: "Hébergez des cours vidéo illimités avec sécurité du contenu, gestion des étudiants et suivi des progrès.",
        color: "bg-purple-500"
      },
      {
        id: 4,
        icon: "Calendar",
        title: "Billets d\'Événements",
        description: "Vendez des billets pour des masterclasses, ateliers et sessions de formation avec gestion automatisée des réservations.",
        color: "bg-orange-500"
      },
      {
        id: 5,
        icon: "Users",
        title: "Services et Coaching",
        description: "Offrez des consultations, sessions de coaching et services professionnels avec outils de planification intégrés.",
        color: "bg-red-500"
      },
      {
        id: 6,
        icon: "Package",
        title: "Produits Physiques",
        description: "Élargissez votre marché avec des produits physiques des vêtements à l\'électronique avec gestion d\'inventaire.",
        color: "bg-indigo-500"
      }
    ]
  };

  const sectionTitles = {
    en: {
      title: "Everything You Need to Succeed",
      subtitle: "From digital products to physical goods, Skilldera provides all the tools you need to build and grow your creative business."
    },
    fr: {
      title: "Tout ce dont vous avez besoin pour réussir",
      subtitle: "Des produits numériques aux biens physiques, Skilldera fournit tous les outils nécessaires pour construire et développer votre entreprise créative."
    }
  };

  const currentFeatures = features?.[currentLanguage] || features?.en;
  const currentTitles = sectionTitles?.[currentLanguage] || sectionTitles?.en;

  return (
    <section className="py-16 lg:py-24 bg-surface">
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

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentFeatures?.map((feature, index) => (
              <div
                key={feature?.id}
                className="group bg-card border border-border rounded-xl p-8 hover:shadow-elevation-3 transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className={`w-16 h-16 ${feature?.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon 
                    name={feature?.icon} 
                    size={32} 
                    color="white"
                    className="drop-shadow-sm"
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-card-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                  {feature?.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature?.description}
                </p>

                {/* Hover Arrow */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Icon 
                    name="ArrowRight" 
                    size={20} 
                    className="text-primary"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center space-x-2 text-sm text-muted-foreground bg-muted/50 px-4 py-2 rounded-full">
              <Icon name="Zap" size={16} className="text-primary" />
              <span>
                {currentLanguage === 'en' ?'Start selling in minutes, not hours' :'Commencez à vendre en minutes, pas en heures'
                }
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureShowcase;