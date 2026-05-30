import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, Home, ShoppingBag, ArrowLeft } from 'lucide-react';
import FloatingBlob from '@/components/common/FloatingBlob';

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pt-20 flex items-center justify-center relative overflow-hidden"
    >
      <FloatingBlob color="#7C3AED" size={400} position={{ top: '10%', right: '10%' }} />
      <FloatingBlob color="#8B5CF6" size={350} position={{ bottom: '10%', left: '10%' }} />
      <FloatingBlob color="#A78BFA" size={250} position={{ top: '40%', left: '30%' }} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: [0, -3, 3, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative inline-block mb-6"
          >
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-card border border-border/50 flex items-center justify-center mx-auto shadow-2xl shadow-primary/10">
              <Search className="w-14 h-14 sm:w-20 sm:h-20 text-muted" />
            </div>
            <motion.div
              className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-white font-bold text-sm"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ?
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="text-8xl sm:text-9xl lg:text-[10rem] font-bold leading-none mb-4">
            <span className="bg-gradient-to-r from-primary via-accent to-primary-light bg-clip-text text-transparent">
              404
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Page Not Found
          </h2>
          <p className="text-muted mb-8 max-w-md mx-auto">
            Oops! The page you're looking for doesn't exist or has been moved. 
            Let's get you back on track.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/"
            className="px-8 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-primary to-accent rounded-xl hover:from-primary-light hover:to-primary transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <Link
            to="/products"
            className="px-8 py-3.5 text-base font-semibold text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <ShoppingBag className="w-4 h-4" />
            Browse Products
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}
