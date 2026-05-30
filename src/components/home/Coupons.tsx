import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Copy, Check, Tag, Store, Clock, ArrowRight } from 'lucide-react';
import { cn, formatDate } from '@/lib/utils';
import { getStoreLogo, getStoreColor } from '@/lib/storeLogos';
 
interface CouponDisplay {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  store: string;
  storeLogo?: string;
  expiresAt: string;
  isActive: boolean;
  minPurchase?: number;
}

const coupons: CouponDisplay[] = [
  { id: 'cp1', code: 'AMZN20', description: 'Extra 20% off on electronics', discountType: 'percentage', discountValue: 20, store: 'Amazon', expiresAt: '2026-06-15', isActive: true, minPurchase: 999 },
  { id: 'cp2', code: 'FLIP50', description: 'Flat ₹500 off on smartphones', discountType: 'fixed', discountValue: 500, store: 'Flipkart', expiresAt: '2026-06-10', isActive: true, minPurchase: 5000 },
  { id: 'cp3', code: 'MYN15', description: '15% off on fashion & accessories', discountType: 'percentage', discountValue: 15, store: 'Myntra', expiresAt: '2026-06-20', isActive: true, minPurchase: 1499 },
  { id: 'cp4', code: 'AJIO30', description: 'Extra 30% off on first purchase', discountType: 'percentage', discountValue: 30, store: 'Ajio', expiresAt: '2026-06-25', isActive: true, minPurchase: 0 },
  { id: 'cp5', code: 'NYKAA10', description: '10% off on beauty & makeup', discountType: 'percentage', discountValue: 10, store: 'Nykaa', expiresAt: '2026-06-18', isActive: true, minPurchase: 799 },
  { id: 'cp6', code: 'TATA15', description: '15% off on home appliances', discountType: 'percentage', discountValue: 15, store: 'Tata Cliq', expiresAt: '2026-06-12', isActive: true, minPurchase: 2999 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

function CouponCard({ coupon, index }: { coupon: CouponDisplay; index: number }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(coupon.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = coupon.code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.div
      variants={itemVariants}
      className={cn(
        'relative p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl overflow-hidden',
        'bg-card border border-white/5',
        'hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5',
        'transition-all duration-300 group'
      )}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/5 rounded-bl-full" />

      <div className="relative z-10">
        <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
          <div className={cn('w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-md sm:rounded-lg border flex items-center justify-center overflow-hidden shrink-0', getStoreColor(coupon.store))}>
            {(() => {
              const logo = getStoreLogo(coupon.store);
              return logo ? (
                <img src={logo} alt={coupon.store} className="w-4 h-4 sm:w-5 sm:h-5 object-contain" loading="lazy" />
              ) : (
                <Store className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-white" />
              );
            })()}
          </div>
          <span className="text-xs sm:text-sm font-medium text-white">{coupon.store}</span>
        </div>

        <p className="text-[11px] sm:text-sm text-white/80 mb-2 sm:mb-3 line-clamp-2">{coupon.description}</p>

        <div className="flex items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">
          <div className="flex-1 px-2 py-1.5 sm:px-3 sm:py-2 bg-white/5 border border-white/10 rounded-lg font-mono text-[11px] sm:text-sm font-bold text-primary-light tracking-wider text-center truncate">
            {coupon.code}
          </div>
          <button
            onClick={handleCopy}
            className={cn(
              'px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg text-[11px] sm:text-sm font-semibold transition-all flex items-center gap-1 sm:gap-1.5 shrink-0',
              copied
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-primary/20 text-primary-light border border-primary/30 hover:bg-primary/30'
            )}
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-[10px] sm:text-xs text-muted">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <Tag className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            {coupon.discountType === 'percentage' ? `${coupon.discountValue}% OFF` : `₹${coupon.discountValue} OFF`}
          </div>
          <div className="flex items-center gap-1 sm:gap-1.5">
            <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            {coupon.expiresAt ? formatDate(coupon.expiresAt) : 'No expiry'}
          </div>
        </div>

        {coupon.minPurchase && coupon.minPurchase > 0 && (
          <p className="text-[9px] sm:text-[10px] text-muted mt-1 sm:mt-2">
            Min. purchase: ₹{coupon.minPurchase}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function Coupons() {
  return (
    <section className="relative py-12 bg-card overflow-hidden section-paw-bg">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-6 sm:mb-10"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Tag className="w-5 h-5 text-primary-light" />
              <span className="text-xs font-semibold text-primary-light uppercase tracking-wider">Exclusive Offers</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Hot Coupons
            </h2>
          </div>
          <Link
            to="/coupons"
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-primary rounded-xl hover:bg-primary-light transition-all"
          >
            View All Coupons
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6"
        >
          {coupons.map((coupon, i) => (
            <CouponCard key={coupon.id} coupon={coupon} index={i} />
          ))}
        </motion.div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            to="/coupons"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-primary rounded-xl hover:bg-primary-light transition-all"
          >
            View All Coupons
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
