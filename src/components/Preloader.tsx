import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandLogo } from './BrandLogo';

interface PreloaderProps {
  readyProgress: number;
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ readyProgress, onComplete }) => {
  const [displayPct, setDisplayPct] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const minDuration = 750;

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const timeProgress = Math.min(1, elapsed / minDuration);
      const target = Math.min(100, Math.round(Math.max(timeProgress * 85, readyProgress * 100)));

      setDisplayPct((prev) => (target > prev ? target : prev));

      if (elapsed >= minDuration && readyProgress >= 0.35) {
        setDisplayPct(100);
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 200);
        return;
      }

      if (elapsed >= 1900) {
        setDisplayPct(100);
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 180);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [readyProgress, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white arch-grid-light"
        >
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0F3D34] via-[#134E43] to-[#C8A96A]" />

          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <BrandLogo variant="dark" />
            </motion.div>

            <div className="w-56 h-[2.5px] bg-[#0F3D34]/12 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#0F3D34] to-[#C8A96A]"
                style={{ width: `${displayPct}%` }}
                transition={{ ease: 'easeOut', duration: 0.12 }}
              />
            </div>

            <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.26em] text-[#0F3D34]/75 uppercase">
              <span>Loading Construction Studio</span>
              <span className="text-white font-bold bg-[#0F3D34] px-2 py-0.5 rounded">
                {String(displayPct).padStart(2, '0')}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
