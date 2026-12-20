import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { TIMELINE_ITEMS } from '../data/memories';

export default function Timeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="journey"
      className="paper-grain relative bg-[#F5EFE5] py-16 sm:py-28 lg:py-32 px-4 sm:px-10 lg:px-16 overflow-x-clip"
    >
      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Heading */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-14 sm:mb-24 max-w-3xl text-center px-2"
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#8B5E5E] mb-4">
            Our Journey
          </p>
          <h2 className="font-serif text-[2rem] sm:text-5xl md:text-[3.4rem] font-light leading-[1.14] text-[#26364A] text-balance">
            From Crazy Moments to Unforgettable Memories...
          </h2>
          <div className="mx-auto mt-6 sm:mt-7 h-px w-20 bg-[#B69A65]/75" />
        </motion.header>

        {/* Vertical Timeline with animated connecting line */}
        <div ref={containerRef} className="relative">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute left-3.5 md:left-1/2 top-2 bottom-2 w-px md:-translate-x-1/2 bg-[#D8C3A5]/80"
          />
          {/* Animated gold progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, transformOrigin: 'top' }}
            className="absolute left-3.5 md:left-1/2 top-2 bottom-2 w-[2px] md:-translate-x-1/2 bg-[#B69A65]"
          />

          <div className="space-y-14 sm:space-y-24">
            {TIMELINE_ITEMS.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-14 items-center pl-10 md:pl-0"
                >
                  {/* Milestone node on the line */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-3.5 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full border border-[#B69A65] bg-[#F5EFE5] shadow-sm"
                  >
                    <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#8B5E5E]" />
                  </motion.div>

                  {/* Photo column */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className={
                      isEven
                        ? 'md:pr-10 md:order-1'
                        : 'md:pl-10 md:order-2'
                    }
                  >
                    <figure className="relative mx-auto max-w-sm bg-white p-2.5 sm:p-3.5 shadow-[0_22px_50px_-28px_rgba(38,54,74,0.28)] border border-[#D8C3A5]/45">
                      <img
                        src={item.photo.src}
                        alt={item.title}
                        className="block w-full h-auto"
                        loading="lazy"
                      />
                    </figure>
                  </motion.div>

                  {/* Narrative column */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={
                      isEven
                        ? 'md:pl-10 md:order-2 text-left'
                        : 'md:pr-10 md:order-1 md:text-right text-left'
                    }
                  >
                    <div
                      className={`flex flex-wrap items-center gap-2 sm:gap-2.5 mb-3 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#8B5E5E] ${
                        isEven ? '' : 'md:flex-row-reverse md:justify-start'
                      }`}
                    >
                      <span className="border border-[#B69A65]/55 bg-[#FFFFFF]/70 px-3 py-1 text-[#26364A]">
                        {item.label}
                      </span>
                      <span className="font-serif italic normal-case tracking-normal text-sm text-[#B69A65]">
                        {item.mood}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#26364A]">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm sm:text-[15px] leading-relaxed text-[#26364A]/78 max-w-md ${
                        isEven ? '' : 'md:ml-auto'
                      }`}
                    >
                      {item.message}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
