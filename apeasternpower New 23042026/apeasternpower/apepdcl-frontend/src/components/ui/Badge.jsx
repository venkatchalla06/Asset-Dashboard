import React from 'react';
import { cn } from '../../lib/utils';

const variants = {
  success: 'bg-success-50 text-success-700 border-success-200',
  warning: 'bg-warning-50 text-warning-700 border-warning-200',
  danger:  'bg-danger-50 text-danger-700 border-danger-200',
  info:    'bg-brand-50 text-brand-700 border-brand-200',
  neutral: 'bg-neutral-100 text-neutral-600 border-neutral-200',
  primary: 'bg-brand-600 text-white border-brand-600',
};

export default function Badge({ children, variant = 'neutral', className, dot = false }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full border',
      variants[variant],
      className
    )}>
      {dot && (
        <span className={cn(
          'w-1.5 h-1.5 rounded-full',
          variant === 'success' ? 'bg-success-500' :
          variant === 'warning' ? 'bg-warning-500' :
          variant === 'danger'  ? 'bg-danger-500'  : 'bg-neutral-400'
        )} />
      )}
      {children}
    </span>
  );
}
