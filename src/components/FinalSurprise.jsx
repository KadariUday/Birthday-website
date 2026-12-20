import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cake, RotateCcw, Heart, Phone } from 'lucide-react';
import BirthdayCake from './BirthdayCake';
import { FINAL_PHOTO, SITE_CONFIG } from '../data/memories';

const CELEBRATION_COLORS = [
  '#F5EFE5',
  '#D8C3A5',
  '#B69A65',
  '#8B5E5E',
  '#E8D7BE',
  '#C7A39E',
];

export default function FinalSurprise({ onRestart }) {
  const [wished, setWished] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const celebrationPieces = useMemo(
    () =>
      Array.from({ length: 56 }, (_, i) => {
        const isPetal = i % 3 === 0;
        return {
          id: i,
          left: `${(i * 19.7 + 4) % 94}%`,
          color: CELEBRATION_COLORS[i % CELEBRATION_COLORS.length],
          width: isPetal ? 12 + (i % 4) * 3 : 6 + (i % 3) * 3,
          height: isPetal ? 8 + (i % 3) * 2 : 10 + (i % 4) * 3,
          isPetal,
          xDrift: ((i % 7) - 3) * 30,
          rotateEnd: (i % 2 === 0 ? 1 : -1) * (220 + (i % 5) * 90),
          delay: (i % 10) * 0.1,
          duration: 3.4 + (i % 5) * 0.5,
        };
      }),
    []
  );

  const floatingHearts = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${6 + i * 7.8}%`,
        delay: (i % 5) * 0.35,
        dur: 4.5 + (i % 4) * 0.9,
        size: 13 + (i % 3) * 4,
      })),
    []
  );

  const handleMakeWish = () => {
    setWished(true);
    setBurstKey((k) => k + 1);
  };

  return (
    <section
      id="surprise"
      className="relative overflow-x-clip bg-gradient-to-b from-[#26364A] via-[#202E40] to-[#17212E] pt-20 pb-28 sm:py-28 lg:py-32 px-5 sm:px-10 lg:px-16 text-[#F5EFE5]"
    >
      {/* Subtle warm lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 48% at 50% 24%, rgba(182, 154, 101, 0.15), transparent 72%)',
        }}
      />

      {/* Confetti & flower petals explosion */}
      <AnimatePresence>
        {wished && (
          <div
            key={`celebration-${burstKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          >
            {celebrationPieces.map((piece) => (
              <motion.span
                key={piece.id}
                initial={{ y: -40, x: 0, rotate: 0, opacity: 0 }}
                animate={{
                  y: '115vh',
                  x: piece.xDrift,
                  rotate: piece.rotateEnd,
                  opacity: [0, 0.92, 0.92, 0],
                }}
                transition={{
                  duration: piece.duration,
                  delay: piece.delay,
                  ease: [0.16, 0.84, 0.36, 1],
                }}
                style={{
                  left: piece.left,
                  width: piece.width,
                  height: piece.height,
                  backgroundColor: piece.color,
                  borderRadius: piece.isPetal ? '60% 40% 60% 40%' : '2px',
                }}
                className="absolute top-0"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Subtle floating hearts after reveal */}
      <AnimatePresence>
        {wished && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
            {floatingHearts.map((h) => (
              <motion.span
                key={h.id}
                style={{ left: h.left, bottom: -24 }}
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: [0, 0.55, 0], y: -680 }}
                transition={{
                  duration: h.dur,
                  delay: h.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                className="absolute"
              >
                <Heart
                  style={{ width: h.size, height: h.size }}
                  className="text-[#8B5E5E]"
                  fill="#8B5E5E"
                  strokeWidth={1.2}
                />
              </motion.span>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-20 mx-auto max-w-4xl text-center">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#D8C3A5]/85 mb-4">
            The Final Surprise
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light uppercase tracking-[0.03em] text-[#F5EFE5]">
            Happy Birthday, {SITE_CONFIG.brotherName}!{' '}
            <span aria-hidden="true" className="normal-case inline-block">
              ❤️
            </span>
          </h2>
          <p className="mt-4 font-serif italic text-xl text-[#D8C3A5]/85">
            {wished
              ? 'May every dream you carry find its way to you.'
              : 'One final wish before this chapter closes.'}
          </p>
        </motion.header>

        {/* Animated Layered Birthday Cake */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12"
        >
          <BirthdayCake lit={!wished} size="lg" darkSurface />
        </motion.div>

        {/* Make a wish / Replay controls */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          {!wished ? (
            <motion.button
              type="button"
              onClick={handleMakeWish}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[52px] items-center gap-3 border border-[#B69A65] bg-[#F5EFE5] px-9 py-3.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#26364A] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#D8C3A5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5] cursor-pointer"
            >
              <span>Make A Wish</span>
              <Cake className="h-4 w-4 text-[#8B5E5E]" strokeWidth={1.7} />
            </motion.button>
          ) : (
            <button
              type="button"
              onClick={() => setWished(false)}
              className="inline-flex min-h-[46px] items-center gap-2 border border-[#D8C3A5]/45 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[#D8C3A5] transition-colors hover:bg-[#F5EFE5]/10 cursor-pointer"
            >
              <span>Relight Candles</span>
            </button>
          )}
        </div>

        {/* Heartfelt revealed birthday message & final photograph */}
        <AnimatePresence>
          {wished && (
            <motion.div
              key="final-reveal"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-14 sm:mt-16"
            >
              <div className="mx-auto max-w-2xl border border-[#B69A65]/40 bg-[#1B2736]/75 px-7 py-10 sm:px-12 sm:py-12 backdrop-blur-xs">
                <p className="font-serif text-xl sm:text-2xl md:text-[1.7rem] font-light leading-[1.6] tracking-[0.04em] uppercase text-[#F5EFE5]">
                  No matter how much life changes,
                  <br />
                  you&apos;ll always be my brother,
                  <br />
                  my memories, and my forever family.
                </p>

                <div className="mx-auto my-7 h-px w-16 bg-[#B69A65]/75" />

                <p className="inline-flex items-center gap-2.5 font-serif italic text-3xl sm:text-4xl text-[#D8C3A5]">
                  <span>Happy Birthday, {SITE_CONFIG.brotherName}!</span>
                  <span aria-hidden="true">❤️</span>
                </p>
              </div>

              {/* Final Photograph (natural aspect ratio preserved) */}
              <motion.figure
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.0, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto mt-12 max-w-xl bg-[#FFFFFF] p-3 sm:p-4 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.55)]"
              >
                <img
                  src={FINAL_PHOTO.src}
                  alt={FINAL_PHOTO.title}
                  className="block w-full h-auto"
                />
                <figcaption className="mt-3.5 px-1 flex items-center justify-between text-[#26364A]">
                  <span className="font-hand text-2xl text-[#26364A]">
                    {FINAL_PHOTO.title}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#8B5E5E]">
                    Forever &amp; Always
                  </span>
                </figcaption>
              </motion.figure>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Restart complete experience button */}
        <div className="mt-16 flex justify-center">
          <motion.button
            type="button"
            onClick={onRestart}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex min-h-[52px] items-center gap-3 border border-[#D8C3A5]/65 bg-transparent px-8 py-3.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#F5EFE5] transition-colors hover:bg-[#F5EFE5] hover:text-[#26364A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.8} />
            <span>Celebrate Again</span>
          </motion.button>
        </div>

        {/* Footer */}
        <footer className="mt-20 border-t border-[#D8C3A5]/20 pt-8 text-center">
          <p className="font-serif italic text-lg text-[#D8C3A5]/80">
            Made with love for {SITE_CONFIG.brotherName}
          </p>
          <p className="mt-2 text-[11px] uppercase tracking-[0.26em] text-[#F5EFE5]/45 text-balance">
            A Digital Keepsake · Forever Family
          </p>

          <div className="mx-auto my-6 h-px w-12 bg-[#B69A65]/35" />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-5 text-xs tracking-[0.14em] text-[#D8C3A5]/78">
            <span className="uppercase">
              Developed by <strong className="font-medium text-[#F5EFE5]">Kadari Uday</strong>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#B69A65]/50">
              ·
            </span>
            <a
              href="tel:9392438853"
              className="inline-flex items-center gap-1.5 text-[#D8C3A5] transition-colors hover:text-[#F5EFE5] underline underline-offset-4 decoration-[#B69A65]/50"
            >
              <Phone className="h-3.5 w-3.5 text-[#B69A65]" strokeWidth={1.7} />
              <span>Contact: 9392438853</span>
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
