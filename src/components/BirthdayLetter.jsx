import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { Feather } from 'lucide-react';
import { LETTER_PARAGRAPHS, SITE_CONFIG } from '../data/memories';

export default function BirthdayLetter() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.12 });

  const fullText = useMemo(() => LETTER_PARAGRAPHS.join('\n\n'), []);
  const [typedCount, setTypedCount] = useState(0);
  const [skipped, setSkipped] = useState(false);

  const isDone = skipped || typedCount >= fullText.length;

  useEffect(() => {
    if (!inView || skipped || typedCount >= fullText.length) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setSkipped(true);
      return;
    }

    const currentChar = fullText[typedCount];
    // Subtle natural writing cadence: tiny pause on newlines & punctuation
    const delay =
      currentChar === '\n'
        ? 95
        : currentChar === '.' || currentChar === '!'
          ? 70
          : currentChar === ','
            ? 45
            : 18;

    const timer = window.setTimeout(() => {
      setTypedCount((c) => {
        let next = Math.min(c + 2, fullText.length);
        // Avoid splitting emoji variation selector (\uFE0F)
        if (next < fullText.length && fullText.charCodeAt(next) === 0xfe0f) {
          next += 1;
        }
        return next;
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [inView, skipped, typedCount, fullText]);

  const visibleText = skipped ? fullText : fullText.slice(0, typedCount);
  const paragraphs = visibleText.split('\n\n');

  return (
    <section
      ref={sectionRef}
      id="letter"
      className="relative bg-[#FFFFFF] py-16 sm:py-28 lg:py-32 px-4 sm:px-10 lg:px-16 overflow-x-clip"
    >
      {/* Subtle decorative warm wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(245, 239, 229, 0.85), transparent 76%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 sm:mb-16 text-center"
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#8B5E5E] mb-4">
            A Note Written For You
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-light leading-[1.15] text-[#26364A]">
            A Little Something From My Heart...
          </h2>
          <div className="mx-auto mt-6 h-px w-20 bg-[#B69A65]/75" />
        </motion.header>

        {/* Stationery Letter Sheet */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="letter-paper relative mx-auto max-w-[44rem] rounded-[2px] px-5 py-9 sm:px-14 sm:py-16"
        >
          {/* Decorative top corner stamp / wax seal accent */}
          <div className="mb-6 sm:mb-8 flex items-center justify-between border-b border-[#B69A65]/30 pb-4 sm:pb-5">
            <span className="font-serif italic text-lg text-[#8B5E5E]">
              Dear Brother,
            </span>
            <span
              aria-hidden="true"
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#8B5E5E] text-[#F5EFE5] shadow-[inset_0_2px_6px_rgba(255,255,255,0.2),0_6px_14px_-6px_rgba(139,94,94,0.6)]"
            >
              <Feather className="h-4 w-4" strokeWidth={1.6} />
            </span>
          </div>

          {/* Typed handwritten body */}
          <div className="min-h-[280px] sm:min-h-[360px] space-y-4 sm:space-y-5 font-hand text-[21px] sm:text-[27px] leading-[1.48] sm:leading-[1.52] text-[#26364A]">
            {paragraphs.map((para, i) => (
              <p key={i} className="m-0">
                {para}
                {!isDone && i === paragraphs.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-[1.05em] w-[2px] align-middle bg-[#8B5E5E] animate-pulse"
                  />
                )}
              </p>
            ))}
          </div>

          {/* Signature */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isDone ? 1 : 0 }}
            transition={{ duration: 0.7 }}
            className="mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#B69A65]/25 pt-6"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#26364A]/50">
                Always with love,
              </p>
              <p className="mt-1 font-hand text-3xl text-[#8B5E5E]">
                {SITE_CONFIG.senderName}
              </p>
            </div>
            <p className="font-serif italic text-sm text-[#B69A65]">
              Kept forever between these lines
            </p>
          </motion.div>

          {/* Polite skip typing button while animating */}
          {!isDone && inView && (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSkipped(true)}
                className="text-[11px] uppercase tracking-[0.22em] text-[#8B5E5E]/80 underline underline-offset-4 transition-colors hover:text-[#26364A] cursor-pointer"
              >
                Reveal full letter
              </button>
            </div>
          )}
        </motion.article>
      </div>
    </section>
  );
}
