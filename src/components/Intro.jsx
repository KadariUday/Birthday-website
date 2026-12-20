import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowDownRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/memories';

export default function Intro({ onOpen }) {
  // Deterministic subtle champagne dust particles (no neon, calm drift)
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${((i * 17.3 + 7) % 92) + 4}%`,
        top: `${((i * 29.7 + 11) % 88) + 6}%`,
        size: 2 + (i % 3) * 1.4,
        duration: 5.5 + (i % 5) * 1.8,
        delay: (i % 6) * 0.65,
        opacity: 0.16 + (i % 4) * 0.08,
      })),
    []
  );

  return (
    <motion.section
      key="intro-screen"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
        filter: 'blur(4px)',
        transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#1B2736] via-[#26364A] to-[#1D2A3A] text-[#F5EFE5] px-6"
      aria-label="Cinematic birthday gift introduction"
    >
      {/* Subtle architectural vignette & warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 44%, rgba(182, 154, 101, 0.14), transparent 72%), radial-gradient(circle at 80% 18%, rgba(139, 94, 94, 0.10), transparent 46%)',
        }}
      />

      {/* Refined outer hairline editorial frame */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-4 sm:inset-7 md:inset-10 border border-[#B69A65]/25"
      >
        <span className="absolute -top-1 -left-1 h-2 w-2 rotate-45 bg-[#B69A65]/55" />
        <span className="absolute -top-1 -right-1 h-2 w-2 rotate-45 bg-[#B69A65]/55" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 rotate-45 bg-[#B69A65]/55" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 rotate-45 bg-[#B69A65]/55" />
      </motion.div>

      {/* Subtle floating champagne particles */}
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
              opacity: [p.opacity * 0.45, p.opacity, p.opacity * 0.45],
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

      {/* Central narrative */}
      <div className="relative z-10 max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 flex items-center justify-center gap-4 text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#D8C3A5]/85"
        >
          <span className="h-px w-8 bg-[#B69A65]/60" />
          <span>{SITE_CONFIG.occasionLine}</span>
          <span className="h-px w-8 bg-[#B69A65]/60" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-light leading-[1.12] tracking-[-0.01em] text-[#F5EFE5]"
        >
          {SITE_CONFIG.introHeading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 sm:mt-8 font-serif italic text-xl sm:text-2xl md:text-[28px] font-light text-[#D8C3A5] tracking-[0.01em]"
        >
          {SITE_CONFIG.introSubheading}
        </motion.p>

        {/* Gold hairline accent */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.0, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto my-9 sm:my-11 h-px w-24 bg-[#B69A65]/70"
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-4"
        >
          <motion.button
            type="button"
            onClick={onOpen}
            whileHover={{ y: -2, scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="group relative inline-flex items-center gap-3 overflow-hidden border border-[#B69A65]/80 bg-[#F5EFE5] px-8 sm:px-10 py-4 text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#26364A] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:bg-[#D8C3A5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5] cursor-pointer"
          >
            <span>{SITE_CONFIG.introButton}</span>
            <Heart
              className="h-4 w-4 text-[#8B5E5E] transition-transform duration-300 group-hover:scale-110"
              fill="#8B5E5E"
              strokeWidth={1.6}
            />
          </motion.button>

          <p className="flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase text-[#D8C3A5]/60">
            <ArrowDownRight className="h-3.5 w-3.5" />
            <span>Unwraps with soft optional music</span>
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
