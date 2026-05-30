import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { X, Clock, TrendingUp, ShoppingBag, ArrowRight, Star } from 'lucide-react';
import PawPrint from '@/components/common/PawPrint';
import { cn, formatCurrency } from '@/lib/utils';
import { toggleSearch } from '@/store/slices/uiSlice';
import type { RootState } from '@/store';
import type { Product } from '@/types';

const recentSearches = ['wireless earbuds', 'laptop deals', 'smartwatch', 'gaming chair'];

const popularSearches = [
  'iPhone 16', 'air fryer', 'running shoes', 'bluetooth speaker',
  'monitor', 'mechanical keyboard', 'fitness tracker', 'noise cancelling headphones',
];

const suggestedProducts: Product[] = Array.from({ length: 6 }, (_, i) => ({
  id: `search-${i + 1}`,
  title: ['Sony WH-1000XM6 Wireless Headphones', 'Samsung 32" 4K Smart Monitor', 'Apple MacBook Air M4', 'Dyson V15 Detect Vacuum', 'Logitech MX Master 4 Mouse', 'Kindle Scribe 2026'][i],
  slug: `product-${i + 1}`,
  description: '',
  price: [29999, 24999, 89999, 54999, 8999, 19999][i],
  originalPrice: [34999, 32999, 99999, 69999, 10999, 24999][i],
  currency: 'INR',
  imageUrl: `https://picsum.photos/seed/search${i + 1}/200/200`,
  images: [],
  category: { id: 'c1', name: 'Electronics', slug: 'electronics', productCount: 100, createdAt: '', updatedAt: '' },
  rating: [4.5, 4.3, 4.7, 4.4, 4.6, 4.2][i],
  reviewCount: [1234, 567, 2345, 890, 456, 345][i],
  affiliateLink: '#',
  network: { id: 'n1', name: 'Amazon', slug: 'amazon', isActive: true, createdAt: '', updatedAt: '' },
  features: [],
  specifications: {},
  isFeatured: false,
  isTrending: i < 3,
  isDeal: i % 2 === 0,
  tags: [],
  clicks: 0,
  createdAt: '',
  updatedAt: '',
}));

export default function SearchModal() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state: RootState) => state.ui.isSearchOpen);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery('');
      setSelectedIndex(-1);
    }
  }, [isOpen]);

  const handleClose = useCallback(() => {
    dispatch(toggleSearch());
  }, [dispatch]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        handleClose();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, suggestedProducts.length - 1));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      }
      if (e.key === 'Enter' && selectedIndex >= 0) {
        e.preventDefault();
        const product = suggestedProducts[selectedIndex];
        if (product) {
          window.location.href = `/products/${product.slug}`;
          handleClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, handleClose]);

  useEffect(() => {
    if (selectedIndex >= 0 && resultsRef.current) {
      const items = resultsRef.current.querySelectorAll('[data-search-item]');
      items[selectedIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-x-0 top-0 z-[101]"
          >
            <div className="bg-background/95 backdrop-blur-2xl border-b border-white/10 shadow-2xl shadow-primary/5">
              <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <div className="relative flex items-center h-20">
                  <PawPrint className="absolute left-0 text-muted" size={20} variant="outline" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setSelectedIndex(-1);
                    }}
                    placeholder="Search purr-fect deals, coupons, and more..."
                    className="w-full pl-8 pr-12 py-4 bg-transparent text-xl sm:text-2xl text-white placeholder-muted focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <kbd className="hidden sm:inline-flex px-2 py-1 text-xs text-muted bg-white/5 rounded-lg border border-white/10">ESC</kbd>
                    <button
                      onClick={handleClose}
                      className="p-2 text-muted hover:text-white hover:bg-white/5 rounded-xl transition-all"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-background/95 backdrop-blur-2xl shadow-2xl">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 max-h-[70vh] overflow-y-auto" ref={resultsRef}>
                {!query ? (
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" />
                        Recent Searches
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((search) => (
                          <button
                            key={search}
                            onClick={() => setQuery(search)}
                            className="px-3 py-1.5 text-sm text-muted bg-white/5 rounded-lg hover:bg-white/10 hover:text-white transition-all"
                          >
                            {search}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                        <TrendingUp className="w-3.5 h-3.5" />
                        Popular Searches
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {popularSearches.map((search) => (
                          <button
                            key={search}
                            onClick={() => setQuery(search)}
                            className="px-3 py-1.5 text-sm text-neutral-300 bg-white/5 rounded-lg hover:bg-white/10 transition-all"
                          >
                            {search}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Trending Products
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {suggestedProducts.slice(0, 4).map((product, i) => (
                          <Link
                            key={product.id}
                            to={`/products/${product.slug}`}
                            onClick={handleClose}
                            data-search-item
                            className={cn(
                              'flex items-center gap-3 p-3 rounded-xl transition-all',
                              selectedIndex === i ? 'bg-primary/10 border border-primary/20' : 'bg-white/5 hover:bg-white/10 border border-transparent'
                            )}
                          >
                            <div className="w-12 h-12 rounded-lg overflow-hidden bg-card-hover flex-shrink-0">
                              <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="text-sm font-medium text-white truncate">{product.title}</h4>
                              <div className="flex items-center gap-2 text-xs text-muted">
                                <span className="font-semibold text-white">{formatCurrency(product.price)}</span>
                                {product.originalPrice && (
                                  <span className="line-through">{formatCurrency(product.originalPrice)}</span>
                                )}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-sm text-muted">
                        Showing results for "<span className="text-white">{query}</span>"
                      </p>
                      <Link
                        to={`/products?search=${encodeURIComponent(query)}`}
                        onClick={handleClose}
                        className="text-sm font-medium text-neutral-400 hover:text-white transition-colors flex items-center gap-1"
                      >
                        View All <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {suggestedProducts.map((product, i) => (
                        <Link
                          key={product.id}
                          to={`/products/${product.slug}`}
                          onClick={handleClose}
                          data-search-item
                          className={cn(
                            'flex items-center gap-3 p-3 rounded-xl transition-all',
                            selectedIndex === i ? 'bg-primary/10 border border-primary/20' : 'bg-white/5 hover:bg-white/10 border border-transparent'
                          )}
                        >
                          <div className="w-14 h-14 rounded-lg overflow-hidden bg-card-hover flex-shrink-0">
                            <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h4 className="text-sm font-medium text-white truncate">{product.title}</h4>
                            <div className="flex items-center gap-2 text-xs text-muted mt-0.5">
                              <span className="font-semibold text-primary-light">{formatCurrency(product.price)}</span>
                              {product.originalPrice && (
                                <span className="line-through">{formatCurrency(product.originalPrice)}</span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 mt-1">
                              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                              <span className="text-xs text-muted">{product.rating} ({product.reviewCount})</span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
