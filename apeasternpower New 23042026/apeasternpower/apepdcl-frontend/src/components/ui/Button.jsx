import React from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

const variants = {
  primary:   'bg-brand-600 text-white hover:bg-brand-700 focus-visible:ring-brand-600 border-transparent',
  secondary: 'bg-white text-brand-700 border-brand-600 hover:bg-brand-50 focus-visible:ring-brand-600',
  ghost:     'bg-transparent text-neutral-700 border-transparent hover:bg-neutral-100 focus-visible:ring-neutral-400',
  danger:    'bg-danger-600 text-white hover:bg-danger-700 focus-visible:ring-danger-500 border-transparent',
  success:   'bg-success-600 text-white hover:bg-success-700 focus-visible:ring-success-500 border-transparent',
  outline:   'bg-transparent text-neutral-700 border-neutral-300 hover:bg-neutral-50 focus-visible:ring-neutral-400',
};

const sizes = {
  xs: 'h-7 px-2.5 text-xs gap-1',
  sm: 'h-8 px-3 text-sm gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-11 px-6 text-base gap-2',
  xl: 'h-12 px-8 text-base gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium rounded-md border',
        'transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {loading ? <Loader2 className="animate-spin" size={16} /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
}
