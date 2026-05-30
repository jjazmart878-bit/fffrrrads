import { motion } from 'framer-motion';

interface PawLoaderProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

const sizes = {
  sm: { paw: 16, gap: 3 },
  md: { paw: 24, gap: 5 },
  lg: { paw: 32, gap: 7 },
};

function PawIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="text-primary">
      <path d="M12 15.5c-1.8 0-3.3 1-3.3 2.3s1.5 2.2 3.3 2.2 3.3-1 3.3-2.2-1.5-2.3-3.3-2.3z" fill="currentColor" opacity="0.9" />
      <ellipse cx="4.5" cy="8.5" rx="2.2" ry="2.8" fill="currentColor" opacity="0.85" transform="rotate(-10 4.5 8.5)" />
      <ellipse cx="10" cy="5" rx="2" ry="2.5" fill="currentColor" opacity="0.85" />
      <ellipse cx="14" cy="5" rx="2" ry="2.5" fill="currentColor" opacity="0.85" />
      <ellipse cx="19.5" cy="8.5" rx="2.2" ry="2.8" fill="currentColor" opacity="0.85" transform="rotate(10 19.5 8.5)" />
    </svg>
  );
}

export default function PawLoader({ size = 'md', text }: PawLoaderProps) {
  const config = sizes[size];

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12">
      <div className="flex items-center" style={{ gap: config.gap }}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.2, x: -10 }}
            animate={{ opacity: [0.2, 0.8, 0.2], x: [i * 5, i * 5 + 10, i * 5] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.25,
              ease: 'easeInOut',
            }}
          >
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.2,
                ease: 'easeInOut',
              }}
            >
              <PawIcon size={config.paw} />
            </motion.div>
          </motion.div>
        ))}
      </div>
      {text && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="text-sm text-muted"
        >
          {text}
        </motion.p>
      )}
    </div>
  );
}
