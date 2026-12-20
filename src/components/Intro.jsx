import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/memories';

export default function Intro({ onContinue }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${((i * 17.3 + 6) % 90) + 5}%`,
        top: `${((i * 27.1 + 9) % 86) + 7}%`,
        size: 2 + (i % 3) * 1.4,
        duration: 5.5 + (i % 5) * 1.6,
        delay: (i % 6) * 0.55,
        opacity: 0.16 + (i % 4) * 0.08,
      })),
    []
  );

  return (
    <motion.section
      key="stage-intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#16202C] via-[#202F42] to-[#17212E] text-[#F5EFE5] px-6 pt-16 pb-24 sm:py-16"
      aria-label="Mysterious birthday opening screen"
    >
      {/* Subtle radial warm light behind typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 50% 46%, rgba(182, 154, 101, 0.13), transparent 72%), radial-gradient(circle at 82% 20%, rgba(139, 94, 94, 0.10), transparent 44%)',
        }}
      />

      {/* Refined outer hairline frame */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-4 sm:inset-7 md:inset-10 border border-[#B69A65]/22"
      >
        <span className="absolute -top-1 -left-1 h-2 w-2 rotate-45 bg-[#B69A65]/55" />
        <span className="absolute -top-1 -right-1 h-2 w-2 rotate-45 bg-[#B69A65]/55" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 rotate-45 bg-[#B69A65]/55" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 rotate-45 bg-[#B69A65]/55" />
      </motion.div>

      {/* Soft floating champagne dust particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
            }}
            className="absolute rounded-full bg-[#D8C3A5]"
            animate={{
              y: [0, -18, 0],
              opacity: [p.opacity * 0.4, p.opacity, p.opacity * 0.4],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Central mysterious reveal */}
      <div className="relative z-10 max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 inline-flex items-center gap-3 text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#D8C3A5]/85"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#B69A65]" strokeWidth={1.6} />
          <span>{SITE_CONFIG.occasionLine}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[2.15rem] sm:text-5xl md:text-[3.9rem] font-light uppercase leading-[1.16] tracking-[0.06em] text-[#F5EFE5]"
        >
          Wait... Something Special Is Coming...
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-serif italic text-xl sm:text-2xl font-light text-[#D8C3A5] text-balance"
        >
          And I made every single moment of it just for you.
        </motion.p>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto my-9 sm:my-10 h-px w-24 bg-[#B69A65]/70"
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-4"
        >
          <motion.button
            type="button"
            onClick={onContinue}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex min-h-[52px] items-center gap-3 border border-[#B69A65] bg-[#F5EFE5] px-8 sm:px-10 py-3.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#26364A] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:bg-[#D8C3A5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5] cursor-pointer"
          >
            <span>Continue</span>
            <ArrowRight
              className="h-4 w-4 text-[#8B5E5E] transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.8}
            />
          </motion.button>

          <p className="text-[11px] uppercase tracking-[0.2em] text-[#D8C3A5]/60 text-balance">
            Wait until you cut the cake for the music
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
