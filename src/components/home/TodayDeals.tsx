import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Zap, ShoppingBag } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import AnimatedCounter from '@/components/common/AnimatedCounter';
 
function useCountdown(targetTime: number) {
  const [timeLeft, setTimeLeft] = useState(targetTime - Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(Math.max(0, targetTime - Date.now()));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetTime]);

  const hours = Math.floor(timeLeft / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  return { hours, minutes, seconds, isExpired: timeLeft <= 0 };
}

function getNext24hEnd() {
  const now = Date.now();
  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);
  return endOfDay.getTime();
}

const dealProduct = {
  title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
  price: 24990,
  originalPrice: 29990,
  discount: 17,
  imageUrl: 'https://picsum.photos/seed/deal-headphones/600/400',
  slug: 'sony-wh-1000xm5',
  store: 'Amazon',
};

export default function TodayDeals() {
  const targetTime = getNext24hEnd();
  const { hours, minutes, seconds, isExpired } = useCountdown(targetTime);

  const TimeBlock = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg sm:rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm flex items-center justify-center">
        <span className="text-base sm:text-xl md:text-2xl font-bold text-white tabular-nums">
          {value.toString().padStart(2, '0')}
        </span>
      </div>
      <span className="text-[10px] text-muted mt-1 uppercase tracking-wider">{label}</span>
    </div>
  );

  return (
    <section className="relative py-12 overflow-hidden section-paw-bg">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />

      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl bg-card border border-white/5">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-10 p-8 md:p-12 flex flex-col lg:flex-row items-center gap-8"
          >
            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
                <Zap className="w-5 h-5 text-amber-400" />
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                  Deal of the Day
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {dealProduct.title}
              </h3>

              <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
                <span className="text-3xl md:text-4xl font-bold text-white">
                  {formatCurrency(dealProduct.price)}
                </span>
                <span className="text-lg text-muted line-through">
                  {formatCurrency(dealProduct.originalPrice)}
                </span>
                <span className="px-3 py-1 text-sm font-bold text-white bg-rose-500 rounded-lg">
                  -{dealProduct.discount}%
                </span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2 mb-6 text-sm text-muted">
                <ShoppingBag className="w-4 h-4" />
                <span>Sold by <span className="text-primary-light font-medium">{dealProduct.store}</span></span>
              </div>

              <Link
                to={`/products/${dealProduct.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-primary rounded-xl hover:bg-primary-light transition-all shadow-lg shadow-primary/30"
              >
                Grab the Deal
                <Zap className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-2 text-amber-400">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Deal ends in</span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <TimeBlock value={hours} label="Hours" />
                <span className="text-lg sm:text-2xl font-bold text-muted mt-[-1rem] sm:mt-[-1.5rem]">:</span>
                <TimeBlock value={minutes} label="Mins" />
                <span className="text-lg sm:text-2xl font-bold text-muted mt-[-1rem] sm:mt-[-1.5rem]">:</span>
                <TimeBlock value={seconds} label="Secs" />
              </div>

              {isExpired && (
                <p className="text-sm text-amber-400 font-medium animate-pulse">
                  New deal loading soon...
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
