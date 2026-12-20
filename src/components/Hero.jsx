import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { HERO_PHOTO, SITE_CONFIG } from '../data/memories';

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="paper-grain relative min-h-[100svh] flex items-center overflow-hidden bg-[#F5EFE5] pt-20 pb-20 sm:pt-24 sm:pb-24 px-6 sm:px-10 lg:px-16"
    >
      {/* Warm architectural background wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 78% 35%, rgba(216, 195, 165, 0.34), transparent 70%), radial-gradient(ellipse 50% 45% at 15% 80%, rgba(182, 154, 101, 0.14), transparent 70%)',
        }}
      />

      {/* Subtle decorative arched line */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -right-24 top-1/2 -translate-y-1/2 h-[640px] w-[520px] rounded-t-full border border-[#B69A65]/22"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial copy column */}
          <motion.div
            style={{ y: textY }}
            className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 mb-6 text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#8B5E5E]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#B69A65]" strokeWidth={1.6} />
              <span>Chapter Zero · The Celebration</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[2.75rem] sm:text-6xl xl:text-[4.6rem] font-normal leading-[1.06] tracking-[-0.015em] text-[#26364A]"
            >
              <span className="block text-[0.72em] italic font-light text-[#8B5E5E] mb-1">
                Happy Birthday,
              </span>
              <span className="block uppercase tracking-[0.04em]">
                {SITE_CONFIG.brotherName}!
              </span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="my-7 h-px w-24 bg-[#B69A65] mx-auto lg:mx-0 origin-left"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto lg:mx-0 max-w-xl font-serif text-xl sm:text-2xl font-light leading-relaxed text-[#26364A]/85"
            >
              {SITE_CONFIG.heroSubtitle}
            </motion.p>

            {/* Quick editorial navigation anchors */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#memories"
                className="inline-flex items-center gap-2.5 bg-[#26364A] px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#F5EFE5] transition-all duration-300 hover:bg-[#1B2736] hover:-translate-y-0.5 shadow-[0_14px_30px_-16px_rgba(38,54,74,0.55)]"
              >
                <span>Explore 13 Memories</span>
              </a>
              <a
                href="#letter"
                className="inline-flex items-center gap-2.5 border border-[#B69A65]/70 px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#26364A] transition-all duration-300 hover:bg-[#D8C3A5]/35 hover:-translate-y-0.5"
              >
                <span>Read My Letter</span>
              </a>
            </motion.div>

            {/* Subtle edition stamp */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.05 }}
              className="mt-12 text-[11px] uppercase tracking-[0.28em] text-[#26364A]/50"
            >
              Curated with love · 13 Photographs · One Forever Bond
            </motion.p>
          </motion.div>

          {/* Hero photograph column */}
          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.15, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-full max-w-[390px] sm:max-w-[430px]">
              {/* Offset champagne backing card */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 sm:-bottom-5 sm:-right-5 inset-0 border border-[#B69A65]/50 bg-[#D8C3A5]/28"
              />

              {/* Subtle floating ornament top-left */}
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -left-5 hidden sm:flex h-12 w-12 items-center justify-center rounded-full border border-[#B69A65]/45 bg-[#F5EFE5]/90 text-[#B69A65] shadow-sm"
              >
                <span className="font-serif italic text-lg">01</span>
              </motion.span>

              {/* Main double-matted museum photo frame — preserves natural aspect ratio */}
              <figure className="relative bg-white p-3.5 sm:p-4 shadow-[0_28px_60px_-28px_rgba(38,54,74,0.34)] border border-[#D8C3A5]/45">
                <div className="relative overflow-hidden border border-[#B69A65]/25 bg-[#F5EFE5]">
                  <img
                    src={HERO_PHOTO.src}
                    alt={HERO_PHOTO.title}
                    className="block w-full h-auto"
                    loading="eager"
                  />
                </div>
                <figcaption className="mt-3.5 flex items-center justify-between px-1 text-[11px] uppercase tracking-[0.2em] text-[#26364A]/65">
                  <span className="font-serif italic normal-case tracking-normal text-base text-[#26364A]">
                    {HERO_PHOTO.title}
                  </span>
                  <span>No. 01 / 13</span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>

        {/* Minimal scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 lg:mt-20 flex justify-center"
        >
          <a
            href="#memories"
            aria-label="Scroll to 13 Beautiful Memories"
            className="group flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#26364A]/55 transition-colors hover:text-[#26364A]"
          >
            <span>Scroll to begin</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4 text-[#B69A65]" strokeWidth={1.6} />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
