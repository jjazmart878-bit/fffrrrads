import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Home, ShoppingCart, ExternalLink, Heart, Share2, ChevronLeft } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import ProductGallery from '@/components/products/ProductGallery';
import ProductInfo from '@/components/products/ProductInfo';

type Tab = 'description' | 'specifications' | 'reviews';

const MOCK_IMAGES = Array.from({ length: 5 }).map((_, i) => ({
  src: `https://picsum.photos/seed/product-detail-${i + 1}/800/800`,
  alt: `Product image ${i + 1}`,
}));

const MOCK_PRICE_OPTIONS = [
  { store: 'Amazon', storeLogo: '', price: 12999, originalPrice: 24999, discount: 48, inStock: true, url: '#' },
  { store: 'Flipkart', storeLogo: '', price: 13499, originalPrice: 24999, discount: 46, inStock: true, url: '#' },
  { store: 'Myntra', storeLogo: '', price: 14999, originalPrice: 24999, discount: 40, inStock: false, url: '#' },
];

const MOCK_RELATED = Array.from({ length: 8 }).map((_, i) => ({
  id: `related-${i}`,
  title: `Related Product ${i + 1}`,
  image: `https://picsum.photos/seed/related${i}/400/300`,
  price: Math.floor(Math.random() * 15000) + 999,
  originalPrice: Math.random() > 0.3 ? Math.floor(Math.random() * 25000) + 1999 : undefined,
  discount: Math.random() > 0.3 ? Math.floor(Math.random() * 50) + 10 : undefined,
  rating: Math.random() * 2 + 3,
  reviewCount: Math.floor(Math.random() * 2000) + 10,
  store: 'Amazon',
  category: 'Electronics',
}));

const pageVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
};

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('description');
  const [isRelatedScrolled, setIsRelatedScrolled] = useState(false);

  useEffect(() => {
    document.title = 'Premium Wireless Headphones - AffiliateHub';
    window.scrollTo(0, 0);
  }, [id]);

  const tabs: { key: Tab; label: string }[] = [
    { key: 'description', label: 'Description' },
    { key: 'specifications', label: 'Specifications' },
    { key: 'reviews', label: 'Reviews' },
  ];

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-[#0a0618] pb-24 lg:pb-12"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 py-6">
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link to="/" className="hover:text-purple-400 transition-colors flex items-center gap-1">
            <Home className="w-4 h-4" />
            Home
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/products" className="hover:text-purple-400 transition-colors">Electronics</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-purple-400 truncate max-w-[200px]">Premium Headphones</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <ProductGallery images={MOCK_IMAGES} />
          </div>
          <div>
            <ProductInfo
              title="Premium Wireless Bluetooth Headphones with Active Noise Cancellation, 40-Hour Battery Life, Premium Sound Quality"
              rating={4.5}
              reviewCount={1234}
              price={12999}
              originalPrice={24999}
              discount={48}
              merchantName="AudioTech Store"
              merchantLogo=""
              priceOptions={MOCK_PRICE_OPTIONS}
              affiliateNetworks={['Amazon', 'Flipkart', 'Myntra']}
            />
          </div>
        </div>

        <div className="mt-12">
          <div className="flex items-center gap-1 border-b border-white/10 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  'px-6 py-3 text-sm font-medium transition-all duration-200 relative',
                  activeTab === tab.key
                    ? 'text-purple-400'
                    : 'text-gray-400 hover:text-gray-200'
                )}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-fuchsia-500"
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="min-h-[300px]"
            >
              {activeTab === 'description' && (
                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-300 leading-relaxed">
                    Experience premium sound quality with our latest wireless headphones featuring
                    active noise cancellation technology. With 40 hours of battery life, you can
                    enjoy your favorite music all day long without worrying about charging.
                  </p>
                  <p className="text-gray-300 leading-relaxed mt-4">
                    The ergonomic design ensures maximum comfort during extended listening sessions,
                    while the premium materials provide durability and a luxurious feel.
                  </p>
                  <ul className="list-disc list-inside text-gray-300 space-y-2 mt-4">
                    <li>Active Noise Cancellation (ANC)</li>
                    <li>40-hour battery life</li>
                    <li>Bluetooth 5.3 connectivity</li>
                    <li>Premium leather ear cushions</li>
                    <li>Foldable design for portability</li>
                    <li>Built-in microphone for calls</li>
                    <li>Fast charging (10 min = 2 hours playback)</li>
                  </ul>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="max-w-2xl">
                  {[
                    ['Brand', 'AudioTech'],
                    ['Model', 'AT-Pro 2026'],
                    ['Color', 'Matte Black'],
                    ['Connectivity', 'Bluetooth 5.3, USB-C, 3.5mm'],
                    ['Battery Life', '40 hours'],
                    ['Charging Time', '1.5 hours'],
                    ['Driver Size', '40mm'],
                    ['Frequency Range', '20Hz - 20kHz'],
                    ['Impedance', '32 Ohms'],
                    ['Weight', '250g'],
                    ['Warranty', '1 Year'],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between py-3 border-b border-white/5"
                    >
                      <span className="text-sm text-gray-400">{label}</span>
                      <span className="text-sm text-gray-200 font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Reviews Coming Soon</h3>
                  <p className="text-gray-400">Be the first to review this product</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold text-white mb-6">Related Products</h2>
          <div className="relative">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
              {MOCK_RELATED.map((product) => (
                <div
                  key={product.id}
                  className="flex-shrink-0 w-64 rounded-2xl border border-white/10 bg-white/5 p-3 hover:border-purple-500/30 transition-all duration-200 cursor-pointer group"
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
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                      {formatCurrency(product.price)}
                    </span>
                    {product.discount && (
                      <span className="text-xs text-green-400">-{product.discount}%</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 lg:hidden bg-[#0a0618]/95 backdrop-blur-xl border-t border-white/10 p-4 z-30"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                {formatCurrency(12999)}
              </span>
              <span className="text-sm text-gray-500 line-through">{formatCurrency(24999)}</span>
              <span className="text-xs text-green-400">-48%</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <button className="p-2 rounded-lg border border-white/10 text-gray-400 hover:text-white transition-colors">
                <Heart className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-lg border border-white/10 text-gray-400 hover:text-white transition-colors">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-purple-500/30 hover:from-purple-500 hover:to-fuchsia-500 transition-all duration-200"
          >
            <ShoppingCart className="w-5 h-5" />
            Best Price
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
