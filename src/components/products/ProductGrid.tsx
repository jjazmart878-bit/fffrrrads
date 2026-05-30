import { motion } from 'framer-motion';
import { ShoppingCart, Star, TrendingUp, ExternalLink, Eye } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import ProductSkeleton from './ProductSkeleton';

interface Product {
  id: string;
  title: string;
  image: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  store: string;
  storeLogo?: string;
  category: string;
  isTrending?: boolean;
}

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  viewMode?: 'grid' | 'list';
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
};

function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      variants={itemVariants}
      className={cn(
        'group relative overflow-hidden rounded-xl border border-white/[0.06] bg-card',
        'hover:border-white/15 hover:shadow-xl hover:shadow-black/10 transition-all duration-300 cursor-pointer'
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-card-hover">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/20 to-transparent" />
        {product.discount && (
          <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-emerald-500 text-white text-[11px] font-semibold shadow-lg">
            -{product.discount}%
          </div>
        )}
        {product.isTrending && (
          <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-primary text-white text-[11px] font-semibold flex items-center gap-1 shadow-lg">
            <TrendingUp className="w-3 h-3" />
            Trending
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
            <Eye className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>

      <div className="p-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-neutral-500 font-medium uppercase tracking-wider">
            {product.category}
          </span>
          <span className="text-[10px] text-neutral-600 flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-white/5" />
            {product.store}
          </span>
        </div>

        <h3 className="text-sm font-medium text-white line-clamp-2 leading-snug group-hover:text-primary-light transition-colors">
          {product.title}
        </h3>

        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                'w-3 h-3',
                i < Math.floor(product.rating)
                  ? 'text-amber-400 fill-amber-400'
                  : 'text-neutral-600'
              )}
            />
          ))}
          <span className="text-[10px] text-neutral-500 ml-1">({product.reviewCount})</span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-white">{formatCurrency(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm text-neutral-500 line-through">{formatCurrency(product.originalPrice)}</span>
          )}
        </div>

        <button className="w-full py-2 rounded-lg text-sm font-medium bg-primary/10 text-primary-light hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2 border border-primary/20 hover:border-primary">
          <ShoppingCart className="w-3.5 h-3.5" />
          View Best Price
          <ExternalLink className="w-3 h-3 opacity-60" />
        </button>
      </div>
    </motion.div>
  );
}

export default function ProductGrid({
  products,
  isLoading,
  viewMode = 'grid',
}: ProductGridProps) {
  if (isLoading) return <ProductSkeleton count={8} />;

  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <div className="w-20 h-20 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-5">
          <ShoppingCart className="w-8 h-8 text-neutral-600" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-1">No products found</h3>
        <p className="text-sm text-neutral-500 max-w-md">
          Try adjusting your filters or search terms.
        </p>
        <button className="mt-5 px-5 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
          Clear All Filters
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={cn(
        viewMode === 'grid'
          ? 'grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4'
          : 'space-y-4'
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </motion.div>
  );
}
