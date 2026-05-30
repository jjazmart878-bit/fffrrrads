import { cn } from '@/lib/utils';

interface SectionDividerProps {
  position?: 'top' | 'bottom';
  color?: string;
  flip?: boolean;
  className?: string;
}

export default function SectionDivider({
  position = 'bottom',
  color = '#111118',
  flip = false,
  className,
}: SectionDividerProps) {
  return (
    <div
      className={cn(
        'wave-divider',
        position === 'top' && 'wave-divider-top',
        flip && 'scale-x-[-1]',
        className
      )}
    >
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,0 C300,100 700,100 1200,0 L1200,120 L0,120 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
