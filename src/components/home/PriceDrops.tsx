import { motion } from 'framer-motion';
import { TrendingDown, ShoppingBag, Bell } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import ProductCard from '@/components/common/ProductCard';
 
const priceDropProducts = [
  {
    id: '15', title: 'ASUS ROG Zephyrus G14 Gaming Laptop', slug: 'asus-rog-zephyrus-g14',
    description: '', price: 99990, originalPrice: 129990, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/asus-rog/400/300', images: [],
    category: { id: 'c1', name: 'Electronics', slug: 'electronics', productCount: 0 },
    rating: 4.5, reviewCount: 1234, affiliateLink: '#', network: { id: 'n3', name: 'Flipkart', slug: 'flipkart', isActive: true },
    features: [], specifications: {}, isFeatured: false, isTrending: false, isDeal: false, priceDrop: 30000,
    tags: ['asus', 'laptop', 'gaming'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '16', title: 'Apple AirPods Pro 2nd Generation with USB-C', slug: 'airpods-pro-2',
    description: '', price: 19990, originalPrice: 24900, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/airpods/400/300', images: [],
    category: { id: 'c1', name: 'Electronics', slug: 'electronics', productCount: 0 },
    rating: 4.7, reviewCount: 5678, affiliateLink: '#', network: { id: 'n1', name: 'Amazon', slug: 'amazon', isActive: true },
    features: [], specifications: {}, isFeatured: false, isTrending: true, isDeal: false, priceDrop: 4910,
    tags: ['apple', 'airpods', 'earphones'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '17', title: 'Samsung Galaxy Tab S9 Ultra 14.6"', slug: 'samsung-tab-s9-ultra',
    description: '', price: 74999, originalPrice: 94999, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/galaxy-tab/400/300', images: [],
    category: { id: 'c1', name: 'Electronics', slug: 'electronics', productCount: 0 },
    rating: 4.4, reviewCount: 2341, affiliateLink: '#', network: { id: 'n3', name: 'Flipkart', slug: 'flipkart', isActive: true },
    features: [], specifications: {}, isFeatured: false, isTrending: false, isDeal: false, priceDrop: 20000,
    tags: ['samsung', 'tablet', 'tab'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '18', title: 'Dyson V15 Detect Cordless Vacuum Cleaner', slug: 'dyson-v15-detect',
    description: '', price: 45990, originalPrice: 59900, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/dyson/400/300', images: [],
    category: { id: 'c3', name: 'Home & Kitchen', slug: 'home-kitchen', productCount: 0 },
    rating: 4.6, reviewCount: 3456, affiliateLink: '#', network: { id: 'n1', name: 'Amazon', slug: 'amazon', isActive: true },
    features: [], specifications: {}, isFeatured: false, isTrending: false, isDeal: false, priceDrop: 13910,
    tags: ['dyson', 'vacuum', 'cleaning'], clicks: 0, createdAt: '', updatedAt: '',
  },
];

export default function PriceDrops() {
  return (
    <section className="relative py-12 bg-background overflow-hidden section-paw-bg">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-emerald-500/5 via-transparent to-transparent" />

      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <TrendingDown className="w-5 h-5 text-emerald-400" />
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Price Updates</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Biggest Price Drops
          </h2>
          <p className="text-muted text-sm max-w-xl mx-auto">
            Products that have seen significant price reductions
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {priceDropProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="group relative"
            >
              <div className={cn(
                'relative rounded-2xl overflow-hidden transition-all duration-500',
                    'bg-card border border-border/50 hover:border-emerald-500/20',
                    'hover:shadow-xl hover:shadow-emerald-500/5 hover:-translate-y-1'
              )}>
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-2.5 py-1 text-xs font-bold text-white bg-emerald-500 rounded-lg shadow-lg flex items-center gap-1">
                    <TrendingDown className="w-3 h-3" />
                    -{Math.round((1 - product.price / product.originalPrice!) * 100)}%
                  </span>
                </div>

                <div className="relative aspect-[4/3] overflow-hidden bg-card-hover">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                <div className="p-2.5 sm:p-4 space-y-1.5 sm:space-y-2">
                  {product.network?.name && (
                    <span className="text-[11px] font-medium text-emerald-400 uppercase tracking-wider">
                      {product.network.name}
                    </span>
                  )}

                  <h3 className="text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-2">
                    {product.title}
                  </h3>

                  <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-lg font-bold text-white">
                      {formatCurrency(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted line-through">
                        {formatCurrency(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  {product.priceDrop && (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                      <TrendingDown className="w-3 h-3" />
                      Dropped by {formatCurrency(product.priceDrop)}
                    </div>
                  )}

                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        window.open(product.affiliateLink, '_blank', 'noopener,noreferrer');
                      }}
                      className="flex-1 px-2.5 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs font-semibold text-white bg-emerald-600 rounded-xl hover:bg-emerald-500 transition-all flex items-center justify-center gap-1"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Buy Now
                    </button>
                    <button className="p-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl hover:bg-emerald-500/20 transition-all" aria-label="Track price">
                      <Bell className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
