import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../lib/utils';

export function Stepper({ steps, current, currentStep }) {
  const activeIdx = current ?? currentStep ?? 0;
  return (
    <div className="flex items-center w-full">
      {steps.map((step, idx) => {
        const isCompleted = idx < activeIdx;
        const isActive    = idx === activeIdx;
        const isLast      = idx === steps.length - 1;

        return (
          <React.Fragment key={idx}>
            <div className="flex flex-col items-center">
              <div className={cn(
                'w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all',
                isCompleted ? 'bg-brand-600 border-brand-600 text-white' :
                isActive    ? 'bg-white border-brand-600 text-brand-600' :
                              'bg-white border-neutral-200 text-neutral-400'
              )}>
                {isCompleted ? <Check size={16} /> : idx + 1}
              </div>
              <span className={cn(
                'mt-1.5 text-xs font-medium whitespace-nowrap',
                isActive ? 'text-brand-600' : isCompleted ? 'text-neutral-600' : 'text-neutral-400'
              )}>
                {step}
              </span>
            </div>
            {!isLast && (
              <div className={cn(
                'flex-1 h-0.5 mx-2 mb-5',
                isCompleted ? 'bg-brand-600' : 'bg-neutral-200'
              )} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default Stepper;
