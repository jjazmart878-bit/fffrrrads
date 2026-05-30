import { cn } from '@/lib/utils';

interface PawDividerProps {
  className?: string;
  variant?: 'line' | 'dots' | 'fade';
}

export default function PawDivider({ className, variant = 'line' }: PawDividerProps) {
  if (variant === 'dots') {
    return (
      <div className={cn('flex items-center justify-center gap-3 py-8', className)}>
        <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
        <span className="w-1.5 h-1.5 rounded-full bg-primary/30" />
        <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary/50 mx-1">
          <path d="M12 15.5c-1.8 0-3.3 1-3.3 2.3s1.5 2.2 3.3 2.2 3.3-1 3.3-2.2-1.5-2.3-3.3-2.3z" fill="currentColor" />
          <ellipse cx="4.5" cy="8.5" rx="2.2" ry="2.8" fill="currentColor" transform="rotate(-10 4.5 8.5)" />
          <ellipse cx="10" cy="5" rx="2" ry="2.5" fill="currentColor" />
          <ellipse cx="14" cy="5" rx="2" ry="2.5" fill="currentColor" />
          <ellipse cx="19.5" cy="8.5" rx="2.2" ry="2.8" fill="currentColor" transform="rotate(10 19.5 8.5)" />
        </svg>
        <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
        <span className="w-1.5 h-1.5 rounded-full bg-primary/30" />
        <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
      </div>
    );
  }

  if (variant === 'fade') {
    return (
      <div className={cn('relative py-8', className)}>
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="relative flex justify-center">
          <div className="bg-background px-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary/40">
              <path d="M12 15.5c-1.8 0-3.3 1-3.3 2.3s1.5 2.2 3.3 2.2 3.3-1 3.3-2.2-1.5-2.3-3.3-2.3z" fill="currentColor" />
              <ellipse cx="4.5" cy="8.5" rx="2.2" ry="2.8" fill="currentColor" transform="rotate(-10 4.5 8.5)" />
              <ellipse cx="10" cy="5" rx="2" ry="2.5" fill="currentColor" />
              <ellipse cx="14" cy="5" rx="2" ry="2.5" fill="currentColor" />
              <ellipse cx="19.5" cy="8.5" rx="2.2" ry="2.8" fill="currentColor" transform="rotate(10 19.5 8.5)" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex items-center gap-3 py-6', className)}>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/20 to-primary/10" />
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-primary/30 shrink-0">
        <path d="M12 15.5c-1.8 0-3.3 1-3.3 2.3s1.5 2.2 3.3 2.2 3.3-1 3.3-2.2-1.5-2.3-3.3-2.3z" fill="currentColor" />
        <ellipse cx="4.5" cy="8.5" rx="2.2" ry="2.8" fill="currentColor" transform="rotate(-10 4.5 8.5)" />
        <ellipse cx="10" cy="5" rx="2" ry="2.5" fill="currentColor" />
        <ellipse cx="14" cy="5" rx="2" ry="2.5" fill="currentColor" />
        <ellipse cx="19.5" cy="8.5" rx="2.2" ry="2.8" fill="currentColor" transform="rotate(10 19.5 8.5)" />
      </svg>
      <div className="flex-1 h-px bg-gradient-to-r from-primary/10 via-primary/20 to-transparent" />
    </div>
  );
}
