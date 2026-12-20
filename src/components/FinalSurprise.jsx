import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cake, RotateCcw, Heart } from 'lucide-react';
import { FINAL_PHOTO, SITE_CONFIG } from '../data/memories';

const CELEBRATION_COLORS = [
  '#F5EFE5',
  '#D8C3A5',
  '#B69A65',
  '#8B5E5E',
  '#E8D7BE',
  '#C7A39E',
];

function BirthdayCakeSVG({ lit }) {
  const candles = [
    { x: 108, y: 68, h: 36 },
    { x: 140, y: 60, h: 44 },
    { x: 172, y: 68, h: 36 },
  ];

  return (
    <svg
      viewBox="0 0 280 230"
      className="mx-auto w-full max-w-[270px] sm:max-w-[300px] drop-shadow-[0_24px_38px_rgba(0,0,0,0.35)]"
      role="img"
      aria-label={lit ? 'Birthday cake with lit candles' : 'Birthday cake with candles blown out'}
    >
      {/* Subtle warm radial ambient light when candles are lit */}
      <AnimatePresence>
        {lit && (
          <motion.ellipse
            key="cake-glow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.32 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            cx="140"
            cy="58"
            rx="92"
            ry="44"
            fill="url(#warmGlow)"
          />
        )}
      </AnimatePresence>

      <defs>
        <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E6C98F" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#26364A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="goldStand" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9C8253" />
          <stop offset="50%" stopColor="#D8C3A5" />
          <stop offset="100%" stopColor="#9C8253" />
        </linearGradient>
        <linearGradient id="cakeCream" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F0E6D6" />
        </linearGradient>
        <linearGradient id="cakeTierBottom" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#EFE3D2" />
          <stop offset="100%" stopColor="#D8C3A5" />
        </linearGradient>
      </defs>

      {/* Cake Stand */}
      <ellipse cx="140" cy="196" rx="106" ry="12" fill="url(#goldStand)" />
      <rect x="128" y="198" width="24" height="16" rx="2" fill="url(#goldStand)" />
      <ellipse cx="140" cy="215" rx="46" ry="7" fill="url(#goldStand)" />

      {/* Bottom Tier */}
      <rect x="52" y="142" width="176" height="52" rx="8" fill="url(#cakeTierBottom)" />
      {/* Muted rose ribbon */}
      <rect x="52" y="176" width="176" height="10" fill="#8B5E5E" opacity="0.88" />
      {/* Delicate pearl dots */}
      {[68, 86, 104, 122, 140, 158, 176, 194, 212].map((cx) => (
        <circle key={cx} cx={cx} cy="192" r="3" fill="#F5EFE5" />
      ))}
      {/* Subtle frosting drips on bottom tier */}
      <path
        d="M52 142 Q64 162 76 146 Q88 164 102 148 Q116 164 132 146 Q146 166 162 148 Q178 162 192 146 Q208 162 228 144 L228 140 L52 140 Z"
        fill="#FFFFFF"
      />

      {/* Top Tier */}
      <rect x="78" y="98" width="124" height="44" rx="7" fill="url(#cakeCream)" />
      {/* Soft gold trim */}
      <rect x="78" y="132" width="124" height="5" fill="#B69A65" opacity="0.72" />
      {/* Frosting scallops */}
      <path
        d="M78 100 Q88 118 98 102 Q109 120 120 102 Q130 116 140 102 Q151 118 162 102 Q173 118 184 102 Q194 116 202 100 L202 96 L78 96 Z"
        fill="#FFFFFF"
      />
      {/* Delicate muted rose floral berries */}
      <circle cx="140" cy="96" r="4.2" fill="#8B5E5E" />
      <circle cx="131" cy="98" r="3" fill="#B69A65" opacity="0.85" />
      <circle cx="149" cy="98" r="3" fill="#B69A65" opacity="0.85" />

      {/* Candles */}
      {candles.map((c, idx) => (
        <g key={idx}>
          {/* Candle stick */}
          <rect
            x={c.x - 4.5}
            y={c.y}
            width="9"
            height={c.h}
            rx="2"
            fill={idx === 1 ? '#D8C3A5' : '#F5EFE5'}
            stroke="#B69A65"
            strokeWidth="0.6"
          />
          {/* Subtle diagonal stripe */}
          <line
            x1={c.x - 4}
            y1={c.y + 10}
            x2={c.x + 4}
            y2={c.y + 18}
            stroke="#B69A65"
            strokeWidth="1.2"
            opacity="0.45"
          />
          <line
            x1={c.x - 4}
            y1={c.y + 22}
            x2={c.x + 4}
            y2={c.y + 30}
            stroke="#B69A65"
            strokeWidth="1.2"
            opacity="0.45"
          />
          {/* Wick */}
          <line
            x1={c.x}
            y1={c.y}
            x2={c.x}
            y2={c.y - 7}
            stroke="#3C322A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Lit flame */}
          {lit ? (
            <motion.g
              style={{
                transformBox: 'fill-box',
                transformOrigin: '50% 100%',
              }}
              animate={{
                scaleY: [1, 1.1, 0.93, 1.05, 1],
                scaleX: [1, 0.94, 1.04, 0.97, 1],
                rotate: [-1.5, 2, -2, 1, -1.5],
              }}
              transition={{
                duration: 1.9 + idx * 0.25,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <path
                d={`M${c.x} ${c.y - 26} Q${c.x + 9} ${c.y - 12} ${c.x} ${c.y - 6} Q${c.x - 9} ${c.y - 12} ${c.x} ${c.y - 26} Z`}
                fill="#E3B35C"
              />
              <path
                d={`M${c.x} ${c.y - 19} Q${c.x + 4.5} ${c.y - 11} ${c.x} ${c.y - 7} Q${c.x - 4.5} ${c.y - 11} ${c.x} ${c.y - 19} Z`}
                fill="#FFF4D6"
              />
            </motion.g>
          ) : (
            /* Gentle rising smoke wisp after blowing out */
            <motion.path
              initial={{ opacity: 0, y: 0, pathLength: 0 }}
              animate={{ opacity: [0, 0.55, 0], y: -26, pathLength: 1 }}
              transition={{ duration: 1.9, delay: idx * 0.14, ease: 'easeOut' }}
              d={`M${c.x} ${c.y - 8} Q${c.x - 7} ${c.y - 18} ${c.x + 4} ${c.y - 28} T${c.x - 2} ${c.y - 44}`}
              fill="none"
              stroke="#D8C3A5"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

export default function FinalSurprise() {
  const [wished, setWished] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  // Deterministic confetti + gentle flower petals
  const celebrationPieces = useMemo(
    () =>
      Array.from({ length: 56 }, (_, i) => {
        const isPetal = i % 3 === 0;
        return {
          id: i,
          left: `${(i * 19.7 + 4) % 96}%`,
          color: CELEBRATION_COLORS[i % CELEBRATION_COLORS.length],
          width: isPetal ? 12 + (i % 4) * 3 : 6 + (i % 3) * 3,
          height: isPetal ? 8 + (i % 3) * 2 : 10 + (i % 4) * 3,
          isPetal,
          xDrift: ((i % 7) - 3) * 32,
          rotateEnd: (i % 2 === 0 ? 1 : -1) * (240 + (i % 5) * 90),
          delay: (i % 10) * 0.11,
          duration: 3.4 + (i % 5) * 0.55,
        };
      }),
    []
  );

  const handleMakeWish = () => {
    setWished(true);
    setBurstKey((k) => k + 1);
  };

  const handleRelight = () => {
    setWished(false);
  };

  return (
    <section
      id="surprise"
      className="relative overflow-hidden bg-gradient-to-b from-[#26364A] via-[#202E40] to-[#192432] py-24 sm:py-32 px-6 sm:px-10 lg:px-16 text-[#F5EFE5]"
    >
      {/* Subtle top warm radial illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 48% at 50% 24%, rgba(182, 154, 101, 0.14), transparent 72%)',
        }}
      />

      {/* Confetti & flower petals celebration overlay */}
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
                initial={{
                  y: -40,
                  x: 0,
                  rotate: 0,
                  opacity: 0,
                }}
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

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#D8C3A5]/85 mb-4">
            The Final Surprise
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-[#F5EFE5]">
            {wished ? 'Your Wish Is On Its Way' : 'Close Your Eyes & Make a Wish'}
          </h2>
          <p className="mt-4 font-serif italic text-xl text-[#D8C3A5]/85">
            {wished
              ? 'May every dream you carry find its way to you.'
              : 'Blow out the candles when you are ready.'}
          </p>
        </motion.header>

        {/* Animated Cake */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12"
        >
          <BirthdayCakeSVG lit={!wished} />
        </motion.div>

        {/* Interactive Button */}
        <div className="mt-9 flex flex-col items-center justify-center gap-4">
          {!wished ? (
            <motion.button
              type="button"
              onClick={handleMakeWish}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 border border-[#B69A65] bg-[#F5EFE5] px-9 py-4 text-xs sm:text-[13px] font-medium uppercase tracking-[0.24em] text-[#26364A] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:bg-[#D8C3A5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5] cursor-pointer"
            >
              <span>MAKE A WISH</span>
              <Cake className="h-4 w-4 text-[#8B5E5E]" strokeWidth={1.7} />
            </motion.button>
          ) : (
            <button
              type="button"
              onClick={handleRelight}
              className="inline-flex items-center gap-2 border border-[#D8C3A5]/45 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[#D8C3A5] transition-colors hover:bg-[#F5EFE5]/10 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.7} />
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
              transition={{ duration: 1.0, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-14 sm:mt-16"
            >
              <div className="mx-auto max-w-2xl border border-[#B69A65]/40 bg-[#1B2736]/65 px-7 py-10 sm:px-12 sm:py-12 backdrop-blur-xs">
                <p className="font-serif text-xl sm:text-2xl md:text-[1.75rem] font-light leading-[1.6] tracking-[0.04em] uppercase text-[#F5EFE5]">
                  No matter how much life changes,
                  <br />
                  you&apos;ll always be my brother,
                  <br />
                  my memories, and my forever family.
                </p>

                <div className="mx-auto my-7 h-px w-16 bg-[#B69A65]/75" />

                <p className="inline-flex items-center gap-2.5 font-serif italic text-3xl sm:text-4xl text-[#D8C3A5]">
                  <span>Happy Birthday!</span>
                  <Heart
                    className="h-6 w-6 text-[#8B5E5E]"
                    fill="#8B5E5E"
                    strokeWidth={1.5}
                  />
                </p>
              </div>

              {/* Final Photograph */}
              <motion.figure
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.05, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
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

        {/* Refined Footer */}
        <footer className="mt-24 border-t border-[#D8C3A5]/20 pt-8 text-center">
          <p className="font-serif italic text-lg text-[#D8C3A5]/80">
            Made with love for {SITE_CONFIG.brotherName}
          </p>
          <p className="mt-2 text-[11px] uppercase tracking-[0.26em] text-[#F5EFE5]/45">
            A Digital Keepsake · Forever Family
          </p>
        </footer>
      </div>
    </section>
  );
}
