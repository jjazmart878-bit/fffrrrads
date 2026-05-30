import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Laptop, Shirt, Home, Sparkles, Dumbbell, BookOpen } from 'lucide-react';

const categories = [
  { icon: Laptop, name: 'Electronics', count: 2500, slug: 'electronics', gradient: 'from-primary/20 to-primary/5' },
  { icon: Shirt, name: 'Fashion', count: 3200, slug: 'fashion', gradient: 'from-rose-500/20 to-rose-500/5' },
  { icon: Home, name: 'Home & Kitchen', count: 1800, slug: 'home-kitchen', gradient: 'from-amber-500/20 to-amber-500/5' },
  { icon: Sparkles, name: 'Beauty', count: 1200, slug: 'beauty', gradient: 'from-fuchsia-500/20 to-fuchsia-500/5' },
  { icon: Dumbbell, name: 'Sports', count: 800, slug: 'sports', gradient: 'from-emerald-500/20 to-emerald-500/5' },
  { icon: BookOpen, name: 'Books', count: 1500, slug: 'books', gradient: 'from-cyan-500/20 to-cyan-500/5' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function Categories() {
  return (
    <section className="relative py-12 bg-card section-paw-bg">
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Shop by Category
          </h2>
          <p className="text-neutral-500 text-sm max-w-xl mx-auto">
            Browse thousands of products across India's top shopping categories
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {categories.map((category) => (
            <motion.div key={category.slug} variants={itemVariants}>
              <Link
                to={`/categories/${category.slug}`}
                className="group relative p-4 sm:p-5 lg:p-6 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/15 transition-all duration-300 flex flex-col items-center text-center overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${category.gradient}`} />
                <div className={`relative z-10 w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 ${category.gradient}`}>
                  <category.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="relative z-10 text-sm font-medium text-white">
                  {category.name}
                </h3>
                <p className="relative z-10 text-xs text-neutral-500 mt-1">
                  {category.count.toLocaleString('en-IN')} Products
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
