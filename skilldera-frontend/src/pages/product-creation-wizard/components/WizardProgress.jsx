import React from 'react';
import Icon from '../../../components/AppIcon';

const WizardProgress = ({ currentStep, totalSteps, stepTitles }) => {
  const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Product Creation Progress</h3>
        <span className="text-sm text-muted-foreground">
          Step {currentStep} of {totalSteps}
        </span>
      </div>
      {/* Progress Bar */}
      <div className="w-full bg-muted rounded-full h-2 mb-6">
        <div 
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      {/* Step Indicators */}
      <div className="flex items-center justify-between">
        {stepTitles?.map((title, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          
          return (
            <div key={stepNumber} className="flex flex-col items-center space-y-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200 ${
                isCompleted 
                  ? 'bg-success text-white' 
                  : isCurrent 
                    ? 'bg-primary text-white' :'bg-muted text-muted-foreground'
              }`}>
                {isCompleted ? (
                  <Icon name="Check" size={16} color="white" />
                ) : (
                  stepNumber
                )}
              </div>
              <span className={`text-xs text-center max-w-20 ${
                isCurrent ? 'text-foreground font-medium' : 'text-muted-foreground'
              }`}>
                {title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WizardProgress;