import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: PaginationProps) {
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  const getPageNumbers = (): (number | 'ellipsis')[] => {
    const pages: (number | 'ellipsis')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('ellipsis');
      for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
        pages.push(i);
      }
      if (currentPage < totalPages - 2) pages.push('ellipsis');
      pages.push(totalPages);
    }
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-sm text-neutral-500">
        Showing <span className="text-white font-medium">{startItem}-{endItem}</span> of{' '}
        <span className="text-white font-medium">{totalItems.toLocaleString()}</span>
      </p>

      <div className="flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={cn(
            'p-2 rounded-xl border transition-all duration-200',
            'flex items-center justify-center',
            currentPage === 1
              ? 'border-white/[0.04] text-neutral-600 cursor-not-allowed'
              : 'border-white/[0.08] text-neutral-500 hover:border-primary/30 hover:text-primary-light hover:bg-primary/5'
          )}
        >
          <ChevronLeft className="w-4 h-4" />
        </motion.button>

        {pageNumbers.map((page, i) =>
          page === 'ellipsis' ? (
            <span key={`ellipsis-${i}`} className="px-2 text-neutral-600">...</span>
          ) : (
            <motion.button
              key={page}
              whileTap={{ scale: 0.95 }}
              onClick={() => onPageChange(page)}
              className={cn(
                'min-w-[40px] h-10 rounded-xl border text-sm font-medium transition-all duration-200',
                page === currentPage
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                  : 'border-white/[0.08] text-neutral-500 hover:border-primary/30 hover:text-primary-light hover:bg-primary/5'
              )}
            >
              {page}
            </motion.button>
          )
        )}

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={cn(
            'p-2 rounded-xl border transition-all duration-200',
            'flex items-center justify-center',
            currentPage === totalPages
              ? 'border-white/[0.04] text-neutral-600 cursor-not-allowed'
              : 'border-white/[0.08] text-neutral-500 hover:border-primary/30 hover:text-primary-light hover:bg-primary/5'
          )}
        >
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
}
