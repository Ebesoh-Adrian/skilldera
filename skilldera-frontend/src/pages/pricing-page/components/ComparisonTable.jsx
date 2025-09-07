import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ComparisonTable = ({ plans, features }) => {
  const [expandedFeature, setExpandedFeature] = useState(null);

  const toggleFeature = (featureIndex) => {
    setExpandedFeature(expandedFeature === featureIndex ? null : featureIndex);
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="text-xl font-semibold text-foreground text-center">
          Compare All Features
        </h3>
        <p className="text-muted-foreground text-center mt-2">
          See what's included in each plan
        </p>
      </div>
      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-4 font-medium text-foreground">Features</th>
              {plans?.map((plan) => (
                <th key={plan?.id} className="text-center p-4 font-medium text-foreground min-w-32">
                  {plan?.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features?.map((feature, index) => (
              <tr key={index} className="border-b border-border last:border-b-0 hover:bg-muted/50">
                <td className="p-4">
                  <div>
                    <div className="font-medium text-foreground">{feature?.name}</div>
                    {feature?.description && (
                      <div className="text-sm text-muted-foreground mt-1">
                        {feature?.description}
                      </div>
                    )}
                  </div>
                </td>
                {plans?.map((plan) => (
                  <td key={plan?.id} className="p-4 text-center">
                    {feature?.values?.[plan?.id] === true ? (
                      <Icon name="Check" size={20} className="text-success mx-auto" />
                    ) : feature?.values?.[plan?.id] === false ? (
                      <Icon name="X" size={20} className="text-muted-foreground mx-auto" />
                    ) : (
                      <span className="text-sm text-foreground font-medium">
                        {feature?.values?.[plan?.id]}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Accordion View */}
      <div className="lg:hidden">
        {features?.map((feature, index) => (
          <div key={index} className="border-b border-border last:border-b-0">
            <button
              onClick={() => toggleFeature(index)}
              className="w-full p-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors duration-150"
            >
              <div>
                <div className="font-medium text-foreground">{feature?.name}</div>
                {feature?.description && (
                  <div className="text-sm text-muted-foreground mt-1">
                    {feature?.description}
                  </div>
                )}
              </div>
              <Icon 
                name="ChevronDown" 
                size={20} 
                className={`text-muted-foreground transition-transform duration-150 ${
                  expandedFeature === index ? 'rotate-180' : ''
                }`} 
              />
            </button>
            
            {expandedFeature === index && (
              <div className="px-4 pb-4 space-y-3 animate-slide-down">
                {plans?.map((plan) => (
                  <div key={plan?.id} className="flex items-center justify-between py-2 px-3 bg-muted/30 rounded-md">
                    <span className="font-medium text-foreground">{plan?.name}</span>
                    <div>
                      {feature?.values?.[plan?.id] === true ? (
                        <Icon name="Check" size={18} className="text-success" />
                      ) : feature?.values?.[plan?.id] === false ? (
                        <Icon name="X" size={18} className="text-muted-foreground" />
                      ) : (
                        <span className="text-sm text-foreground font-medium">
                          {feature?.values?.[plan?.id]}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ComparisonTable;