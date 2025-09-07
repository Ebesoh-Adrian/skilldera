import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQSection = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const faqs = [
    {
      question: "Can I change my plan at any time?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing differences. Upgrades are charged immediately, while downgrades will be reflected in your next billing cycle."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans. All payments are processed securely through our PCI DSS compliant payment system."
    },
    {
      question: "Is there a free trial available?",
      answer: "Yes! We offer a 14-day free trial for all paid plans. No credit card required to start. You'll have full access to all features during the trial period, and you can cancel anytime without any charges."
    },
    {
      question: "What happens if I cancel my subscription?",
      answer: "You can cancel your subscription at any time from your account settings. You'll continue to have access to all features until the end of your current billing period. After that, your account will be downgraded to the free plan."
    },
    {
      question: "Do you offer discounts for students or nonprofits?",
      answer: "Yes! We offer 50% discounts for students with valid .edu email addresses and 30% discounts for registered nonprofit organizations. Contact our support team with your verification documents to apply for these discounts."
    },
    {
      question: "Can I get a refund if I'm not satisfied?",
      answer: "Absolutely! We offer a 30-day money-back guarantee on all paid plans. If you're not completely satisfied with Skilldera, contact our support team within 30 days of your purchase for a full refund."
    },
    {
      question: "Is my data secure and private?",
      answer: "Yes, we take data security very seriously. All data is encrypted in transit and at rest using industry-standard 256-bit SSL encryption. We're GDPR compliant and never share your personal information with third parties without your consent."
    },
    {
      question: "Can I use Skilldera for my team or organization?",
      answer: "Yes! Our Enterprise plan is designed for teams and organizations. It includes team management features, bulk user management, advanced analytics, and dedicated support. Contact our sales team for custom pricing and features."
    }
  ];

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-semibold text-foreground mb-2">
          Frequently Asked Questions
        </h3>
        <p className="text-muted-foreground">
          Everything you need to know about our pricing and plans
        </p>
      </div>
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs?.map((faq, index) => (
          <div key={index} className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full p-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors duration-150 focus:outline-none focus:bg-muted/50"
            >
              <span className="font-medium text-foreground pr-4">{faq?.question}</span>
              <Icon
                name="ChevronDown"
                size={20}
                className={`text-muted-foreground transition-transform duration-150 flex-shrink-0 ${
                  expandedFAQ === index ? 'rotate-180' : ''
                }`}
              />
            </button>
            
            {expandedFAQ === index && (
              <div className="px-4 pb-4 animate-slide-down">
                <p className="text-muted-foreground leading-relaxed">{faq?.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="text-center mt-8 pt-6 border-t border-border">
        <p className="text-muted-foreground mb-4">
          Still have questions? We're here to help!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:support@skilldera.com"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-150"
          >
            <Icon name="Mail" size={16} className="mr-2" />
            Email Support
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-150"
          >
            <Icon name="MessageCircle" size={16} className="mr-2" />
            Live Chat
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;