import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import ProductCard from '@/components/common/ProductCard';
 
const featuredProducts = [
  {
    id: '7', title: 'Dell XPS 16 Intel Ultra 9 32GB Laptop', slug: 'dell-xps-16',
    description: '', price: 189990, originalPrice: 219990, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/dell/400/300', images: [],
    category: { id: 'c1', name: 'Electronics', slug: 'electronics', productCount: 0 },
    rating: 4.6, reviewCount: 567, affiliateLink: '#', network: { id: 'n3', name: 'Flipkart', slug: 'flipkart', isActive: true },
    features: [], specifications: {}, isFeatured: true, isTrending: false, isDeal: true, discount: 14,
    tags: ['dell', 'laptop', 'xps'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '8', title: 'OnePlus 13 5G 512GB - Arctic White', slug: 'oneplus-13',
    description: '', price: 69999, originalPrice: 76999, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/oneplus/400/300', images: [],
    category: { id: 'c1', name: 'Electronics', slug: 'electronics', productCount: 0 },
    rating: 4.5, reviewCount: 2345, affiliateLink: '#', network: { id: 'n3', name: 'Flipkart', slug: 'flipkart', isActive: true },
    features: [], specifications: {}, isFeatured: true, isTrending: true, isDeal: true, discount: 9,
    tags: ['oneplus', 'smartphone', '5g'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '9', title: 'H&M Men\'s Slim Fit Blazer - Navy Blue', slug: 'hm-blazer-navy',
    description: '', price: 2999, originalPrice: 4999, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/blazer/400/300', images: [],
    category: { id: 'c2', name: 'Fashion', slug: 'fashion', productCount: 0 },
    rating: 4.2, reviewCount: 890, affiliateLink: '#', network: { id: 'n2', name: 'Myntra', slug: 'myntra', isActive: true },
    features: [], specifications: {}, isFeatured: true, isTrending: false, isDeal: false, discount: 40,
    tags: ['hm', 'blazer', 'fashion'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '10', title: 'Philips Air Fryer XXL 7.3L - Digital', slug: 'philips-air-fryer',
    description: '', price: 8999, originalPrice: 12999, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/airfryer/400/300', images: [],
    category: { id: 'c3', name: 'Home & Kitchen', slug: 'home-kitchen', productCount: 0 },
    rating: 4.4, reviewCount: 3456, affiliateLink: '#', network: { id: 'n1', name: 'Amazon', slug: 'amazon', isActive: true },
    features: [], specifications: {}, isFeatured: true, isTrending: false, isDeal: true, discount: 30,
    tags: ['philips', 'airfryer', 'kitchen'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '11', title: 'Maybelline New York Fit Me Foundation', slug: 'maybelline-fit-me',
    description: '', price: 549, originalPrice: 749, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/maybelline/400/300', images: [],
    category: { id: 'c4', name: 'Beauty', slug: 'beauty', productCount: 0 },
    rating: 4.3, reviewCount: 12890, affiliateLink: '#', network: { id: 'n4', name: 'Nykaa', slug: 'nykaa', isActive: true },
    features: [], specifications: {}, isFeatured: true, isTrending: true, isDeal: false, discount: 27,
    tags: ['maybelline', 'foundation', 'beauty'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '12', title: 'LG 7kg Fully Automatic Front Load Washer', slug: 'lg-washer-7kg',
    description: '', price: 27990, originalPrice: 35990, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/washer/400/300', images: [],
    category: { id: 'c3', name: 'Home & Kitchen', slug: 'home-kitchen', productCount: 0 },
    rating: 4.5, reviewCount: 2341, affiliateLink: '#', network: { id: 'n1', name: 'Amazon', slug: 'amazon', isActive: true },
    features: [], specifications: {}, isFeatured: true, isTrending: false, isDeal: true, discount: 22,
    tags: ['lg', 'washer', 'appliance'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '13', title: 'Puma Men\'s Running Shoes - Ignite Pro', slug: 'puma-ignite-pro',
    description: '', price: 3999, originalPrice: 7999, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/puma/400/300', images: [],
    category: { id: 'c5', name: 'Sports', slug: 'sports', productCount: 0 },
    rating: 4.4, reviewCount: 5678, affiliateLink: '#', network: { id: 'n2', name: 'Myntra', slug: 'myntra', isActive: true },
    features: [], specifications: {}, isFeatured: true, isTrending: false, isDeal: false, discount: 50,
    tags: ['puma', 'shoes', 'sports'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '14', title: 'Atomic Habits by James Clear - International Edition', slug: 'atomic-habits',
    description: '', price: 399, originalPrice: 599, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/book/400/300', images: [],
    category: { id: 'c6', name: 'Books', slug: 'books', productCount: 0 },
    rating: 4.8, reviewCount: 45678, affiliateLink: '#', network: { id: 'n1', name: 'Amazon', slug: 'amazon', isActive: true },
    features: [], specifications: {}, isFeatured: true, isTrending: true, isDeal: false, discount: 33,
    tags: ['book', 'habits', 'self-help'], clicks: 0, createdAt: '', updatedAt: '',
  },
];

export default function FeaturedProducts() {
  const [visibleCount, setVisibleCount] = useState(4);

  const visibleProducts = featuredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < featuredProducts.length;

  return (
    <section className="relative py-12 bg-card overflow-hidden section-paw-bg">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent" />

      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Handpicked</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Featured Products
          </h2>
          <p className="text-muted text-sm max-w-xl mx-auto">
            Curated selection of the best products from India's top stores
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {visibleProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {hasMore && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <button
              onClick={() => setVisibleCount(featuredProducts.length)}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-primary rounded-xl hover:bg-primary-light transition-all shadow-lg shadow-primary/20"
            >
              Load More
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
