import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bookmark,
  ShoppingBag,
  Trash2,
  StickyNote,
  X,
  ArrowLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

interface SavedProduct {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  image: string;
  store: string;
  notes: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function SavedProducts() {
  const [items, setItems] = useState<SavedProduct[]>(() => {
    const saved = localStorage.getItem('savedProducts');
    return saved ? JSON.parse(saved) : [];
  });

  const [noteModal, setNoteModal] = useState<{ id: string; notes: string } | null>(null);

  useEffect(() => {
    localStorage.setItem('savedProducts', JSON.stringify(items));
  }, [items]);

  const removeItem = (id: string) => {
    const item = items.find((i) => i.id === id);
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.success(`Removed "${item?.title}" from saved`);
  };

  const saveNotes = () => {
    if (!noteModal) return;
    setItems((prev) =>
      prev.map((i) => (i.id === noteModal.id ? { ...i, notes: noteModal.notes } : i)),
    );
    setNoteModal(null);
    toast.success('Notes saved');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/20 flex items-center justify-center"
          >
            <Bookmark className="w-10 h-10 text-emerald-400" />
          </motion.div>
          <h2 className="text-2xl font-bold text-white mb-2">No saved products</h2>
          <p className="text-muted mb-6">
            Save products you're interested in to track them here.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold hover:from-primary-light hover:to-primary transition-all shadow-lg shadow-primary/20"
          >
            <ShoppingBag className="w-4 h-4" />
            Browse Products
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Saved Products</h1>
          <p className="text-muted mt-1">{items.length} product{items.length !== 1 && 's'} saved</p>
        </div>
        <Link
          to="/products"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-muted hover:text-white hover:bg-white/10 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Browse More
        </Link>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              variants={itemVariants}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.3 } }}
              className="group relative rounded-2xl border border-white/5 bg-card/80 backdrop-blur-xl overflow-hidden hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Bookmark className="w-12 h-12 text-primary/20" />
                </div>
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="absolute top-3 right-3 z-10 flex gap-2">
                <button
                  onClick={() => setNoteModal({ id: item.id, notes: item.notes })}
                  className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center hover:bg-primary/30 transition-all"
                >
                  <StickyNote className="w-4 h-4 text-primary-light" />
                </button>
                <button
                  onClick={() => removeItem(item.id)}
                  className="w-9 h-9 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center hover:bg-rose-500/30 transition-all"
                >
                  <Trash2 className="w-4 h-4 text-rose-400" />
                </button>
              </div>

              <div className="p-4">
                <span className="text-xs text-muted">{item.store}</span>
                <h3 className="text-sm font-semibold text-white mt-1 line-clamp-2 leading-snug">
                  {item.title}
                </h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-lg font-bold text-white">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                  {item.originalPrice > item.price && (
                    <span className="text-sm text-muted line-through">
                      ₹{item.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
                {item.notes && (
                  <p className="mt-2 text-xs text-muted bg-white/5 rounded-lg px-2.5 py-1.5 line-clamp-2 italic">
                    "{item.notes}"
                  </p>
                )}
                <button className="mt-3 w-full px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent hover:from-primary-light hover:to-primary transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  Buy Now
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {noteModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setNoteModal(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-50 p-4"
            >
              <div className="rounded-2xl border border-white/10 bg-card backdrop-blur-xl p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Add Notes</h3>
                  <button
                    onClick={() => setNoteModal(null)}
                    className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <textarea
                  value={noteModal.notes}
                  onChange={(e) => setNoteModal({ ...noteModal, notes: e.target.value })}
                  placeholder="Write your notes about this product..."
                  rows={4}
                  className="w-full px-4 py-3 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder-muted focus:outline-none focus:border-primary/50 transition-all resize-none"
                />
                <div className="flex justify-end gap-2 mt-4">
                  <button
                    onClick={() => setNoteModal(null)}
                    className="px-4 py-2 rounded-xl text-sm font-medium text-muted hover:text-white hover:bg-white/5 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={saveNotes}
                    className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent hover:from-primary-light hover:to-primary transition-all"
                  >
                    Save Notes
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
