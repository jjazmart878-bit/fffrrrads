import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Tag, Clock, Store as StoreIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import CouponCard from '@/components/coupons/CouponCard';
import type { Coupon } from '@/types';

type FilterTab = 'all' | 'stores' | 'categories' | 'expiring';

const mockCoupons: (Coupon & { store?: string; categoryName?: string })[] = [
  {
    id: '1', code: 'FLIP50', description: 'Flat 50% off on electronics & gadgets',
    discountType: 'percentage', discountValue: 50, minPurchase: 1999,
    isActive: true, usageLimit: 10000, usedCount: 3421,
    expiresAt: new Date(Date.now() + 86400000 * 7).toISOString(),
    createdAt: '', updatedAt: '', store: 'Flipkart', categoryName: 'Electronics',
  },
  {
    id: '2', code: 'AMZN20', description: 'Extra 20% off on Amazon Fashion',
    discountType: 'percentage', discountValue: 20, minPurchase: 999,
    isActive: true, usageLimit: 50000, usedCount: 12340,
    expiresAt: new Date(Date.now() + 86400000 * 3).toISOString(),
    createdAt: '', updatedAt: '', store: 'Amazon', categoryName: 'Fashion',
  },
  {
    id: '3', code: 'MYN15', description: '15% off on beauty & personal care',
    discountType: 'percentage', discountValue: 15, minPurchase: 599,
    isActive: true, usageLimit: 25000, usedCount: 8921,
    expiresAt: new Date(Date.now() + 86400000 * 14).toISOString(),
    createdAt: '', updatedAt: '', store: 'Myntra', categoryName: 'Beauty',
  },
  {
    id: '4', code: 'AJIO500', description: '₹500 off on orders above ₹2499',
    discountType: 'fixed', discountValue: 500, minPurchase: 2499,
    isActive: true, usageLimit: 15000, usedCount: 4567,
    expiresAt: new Date(Date.now() + 86400000 * 5).toISOString(),
    createdAt: '', updatedAt: '', store: 'Ajio', categoryName: 'Fashion',
  },
  {
    id: '5', code: 'TATA10', description: '10% off on home & kitchen appliances',
    discountType: 'percentage', discountValue: 10, minPurchase: 2999,
    isActive: true, usageLimit: 8000, usedCount: 2345,
    expiresAt: new Date(Date.now() + 86400000 * 10).toISOString(),
    createdAt: '', updatedAt: '', store: 'Tata CLiQ', categoryName: 'Home',
  },
  {
    id: '6', code: 'NYKAA25', description: '25% off on premium skincare',
    discountType: 'percentage', discountValue: 25, minPurchase: 1299,
    isActive: true, usageLimit: 20000, usedCount: 11234,
    expiresAt: new Date(Date.now() + 86400000 * 2).toISOString(),
    createdAt: '', updatedAt: '', store: 'Nykaa', categoryName: 'Beauty',
  },
  {
    id: '7', code: 'EXPIRED30', description: '30% off on all products - expired',
    discountType: 'percentage', discountValue: 30, minPurchase: 499,
    isActive: false, usageLimit: 1000, usedCount: 1000,
    expiresAt: new Date(Date.now() - 86400000).toISOString(),
    createdAt: '', updatedAt: '', store: 'Amazon', categoryName: 'General',
  },
  {
    id: '8', code: 'FLAT60', description: 'Flat 60% off on winter collection',
    discountType: 'percentage', discountValue: 60,
    isActive: true, usageLimit: 5000, usedCount: 4876,
    expiresAt: new Date(Date.now() + 86400000 * 1).toISOString(),
    createdAt: '', updatedAt: '', store: 'Myntra', categoryName: 'Fashion',
  },
  {
    id: '9', code: 'BOSE200', description: '₹200 off on audio accessories',
    discountType: 'fixed', discountValue: 200, minPurchase: 999,
    isActive: true, usageLimit: 3000, usedCount: 1234,
    expiresAt: new Date(Date.now() + 86400000 * 20).toISOString(),
    createdAt: '', updatedAt: '', store: 'Amazon', categoryName: 'Electronics',
  },
];

const tabs: { label: string; value: FilterTab }[] = [
  { label: 'All Coupons', value: 'all' },
  { label: 'Store-wise', value: 'stores' },
  { label: 'Category-wise', value: 'categories' },
  { label: 'Expiring Soon', value: 'expiring' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.2 },
  },
};

export default function CouponsPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [search, setSearch] = useState('');

  const filtered = mockCoupons.filter((coupon) => {
    const matchesSearch =
      coupon.code.toLowerCase().includes(search.toLowerCase()) ||
      coupon.description.toLowerCase().includes(search.toLowerCase()) ||
      (coupon.store || '').toLowerCase().includes(search.toLowerCase());

    const now = Date.now();
    const expiry = new Date(coupon.expiresAt).getTime();
    const daysLeft = (expiry - now) / 86400000;

    switch (activeTab) {
      case 'stores':
        return matchesSearch;
      case 'categories':
        return matchesSearch;
      case 'expiring':
        return matchesSearch && daysLeft >= 0 && daysLeft <= 3;
      default:
        return matchesSearch;
    }
  });

  const grouped = activeTab === 'stores'
    ? Object.entries(
        filtered.reduce<Record<string, typeof mockCoupons>>((acc, c) => {
          const key = c.store || 'Other';
          (acc[key] = acc[key] || []).push(c);
          return acc;
        }, {}),
      )
    : activeTab === 'categories'
      ? Object.entries(
          filtered.reduce<Record<string, typeof mockCoupons>>((acc, c) => {
            const key = c.categoryName || 'Other';
            (acc[key] = acc[key] || []).push(c);
            return acc;
          }, {}),
        )
    : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 py-8 space-y-8 section-paw-bg"
    >
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold mb-3">
          <span className="bg-gradient-to-r from-primary via-primary-light to-accent bg-clip-text text-transparent">
            Today's Best Coupons
          </span>
        </h1>
        <p className="text-muted text-sm md:text-base">
          Save big with exclusive coupon codes from top stores
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 w-full sm:w-auto">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap',
                activeTab === tab.value
                  ? 'bg-gradient-to-r from-primary/20 to-accent/10 text-white border border-primary/30 shadow-lg shadow-primary/5'
                  : 'text-muted hover:text-white bg-white/5 border border-white/5 hover:border-white/10',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search coupons..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder-muted focus:outline-none focus:border-primary/50 transition-all"
          />
        </div>
      </div>

      {grouped ? (
        <div className="space-y-10">
          {grouped.map(([key, coupons]) => (
            <div key={key}>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  {activeTab === 'stores' ? (
                    <StoreIcon className="w-4 h-4 text-primary-light" />
                  ) : (
                    <Tag className="w-4 h-4 text-primary-light" />
                  )}
                </div>
                <h2 className="text-lg font-semibold text-white">{key}</h2>
                <span className="text-xs text-muted">({coupons.length})</span>
              </div>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {coupons.map((coupon, i) => (
                  <CouponCard key={coupon.id} coupon={coupon} index={i} />
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filtered.map((coupon, i) => (
            <CouponCard key={coupon.id} coupon={coupon} index={i} />
          ))}
        </motion.div>
      )}

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <Tag className="w-12 h-12 text-muted mb-4 opacity-50" />
          <p className="text-muted">No coupons found</p>
        </div>
      )}
    </motion.div>
  );
}
