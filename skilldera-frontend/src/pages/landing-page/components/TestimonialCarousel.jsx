import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';
import Image from 'components/AppImage';

const TestimonialCarousel = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('skilldera-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const testimonials = {
    en: [
      {
        id: 1,
        name: "Amina Kone",
        role: "Digital Artist & Course Creator",
        location: "Abidjan, Côte d'Ivoire",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face",
        content: "Skilldera transformed my art into a sustainable business. I\'ve sold over 500 digital design packs and launched 3 successful courses. The platform\'s tools made everything so simple!",
        rating: 5,
        revenue: "$12,000",
        students: "2,500+"
      },
      {
        id: 2,
        name: "Jean-Baptiste Mbeki",
        role: "Business Coach & Author",
        location: "Douala, Cameroon",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
        content: "The multilingual support was crucial for reaching both French and English-speaking clients. My coaching services now serve clients across 15 African countries.",
        rating: 5,
        revenue: "$25,000",
        students: "1,200+"
      },
      {
        id: 3,
        name: "Fatima Al-Rashid",
        role: "Fashion Designer & Entrepreneur",
        location: "Lagos, Nigeria",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
        content: "From selling physical products to hosting virtual fashion workshops, Skilldera gave me everything I needed. The analytics help me understand my customers better.",
        rating: 5,
        revenue: "$18,500",
        students: "800+"
      },
      {
        id: 4,
        name: "Samuel Ochieng",
        role: "Tech Instructor & Consultant",
        location: "Nairobi, Kenya",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
        content: "The course hosting features are incredible. Unlimited video storage, student progress tracking, and secure content delivery. My programming courses have reached thousands!",
        rating: 5,
        revenue: "$30,000",
        students: "5,000+"
      }
    ],
    fr: [
      {
        id: 1,
        name: "Amina Kone",
        role: "Artiste Numérique et Créatrice de Cours",
        location: "Abidjan, Côte d'Ivoire",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face",
        content: "Skilldera a transformé mon art en entreprise durable. J\'ai vendu plus de 500 packs de design numériques et lancé 3 cours à succès. Les outils de la plateforme ont tout rendu si simple !",
        rating: 5,
        revenue: "12 000 $",
        students: "2 500+"
      },
      {
        id: 2,
        name: "Jean-Baptiste Mbeki",
        role: "Coach d\'Affaires et Auteur",
        location: "Douala, Cameroun",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
        content: "Le support multilingue était crucial pour atteindre les clients francophones et anglophones. Mes services de coaching servent maintenant des clients dans 15 pays africains.",
        rating: 5,
        revenue: "25 000 $",
        students: "1 200+"
      },
      {
        id: 3,
        name: "Fatima Al-Rashid",
        role: "Styliste et Entrepreneure",
        location: "Lagos, Nigeria",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
        content: "De la vente de produits physiques à l'organisation d'ateliers de mode virtuels, Skilldera m'a donné tout ce dont j'avais besoin. Les analyses m'aident à mieux comprendre mes clients.",
        rating: 5,
        revenue: "18 500 $",
        students: "800+"
      },
      {
        id: 4,
        name: "Samuel Ochieng",
        role: "Instructeur Tech et Consultant",
        location: "Nairobi, Kenya",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
        content: "Les fonctionnalités d'hébergement de cours sont incroyables. Stockage vidéo illimité, suivi des progrès des étudiants et livraison de contenu sécurisée. Mes cours de programmation ont atteint des milliers !",
        rating: 5,
        revenue: "30 000 $",
        students: "5 000+"
      }
    ]
  };

  const sectionTitles = {
    en: {
      title: "Trusted by Creators Across Africa",
      subtitle: "Join thousands of successful creators who have transformed their skills into thriving businesses"
    },
    fr: {
      title: "Approuvé par les Créateurs à travers l\'Afrique",
      subtitle: "Rejoignez des milliers de créateurs à succès qui ont transformé leurs compétences en entreprises prospères"
    }
  };

  const currentTestimonials = testimonials?.[currentLanguage] || testimonials?.en;
  const currentTitles = sectionTitles?.[currentLanguage] || sectionTitles?.en;

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === currentTestimonials?.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [currentTestimonials?.length, isAutoPlaying]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? currentTestimonials?.length - 1 : currentIndex - 1);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === currentTestimonials?.length - 1 ? 0 : currentIndex + 1);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Icon
        key={i}
        name="Star"
        size={16}
        className={`${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50">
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

          {/* Testimonial Carousel */}
          <div className="relative">
            {/* Main Testimonial */}
            <div className="bg-card border border-border rounded-2xl shadow-elevation-3 p-8 lg:p-12 mb-8">
              <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
                {/* Avatar and Info */}
                <div className="flex-shrink-0 text-center lg:text-left">
                  <Image
                    src={currentTestimonials?.[currentIndex]?.avatar}
                    alt={currentTestimonials?.[currentIndex]?.name}
                    className="w-20 h-20 rounded-full mx-auto lg:mx-0 mb-4"
                  />
                  <h4 className="font-semibold text-card-foreground text-lg mb-1">
                    {currentTestimonials?.[currentIndex]?.name}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    {currentTestimonials?.[currentIndex]?.role}
                  </p>
                  <p className="text-xs text-muted-foreground mb-4">
                    {currentTestimonials?.[currentIndex]?.location}
                  </p>
                  
                  {/* Stats */}
                  <div className="flex flex-col space-y-2 text-sm">
                    <div className="flex items-center justify-center lg:justify-start space-x-2">
                      <Icon name="DollarSign" size={14} className="text-green-500" />
                      <span className="font-medium text-green-600">
                        {currentTestimonials?.[currentIndex]?.revenue}
                      </span>
                    </div>
                    <div className="flex items-center justify-center lg:justify-start space-x-2">
                      <Icon name="Users" size={14} className="text-blue-500" />
                      <span className="font-medium text-blue-600">
                        {currentTestimonials?.[currentIndex]?.students}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Testimonial Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-center lg:justify-start mb-4">
                    {renderStars(currentTestimonials?.[currentIndex]?.rating)}
                  </div>
                  
                  <blockquote className="text-lg lg:text-xl text-card-foreground leading-relaxed italic">
                    "{currentTestimonials?.[currentIndex]?.content}"
                  </blockquote>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between">
              {/* Previous Button */}
              <button
                onClick={goToPrevious}
                className="w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center hover:bg-muted transition-colors duration-200 shadow-elevation-1"
                aria-label="Previous testimonial"
              >
                <Icon name="ChevronLeft" size={20} className="text-muted-foreground" />
              </button>

              {/* Dots Indicator */}
              <div className="flex space-x-2">
                {currentTestimonials?.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? 'bg-primary w-8' :'bg-muted hover:bg-muted-foreground/30'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={goToNext}
                className="w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center hover:bg-muted transition-colors duration-200 shadow-elevation-1"
                aria-label="Next testimonial"
              >
                <Icon name="ChevronRight" size={20} className="text-muted-foreground" />
              </button>
            </div>

            {/* Auto-play Indicator */}
            <div className="flex items-center justify-center mt-6 space-x-2 text-xs text-muted-foreground">
              <div className={`w-2 h-2 rounded-full ${isAutoPlaying ? 'bg-primary animate-pulse' : 'bg-muted'}`}></div>
              <span>
                {isAutoPlaying 
                  ? (currentLanguage === 'en' ? 'Auto-playing' : 'Lecture automatique')
                  : (currentLanguage === 'en' ? 'Paused' : 'En pause')
                }
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;