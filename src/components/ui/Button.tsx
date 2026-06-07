import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-500/20 active:scale-95 transition-all',
      secondary: 'bg-secondary-600 text-white hover:bg-secondary-700 shadow-lg shadow-secondary-500/20 active:scale-95 transition-all',
      danger: 'bg-accent-600 text-white hover:bg-accent-700 shadow-lg shadow-accent-500/20 active:scale-95 transition-all',
      ghost: 'bg-transparent hover:bg-slate-100 text-slate-600 active:scale-95 transition-all',
      outline: 'border-2 border-primary-600 bg-transparent hover:bg-primary-50 text-primary-600 font-black active:scale-95 transition-all',
    };

    const sizes = {
      sm: 'px-5 py-2.5 text-xs font-black uppercase tracking-widest',
      md: 'px-8 py-4 text-sm font-black uppercase tracking-widest',
      lg: 'px-12 py-5 text-lg font-black uppercase tracking-widest',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-2xl transition-all focus:outline-none focus:ring-8 focus:ring-primary-500/5 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
