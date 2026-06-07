import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';
import { cn } from '../../utils/cn';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  hideHeader?: boolean;
}

export const Modal = ({ isOpen, onClose, title, children, size = 'md', hideHeader = false }: ModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
    full: 'max-w-[95vw]',
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-6 lg:p-12 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl animate-fade-in"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div 
        ref={modalRef}
        className={cn(
          'relative w-full bg-white sm:rounded-[1.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] flex flex-col h-full sm:h-auto sm:max-h-[90vh] lg:max-h-[95vh] animate-zoom-in border border-white/20',
          sizes[size]
        )}
      >
        {!hideHeader && (
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-100 relative">
            <div className="absolute top-0 left-8 w-16 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full" />
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight uppercase">{title}</h2>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mt-0.5">TechnoPixar Billing</p>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} className="rounded-xl h-9 w-9 sm:h-10 sm:w-10 p-0 bg-slate-50 text-slate-400 hover:bg-accent-50 hover:text-accent-600 transition-all shadow-sm">
              <X className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2px]" />
            </Button>
          </div>
        )}
        
        <div className={cn("flex-1 overflow-y-auto scrollbar-hide", hideHeader ? "p-0" : "p-4 sm:p-6")}>
          {children}
        </div>
      </div>
    </div>
  );
};
