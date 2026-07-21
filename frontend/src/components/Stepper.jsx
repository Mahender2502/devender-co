import React, { useState, useEffect } from 'react';
import './Stepper.css';

export function Step({ children }) {
  return <div className="stepper__step-content">{children}</div>;
}

export default function Stepper({
  children,
  initialStep = 1,
  activeStep,
  hideNavButtons = false,
  onStepChange,
  onFinalStepCompleted,
  backButtonText = "Previous",
  nextButtonText = "Next"
}) {
  const stepsArray = React.Children.toArray(children);
  const [currentStep, setCurrentStep] = useState(
    activeStep !== undefined ? activeStep - 1 : initialStep - 1
  );

  useEffect(() => {
    if (activeStep !== undefined) {
      setCurrentStep(activeStep - 1);
    }
  }, [activeStep]);

  const handleNext = () => {
    if (currentStep < stepsArray.length - 1) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      if (onStepChange) onStepChange(nextStep + 1);
    } else {
      if (onFinalStepCompleted) onFinalStepCompleted();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      const prevStep = currentStep - 1;
      setCurrentStep(prevStep);
      if (onStepChange) onStepChange(prevStep + 1);
    }
  };

  return (
    <div className="stepper">
      {/* Indicators */}
      <div className="stepper__indicators">
        {stepsArray.map((_, idx) => (
          <React.Fragment key={idx}>
            <button
              type="button"
              className={`stepper__indicator-circle ${idx === currentStep ? 'active' : ''} ${idx < currentStep ? 'completed' : ''}`}
              onClick={() => {
                setCurrentStep(idx);
                if (onStepChange) onStepChange(idx + 1);
              }}
              aria-label={`Go to step ${idx + 1}`}
            >
              {idx < currentStep ? '✓' : idx + 1}
            </button>
            {idx < stepsArray.length - 1 && (
              <div className={`stepper__indicator-line ${idx < currentStep ? 'completed' : ''}`} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step Content */}
      <div className="stepper__content">
        {stepsArray[currentStep]}
      </div>

      {/* Navigation */}
      {!hideNavButtons && (
        <div className="stepper__nav">
          <button
            type="button"
            className="btn btn-outline stepper__nav-btn"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            {backButtonText}
          </button>
          <button
            type="button"
            className="btn btn-primary stepper__nav-btn"
            onClick={handleNext}
          >
            {currentStep === stepsArray.length - 1 ? "Got It" : nextButtonText}
          </button>
        </div>
      )}
    </div>
  );
}
