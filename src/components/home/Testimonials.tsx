import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import 'swiper/css';
import 'swiper/css/navigation';

const testimonials = [
  {
    id: 1, name: 'Priya Sharma', location: 'Mumbai, India', avatar: 'https://i.pravatar.cc/150?u=priya',
    rating: 5,
    text: 'CouponKitty has completely changed how I shop online. I saved over ₹15,000 on my laptop purchase using their exclusive coupon codes. The price drop alerts are incredibly accurate!',
  },
  {
    id: 2, name: 'Rahul Verma', location: 'Delhi, India', avatar: 'https://i.pravatar.cc/150?u=rahul',
    rating: 5,
    text: 'The deal tracking is phenomenal. I was able to grab an iPhone at the lowest price ever on Flipkart. The real-time notifications helped me not miss the flash sale.',
  },
  {
    id: 3, name: 'Ananya Patel', location: 'Bangalore, India', avatar: 'https://i.pravatar.cc/150?u=ananya',
    rating: 4,
    text: 'Best affiliate marketplace in India! The product comparisons and price history graphs help me make informed decisions. My go-to platform before any purchase.',
  },
  {
    id: 4, name: 'Arjun Nair', location: 'Kerala, India', avatar: 'https://i.pravatar.cc/150?u=arjun',
    rating: 5,
    text: 'From electronics to fashion, every deal is curated perfectly. The coupon codes always work, and the cashback offers are legit. Highly recommended for savvy shoppers!',
  },
  {
    id: 5, name: 'Neha Gupta', location: 'Pune, India', avatar: 'https://i.pravatar.cc/150?u=neha',
    rating: 5,
    text: 'I love the user interface! It is so easy to find the best deals across multiple stores. The wishlist feature and price drop alerts have saved me thousands of rupees.',
  },
];

export default function Testimonials() {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <section className="relative py-12 bg-card overflow-hidden section-paw-bg">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-accent/5 to-transparent" />

      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <span className="text-white">
              What Our Users Say
            </span>
          </h2>
          <p className="text-muted text-sm max-w-xl mx-auto">
            Join millions of happy shoppers who save big with CouponKitty
          </p>
        </motion.div>

        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              if (swiper.params.navigation && typeof swiper.params.navigation !== 'boolean') {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-12"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                    className={cn(
                      'relative p-5 sm:p-6 md:p-8 rounded-2xl h-full',
                      'bg-card-hover/80 backdrop-blur-sm border border-white/5',
                      'hover:border-primary/20 transition-all duration-300'
                    )}
                >
                  <Quote className="w-8 h-8 text-primary/30 mb-4" />

                  <p className="text-sm text-white/80 leading-relaxed mb-6 line-clamp-4">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>

                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          'w-4 h-4',
                          i < testimonial.rating ? 'text-amber-400 fill-amber-400' : 'text-border'
                        )}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                      <p className="text-xs text-muted">{testimonial.location}</p>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex items-center justify-center gap-3 mt-6">
            <button
              ref={prevRef}
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-white hover:bg-primary/20 hover:border-primary/30 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              ref={nextRef}
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-white hover:bg-primary/20 hover:border-primary/30 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
