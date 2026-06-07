import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'success' | 'warning' | 'error' | 'neutral' | 'info';
}

export const Badge = ({ className, variant = 'neutral', ...props }: BadgeProps) => {
  const variants = {
    success: 'bg-green-100 text-green-700 border border-green-200 shadow-sm',
    warning: 'bg-amber-100 text-amber-700 border border-amber-200 shadow-sm',
    error: 'bg-accent-100 text-accent-700 border border-accent-200 shadow-sm',
    neutral: 'bg-slate-100 text-slate-700 border border-slate-200 shadow-sm',
    info: 'bg-primary-100 text-primary-700 border border-primary-200 shadow-sm',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all duration-200',
        variants[variant],
        className
      )}
      {...props}
    />
  );
};
