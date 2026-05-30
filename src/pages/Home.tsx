import { motion } from 'framer-motion';
import Hero from '@/components/home/Hero';
import Statistics from '@/components/home/Statistics';
import Categories from '@/components/home/Categories';
import TrendingProducts from '@/components/home/TrendingProducts';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import TodayDeals from '@/components/home/TodayDeals';
import Coupons from '@/components/home/Coupons';
import Brands from '@/components/home/Brands';
import PriceDrops from '@/components/home/PriceDrops';
import Testimonials from '@/components/home/Testimonials';
import Newsletter from '@/components/home/Newsletter';
import PawDivider from '@/components/common/PawDivider';

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
};

function SectionWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="relative bg-background">
      <SectionWrapper>
        <Hero />
      </SectionWrapper>

      <PawDivider variant="line" className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10" />

      <SectionWrapper>
        <Statistics />
      </SectionWrapper>

      <SectionWrapper>
        <Categories />
      </SectionWrapper>

      <PawDivider variant="dots" className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10" />

      <SectionWrapper>
        <TrendingProducts />
      </SectionWrapper>

      <SectionWrapper>
        <FeaturedProducts />
      </SectionWrapper>

      <PawDivider variant="line" className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10" />

      <SectionWrapper>
        <TodayDeals />
      </SectionWrapper>

      <SectionWrapper>
        <Coupons />
      </SectionWrapper>

      <PawDivider variant="fade" className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10" />

      <SectionWrapper>
        <Brands />
      </SectionWrapper>

      <SectionWrapper>
        <PriceDrops />
      </SectionWrapper>

      <PawDivider variant="dots" className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10" />

      <SectionWrapper>
        <Testimonials />
      </SectionWrapper>

      <SectionWrapper>
        <Newsletter />
      </SectionWrapper>
    </div>
  );
}
