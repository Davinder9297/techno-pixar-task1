import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';
import { Modal } from './Modal';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'primary';
}

export const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Delete',
  cancelText = 'Cancel',
  variant = 'danger'
}: ConfirmModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm" hideHeader={true}>
      <div className="p-8 text-center">
        <div className={`mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
          variant === 'danger' ? 'bg-accent-50 text-accent-600' : 
          variant === 'warning' ? 'bg-amber-50 text-amber-600' : 
          'bg-primary-50 text-primary-600'
        }`}>
          <AlertTriangle className="h-8 w-8 stroke-[2.5px]" />
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-2 uppercase tracking-tight">{title}</h3>
        <p className="text-sm text-slate-500 font-medium mb-8 leading-relaxed">
          {message}
        </p>

        <div className="flex gap-3">
          <Button 
            variant="ghost" 
            onClick={onClose} 
            className="flex-1 rounded-xl h-11 text-[10px] font-bold uppercase tracking-widest hover:bg-slate-100"
          >
            {cancelText}
          </Button>
          <Button 
            variant={variant === 'danger' ? 'danger' : 'primary'} 
            onClick={() => {
              onConfirm();
              onClose();
            }} 
            className="flex-1 rounded-xl h-11 text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-accent-500/20"
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
