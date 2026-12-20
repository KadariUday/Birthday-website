import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { HERO_PHOTO, SITE_CONFIG } from '../data/memories';

export default function CelebrationIntro({ onContinue }) {
  return (
    <motion.section
      key="stage-celebration-intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
      className="paper-grain relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden bg-[#F5EFE5] px-5 sm:px-10 lg:px-16 pt-12 pb-28 sm:py-20"
      aria-label="Birthday celebration introduction"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 62% 55% at 78% 35%, rgba(216, 195, 165, 0.36), transparent 72%), radial-gradient(ellipse 48% 44% at 14% 78%, rgba(182, 154, 101, 0.14), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-14 items-center">
          {/* Editorial copy */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12 }}
              className="inline-flex items-center gap-2.5 mb-3 sm:mb-5 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#8B5E5E]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#B69A65]" strokeWidth={1.6} />
              <span>A Celebration For One</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[2.2rem] sm:text-6xl font-normal leading-[1.06] text-[#26364A]"
            >
              <span className="block italic font-light text-[0.72em] text-[#8B5E5E] mb-0.5 sm:mb-1">
                Happy Birthday,
              </span>
              <span className="block uppercase tracking-[0.04em]">
                {SITE_CONFIG.brotherName}!
              </span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.48 }}
              className="my-4 sm:my-6 h-px w-20 bg-[#B69A65] mx-auto lg:mx-0 origin-left"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.58 }}
              className="mx-auto lg:mx-0 max-w-lg font-serif text-lg sm:text-2xl font-light leading-snug sm:leading-relaxed text-[#26364A]/85 text-balance"
            >
              {SITE_CONFIG.heroSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.78 }}
              className="mt-6 sm:mt-9 flex justify-center lg:justify-start"
            >
              <motion.button
                type="button"
                onClick={onContinue}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex min-h-[48px] sm:min-h-[50px] items-center gap-3 bg-[#26364A] px-7 sm:px-8 py-3 text-xs uppercase tracking-[0.22em] text-[#F5EFE5] shadow-[0_14px_30px_-14px_rgba(38,54,74,0.5)] transition-colors hover:bg-[#1B2736] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69A65] cursor-pointer"
              >
                <span>See Your Cake</span>
                <ArrowRight
                  className="h-4 w-4 text-[#D8C3A5] transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.8}
                />
              </motion.button>
            </motion.div>
          </div>

          {/* Framed hero portrait (natural aspect ratio preserved) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-full max-w-[185px] sm:max-w-[330px] lg:max-w-[360px]">
              <div
                aria-hidden="true"
                className="absolute -bottom-3.5 -right-3.5 inset-0 border border-[#B69A65]/50 bg-[#D8C3A5]/30"
              />
              <figure className="relative bg-white p-3 sm:p-3.5 border border-[#D8C3A5]/45 shadow-[0_26px_54px_-26px_rgba(38,54,74,0.32)]">
                <div className="overflow-hidden border border-[#B69A65]/20 bg-[#F5EFE5]">
                  <img
                    src={HERO_PHOTO.src}
                    alt={`${SITE_CONFIG.brotherName} — ${HERO_PHOTO.title}`}
                    className="block w-full h-auto"
                    loading="eager"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between px-0.5 text-[11px] uppercase tracking-[0.2em] text-[#26364A]/65">
                  <span className="font-serif italic normal-case tracking-normal text-base text-[#26364A]">
                    For {SITE_CONFIG.brotherName}
                  </span>
                  <span>No. 01</span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
