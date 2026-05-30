import { useState } from 'react';
import { motion } from 'framer-motion';
import { Store, Star, ShoppingBag, Ticket, TrendingUp, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getStoreLogo } from '@/lib/storeLogos';

interface StoreEntry {
  id: string;
  name: string;
  slug: string;
  description: string;
  logoUrl?: string;
  productCount: number;
  couponCount: number;
  commissionRate: number;
  isFeatured: boolean;
  category: string;
}

const mockStores: StoreEntry[] = [
  {
    id: '1', name: 'Amazon India', slug: 'amazon',
    description: 'World\'s largest online marketplace with millions of products across categories.',
    productCount: 1250, couponCount: 45, commissionRate: 5, isFeatured: true, category: 'Electronics',
  },
  {
    id: '2', name: 'Flipkart', slug: 'flipkart',
    description: 'India\'s leading e-commerce platform with huge discounts on electronics, fashion & more.',
    productCount: 980, couponCount: 38, commissionRate: 7, isFeatured: true, category: 'Electronics',
  },
  {
    id: '3', name: 'Myntra', slug: 'myntra',
    description: 'Your one-stop fashion destination for trendy clothing, footwear & accessories.',
    productCount: 756, couponCount: 29, commissionRate: 12, isFeatured: true, category: 'Fashion',
  },
  {
    id: '4', name: 'Ajio', slug: 'ajio',
    description: 'Reliance\'s fashion platform offering stylish apparel, footwear & accessories.',
    productCount: 534, couponCount: 21, commissionRate: 10, isFeatured: false, category: 'Fashion',
  },
  {
    id: '5', name: 'Tata CLiQ', slug: 'tata-cliq',
    description: 'Tata Group\'s multi-brand e-commerce platform for electronics, fashion & more.',
    productCount: 432, couponCount: 18, commissionRate: 8, isFeatured: false, category: 'Electronics',
  },
  {
    id: '6', name: 'Nykaa', slug: 'nykaa',
    description: 'India\'s largest beauty & wellness destination with top brands & exclusive products.',
    productCount: 678, couponCount: 32, commissionRate: 15, isFeatured: true, category: 'Beauty',
  },
  {
    id: '7', name: 'Croma', slug: 'croma',
    description: 'Tata Group\'s electronics retail chain with the best gadgets & appliances.',
    productCount: 345, couponCount: 15, commissionRate: 6, isFeatured: false, category: 'Electronics',
  },
  {
    id: '8', name: 'Pepperfry', slug: 'pepperfry',
    description: 'India\'s largest furniture & home decor marketplace with unique designs.',
    productCount: 289, couponCount: 12, commissionRate: 9, isFeatured: false, category: 'Home',
  },
  {
    id: '9', name: 'Lenskart', slug: 'lenskart',
    description: 'India\'s leading eyewear brand with stylish glasses, sunglasses & contact lenses.',
    productCount: 198, couponCount: 16, commissionRate: 14, isFeatured: false, category: 'Fashion',
  },
  {
    id: '10', name: 'Boat', slug: 'boat',
    description: 'India\'s fastest-growing audio & wearables brand with trendy & affordable products.',
    productCount: 156, couponCount: 11, commissionRate: 10, isFeatured: false, category: 'Electronics',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const categoryColors: Record<string, string> = {
  Electronics: 'from-blue-500 to-cyan-500',
  Fashion: 'from-pink-500 to-rose-500',
  Beauty: 'from-purple-500 to-fuchsia-500',
  Home: 'from-emerald-500 to-teal-500',
};

export default function StoresPage() {
  const [search, setSearch] = useState('');

  const featured = mockStores.filter((s) => s.isFeatured);
  const regular = mockStores.filter((s) => !s.isFeatured);

  const filteredRegular = regular.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 py-8 space-y-10 section-paw-bg"
    >
      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-4xl font-bold text-white">Partner Stores</h1>
          <p className="text-muted mt-1">Browse stores and start earning commissions</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Store className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stores..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder-muted focus:outline-none focus:border-primary/50 transition-all"
          />
        </div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-5 h-5 text-yellow-400" />
          <h2 className="text-lg font-semibold text-white">Featured Stores</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((store, i) => (
            <StoreCard key={store.id} store={store} index={i} featured />
          ))}
        </div>
      </motion.div>

      {(!search || filteredRegular.length > 0) && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex items-center gap-2 mb-4">
            <Store className="w-5 h-5 text-primary-light" />
            <h2 className="text-lg font-semibold text-white">
              {search ? 'Search Results' : 'All Stores'}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredRegular.map((store, i) => (
              <StoreCard key={store.id} store={store} index={i} />
            ))}
          </div>
        </motion.div>
      )}

      {search && filteredRegular.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <Store className="w-12 h-12 text-muted mb-4 opacity-50" />
          <p className="text-muted">No stores found for "{search}"</p>
        </div>
      )}
    </motion.div>
  );
}

function StoreLogo({ storeName, category }: { storeName: string; category: string }) {
  const [imgError, setImgError] = useState(false);
  const logo = getStoreLogo(storeName);

  if (!logo || imgError) {
    return (
      <div className={cn('w-full h-full bg-gradient-to-br flex items-center justify-center', categoryColors[category] || 'from-primary to-accent')}>
        <Store className="w-7 h-7 text-white" />
      </div>
    );
  }

  return <img src={logo} alt={storeName} className="w-8 h-8 object-contain" loading="lazy" onError={() => setImgError(true)} />;
}

function StoreCard({
  store,
  index,
  featured,
}: {
  store: StoreEntry;
  index: number;
  featured?: boolean;
}) {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -4, scale: 1.01 }}
      className={cn(
        'group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300',
        featured
          ? 'border-primary/20 bg-gradient-to-br from-primary/[0.04] to-accent/[0.02] hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10'
          : 'border-white/5 bg-card/80 backdrop-blur-xl hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5',
      )}
    >
      {featured && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all" />
      )}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
            <StoreLogo storeName={store.name} category={store.category} />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-white group-hover:text-primary-light transition-colors truncate">
              {store.name}
            </h3>
            <span className="text-xs text-muted capitalize">{store.category}</span>
          </div>
          {featured && (
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 shrink-0" />
          )}
        </div>

        <p className="text-sm text-muted line-clamp-2 mb-4">{store.description}</p>

        <div className="flex items-center gap-4 mb-4 text-xs">
          <div className="flex items-center gap-1.5 text-muted">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{store.productCount.toLocaleString()} products</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted">
            <Ticket className="w-3.5 h-3.5" />
            <span>{store.couponCount} coupons</span>
          </div>
          <div className="flex items-center gap-1.5 text-success">
            <TrendingUp className="w-3.5 h-3.5" />
            <span className="font-semibold">{store.commissionRate}%</span>
          </div>
        </div>

        <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent hover:from-primary-light hover:to-primary transition-all shadow-lg shadow-primary/20 group/btn">
          Visit Store
          <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}
