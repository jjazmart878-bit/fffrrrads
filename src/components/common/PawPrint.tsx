import { cn } from '@/lib/utils';

interface PawPrintProps {
  className?: string;
  size?: number;
  variant?: 'default' | 'outline' | 'glow';
}

export default function PawPrint({ className, size = 24, variant = 'default' }: PawPrintProps) {
  const glowFilter = variant === 'glow' ? 'url(#paw-glow)' : undefined;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn(
        variant === 'outline' ? 'text-primary/40' : 'text-primary',
        className
      )}
      aria-hidden="true"
    >
      {variant === 'glow' && (
        <defs>
          <filter id="paw-glow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      )}
      <g filter={glowFilter}>
        <path
          d="M12 15.5c-1.8 0-3.3 1-3.3 2.3s1.5 2.2 3.3 2.2 3.3-1 3.3-2.2-1.5-2.3-3.3-2.3z"
          fill="currentColor"
          opacity="0.9"
        />
        <ellipse cx="4.5" cy="8.5" rx="2.2" ry="2.8" fill="currentColor" opacity="0.85" transform="rotate(-10 4.5 8.5)" />
        <ellipse cx="10" cy="5" rx="2" ry="2.5" fill="currentColor" opacity="0.85" />
        <ellipse cx="14" cy="5" rx="2" ry="2.5" fill="currentColor" opacity="0.85" />
        <ellipse cx="19.5" cy="8.5" rx="2.2" ry="2.8" fill="currentColor" opacity="0.85" transform="rotate(10 19.5 8.5)" />
      </g>
    </svg>
  );
}
