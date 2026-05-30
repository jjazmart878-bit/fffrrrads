import { motion } from 'framer-motion';
import { Search, Users, Store, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';
import AnimatedCounter from '@/components/common/AnimatedCounter';

const stats = [
  { icon: Search, value: 15000, suffix: '+', label: 'Products Scanned', color: 'from-primary to-accent' },
  { icon: Users, value: 100000, suffix: '+', label: 'Happy Users', color: 'from-emerald-500 to-teal-500' },
  { icon: Store, value: 50, suffix: '+', label: 'Stores Connected', color: 'from-amber-500 to-orange-500' },
  { icon: Tag, value: 5000, suffix: '+', label: 'Active Coupons', color: 'from-rose-500 to-pink-500' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export default function Statistics() {
  return (
    <section className="relative py-12 overflow-hidden section-paw-bg">
      <div className="absolute inset-0 bg-gradient-to-b from-card to-background" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="relative z-10 max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10"
      >
        <div className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-6">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className={cn(
                'relative p-2 sm:p-4 md:p-6 rounded-lg sm:rounded-xl md:rounded-2xl text-center',
                'bg-card border border-white/5 hover:border-white/10',
                'hover:shadow-xl hover:shadow-primary/5 transition-all duration-300',
                'group'
              )}
            >
              <div className="flex justify-center mb-1 sm:mb-2 md:mb-4">
                <div className={cn(
                  'w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl md:rounded-2xl bg-gradient-to-br flex items-center justify-center',
                  'group-hover:scale-110 transition-transform duration-300',
                  stat.color,
                  'shadow-lg'
                )}>
                  <stat.icon className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white" />
                </div>
              </div>
              <div className="text-xs sm:text-xl md:text-3xl lg:text-4xl font-bold text-white mb-0.5 sm:mb-1">
                <AnimatedCounter to={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-[8px] sm:text-[11px] md:text-sm text-muted leading-tight">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
