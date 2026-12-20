import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/memories';

const BALLOON_PALETTE = [
  { fill: '#D8C3A5', highlight: '#F3E8D8', side: 'left', pos: '4%', delay: 0.1, dur: 6.2 },
  { fill: '#8B5E5E', highlight: '#BA8B8B', side: 'left', pos: '11%', delay: 0.45, dur: 7.1 },
  { fill: '#B69A65', highlight: '#E0C999', side: 'right', pos: '4%', delay: 0.25, dur: 6.6 },
  { fill: '#F5EFE5', highlight: '#FFFFFF', side: 'right', pos: '11%', delay: 0.6, dur: 7.4 },
];

export default function DarkRoomStage({ onLightsComplete }) {
  const [lightsOn, setLightsOn] = useState(false);

  const fairyLights = useMemo(
    () =>
      Array.from({ length: 13 }, (_, i) => ({
        id: i,
        left: `${6 + i * 7.3}%`,
        dip: Math.sin((i / 12) * Math.PI) * 32,
        delay: (i % 4) * 0.25,
      })),
    []
  );

  return (
    <motion.section
      key="stage-darkroom"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7 } }}
      className="relative h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden px-6 py-12 transition-colors duration-[1400ms]"
      style={{
        backgroundColor: lightsOn ? '#F5EFE5' : '#0E141C',
        color: lightsOn ? '#26364A' : '#F5EFE5',
      }}
      aria-label="Dark room lights on interaction"
    >
      {/* Expanding golden ambient light beam when lights turn on */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.2 }}
        animate={
          lightsOn
            ? { opacity: 1, scale: 2.2 }
            : { opacity: 0, scale: 0.2 }
        }
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 origin-top"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 15%, rgba(232, 203, 146, 0.38), rgba(245, 239, 229, 0.16) 50%, transparent 78%)',
        }}
      />

      {/* Decorative Fairy String Lights across the top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-28 z-10 overflow-hidden"
      >
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-full h-24">
          <path
            d="M0 16 Q500 84 1000 16"
            fill="none"
            stroke={lightsOn ? '#B69A65' : '#2E3A48'}
            strokeWidth="1.8"
          />
        </svg>
        {fairyLights.map((bulb) => (
          <motion.span
            key={bulb.id}
            style={{
              left: bulb.left,
              top: `${14 + bulb.dip}px`,
            }}
            animate={
              lightsOn
                ? {
                    opacity: [0.8, 1, 0.85],
                    scale: [1, 1.12, 1],
                    backgroundColor: '#F6DFB0',
                    boxShadow: '0 0 16px 4px rgba(182, 154, 101, 0.55)',
                  }
                : {
                    opacity: 0.22,
                    scale: 0.9,
                    backgroundColor: '#3A4654',
                    boxShadow: 'none',
                  }
            }
            transition={
              lightsOn
                ? { duration: 2.4, delay: bulb.delay, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.4 }
            }
            className="absolute h-3.5 w-3.5 -translate-x-1/2 rounded-full border border-[#B69A65]/40"
          />
        ))}
      </div>

      {/* Balloons floating cleanly along OUTER edges only (never behind text!) */}
      <AnimatePresence>
        {lightsOn &&
          BALLOON_PALETTE.map((b, idx) => (
            <motion.div
              key={idx}
              aria-hidden="true"
              initial={{ y: 260, opacity: 0 }}
              animate={{ y: [0, -14, 0], opacity: 0.92 }}
              transition={{
                y: { duration: b.dur, repeat: Infinity, ease: 'easeInOut', delay: b.delay },
                opacity: { duration: 1.1, delay: b.delay },
              }}
              style={{ [b.side]: b.pos }}
              className="pointer-events-none hidden sm:flex absolute bottom-16 z-0 flex-col items-center"
            >
              <div
                className="relative h-24 w-[76px] rounded-[50%_50%_48%_48%/54%_54%_46%_46%] border border-[#26364A]/10 shadow-md"
                style={{ backgroundColor: b.fill }}
              >
                <span
                  className="absolute top-4 left-4 h-7 w-3 rounded-full opacity-55 rotate-12"
                  style={{ backgroundColor: b.highlight }}
                />
              </div>
              <span className="h-2 w-2.5 -mt-0.5 rotate-45" style={{ backgroundColor: b.fill }} />
              <span className="h-28 w-px bg-[#B69A65]/65" />
            </motion.div>
          ))}
      </AnimatePresence>

      {/* Center prompt & switch */}
      <div className="relative z-20 mx-auto max-w-xl text-center">
        <AnimatePresence mode="wait">
          {!lightsOn ? (
            <motion.div
              key="room-dark"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.65 }}
              className="flex flex-col items-center"
            >
              <p className="text-[11px] uppercase tracking-[0.34em] text-[#D8C3A5]/65 mb-4">
                One Last Switch
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-light italic text-[#F5EFE5]">
                It&apos;s a little dark in here...
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-[#D8C3A5]/72 max-w-sm">
                Tap the switch below to brighten the room and start the celebration.
              </p>

              <motion.button
                type="button"
                onClick={() => setLightsOn(true)}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="mt-10 inline-flex min-h-[54px] items-center gap-3 border border-[#B69A65] bg-[#F5EFE5] px-9 py-4 text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#26364A] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6)] transition-colors hover:bg-[#D8C3A5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5] cursor-pointer"
              >
                <span>Turn On The Lights</span>
                <span aria-hidden="true">💡</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="room-lit"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <p className="text-[11px] uppercase tracking-[0.34em] text-[#8B5E5E] mb-4">
                Now That&apos;s Better
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-[#26364A] leading-tight">
                Let The Celebration Begin, {SITE_CONFIG.brotherName}!
              </h2>
              <p className="mt-4 max-w-md text-sm sm:text-[15px] leading-relaxed text-[#26364A]/75">
                The lights are warm, the memories are waiting, and every single page ahead is for you.
              </p>

              <motion.button
                type="button"
                onClick={onLightsComplete}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group mt-10 inline-flex min-h-[54px] items-center gap-3 bg-[#26364A] px-9 py-4 text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#F5EFE5] shadow-[0_18px_36px_-16px_rgba(38,54,74,0.5)] transition-colors hover:bg-[#1B2736] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69A65] cursor-pointer"
              >
                <span>Enter Celebration</span>
                <ArrowRight
                  className="h-4 w-4 text-[#D8C3A5] transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.8}
                />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
