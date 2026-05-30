import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Filter, X, ChevronRight, Home, Search, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import ProductFilters from '@/components/products/ProductFilters';
import ProductSort from '@/components/products/ProductSort';
import ProductGrid from '@/components/products/ProductGrid';
import Pagination from '@/components/products/Pagination';

type SortOption = 'newest' | 'price-low' | 'price-high' | 'discount' | 'popular';

const MOCK_PRODUCTS = Array.from({ length: 48 }).map((_, i) => ({
  id: `product-${i + 1}`,
  title: `Premium Wireless Bluetooth Headphones with Noise Cancellation - Model ${2026 - i}`,
  image: `https://picsum.photos/seed/product${i + 1}/400/300`,
  price: Math.floor(Math.random() * 20000) + 999,
  originalPrice: Math.random() > 0.3 ? Math.floor(Math.random() * 30000) + 1999 : undefined,
  discount: Math.random() > 0.3 ? Math.floor(Math.random() * 60) + 10 : undefined,
  rating: Math.random() * 2 + 3,
  reviewCount: Math.floor(Math.random() * 5000) + 10,
  store: ['Amazon', 'Flipkart', 'Myntra', 'Ajio'][Math.floor(Math.random() * 4)],
  category: ['Electronics', 'Fashion', 'Home & Kitchen', 'Beauty'][Math.floor(Math.random() * 4)],
  isTrending: Math.random() > 0.7,
}));

const activeFilterTags = [
  { id: 'cat-1', label: 'Electronics' },
  { id: 'brand-1', label: 'Samsung' },
  { id: 'discount', label: '30%+ Off' },
];

export default function ProductListing() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const category = searchParams.get('category') || 'All Products';
  const pageSize = 12;
  const totalItems = MOCK_PRODUCTS.length;
  const totalPages = Math.ceil(totalItems / pageSize);

  useEffect(() => {
    document.title = `${category} - AffiliateHub`;
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [category]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const paginatedProducts = MOCK_PRODUCTS.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-background section-paw-bg"
    >
      <div className="relative z-10 border-b border-white/[0.04] bg-card/50">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 py-6">
          <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-4">
            <Link to="/" className="hover:text-white transition-colors flex items-center gap-1">
              <Home className="w-3.5 h-3.5" />
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white">{category}</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">{category}</h1>
              <p className="text-sm text-neutral-500 mt-1">
                Discover the best deals and prices across top stores
              </p>
            </div>

            <form onSubmit={handleSearch} className="w-full sm:w-80">
              <div className="flex items-center gap-2 p-1.5 bg-white/[0.03] border border-white/[0.08] rounded-xl focus-within:border-primary/40 transition-all">
                <Search className="w-4 h-4 text-neutral-500 ml-2 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="flex-1 bg-transparent text-sm text-white placeholder-neutral-600 focus:outline-none py-1.5"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-colors"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 pb-12">
        <AnimatePresence>
          {activeFilterTags.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-wrap items-center gap-2 mt-4"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-neutral-500" />
              {activeFilterTags.map((tag) => (
                <span
                  key={tag.id}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 text-xs text-primary-light"
                >
                  {tag.label}
                  <button className="hover:text-white transition-colors">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              <button className="text-xs text-neutral-500 hover:text-white transition-colors ml-1">
                Clear all
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-6 mt-4">
          <ProductFilters
            isMobileOpen={isMobileFilterOpen}
            onCloseMobile={() => setIsMobileFilterOpen(false)}
          />

          <div className="flex-1 min-w-0 space-y-4">
            <div className="flex items-center justify-between">
              <ProductSort
                currentSort={sortBy}
                onSortChange={setSortBy}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                totalResults={totalItems}
              />
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-sm text-neutral-300 hover:text-white hover:border-white/20 transition-all"
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>
            </div>

            <ProductGrid
              products={paginatedProducts}
              isLoading={isLoading}
              viewMode={viewMode}
            />

            {!isLoading && totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={totalItems}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
