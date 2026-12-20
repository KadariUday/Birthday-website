import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Heart, Gift } from 'lucide-react';
import { SITE_CONFIG } from '../data/memories';

export default function GiftRevealStage({ onContinue }) {
  const [opened, setOpened] = useState(false);

  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        x: ((i - 6.5) * 28) % 160,
        delay: (i % 5) * 0.14,
        dur: 2.3 + (i % 4) * 0.45,
        size: 14 + (i % 3) * 5,
        color: i % 3 === 0 ? '#B69A65' : '#8B5E5E',
      })),
    []
  );

  return (
    <motion.section
      key="stage-gift"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#26364A] via-[#213044] to-[#1B2736] text-[#F5EFE5] px-5 pt-16 pb-24 sm:px-6 sm:py-20"
      aria-label="Surprise gift box reveal"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 62% 50% at 50% 45%, rgba(182, 154, 101, 0.16), transparent 72%)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-[11px] uppercase tracking-[0.34em] text-[#D8C3A5]/85 mb-3"
        >
          Surprise Unlocked
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12 }}
          className="font-serif text-3xl sm:text-5xl font-light uppercase tracking-[0.04em] text-[#F5EFE5]"
        >
          I Knew You Would Say Yes!
        </motion.h2>

        {/* Animated Luxury Gift Box */}
        <div className="relative mt-10 sm:mt-14 mb-6 sm:mb-8 flex h-[200px] sm:h-[220px] w-[200px] sm:w-[220px] items-end justify-center scale-90 sm:scale-100">
          {/* Floating hearts burst out when box opens */}
          <AnimatePresence>
            {opened && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-24 flex justify-center">
                {hearts.map((h) => (
                  <motion.span
                    key={h.id}
                    initial={{ opacity: 0, y: 20, x: 0, scale: 0.4 }}
                    animate={{
                      opacity: [0, 0.95, 0.85, 0],
                      y: -150 - (h.id % 4) * 28,
                      x: h.x,
                      scale: [0.5, 1.05, 0.9],
                    }}
                    transition={{
                      duration: h.dur,
                      delay: h.delay,
                      repeat: Infinity,
                      repeatDelay: 0.6,
                      ease: 'easeOut',
                    }}
                    className="absolute"
                  >
                    <Heart
                      style={{ width: h.size, height: h.size, color: h.color }}
                      fill={h.color}
                      strokeWidth={1.4}
                    />
                  </motion.span>
                ))}
              </div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setOpened(true)}
            aria-label={opened ? 'Birthday gift box opened' : 'Tap to open birthday gift box'}
            className="relative flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#D8C3A5]"
          >
            {/* Gift Box Lid */}
            <motion.div
              animate={
                opened
                  ? { y: -56, x: 22, rotate: 18, opacity: 0.95 }
                  : { y: [0, -5, 0], rotate: 0, x: 0 }
              }
              transition={
                opened
                  ? { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              }
              className="relative z-20 flex flex-col items-center"
            >
              {/* Champagne Gold Ribbon Bow */}
              <div className="relative h-7 w-24 flex items-end justify-center">
                <span className="h-6 w-9 -mr-1.5 rounded-full border-[5px] border-[#D8C3A5] -rotate-12 bg-transparent" />
                <span className="h-6 w-9 -ml-1.5 rounded-full border-[5px] border-[#D8C3A5] rotate-12 bg-transparent" />
                <span className="absolute bottom-0 h-3.5 w-3.5 rounded-full bg-[#B69A65]" />
              </div>
              {/* Lid Body */}
              <div className="relative h-9 w-[176px] bg-gradient-to-b from-[#33465E] to-[#26364A] border border-[#B69A65]/60 shadow-[0_8px_18px_rgba(0,0,0,0.3)]">
                <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 bg-gradient-to-r from-[#B69A65] via-[#E1CCA8] to-[#B69A65]" />
              </div>
            </motion.div>

            {/* Warm inner glow visible once opened */}
            <AnimatePresence>
              {opened && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="pointer-events-none absolute top-10 z-10 h-16 w-32 rounded-full bg-[#E6C98F]/45 blur-xl"
                />
              )}
            </AnimatePresence>

            {/* Gift Box Base */}
            <div className="relative z-10 -mt-1 h-[112px] w-[158px] bg-gradient-to-b from-[#1F2E40] to-[#172230] border border-[#B69A65]/50 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.55)]">
              <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 bg-gradient-to-r from-[#B69A65] via-[#E1CCA8] to-[#B69A65]" />
              <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-4 bg-gradient-to-b from-[#B69A65] via-[#E1CCA8] to-[#B69A65] opacity-85" />
            </div>
          </button>
        </div>

        {/* Dynamic message & button */}
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="tap-open"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex flex-col items-center gap-4"
            >
              <p className="font-serif italic text-xl text-[#D8C3A5]">
                Tap the ribbon to unwrap your gift.
              </p>
              <button
                type="button"
                onClick={() => setOpened(true)}
                className="inline-flex min-h-[50px] items-center gap-2.5 border border-[#B69A65] bg-[#F5EFE5] px-8 py-3.5 text-xs uppercase tracking-[0.22em] text-[#26364A] transition-colors hover:bg-[#D8C3A5] cursor-pointer"
              >
                <Gift className="h-4 w-4 text-[#8B5E5E]" strokeWidth={1.7} />
                <span>Open Gift Box</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="gift-message"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="flex flex-col items-center gap-6"
            >
              <p className="max-w-md font-serif text-xl sm:text-2xl font-light leading-relaxed text-[#F5EFE5]/92">
                Having a brother like you, {SITE_CONFIG.brotherName}, is one of life&apos;s finest gifts. Keep going — the best part is right ahead.
              </p>
              <motion.button
                type="button"
                onClick={onContinue}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex min-h-[52px] items-center gap-3 border border-[#B69A65] bg-[#D8C3A5] px-9 py-3.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#1B2736] transition-colors hover:bg-[#F5EFE5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5EFE5] cursor-pointer"
              >
                <span>Step Inside</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.8}
                />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
