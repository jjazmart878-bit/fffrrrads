import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Home, ShoppingCart, Star } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import ProductGrid from '@/components/products/ProductGrid';
import ProductSort from '@/components/products/ProductSort';
import Pagination from '@/components/products/Pagination';

type SortOption = 'newest' | 'price-low' | 'price-high' | 'discount' | 'popular';

const CATEGORIES: Record<string, { name: string; description: string; image: string }> = {
  electronics: {
    name: 'Electronics',
    description: 'Latest gadgets, smartphones, laptops, and accessories at best prices',
    image: 'https://picsum.photos/seed/electronics-banner/1200/400',
  },
  fashion: {
    name: 'Fashion',
    description: 'Trending clothing, footwear, and accessories from top brands',
    image: 'https://picsum.photos/seed/fashion-banner/1200/400',
  },
  'home-kitchen': {
    name: 'Home & Kitchen',
    description: 'Everything you need for your home and kitchen',
    image: 'https://picsum.photos/seed/home-banner/1200/400',
  },
};

const SUBCATEGORIES: Record<string, string[]> = {
  electronics: ['Smartphones', 'Laptops', 'Headphones', 'Tablets', 'Cameras', 'Smartwatches'],
  fashion: ['Men', 'Women', 'Kids', 'Footwear', 'Accessories'],
  'home-kitchen': ['Furniture', 'Appliances', 'Cookware', 'Decor', 'Storage'],
};

const MOCK_FEATURED = Array.from({ length: 4 }).map((_, i) => ({
  id: `featured-${i}`,
  title: `Featured Product ${i + 1} in this Category`,
  image: `https://picsum.photos/seed/featured${i}/400/300`,
  price: Math.floor(Math.random() * 30000) + 1999,
  originalPrice: Math.random() > 0.2 ? Math.floor(Math.random() * 45000) + 2999 : undefined,
  discount: Math.random() > 0.2 ? Math.floor(Math.random() * 60) + 10 : undefined,
  rating: Math.random() * 1.5 + 3.5,
  reviewCount: Math.floor(Math.random() * 3000) + 50,
  store: 'Amazon',
  category: 'Featured',
  isTrending: true,
}));

const MOCK_ALL_PRODUCTS = Array.from({ length: 36 }).map((_, i) => ({
  id: `cat-product-${i}`,
  title: `Premium Product in Category - Model ${2026 - i}`,
  image: `https://picsum.photos/seed/catprod${i}/400/300`,
  price: Math.floor(Math.random() * 20000) + 999,
  originalPrice: Math.random() > 0.3 ? Math.floor(Math.random() * 30000) + 1999 : undefined,
  discount: Math.random() > 0.3 ? Math.floor(Math.random() * 50) + 10 : undefined,
  rating: Math.random() * 2 + 3,
  reviewCount: Math.floor(Math.random() * 5000) + 10,
  store: ['Amazon', 'Flipkart', 'Myntra'][Math.floor(Math.random() * 3)],
  category: 'Category',
}));

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
};

export default function CategoryListing() {
  const { slug } = useParams<{ slug: string }>();
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const category = CATEGORIES[slug || ''] || {
    name: 'Category',
    description: 'Browse products in this category',
    image: 'https://picsum.photos/seed/default-banner/1200/400',
  };
  const subcategories = SUBCATEGORIES[slug || ''] || [];
  const pageSize = 12;
  const totalItems = MOCK_ALL_PRODUCTS.length;
  const totalPages = Math.ceil(totalItems / pageSize);

  useEffect(() => {
    document.title = `${category.name} - AffiliateHub`;
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, [slug, category.name]);

  const paginatedProducts = MOCK_ALL_PRODUCTS.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-[#0a0618]"
    >
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0618] via-[#0a0618]/80 to-transparent" />
        </div>
        <div className="relative max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <Link to="/" className="hover:text-purple-400 transition-colors flex items-center gap-1">
              <Home className="w-4 h-4" />
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-purple-400">{category.name}</span>
          </nav>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">{category.name}</h1>
          <p className="text-lg text-gray-300 max-w-xl">{category.description}</p>
        </div>
      </div>

      {subcategories.length > 0 && (
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 -mt-8 mb-12 relative z-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {subcategories.map((sub) => (
              <Link
                key={sub}
                to={`/products?category=${sub}`}
                className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-purple-500/30 hover:bg-purple-500/5 transition-all duration-200 text-center group"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-fuchsia-500/20 flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                  <ShoppingCart className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-sm text-gray-300 group-hover:text-white transition-colors">{sub}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_FEATURED.map((product) => (
            <div
              key={product.id}
              className="group rounded-2xl border border-white/10 bg-white/5 p-3 hover:border-purple-500/30 transition-all duration-200 cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3">
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <p className="text-sm text-white line-clamp-2 mb-2">{product.title}</p>
              <div className="flex items-center gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'w-3 h-3',
                      i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'
                    )}
                  />
                ))}
                <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                    {formatCurrency(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs text-gray-500 line-through ml-2">
                      {formatCurrency(product.originalPrice)}
                    </span>
                  )}
                </div>
                {product.discount && (
                  <span className="text-xs px-2 py-0.5 rounded bg-green-500/20 text-green-400">
                    -{product.discount}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 pb-12">
        <h2 className="text-2xl font-bold text-white mb-6">All {category.name}</h2>
        <div className="mb-4">
          <ProductSort
            currentSort={sortBy}
            onSortChange={setSortBy}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            totalResults={totalItems}
          />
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
    </motion.div>
  );
}
