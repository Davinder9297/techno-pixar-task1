import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { cn } from '../../utils/cn';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  itemsPerPage: number;
  onItemsPerPageChange: (items: number) => void;
  totalItems: number;
}

export const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange,
  itemsPerPage,
  onItemsPerPageChange,
  totalItems
}: PaginationProps) => {
  if (totalItems === 0) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl gap-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Show:</span>
          <select
            value={itemsPerPage}
            onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
            className="text-[10px] font-bold bg-white border border-slate-200 rounded-lg px-2 py-1 outline-none focus:ring-4 focus:ring-primary-500/5 transition-all"
          >
            {[5, 10, 20, 50].map((size) => (
              <option key={size} value={size}>
                {size} records
              </option>
            ))}
          </select>
        </div>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          {Math.min((currentPage - 1) * itemsPerPage + 1, totalItems)}-{Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 rounded-lg bg-white border border-slate-200"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        <div className="flex items-center gap-1">
          {[...Array(totalPages)].map((_, i) => {
            const page = i + 1;
            // Only show limited pages if there are too many
            if (totalPages > 7) {
              if (page !== 1 && page !== totalPages && Math.abs(page - currentPage) > 1) {
                if (page === 2 || page === totalPages - 1) return <span key={page} className="text-slate-300 px-1">...</span>;
                return null;
              }
            }
            
            return (
              <Button
                key={page}
                variant={currentPage === page ? 'primary' : 'ghost'}
                className={cn(
                  "h-8 w-8 p-0 rounded-lg text-[10px] font-bold transition-all",
                  currentPage === page ? "shadow-md shadow-primary-500/20" : "bg-white border border-slate-100"
                )}
                onClick={() => onPageChange(page)}
              >
                {page}
              </Button>
            );
          })}
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 rounded-lg bg-white border border-slate-200"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
