import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { SITE_CONFIG } from '../data/memories';

const PLAYFUL_PROMPTS = [
  'Pick your answer below.',
  `Wait… really, ${SITE_CONFIG.brotherName}? Try again! 😏`,
  'Nice try — I know you are curious.',
  'Come on, you already know which button it is!',
];

const NO_LABELS = ['NO 😏', 'Are you sure?', 'Think again…', 'Still NO?'];

export default function YesNoStage({ onYes }) {
  const [noCount, setNoCount] = useState(0);

  const handleNo = () => {
    setNoCount((c) => c + 1);
  };

  const promptText =
    PLAYFUL_PROMPTS[Math.min(noCount, PLAYFUL_PROMPTS.length - 1)];
  const noLabel = NO_LABELS[Math.min(noCount, NO_LABELS.length - 1)];

  return (
    <motion.section
      key="stage-yesno"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
      className="paper-grain relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden bg-[#F5EFE5] px-5 pt-16 pb-24 sm:px-6 sm:py-20"
      aria-label="Personalized yes or no question"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 45%, rgba(216, 195, 165, 0.36), transparent 72%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-lg bg-[#FFFFFF] border border-[#D8C3A5]/65 px-7 py-12 sm:px-12 sm:py-14 text-center shadow-[0_28px_64px_-32px_rgba(38,54,74,0.28)]"
      >
        {/* Top corner ornaments */}
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 h-4 w-4 border-t border-l border-[#B69A65]/60"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 h-4 w-4 border-t border-r border-[#B69A65]/60"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[#B69A65]/60"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-[#B69A65]/60"
        />

        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#D8C3A5] bg-[#F5EFE5]"
        >
          <Heart className="h-6 w-6 text-[#8B5E5E]" fill="#8B5E5E" strokeWidth={1.5} />
        </motion.div>

        <p className="text-[11px] uppercase tracking-[0.32em] text-[#B69A65] mb-3">
          {SITE_CONFIG.brotherName}, One Question
        </p>

        <h2 className="font-serif text-3xl sm:text-4xl font-normal leading-snug text-[#26364A]">
          Do you wanna see what I made for you?
        </h2>

        <div className="min-h-[30px] mt-4">
          <AnimatePresence mode="wait">
            <motion.p
              key={promptText}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="font-serif italic text-lg sm:text-xl text-[#8B5E5E]"
            >
              {promptText}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Clean non-overlapping button group — both always usable & accessible */}
        <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
          <motion.button
            type="button"
            onClick={onYes}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            animate={{ scale: noCount > 0 ? 1 + Math.min(noCount * 0.04, 0.12) : 1 }}
            transition={{ duration: 0.25 }}
            className="inline-flex min-h-[52px] sm:min-w-[160px] items-center justify-center gap-2 bg-[#26364A] px-7 py-3.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#F5EFE5] shadow-[0_14px_28px_-14px_rgba(38,54,74,0.5)] transition-colors hover:bg-[#1B2736] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69A65] cursor-pointer"
          >
            <span>YES</span>
            <span aria-hidden="true">❤️</span>
          </motion.button>

          <motion.button
            key={noCount}
            type="button"
            onClick={handleNo}
            initial={noCount > 0 ? { x: -6 } : false}
            animate={noCount > 0 ? { x: [0, 6, -5, 4, 0] } : { x: 0 }}
            transition={{ duration: 0.35 }}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[52px] sm:min-w-[160px] items-center justify-center gap-2 border border-[#B69A65]/80 bg-[#F5EFE5] px-6 py-3.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.18em] text-[#26364A] transition-colors hover:bg-[#D8C3A5]/45 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69A65] cursor-pointer"
          >
            <span>{noLabel}</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.section>
  );
}
