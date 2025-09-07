import React from 'react';
import Icon from '../../../components/AppIcon';

const TestimonialSidebar = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Product Manager",
      company: "TechCorp",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: "Skilldera transformed how I track and develop my professional skills. The dashboard is intuitive and the progress tracking keeps me motivated.",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Software Developer",
      company: "StartupXYZ",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: "The learning paths are perfectly structured. I've improved my skills significantly and got promoted within 6 months of using Skilldera.",
      rating: 5
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "UX Designer",
      company: "DesignStudio",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      content: "Finally, a platform that understands skill development. The personalized recommendations and progress analytics are game-changers.",
      rating: 5
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Icon
        key={i}
        name="Star"
        size={14}
        className={i < rating ? 'text-warning fill-current' : 'text-muted-foreground'}
      />
    ));
  };

  return (
    <div className="hidden lg:flex lg:w-1/2 bg-surface p-8 flex-col justify-center">
      <div className="max-w-md mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-heading font-semibold text-foreground mb-2">
            Join thousands of professionals
          </h2>
          <p className="text-muted-foreground">
            See what our users say about their skill development journey
          </p>
        </div>

        <div className="space-y-6">
          {testimonials?.map((testimonial) => (
            <div key={testimonial?.id} className="bg-background rounded-lg p-6 shadow-sm border border-border">
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src={testimonial?.avatar}
                  alt={testimonial?.name}
                  className="w-12 h-12 rounded-full object-cover"
                  onError={(e) => {
                    e.target.src = '/assets/images/no_image.png';
                  }}
                />
                <div>
                  <h4 className="font-medium text-foreground">{testimonial?.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial?.role} at {testimonial?.company}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-1 mb-3">
                {renderStars(testimonial?.rating)}
              </div>
              
              <p className="text-sm text-muted-foreground leading-relaxed">
                "{testimonial?.content}"
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={16} className="text-primary" />
              <span>10,000+ Users</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Star" size={16} className="text-warning fill-current" />
              <span>4.9/5 Rating</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSidebar;