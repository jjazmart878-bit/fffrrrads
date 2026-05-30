import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, TrendingUp, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn, formatCurrency } from '@/lib/utils';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imgError, setImgError] = useState(false);

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : product.discount || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className="group relative"
    >
      <div
        className={cn(
          'deal-card relative rounded-2xl overflow-hidden transition-all duration-500',
          'bg-card border border-border/50',
          'hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1'
        )}
      >
        {discount > 0 && (
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
            <span className="px-2.5 py-1 text-xs font-bold text-white bg-gradient-to-r from-rose-500 to-orange-500 rounded-lg shadow-lg">
              -{discount}%
            </span>
            {product.isDeal && (
              <span className="px-2.5 py-1 text-xs font-bold text-white bg-gradient-to-r from-primary to-accent rounded-lg shadow-lg flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Deal
              </span>
            )}
            {product.isTrending && (
              <span className="px-2.5 py-1 text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg shadow-lg flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Trending
              </span>
            )}
          </div>
        )}

        {product.isFeatured && (
          <div className="absolute top-3 right-3 z-10">
            <span className="px-2 py-0.5 text-[10px] font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-600 rounded-full shadow-lg uppercase tracking-wider">
              Featured
            </span>
          </div>
        )}

        <Link to={`/products/${product.slug}`} className="block">
          <div className="relative aspect-[4/3] overflow-hidden bg-card-hover">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsWishlisted(!isWishlisted);
              }}
              className={cn(
                'absolute bottom-2 right-2 z-20 p-1.5 sm:p-2 rounded-full transition-all duration-300',
                'bg-black/40 backdrop-blur-sm border border-white/10',
                'hover:scale-110'
              )}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart
                className={cn(
                  'w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors',
                  isWishlisted ? 'text-rose-500 fill-rose-500' : 'text-white/70'
                )}
              />
            </button>
            {!imgError ? (
              <img
                src={product.imageUrl}
                alt={product.title}
                loading="lazy"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted">
                <ShoppingBag className="w-10 h-10" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          <div className="p-2.5 sm:p-4 space-y-1.5 sm:space-y-2">
            {product.network?.name && (
              <span className="text-[11px] font-medium text-primary-light uppercase tracking-wider">
                {product.network.name}
              </span>
            )}

            <h3 className="text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-2 group-hover:text-primary-light transition-colors">
              {product.title}
            </h3>

            {product.brand?.name && (
              <p className="text-xs text-muted">{product.brand.name}</p>
            )}

            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'w-3 h-3',
                      i < Math.floor(product.rating)
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-border'
                    )}
                  />
                ))}
              </div>
              <span className="text-[11px] text-muted">
                ({product.reviewCount})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm sm:text-lg font-bold text-white">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-muted line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>

            <button
              onClick={(e) => {
                e.preventDefault();
                window.open(product.affiliateLink, '_blank', 'noopener,noreferrer');
              }}
              className={cn(
                  'w-full mt-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold',
                'bg-gradient-to-r from-primary to-primary-dark text-white',
                'hover:from-primary-light hover:to-primary',
                'transition-all duration-300 shadow-lg shadow-primary/20',
                'hover:shadow-primary/40 active:scale-[0.98]',
                'flex items-center justify-center gap-2',
                'btn-paw'
              )}
            >
              <ShoppingBag className="w-4 h-4" />
              Buy Now
            </button>
          </div>
        </Link>
      </div>
    </motion.div>
  );
}
