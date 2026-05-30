import { cn } from '@/lib/utils';
import { List, Grid3X3, ArrowUpDown } from 'lucide-react';

type SortOption = 'newest' | 'price-low' | 'price-high' | 'discount' | 'popular';

interface ProductSortProps {
  currentSort: SortOption;
  onSortChange: (sort: SortOption) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  totalResults: number;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'discount', label: 'Biggest Discount' },
  { value: 'popular', label: 'Most Popular' },
];

export default function ProductSort({
  currentSort,
  onSortChange,
  viewMode,
  onViewModeChange,
  totalResults,
}: ProductSortProps) {
  return (
    <div className="flex items-center justify-between flex-wrap gap-3">
      <p className="text-sm text-neutral-500">
        <span className="text-white font-medium">{totalResults}</span> products found
      </p>

      <div className="flex items-center gap-3">
        <div className="relative">
          <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
          <select
            value={currentSort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className={cn(
              'appearance-none pl-9 pr-8 py-2 rounded-xl text-sm',
              'bg-white/[0.03] border border-white/[0.08] text-neutral-200',
              'focus:outline-none focus:border-primary/40',
              'transition-all duration-200 cursor-pointer'
            )}
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-card">
                {opt.label}
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <svg className="w-3 h-3 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-white/[0.03] p-1">
          <button
            onClick={() => onViewModeChange('grid')}
            className={cn(
              'p-2 rounded-lg transition-all duration-200',
              viewMode === 'grid'
                ? 'bg-primary/10 text-primary-light'
                : 'text-neutral-500 hover:text-neutral-200'
            )}
            title="Grid view"
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            className={cn(
              'p-2 rounded-lg transition-all duration-200',
              viewMode === 'list'
                ? 'bg-primary/10 text-primary-light'
                : 'text-neutral-500 hover:text-neutral-200'
            )}
            title="List view"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
