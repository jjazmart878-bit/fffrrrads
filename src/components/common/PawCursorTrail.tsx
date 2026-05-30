import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Paw {
  id: number;
  x: number;
  y: number;
  scale: number;
  rotation: number;
}

export default function PawCursorTrail() {
  const [paws, setPaws] = useState<Paw[]>([]);
  const idRef = useRef(0);
  const lastTime = useRef(0);

  const isMobile = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isMobile) return;

    const now = Date.now();
    if (now - lastTime.current < 120) return;
    lastTime.current = now;

    const newPaw: Paw = {
      id: idRef.current++,
      x: e.clientX,
      y: e.clientY,
      scale: 0.3 + Math.random() * 0.4,
      rotation: -20 + Math.random() * 40,
    };

    setPaws((prev) => [...prev.slice(-8), newPaw]);
  }, [isMobile]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]" aria-hidden="true">
      <AnimatePresence>
        {paws.map((paw) => (
          <motion.div
            key={paw.id}
            initial={{ opacity: 0.7, scale: 0, x: paw.x - 10, y: paw.y - 10, rotate: paw.rotation }}
            animate={{ opacity: [0.7, 0.4, 0], scale: [paw.scale * 0.5, paw.scale * 1.2, paw.scale * 0.8], y: paw.y - 10 - 15 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute"
          >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary/50">
              <path d="M12 15.5c-1.8 0-3.3 1-3.3 2.3s1.5 2.2 3.3 2.2 3.3-1 3.3-2.2-1.5-2.3-3.3-2.3z" fill="currentColor" />
              <ellipse cx="4.5" cy="8.5" rx="2.2" ry="2.8" fill="currentColor" transform="rotate(-10 4.5 8.5)" />
              <ellipse cx="10" cy="5" rx="2" ry="2.5" fill="currentColor" />
              <ellipse cx="14" cy="5" rx="2" ry="2.5" fill="currentColor" />
              <ellipse cx="19.5" cy="8.5" rx="2.2" ry="2.8" fill="currentColor" transform="rotate(10 19.5 8.5)" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
