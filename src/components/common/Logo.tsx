import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <motion.div
      className="logo-glow relative overflow-hidden"
      whileHover={{ scale: 1.02 }}
      animate={{ y: [0, -2, 0] }}
      transition={{ y: { duration: 3, repeat: Infinity, ease: 'easeInOut' } }}
    >
      <img src="/brand.png" alt="CouponKitty" className={cn('h-20 w-auto object-contain', className)} />
      <div className="absolute inset-0 pointer-events-none animate-light-sweep" />
    </motion.div>
  );
}
