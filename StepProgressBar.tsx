import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Step {
  number: number;
  label: string;
  status: 'completed' | 'current' | 'upcoming';
}

export interface StepProgressBarProps {
  steps: Step[];
  onStepClick?: (stepNumber: number) => void;
}

export const StepProgressBar: React.FC<StepProgressBarProps> = ({
  steps,
  onStepClick,
}) => {
  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              {/* Step Circle */}
              <div className="flex flex-col items-center flex-1">
                <button
                  onClick={() => {
                    if (step.status === 'completed' && onStepClick) {
                      onStepClick(step.number);
                    }
                  }}
                  disabled={step.status === 'upcoming'}
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200',
                    step.status === 'completed' &&
                      'bg-green-500 text-white cursor-pointer hover:bg-green-600 hover:scale-110',
                    step.status === 'current' &&
                      'bg-gradient-primary text-white shadow-glow scale-110',
                    step.status === 'upcoming' &&
                      'bg-gray-200 text-gray-400 cursor-not-allowed'
                  )}
                >
                  {step.status === 'completed' ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    step.number
                  )}
                </button>
                <span
                  className={cn(
                    'mt-2 text-xs font-medium text-center hidden sm:block',
                    step.status === 'current' && 'text-primary font-bold',
                    step.status === 'completed' && 'text-green-600',
                    step.status === 'upcoming' && 'text-gray-400'
                  )}
                >
                  {step.label}
                </span>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 h-1 mx-2 -mt-8 hidden sm:block">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all duration-300',
                      steps[index + 1].status !== 'upcoming'
                        ? 'bg-gradient-primary'
                        : 'bg-gray-200'
                    )}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Mobile: Current step label below */}
        <div className="sm:hidden mt-3 text-center">
          <span className="text-sm font-medium text-primary">
            {steps.find(s => s.status === 'current')?.label}
          </span>
        </div>
      </div>
    </div>
  );
};
