import { motion } from 'framer-motion';

const brands = [
  { name: 'Amazon', slug: 'amazon', logo: 'https://cdn.worldvectorlogo.com/logos/amazon-1.svg' },
  { name: 'Flipkart', slug: 'flipkart', logo: 'https://cdn.worldvectorlogo.com/logos/flipkart.svg' },
  { name: 'Myntra', slug: 'myntra', logo: 'https://cdn.worldvectorlogo.com/logos/myntra-1.svg' },
  { name: 'Ajio', slug: 'ajio', logo: 'https://cdn.worldvectorlogo.com/logos/ajio.svg' },
  { name: 'Tata CLiQ', slug: 'tata-cliq', logo: 'https://latestlogo.com/wp-content/uploads/2024/01/tata-cliq-logo.svg' },
  { name: 'Nykaa', slug: 'nykaa', logo: 'https://cdn.worldvectorlogo.com/logos/nykaa-1.svg' },
  { name: 'Snapdeal', slug: 'snapdeal', logo: 'https://cdn.worldvectorlogo.com/logos/snapdeal.svg' },
  { name: 'Meesho', slug: 'meesho', logo: 'https://companieslogo.com/img/orig/meesho_BIG-b932954e.svg?t=1720244494' },
];

export default function Brands() {
  const allBrands = [...brands, ...brands, ...brands];

  return (
    <section className="relative py-12 bg-background overflow-hidden section-paw-bg">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          Partnered Stores
        </h2>
        <p className="text-neutral-500 text-sm">
          India's most trusted online stores, all in one place
        </p>
      </motion.div>

      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

        <motion.div
          className="flex gap-6 sm:gap-8 items-center"
          animate={{ x: ['0%', '-33.33%'] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {allBrands.map((brand, i) => (
            <div
              key={`${brand.slug}-${i}`}
              className="flex-shrink-0 w-44 h-24 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/15 flex items-center justify-center px-6 hover:bg-white/[0.04] transition-all duration-300 group"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="max-w-[80%] max-h-[60%] object-contain opacity-50 group-hover:opacity-80 transition-all duration-300"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const fallback = document.createElement('span');
                  fallback.className = 'text-sm font-semibold text-neutral-500 group-hover:text-neutral-300 transition-colors';
                  fallback.textContent = brand.name;
                  target.parentElement?.appendChild(fallback);
                }}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
