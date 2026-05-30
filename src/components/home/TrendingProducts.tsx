import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import ProductCard from '@/components/common/ProductCard';
 
import 'swiper/css';
import 'swiper/css/navigation';

const trendingProducts = [
  {
    id: '1', title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones', slug: 'sony-wh-1000xm5',
    description: '', price: 24990, originalPrice: 29990, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/headphones/400/300', images: [],
    category: { id: 'c1', name: 'Electronics', slug: 'electronics', productCount: 0 },
    rating: 4.7, reviewCount: 1234, affiliateLink: '#', network: { id: 'n1', name: 'Amazon', slug: 'amazon', isActive: true },
    features: [], specifications: {}, isFeatured: true, isTrending: true, isDeal: true, discount: 17,
    tags: ['headphones', 'sony', 'wireless'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '2', title: 'iPhone 16 Pro Max 256GB - Deep Purple', slug: 'iphone-16-pro-max',
    description: '', price: 139900, originalPrice: 159900, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/iphone/400/300', images: [],
    category: { id: 'c1', name: 'Electronics', slug: 'electronics', productCount: 0 },
    rating: 4.8, reviewCount: 2891, affiliateLink: '#', network: { id: 'n1', name: 'Amazon', slug: 'amazon', isActive: true },
    features: [], specifications: {}, isFeatured: true, isTrending: true, isDeal: true, discount: 12,
    tags: ['iphone', 'apple', 'smartphone'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '3', title: 'Nike Air Force 1 White - Men\'s Sneakers', slug: 'nike-air-force-1',
    description: '', price: 7995, originalPrice: 9995, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/nike/400/300', images: [],
    category: { id: 'c2', name: 'Fashion', slug: 'fashion', productCount: 0 },
    rating: 4.5, reviewCount: 3456, affiliateLink: '#', network: { id: 'n2', name: 'Myntra', slug: 'myntra', isActive: true },
    features: [], specifications: {}, isFeatured: false, isTrending: true, isDeal: false, discount: 20,
    tags: ['nike', 'sneakers', 'fashion'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '4', title: 'Samsung 65" OLED 4K Smart TV', slug: 'samsung-oled-65',
    description: '', price: 89990, originalPrice: 129990, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/tv/400/300', images: [],
    category: { id: 'c1', name: 'Electronics', slug: 'electronics', productCount: 0 },
    rating: 4.6, reviewCount: 892, affiliateLink: '#', network: { id: 'n1', name: 'Amazon', slug: 'amazon', isActive: true },
    features: [], specifications: {}, isFeatured: true, isTrending: true, isDeal: true, discount: 30,
    tags: ['samsung', 'tv', 'oled'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '5', title: 'MacBook Air M3 - 15-inch, 16GB RAM', slug: 'macbook-air-m3',
    description: '', price: 134900, originalPrice: 149900, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/macbook/400/300', images: [],
    category: { id: 'c1', name: 'Electronics', slug: 'electronics', productCount: 0 },
    rating: 4.9, reviewCount: 1567, affiliateLink: '#', network: { id: 'n3', name: 'Flipkart', slug: 'flipkart', isActive: true },
    features: [], specifications: {}, isFeatured: true, isTrending: true, isDeal: false, discount: 10,
    tags: ['macbook', 'apple', 'laptop'], clicks: 0, createdAt: '', updatedAt: '',
  },
  {
    id: '6', title: 'boAt Airdopes 141 Pro TWS Earbuds', slug: 'boat-airdopes-141',
    description: '', price: 1299, originalPrice: 3999, currency: 'INR',
    imageUrl: 'https://picsum.photos/seed/earbuds2/400/300', images: [],
    category: { id: 'c1', name: 'Electronics', slug: 'electronics', productCount: 0 },
    rating: 4.3, reviewCount: 45678, affiliateLink: '#', network: { id: 'n1', name: 'Amazon', slug: 'amazon', isActive: true },
    features: [], specifications: {}, isFeatured: false, isTrending: true, isDeal: true, discount: 67,
    tags: ['boat', 'earbuds', 'tws'], clicks: 0, createdAt: '', updatedAt: '',
  },
];

export default function TrendingProducts() {
  const swiperRef = useRef(null);

  return (
    <section className="relative py-12 bg-background overflow-hidden section-paw-bg">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-primary-light" />
              <span className="text-xs font-semibold text-primary-light uppercase tracking-wider">Trending Now</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Trending Products
            </h2>
          </div>
          <Link
            to="/products?sort=trending"
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-primary rounded-xl hover:bg-primary-light transition-all"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={2}
          navigation={false}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
          className="!pb-4"
        >
          {trendingProducts.map((product, i) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} index={i} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-6 text-center sm:hidden">
          <Link
            to="/products?sort=trending"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-primary rounded-xl hover:bg-primary-light transition-all"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
