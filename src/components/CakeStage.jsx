import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wind, Slice, ArrowRight, Music } from 'lucide-react';
import BirthdayCake from './BirthdayCake';
import { SITE_CONFIG } from '../data/memories';

const CONFETTI_COLORS = ['#F5EFE5', '#D8C3A5', '#B69A65', '#8B5E5E', '#E8D7BE'];

export default function CakeStage({ onCakeCut, onContinue }) {
  // 'lit' -> 'blown' -> 'cut'
  const [step, setStep] = useState('lit');
  const [isCutting, setIsCutting] = useState(false);

  const pieces = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        left: `${(i * 21.3 + 4) % 92}%`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        w: 6 + (i % 3) * 3,
        h: 8 + (i % 4) * 2.5,
        xDrift: ((i % 5) - 2) * 30,
        rot: (i % 2 === 0 ? 1 : -1) * (200 + (i % 4) * 85),
        delay: (i % 8) * 0.08,
        dur: 3.1 + (i % 4) * 0.45,
      })),
    []
  );

  const handleBlowCandles = () => {
    setStep('blown');
  };

  const handleCutCake = () => {
    if (isCutting || step === 'cut') return;
    setIsCutting(true);
    // Start music directly inside the user click gesture for reliable browser/mobile autoplay
    onCakeCut?.();

    window.setTimeout(() => {
      setIsCutting(false);
      setStep('cut');
    }, 900);
  };

  const eyebrowText =
    step === 'lit'
      ? 'Make A Silent Wish'
      : step === 'blown'
        ? 'Wish Sent Into The Universe'
        : 'Now The Celebration Begins';

  const headingText =
    step === 'lit'
      ? `This Is Your Moment, ${SITE_CONFIG.brotherName}`
      : step === 'blown'
        ? `Now Cut Your Cake, ${SITE_CONFIG.brotherName}!`
        : `Happy Birthday, ${SITE_CONFIG.brotherName}!`;

  const subText =
    step === 'lit'
      ? 'Close your eyes for a second, think of something wonderful, and blow out the candles.'
      : step === 'blown'
        ? 'The candles are out — tap below to cut the cake and turn up the music.'
        : 'Music is on and your surprise is ready. Let’s keep going.';

  return (
    <motion.section
      key="stage-cake"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#1B2736] via-[#26364A] to-[#1B2736] text-[#F5EFE5] px-6 pt-16 pb-24"
      aria-label="Interactive birthday cake stage"
    >
      {/* Celebratory confetti after cutting the cake */}
      <AnimatePresence>
        {step === 'cut' && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-10">
            {pieces.map((p) => (
              <motion.span
                key={p.id}
                initial={{ y: -30, x: 0, rotate: 0, opacity: 0 }}
                animate={{
                  y: '108vh',
                  x: p.xDrift,
                  rotate: p.rot,
                  opacity: [0, 0.95, 0.92, 0],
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

      {/* Strictly separated heading above cake (no overlap on mobile!) */}
      <div className="relative z-20 flex w-full max-w-xl flex-col items-center text-center">
        <p className="text-[11px] uppercase tracking-[0.34em] text-[#D8C3A5]/85 mb-3">
          {eyebrowText}
        </p>

        <motion.h2
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-serif text-3xl sm:text-5xl font-light leading-tight text-[#F5EFE5] text-balance"
        >
          {headingText}
        </motion.h2>

        <p className="mt-3 max-w-md text-sm sm:text-[15px] leading-relaxed text-[#D8C3A5]/85 text-balance">
          {subText}
        </p>

        {/* Subtle music playing cue once cake is cut */}
        <AnimatePresence>
          {step === 'cut' && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#B69A65]"
            >
              <Music className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>Birthday melody playing</span>
            </motion.p>
          )}
        </AnimatePresence>

        {/* Cake with generous breathing room */}
        <div className="mt-9 sm:mt-11 w-full">
          <BirthdayCake
            lit={step === 'lit'}
            cutting={isCutting}
            cut={step === 'cut'}
            size="lg"
            darkSurface
          />
        </div>

        {/* Clean single-CTA flow — zero overlapping buttons */}
        <div className="mt-10 flex items-center justify-center w-full">
          <AnimatePresence mode="wait">
            {step === 'lit' && (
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
            )}

            {step === 'blown' && (
              <motion.button
                key="cut-btn"
                type="button"
                onClick={handleCutCake}
                disabled={isCutting}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45 }}
                whileHover={isCutting ? undefined : { y: -2, scale: 1.02 }}
                whileTap={isCutting ? undefined : { scale: 0.98 }}
                className="inline-flex min-h-[52px] items-center justify-center gap-3 border border-[#B69A65] bg-[#D8C3A5] px-9 py-3.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#1B2736] shadow-[0_18px_36px_-16px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#F5EFE5] disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5EFE5] cursor-pointer"
              >
                <Slice className="h-4 w-4 text-[#8B5E5E]" strokeWidth={1.8} />
                <span>{isCutting ? 'Cutting...' : 'Cut The Cake'}</span>
              </motion.button>
            )}

            {step === 'cut' && (
              <motion.button
                key="continue-btn"
                type="button"
                onClick={onContinue}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex min-h-[52px] items-center justify-center gap-3 border border-[#B69A65] bg-[#F5EFE5] px-9 py-3.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#26364A] shadow-[0_18px_36px_-16px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#D8C3A5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5] cursor-pointer"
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
