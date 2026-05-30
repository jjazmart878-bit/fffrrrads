import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, ShoppingBag, Store, Clock, Shield } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { getStoreLogo, getStoreColor } from '@/lib/storeLogos';
import toast from 'react-hot-toast';
import type { Coupon } from '@/types';

interface CouponCardProps {
  coupon: Coupon & { store?: string };
  index?: number;
}

function StoreIconBox({ storeName }: { storeName?: string }) {
  const [imgError, setImgError] = useState(false);
  const logo = storeName ? getStoreLogo(storeName) : undefined;

  if (!logo || imgError) {
    return (
      <div className={cn('w-12 h-12 rounded-xl border flex items-center justify-center', storeName ? getStoreColor(storeName) : 'bg-gradient-to-br from-primary/20 to-accent/20 border-white/5')}>
        <Store className="w-6 h-6 text-primary-light" />
      </div>
    );
  }

  return (
    <div className={cn('w-12 h-12 rounded-xl border flex items-center justify-center overflow-hidden', getStoreColor(storeName!))}>
      <img src={logo} alt={storeName} className="w-7 h-7 object-contain" loading="lazy" onError={() => setImgError(true)} />
    </div>
  );
}

export default function CouponCard({ coupon, index = 0 }: CouponCardProps) {
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');

  const isExpired = new Date(coupon.expiresAt) < new Date();

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const expiry = new Date(coupon.expiresAt);
      const diff = expiry.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft('Expired');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h left`);
      } else if (hours > 0) {
        setTimeLeft(`${hours}h ${minutes}m left`);
      } else {
        setTimeLeft(`${minutes}m left`);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000);
    return () => clearInterval(interval);
  }, [coupon.expiresAt]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(coupon.code);
      setCopied(true);
      toast.success('Coupon code copied!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy');
    }
  };

  const discountLabel =
    coupon.discountType === 'percentage'
      ? `${coupon.discountValue}% OFF`
      : formatCurrency(coupon.discountValue);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className={cn(
        'group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300',
        isExpired
          ? 'border-rose-500/20 bg-rose-500/5 opacity-60'
          : 'border-white/5 bg-card/80 backdrop-blur-xl hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5',
      )}
    >
      {isExpired && (
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px]" />
          <span className="relative text-lg font-bold text-rose-400 bg-rose-500/10 px-6 py-2 rounded-full border border-rose-500/30 rotate-[-15deg]">
            EXPIRED
          </span>
        </div>
      )}

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <StoreIconBox storeName={coupon.store} />
          <div>
            <h4 className="text-sm font-semibold text-white">{coupon.code}</h4>
            <p className="text-xs text-muted">{coupon.store || 'Store'}</p>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <span className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-primary via-primary-light to-accent bg-clip-text text-transparent">
          {discountLabel}
        </span>
      </div>

      <p className="text-sm text-muted mb-4 line-clamp-2">
        {coupon.description}
      </p>

      <div className="flex items-center gap-2 mb-4 text-xs text-muted">
        <Clock className="w-3.5 h-3.5" />
        <span className={cn(timeLeft === 'Expired' && 'text-rose-400')}>
          {timeLeft}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-xs text-muted">
          <Shield className="w-3 h-3" />
          Verified
        </span>
        {coupon.minPurchase && (
          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-xs text-muted">
            Min. {formatCurrency(coupon.minPurchase)}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleCopy}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all',
            copied
              ? 'bg-success/20 text-success border border-success/30'
              : 'bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-primary/30',
          )}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" /> Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" /> {coupon.code}
            </>
          )}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="btn-shimmer btn-paw px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent hover:from-primary-light hover:to-primary transition-all shadow-lg shadow-primary/20 flex items-center gap-1.5"
        >
          Shop Now
          <ShoppingBag className="w-4 h-4" />
        </motion.button>
      </div>

      {!isExpired && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-500" />
      )}
    </motion.div>
  );
}
