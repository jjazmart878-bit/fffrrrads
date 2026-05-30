import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface FloatingBlobProps {
  color?: string;
  size?: number;
  position?: {
    top?: string | number;
    left?: string | number;
    right?: string | number;
    bottom?: string | number;
  };
  className?: string;
  delay?: number;
  duration?: number;
}

export default function FloatingBlob({
  color = '#7C3AED',
  size = 300,
  position = {},
  className,
  delay = 0,
  duration = 8,
}: FloatingBlobProps) {
  return (
    <motion.div
      className={cn('floating-blob', className)}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}40 0%, ${color}10 70%, transparent 100%)`,
        ...position,
      }}
      animate={{
        x: [0, 30, -20, 10, 0],
        y: [0, -30, 20, -10, 0],
        rotate: [0, 5, -5, 3, 0],
        scale: [1, 1.05, 0.95, 1.02, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}
