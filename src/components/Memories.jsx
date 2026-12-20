import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { MEMORIES } from '../data/memories';

function MemoryFrame({ memory, onOpen, index, className = '' }) {
  const isPolaroid = memory.layout === 'polaroid';
  const isScrapbook = memory.layout === 'scrapbook';
  const isCinematic = memory.layout === 'cinematic';

  const framePadding = isPolaroid
    ? 'p-3.5 pb-6 sm:p-4 sm:pb-7 bg-white polaroid-card'
    : isScrapbook
      ? 'p-3.5 sm:p-4 bg-[#FCF9F3] shadow-[0_20px_44px_-24px_rgba(38,54,74,0.28)] border border-[#D8C3A5]/55'
      : isCinematic
        ? 'p-2.5 sm:p-4 bg-white shadow-[0_30px_70px_-34px_rgba(38,54,74,0.34)] border border-[#B69A65]/35'
        : 'p-3 sm:p-4 bg-white shadow-[0_22px_50px_-26px_rgba(38,54,74,0.25)] border border-[#D8C3A5]/45';

  const baseRotate = isPolaroid || isScrapbook ? memory.tilt : 0;

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={{
        y: -7,
        rotate: 0,
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
      }}
      transition={{
        duration: 0.8,
        delay: Math.min((index % 3) * 0.07, 0.18),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ '--card-tilt': `${baseRotate}deg` }}
      className={`group relative cursor-pointer ${
        baseRotate !== 0 ? 'sm:[transform:rotate(var(--card-tilt))]' : ''
      } ${className}`}
      onClick={() => onOpen(memory)}
    >
      {/* Subtle washi tape for scrapbook cards */}
      {isScrapbook && (
        <span
          aria-hidden="true"
          className="washi-tape pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-2 shadow-sm"
        />
      )}

      {/* Subtle corner brackets for editorial cards */}
      {!isPolaroid && !isScrapbook && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -left-2 h-5 w-5 border-t border-l border-[#B69A65]/65 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 -right-2 h-5 w-5 border-b border-r border-[#B69A65]/65 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </>
      )}

      <div className={`relative transition-shadow duration-500 ${framePadding}`}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(memory);
          }}
          aria-label={`View memory ${memory.number}: ${memory.title}`}
          className="relative block w-full overflow-hidden bg-[#F5EFE5] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69A65] cursor-pointer"
        >
          <img
            src={memory.src}
            alt={`${memory.title} — ${memory.caption}`}
            className="block w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            loading="lazy"
          />
          {/* Subtle dark vignette + expand icon on hover */}
          <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#1B2736]/30 via-transparent to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5EFE5]/92 text-[#26364A] shadow-sm">
              <Expand className="h-3.5 w-3.5" strokeWidth={1.7} />
            </span>
          </div>
        </button>

        {/* Caption beneath every single photograph */}
        <figcaption
          className={`mt-4 ${
            isCinematic
              ? 'flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 px-1'
              : 'px-1'
          }`}
        >
          <div className={isCinematic ? 'sm:max-w-[68%]' : ''}>
            <div className="mb-1 flex items-center gap-2.5 text-[10px] uppercase tracking-[0.26em] text-[#8B5E5E]">
              <span>No. {memory.number}</span>
              <span className="h-px w-4 bg-[#B69A65]/60" />
              <span>{memory.chapter}</span>
            </div>
            <h3
              className={`${
                isPolaroid
                  ? 'font-hand text-[26px] leading-tight text-[#26364A]'
                  : 'font-serif text-[21px] sm:text-[23px] font-medium leading-snug text-[#26364A]'
              }`}
            >
              {memory.title}
            </h3>
            <p className="mt-1.5 text-[13px] sm:text-sm leading-relaxed text-[#26364A]/72">
              {memory.caption}
            </p>
          </div>
          {isCinematic && (
            <span className="shrink-0 font-serif italic text-sm text-[#B69A65]">
              Click to expand
            </span>
          )}
        </figcaption>
      </div>
    </motion.figure>
  );
}

function ChapterHeading({ label, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mb-12 sm:mb-14 max-w-2xl text-center"
    >
      <p className="text-[11px] uppercase tracking-[0.32em] text-[#B69A65] mb-3">
        {label}
      </p>
      <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#26364A]">
        {title}
      </h3>
      {description && (
        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#26364A]/70">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export default function Memories() {
  const [selected, setSelected] = useState(null);

  const selectedIndex = selected
    ? MEMORIES.findIndex((m) => m.id === selected.id)
    : -1;

  const goPrev = useCallback(() => {
    setSelected((cur) => {
      if (!cur) return cur;
      const idx = MEMORIES.findIndex((m) => m.id === cur.id);
      return MEMORIES[(idx - 1 + MEMORIES.length) % MEMORIES.length];
    });
  }, []);

  const goNext = useCallback(() => {
    setSelected((cur) => {
      if (!cur) return cur;
      const idx = MEMORIES.findIndex((m) => m.id === cur.id);
      return MEMORIES[(idx + 1) % MEMORIES.length];
    });
  }, []);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected, goPrev, goNext]);

  // All 13 memories arranged into curated storytelling chapters (none omitted)
  const [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13] = MEMORIES;

  return (
    <section
      id="memories"
      className="relative bg-[#FFFFFF] py-16 sm:py-28 lg:py-32 px-4 sm:px-10 lg:px-16 overflow-x-clip"
    >
      {/* Delicate top hairline divider */}
      <div aria-hidden="true" className="editorial-rule mx-auto max-w-5xl mb-14 sm:mb-24" />

      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-14 sm:mb-24 max-w-3xl text-center px-2"
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#8B5E5E] mb-4">
            The Gallery · 13 Photographs
          </p>
          <h2 className="font-serif text-[2.2rem] sm:text-5xl md:text-6xl font-light leading-[1.1] text-[#26364A] text-balance">
            13 Beautiful Memories
          </h2>
          <p className="mt-4 sm:mt-5 font-serif italic text-lg sm:text-2xl text-[#26364A]/70 text-balance">
            Every photograph holds a laugh, a quiet feeling, or a story I never want to lose.
          </p>
          <div className="mx-auto mt-6 sm:mt-7 h-px w-20 bg-[#B69A65]/75" />
        </motion.header>

        {/* Opening Spotlight — Photo 01 */}
        <div className="mb-16 sm:mb-28 lg:mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 lg:col-start-2">
              <MemoryFrame memory={m1} onOpen={setSelected} index={0} />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 text-center lg:text-left"
            >
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#B69A65] mb-3">
                Foreword
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#26364A] leading-tight">
                If memories were chapters, you would be my favorite book.
              </h3>
              <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#26364A]/72">
                Click any photograph to open it in full view and read the note tucked beneath it. Every single frame here was chosen because it reminds me how lucky I am to call you my brother.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Chapter One — Photos 02, 03, 04 (polaroid + scrapbook + polaroid) */}
        <div className="mb-24 sm:mb-32">
          <ChapterHeading
            label="Chapter One"
            title="Beginnings, Style & Focus"
            description="From wide-eyed childhood throwbacks to timeless style and creative passion."
          />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="md:col-span-4 md:mt-6">
              <MemoryFrame memory={m2} onOpen={setSelected} index={1} />
            </div>
            <div className="md:col-span-4">
              <MemoryFrame memory={m3} onOpen={setSelected} index={2} />
            </div>
            <div className="md:col-span-4 md:mt-10">
              <MemoryFrame memory={m4} onOpen={setSelected} index={3} />
            </div>
          </div>
        </div>

        {/* Chapter Two — Photo 05 (Cinematic full-width) + Photos 06, 07, 08 */}
        <div className="mb-24 sm:mb-32">
          <ChapterHeading
            label="Chapter Two"
            title="City Nights & Calm Strength"
            description="Bright lights, quiet composure, easygoing greenery, and effortless craft."
          />
          <div className="mx-auto max-w-4xl mb-16 sm:mb-20">
            <MemoryFrame memory={m5} onOpen={setSelected} index={4} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="md:col-span-4">
              <MemoryFrame memory={m6} onOpen={setSelected} index={5} />
            </div>
            <div className="md:col-span-4 md:mt-10">
              <MemoryFrame memory={m7} onOpen={setSelected} index={6} />
            </div>
            <div className="md:col-span-4">
              <MemoryFrame memory={m8} onOpen={setSelected} index={7} />
            </div>
          </div>
        </div>

        {/* Chapter Three — Photo 09 + Photo 10 (Cinematic) + Photos 11, 12 */}
        <div className="mb-24 sm:mb-28">
          <ChapterHeading
            label="Chapter Three"
            title="Warmth, Waves & Golden Light"
            description="The softest heart, fearless energy, timeless nostalgia, and sunset radiance."
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16 sm:mb-20">
            <div className="lg:col-span-5">
              <MemoryFrame memory={m9} onOpen={setSelected} index={8} />
            </div>
            <div className="lg:col-span-7">
              <MemoryFrame memory={m10} onOpen={setSelected} index={9} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-start mx-auto max-w-5xl">
            <div className="md:col-span-6">
              <MemoryFrame memory={m11} onOpen={setSelected} index={10} />
            </div>
            <div className="md:col-span-6 md:mt-14">
              <MemoryFrame memory={m12} onOpen={setSelected} index={11} />
            </div>
          </div>
        </div>

        {/* Closing Memory — Photo 13 */}
        <div className="mx-auto max-w-4xl">
          <ChapterHeading
            label="Forever Frame"
            title="Here's to Always Smiling"
          />
          <MemoryFrame memory={m13} onOpen={setSelected} index={12} />
        </div>
      </div>

      {/* Full-screen accessible Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="memory-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Memory ${selected.number}: ${selected.title}`}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#16202C]/92 p-4 sm:p-8 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photograph viewer"
              className="absolute top-4 right-4 sm:top-7 sm:right-7 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#D8C3A5]/40 bg-[#1B2736]/80 text-[#F5EFE5] transition-colors hover:bg-[#B69A65] hover:text-[#1B2736] cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>

            {/* Previous button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous memory"
              className="hidden sm:flex absolute left-5 lg:left-8 top-1/2 -translate-y-1/2 z-20 h-12 w-12 items-center justify-center rounded-full border border-[#D8C3A5]/35 bg-[#1B2736]/75 text-[#F5EFE5] transition-colors hover:bg-[#D8C3A5] hover:text-[#1B2736] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
            </button>

            {/* Next button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next memory"
              className="hidden sm:flex absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-20 h-12 w-12 items-center justify-center rounded-full border border-[#D8C3A5]/35 bg-[#1B2736]/75 text-[#F5EFE5] transition-colors hover:bg-[#D8C3A5] hover:text-[#1B2736] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
            </button>

            {/* Lightbox Card */}
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#FFFFFF] p-2 sm:p-4 shadow-2xl">
                <img
                  src={selected.src}
                  alt={selected.title}
                  className="block max-h-[54vh] sm:max-h-[68vh] w-auto max-w-[88vw] object-contain mx-auto"
                />
              </div>

              <div className="mt-4 sm:mt-5 max-w-xl text-center px-2">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#D8C3A5]">
                  Memory {selectedIndex + 1} of {MEMORIES.length} · {selected.chapter}
                </p>
                <h3 className="mt-1 font-serif text-xl sm:text-3xl font-light text-[#F5EFE5] text-balance">
                  {selected.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#F5EFE5]/80">
                  {selected.caption}
                </p>

                {/* Mobile prev/next controls */}
                <div className="mt-4 flex sm:hidden items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#D8C3A5]/45 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#F5EFE5]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#D8C3A5]/45 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#F5EFE5]"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
