import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Software Engineer",
      company: "TechCorp",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: `Skilldera transformed my career trajectory. The structured learning paths and progress tracking helped me land my dream job as a senior developer. The investment paid for itself within months.`,
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Product Manager",
      company: "InnovateLabs",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: `The platform's comprehensive approach to skill development is unmatched. I've grown from a junior PM to leading cross-functional teams. The ROI on my Pro subscription has been incredible.`,
      rating: 5
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "UX Designer",
      company: "DesignStudio",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      content: `What sets Skilldera apart is the personalized learning experience. The AI-driven recommendations and skill gap analysis helped me focus on exactly what I needed to advance my career.`,
      rating: 5
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        className={index < rating ? "text-yellow-400 fill-current" : "text-muted-foreground"}
      />
    ));
  };

  return (
    <div className="bg-card border border-border rounded-xl p-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-semibold text-foreground mb-2">
          What Our Users Say
        </h3>
        <p className="text-muted-foreground">
          Real stories from professionals who transformed their careers
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {testimonials?.map((testimonial) => (
          <div key={testimonial?.id} className="bg-background border border-border rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center mb-4">
              {renderStars(testimonial?.rating)}
            </div>
            
            <blockquote className="text-muted-foreground mb-4 leading-relaxed">
              "{testimonial?.content}"
            </blockquote>
            
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full overflow-hidden mr-3">
                <Image
                  src={testimonial?.avatar}
                  alt={testimonial?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-medium text-foreground">{testimonial?.name}</div>
                <div className="text-sm text-muted-foreground">
                  {testimonial?.role} at {testimonial?.company}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialsSection;