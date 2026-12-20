import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wind, ArrowRight } from 'lucide-react';
import BirthdayCake from './BirthdayCake';
import { SITE_CONFIG } from '../data/memories';

const CONFETTI_COLORS = ['#F5EFE5', '#D8C3A5', '#B69A65', '#8B5E5E', '#E8D7BE'];

export default function CakeStage({ onContinue }) {
  const [candlesLit, setCandlesLit] = useState(true);

  const pieces = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: `${(i * 23.1 + 5) % 92}%`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        w: 6 + (i % 3) * 3,
        h: 8 + (i % 4) * 2.5,
        xDrift: ((i % 5) - 2) * 28,
        rot: (i % 2 === 0 ? 1 : -1) * (200 + (i % 4) * 80),
        delay: (i % 8) * 0.08,
        dur: 2.8 + (i % 4) * 0.45,
      })),
    []
  );

  const handleBlowCandles = () => {
    setCandlesLit(false);
  };

  return (
    <motion.section
      key="stage-cake"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#1B2736] via-[#26364A] to-[#1B2736] text-[#F5EFE5] px-6 py-20"
      aria-label="Interactive birthday cake stage"
    >
      {/* Gentle confetti celebration after blowing candles */}
      <AnimatePresence>
        {!candlesLit && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-10">
            {pieces.map((p) => (
              <motion.span
                key={p.id}
                initial={{ y: -30, x: 0, rotate: 0, opacity: 0 }}
                animate={{
                  y: '105vh',
                  x: p.xDrift,
                  rotate: p.rot,
                  opacity: [0, 0.9, 0.9, 0],
                }}
                transition={{ duration: p.dur, delay: p.delay, ease: [0.16, 0.84, 0.36, 1] }}
                style={{
                  left: p.left,
                  width: p.w,
                  height: p.h,
                  backgroundColor: p.color,
                  borderRadius: p.id % 3 === 0 ? '60% 40% 60% 40%' : '2px',
                }}
                className="absolute top-0"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Subtle centered heading — strictly separated above the cake (no overlap on mobile!) */}
      <div className="relative z-20 flex w-full max-w-xl flex-col items-center text-center">
        <p className="text-[11px] uppercase tracking-[0.34em] text-[#D8C3A5]/85 mb-3">
          {candlesLit ? 'Make A Silent Wish' : 'Wish Sent Into The Universe'}
        </p>

        <motion.h2
          key={candlesLit ? 'lit-heading' : 'blown-heading'}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="font-serif text-3xl sm:text-5xl font-light leading-tight text-[#F5EFE5]"
        >
          {candlesLit
            ? `This Is Your Moment, ${SITE_CONFIG.brotherName}`
            : `Happy Wishes, ${SITE_CONFIG.brotherName}!`}
        </motion.h2>

        <p className="mt-3 max-w-md text-sm sm:text-[15px] leading-relaxed text-[#D8C3A5]/85 text-balance">
          {candlesLit
            ? 'Close your eyes for a second, think of something wonderful, and blow out the candles.'
            : 'Every flame is out — now let me show you what I made for you.'}
        </p>

        {/* Generous breathing room between text and cake */}
        <div className="mt-10 sm:mt-12 w-full">
          <BirthdayCake lit={candlesLit} size="lg" darkSurface />
        </div>

        {/* Action buttons — cleanly spaced, never overlapping */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <AnimatePresence mode="wait">
            {candlesLit ? (
              <motion.button
                key="blow-btn"
                type="button"
                onClick={handleBlowCandles}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex min-h-[52px] items-center justify-center gap-3 border border-[#B69A65] bg-[#F5EFE5] px-9 py-3.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#26364A] shadow-[0_18px_36px_-16px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#D8C3A5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5] cursor-pointer"
              >
                <Wind className="h-4 w-4 text-[#8B5E5E]" strokeWidth={1.8} />
                <span>Blow Candles</span>
              </motion.button>
            ) : (
              <motion.button
                key="next-btn"
                type="button"
                onClick={onContinue}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.35 }}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex min-h-[52px] items-center justify-center gap-3 border border-[#B69A65] bg-[#D8C3A5] px-9 py-3.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#1B2736] shadow-[0_18px_36px_-16px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#F5EFE5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5EFE5] cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.8}
                />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
