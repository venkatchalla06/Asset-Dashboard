import React from 'react';
import { cn } from '../../lib/utils';

export default function Input({
  label,
  hint,
  error,
  leftIcon,
  rightIcon,
  className,
  wrapperClass,
  required,
  ...props
}) {
  const id = props.id || props.name;
  return (
    <div className={cn('flex flex-col gap-1', wrapperClass)}>
      {label && (
        <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
          {label}
          {required && <span className="text-danger-500 ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none">
            {leftIcon}
          </span>
        )}
        <input
          id={id}
          className={cn(
            'w-full h-10 rounded-md border bg-white px-3 text-sm text-neutral-900 placeholder-neutral-400',
            'focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600',
            'transition-colors duration-150',
            error ? 'border-danger-500 focus:ring-danger-500' : 'border-neutral-200',
            leftIcon && 'pl-9',
            rightIcon && 'pr-9',
            'disabled:bg-neutral-50 disabled:cursor-not-allowed disabled:text-neutral-500',
            className
          )}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400">
            {rightIcon}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-danger-600">{error}</p>}
      {hint && !error && <p className="text-xs text-neutral-500">{hint}</p>}
    </div>
  );
}
