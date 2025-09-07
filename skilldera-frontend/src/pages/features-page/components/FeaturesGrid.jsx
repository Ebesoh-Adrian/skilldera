import React from 'react';
import FeatureCard from './FeatureCard';

const FeaturesGrid = () => {
  const features = [
    {
      icon: "Target",
      title: "Skill Assessment",
      description: "Comprehensive skill evaluation with detailed analytics to identify your strengths and areas for improvement.",
      features: [
        "AI-powered skill analysis",
        "Personalized recommendations",
        "Progress tracking",
        "Competency mapping"
      ]
    },
    {
      icon: "BookOpen",
      title: "Learning Paths",
      description: "Curated learning journeys tailored to your goals, skill level, and preferred learning style.",
      features: [
        "Personalized curricula",
        "Interactive content",
        "Milestone tracking",
        "Adaptive learning"
      ],
      isHighlighted: true
    },
    {
      icon: "TrendingUp",
      title: "Progress Analytics",
      description: "Real-time insights into your learning progress with detailed reports and performance metrics.",
      features: [
        "Visual progress charts",
        "Performance insights",
        "Goal tracking",
        "Achievement badges"
      ]
    },
    {
      icon: "Users",
      title: "Collaborative Learning",
      description: "Connect with peers, join study groups, and learn together in a supportive community environment.",
      features: [
        "Study groups",
        "Peer mentoring",
        "Discussion forums",
        "Knowledge sharing"
      ]
    },
    {
      icon: "Award",
      title: "Certifications",
      description: "Earn industry-recognized certificates and digital badges to showcase your achievements.",
      features: [
        "Industry certifications",
        "Digital badges",
        "Skill verification",
        "Portfolio building"
      ]
    },
    {
      icon: "Smartphone",
      title: "Mobile Learning",
      description: "Learn on-the-go with our mobile-optimized platform that syncs across all your devices.",
      features: [
        "Cross-device sync",
        "Offline access",
        "Mobile notifications",
        "Touch-optimized UI"
      ]
    },
    {
      icon: "Brain",
      title: "AI-Powered Insights",
      description: "Leverage artificial intelligence to get personalized learning recommendations and career guidance.",
      features: [
        "Smart recommendations",
        "Career path analysis",
        "Skill gap identification",
        "Market trend insights"
      ]
    },
    {
      icon: "Clock",
      title: "Flexible Scheduling",
      description: "Learn at your own pace with flexible scheduling options that fit your busy lifestyle.",
      features: [
        "Self-paced learning",
        "Schedule reminders",
        "Time management tools",
        "Learning streaks"
      ]
    },
    {
      icon: "Shield",
      title: "Enterprise Security",
      description: "Bank-level security with data encryption, privacy controls, and compliance standards.",
      features: [
        "Data encryption",
        "Privacy controls",
        "GDPR compliance",
        "Secure authentication"
      ]
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Powerful Features for Every Learner
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the comprehensive suite of tools designed to accelerate your learning journey 
            and help you achieve your professional goals.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features?.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature?.icon}
              title={feature?.title}
              description={feature?.description}
              features={feature?.features}
              isHighlighted={feature?.isHighlighted}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;