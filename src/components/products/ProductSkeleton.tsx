import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProductSkeletonProps {
  count?: number;
}

function SkeletonCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="aspect-[4/3] rounded-xl bg-white/10 mb-4 overflow-hidden">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
      </div>
      <div className="space-y-3">
        <div className="h-4 w-3/4 rounded bg-white/10 overflow-hidden">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
        </div>
        <div className="h-3 w-1/2 rounded bg-white/10 overflow-hidden">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-6 w-20 rounded bg-white/10 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
          </div>
          <div className="h-4 w-16 rounded bg-white/10 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
          </div>
        </div>
        <div className="h-10 w-full rounded-xl bg-white/10 overflow-hidden">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
        </div>
      </div>
    </div>
  );
}

export default function ProductSkeleton({ count = 6 }: ProductSkeletonProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05, duration: 0.3 }}
        >
          <SkeletonCard />
        </motion.div>
      ))}
    </div>
  );
}
