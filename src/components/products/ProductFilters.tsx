import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FilterSection {
  id: string;
  title: string;
  open: boolean;
}

interface ProductFiltersProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const categories = [
  'Electronics', 'Fashion', 'Home & Kitchen', 'Beauty', 'Sports',
  'Books', 'Toys', 'Automotive', 'Health', 'Groceries',
];

const brands = [
  'Apple', 'Samsung', 'Sony', 'Nike', 'Adidas', 'Puma', 'LG', 'Boat',
];

const stores = [
  'Amazon', 'Flipkart', 'Myntra', 'Ajio', 'Nykaa', 'Meesho',
];

const discounts = ['10%+', '20%+', '30%+', '50%+', '70%+'];
const ratings = ['4.5+', '4.0+', '3.5+', '3.0+'];

export default function ProductFilters({
  isMobileOpen,
  onCloseMobile,
}: ProductFiltersProps) {
  const [sections, setSections] = useState<FilterSection[]>([
    { id: 'category', title: 'Category', open: true },
    { id: 'price', title: 'Price Range', open: true },
    { id: 'brand', title: 'Brand', open: false },
    { id: 'discount', title: 'Discount', open: false },
    { id: 'rating', title: 'Rating', open: false },
    { id: 'store', title: 'Store', open: false },
  ]);

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedStores, setSelectedStores] = useState<string[]>([]);
  const [selectedDiscount, setSelectedDiscount] = useState<string | null>(null);
  const [selectedRating, setSelectedRating] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);

  const toggleSection = (id: string) => {
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, open: !s.open } : s))
    );
  };

  const clearAll = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedStores([]);
    setSelectedDiscount(null);
    setSelectedRating(null);
    setPriceRange([0, 100000]);
  };

  const hasFilters =
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    selectedStores.length > 0 ||
    selectedDiscount !== null ||
    selectedRating !== null ||
    priceRange[0] > 0 ||
    priceRange[1] < 100000;

  const filterContent = (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-neutral-400" />
          <h3 className="text-sm font-semibold text-white">Filters</h3>
        </div>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 text-xs text-neutral-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Clear
          </button>
        )}
      </div>

      {sections.map((section) => (
        <div
          key={section.id}
          className="rounded-lg border border-white/[0.06] bg-card overflow-hidden"
        >
          <button
            onClick={() => toggleSection(section.id)}
            className="w-full flex items-center justify-between p-3 text-left text-sm text-neutral-300 hover:text-white transition-colors"
          >
            <span className="font-medium">{section.title}</span>
            <ChevronDown
              className={cn(
                'w-3.5 h-3.5 text-neutral-500 transition-transform duration-200',
                section.open && 'rotate-180'
              )}
            />
          </button>
          <AnimatePresence>
            {section.open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-3 pb-3 space-y-1.5">
                  {section.id === 'category' &&
                    categories.map((cat) => (
                      <label
                        key={cat}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat)}
                          onChange={() =>
                            setSelectedCategories((prev) =>
                              prev.includes(cat)
                                ? prev.filter((c) => c !== cat)
                                : [...prev, cat]
                            )
                          }
                          className="w-3.5 h-3.5 rounded border-white/20 bg-white/5 text-primary focus:ring-primary/30"
                        />
                        <span className="text-sm text-neutral-400 group-hover:text-neutral-200 transition-colors">
                          {cat}
                        </span>
                      </label>
                    ))}

                  {section.id === 'price' && (
                    <div className="space-y-3 pt-1">
                      <div className="relative h-1.5 bg-white/5 rounded-full">
                        <div
                          className="absolute h-full rounded-full bg-primary/40"
                          style={{
                            left: `${(priceRange[0] / 100000) * 100}%`,
                            right: `${100 - (priceRange[1] / 100000) * 100}%`,
                          }}
                        />
                        <input
                          type="range"
                          min={0}
                          max={100000}
                          step={1000}
                          value={priceRange[0]}
                          onChange={(e) =>
                            setPriceRange([
                              Math.min(Number(e.target.value), priceRange[1] - 1000),
                              priceRange[1],
                            ])
                          }
                          className="absolute inset-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:cursor-pointer"
                        />
                        <input
                          type="range"
                          min={0}
                          max={100000}
                          step={1000}
                          value={priceRange[1]}
                          onChange={(e) =>
                            setPriceRange([
                              priceRange[0],
                              Math.max(Number(e.target.value), priceRange[0] + 1000),
                            ])
                          }
                          className="absolute inset-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:cursor-pointer"
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs text-neutral-500">
                        <span>₹{priceRange[0].toLocaleString('en-IN')}</span>
                        <span>₹{priceRange[1].toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  )}

                  {section.id === 'brand' &&
                    brands.map((brand) => (
                      <label
                        key={brand}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() =>
                            setSelectedBrands((prev) =>
                              prev.includes(brand)
                                ? prev.filter((b) => b !== brand)
                                : [...prev, brand]
                            )
                          }
                          className="w-3.5 h-3.5 rounded border-white/20 bg-white/5 text-primary focus:ring-primary/30"
                        />
                        <span className="text-sm text-neutral-400 group-hover:text-neutral-200 transition-colors">
                          {brand}
                        </span>
                      </label>
                    ))}

                  {section.id === 'discount' && (
                    <div className="flex flex-wrap gap-2">
                      {discounts.map((d) => (
                        <button
                          key={d}
                          onClick={() =>
                            setSelectedDiscount(selectedDiscount === d ? null : d)
                          }
                          className={cn(
                            'px-3 py-1 rounded-lg text-xs border transition-all',
                            selectedDiscount === d
                              ? 'border-primary/40 bg-primary/10 text-primary-light'
                              : 'border-white/[0.06] text-neutral-400 hover:border-white/20 hover:text-neutral-200'
                          )}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  )}

                  {section.id === 'rating' && (
                    <div className="space-y-1">
                      {ratings.map((r) => (
                        <button
                          key={r}
                          onClick={() =>
                            setSelectedRating(selectedRating === r ? null : r)
                          }
                          className={cn(
                            'w-full text-left px-3 py-1.5 rounded-lg text-sm border transition-all',
                            selectedRating === r
                              ? 'border-primary/40 bg-primary/10 text-primary-light'
                              : 'border-white/[0.06] text-neutral-400 hover:border-white/20 hover:text-neutral-200'
                          )}
                        >
                          {r} ★
                        </button>
                      ))}
                    </div>
                  )}

                  {section.id === 'store' &&
                    stores.map((store) => (
                      <label
                        key={store}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedStores.includes(store)}
                          onChange={() =>
                            setSelectedStores((prev) =>
                              prev.includes(store)
                                ? prev.filter((s) => s !== store)
                                : [...prev, store]
                            )
                          }
                          className="w-3.5 h-3.5 rounded border-white/20 bg-white/5 text-primary focus:ring-primary/30"
                        />
                        <span className="text-sm text-neutral-400 group-hover:text-neutral-200 transition-colors">
                          {store}
                        </span>
                      </label>
                    ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <div className="hidden lg:block w-64 flex-shrink-0 sticky top-24 self-start max-h-[calc(100vh-7rem)] overflow-y-auto">{filterContent}</div>

      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-80 bg-background border-r border-white/[0.06] z-50 overflow-y-auto p-5 lg:hidden"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-sm font-semibold text-white">Filters</h2>
                <button
                  onClick={onCloseMobile}
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {filterContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
