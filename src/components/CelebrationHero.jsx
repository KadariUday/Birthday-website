import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PartyPopper, ChevronDown } from 'lucide-react';
import { HERO_PHOTO, SITE_CONFIG } from '../data/memories';

const CONFETTI_COLORS = ['#D8C3A5', '#B69A65', '#8B5E5E', '#26364A', '#FFFFFF'];

export default function CelebrationHero() {
  const [burstCount, setBurstCount] = useState(0);

  const buntingFlags = [
    '#D8C3A5',
    '#8B5E5E',
    '#26364A',
    '#B69A65',
    '#FFFFFF',
    '#D8C3A5',
    '#8B5E5E',
    '#26364A',
    '#B69A65',
  ];

  const pieces = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        id: i,
        left: `${(i * 19.3 + 3) % 94}%`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        w: 7 + (i % 3) * 3,
        h: 9 + (i % 4) * 2.5,
        isPetal: i % 3 === 0,
        xDrift: ((i % 7) - 3) * 28,
        rot: (i % 2 === 0 ? 1 : -1) * (200 + (i % 5) * 75),
        delay: (i % 8) * 0.08,
        dur: 3.1 + (i % 4) * 0.5,
      })),
    []
  );

  return (
    <section
      id="celebration"
      className="paper-grain relative min-h-[100svh] flex items-center overflow-hidden bg-[#F5EFE5] pt-14 pb-28 sm:pt-28 sm:pb-24 px-5 sm:px-10 lg:px-16"
    >
      {/* Warm golden editorial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 50% at 50% 0%, rgba(232, 203, 146, 0.32), transparent 65%), radial-gradient(ellipse 55% 45% at 85% 65%, rgba(216, 195, 165, 0.28), transparent 70%)',
        }}
      />

      {/* Elegant Birthday Bunting Banner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 flex justify-center overflow-hidden z-10"
      >
        <div className="flex items-start justify-center gap-1 sm:gap-2 pt-0 border-t-[2px] border-[#B69A65]/55 px-4">
          {buntingFlags.map((col, idx) => (
            <motion.span
              key={idx}
              animate={{ rotate: [idx % 2 === 0 ? -2 : 2, idx % 2 === 0 ? 2 : -2] }}
              transition={{
                duration: 3.2 + (idx % 3) * 0.4,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              }}
              style={{
                borderTopColor: col,
                transformOrigin: 'top center',
              }}
              className="block w-0 h-0 border-l-[12px] sm:border-l-[22px] border-r-[12px] sm:border-r-[22px] border-t-[20px] sm:border-t-[34px] border-l-transparent border-r-transparent opacity-85 drop-shadow-sm"
            />
          ))}
        </div>
      </div>

      {/* Subtle corner edge balloons (desktop only so mobile stays crisp & uncluttered) */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden xl:flex absolute left-6 bottom-24 flex-col items-center opacity-85"
      >
        <div className="h-24 w-[74px] rounded-[50%_50%_48%_48%/54%_54%_46%_46%] bg-[#D8C3A5] border border-[#26364A]/10 shadow-sm" />
        <span className="h-24 w-px bg-[#B69A65]/55" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 7.0, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="pointer-events-none hidden xl:flex absolute right-6 top-36 flex-col items-center opacity-85"
      >
        <div className="h-24 w-[74px] rounded-[50%_50%_48%_48%/54%_54%_46%_46%] bg-[#8B5E5E] border border-[#26364A]/10 shadow-sm" />
        <span className="h-24 w-px bg-[#B69A65]/55" />
      </motion.div>

      {/* Interactive Confetti Shower */}
      <AnimatePresence>
        {burstCount > 0 && (
          <div
            key={`hero-confetti-${burstCount}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          >
            {pieces.map((p) => (
              <motion.span
                key={p.id}
                initial={{ y: -30, x: 0, rotate: 0, opacity: 0 }}
                animate={{
                  y: '108vh',
                  x: p.xDrift,
                  rotate: p.rot,
                  opacity: [0, 0.95, 0.9, 0],
                }}
                transition={{ duration: p.dur, delay: p.delay, ease: [0.16, 0.84, 0.36, 1] }}
                style={{
                  left: p.left,
                  width: p.w,
                  height: p.h,
                  backgroundColor: p.color,
                  borderRadius: p.isPetal ? '60% 40% 60% 40%' : '2px',
                }}
                className="absolute top-0"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center">
          {/* Celebration headline */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-[10px] sm:text-xs uppercase tracking-[0.26em] sm:tracking-[0.3em] text-[#8B5E5E] mb-3 sm:mb-4"
            >
              <span className="block sm:inline">The Lights Are On</span>
              <span aria-hidden="true" className="hidden sm:inline mx-2">·</span>
              <span className="block sm:inline mt-0.5 sm:mt-0">The Party Begins</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.12 }}
              className="font-serif text-[2.2rem] sm:text-6xl xl:text-[4.2rem] font-normal uppercase leading-[1.06] tracking-[0.03em] text-[#26364A]"
            >
              Let&apos;s Celebrate, {SITE_CONFIG.brotherName}!{' '}
              <span aria-hidden="true" className="normal-case inline-block">
                🎉
              </span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, delay: 0.35 }}
              className="my-4 sm:my-7 h-px w-24 bg-[#B69A65] mx-auto lg:mx-0 origin-left"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.45 }}
              className="mx-auto lg:mx-0 max-w-xl font-serif text-lg sm:text-2xl font-light leading-snug sm:leading-relaxed text-[#26364A]/85 text-balance"
            >
              {SITE_CONFIG.heroSubtitle} Scroll through every wish, handwritten note, and all 13 memories crafted just for you.
            </motion.p>

            {/* Interactive celebration controls */}
            <div className="mt-6 sm:mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <motion.button
                type="button"
                onClick={() => setBurstCount((c) => c + 1)}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-[46px] sm:min-h-[50px] items-center gap-2.5 bg-[#26364A] px-6 sm:px-7 py-3 text-xs uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#F5EFE5] shadow-[0_14px_28px_-14px_rgba(38,54,74,0.5)] transition-colors hover:bg-[#1B2736] cursor-pointer"
              >
                <PartyPopper className="h-4 w-4 text-[#D8C3A5]" strokeWidth={1.7} />
                <span>{burstCount > 0 ? 'Pop More Confetti' : 'Pop Confetti'}</span>
              </motion.button>

              <a
                href="#memories"
                className="inline-flex min-h-[46px] sm:min-h-[50px] items-center gap-2 border border-[#B69A65]/80 bg-[#FFFFFF]/70 px-6 sm:px-7 py-3 text-xs uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#26364A] transition-colors hover:bg-[#D8C3A5]/45"
              >
                <span>View 13 Memories</span>
              </a>
            </div>
          </div>

          {/* Framed photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.25 }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-full max-w-[195px] sm:max-w-[340px] lg:max-w-[390px]">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 inset-0 border border-[#B69A65]/50 bg-[#D8C3A5]/30"
              />
              <figure className="relative bg-white p-3.5 border border-[#D8C3A5]/45 shadow-[0_28px_56px_-26px_rgba(38,54,74,0.34)]">
                <img
                  src={HERO_PHOTO.src}
                  alt={HERO_PHOTO.title}
                  className="block w-full h-auto"
                />
                <figcaption className="mt-3 flex items-center justify-between px-0.5 text-[11px] uppercase tracking-[0.2em] text-[#26364A]/65">
                  <span className="font-serif italic normal-case tracking-normal text-base text-[#26364A]">
                    {HERO_PHOTO.title}
                  </span>
                  <span>No. 01 / 13</span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>

        {/* Scroll down cue */}
        <div className="mt-8 sm:mt-14 lg:mt-16 flex justify-center">
          <a
            href="#special"
            className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#26364A]/55 hover:text-[#26364A] transition-colors"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4 text-[#B69A65]" strokeWidth={1.6} />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
