import { motion, AnimatePresence } from 'framer-motion';

export default function BirthdayCake({
  lit,
  cutting = false,
  cut = false,
  size = 'md',
  darkSurface = true,
}) {
  const candles = [
    { x: 112, y: 74, h: 36, stripe: '#B69A65' },
    { x: 146, y: 65, h: 45, stripe: '#8B5E5E' },
    { x: 180, y: 74, h: 36, stripe: '#B69A65' },
  ];

  const widthClass =
    size === 'lg'
      ? 'max-w-[270px] sm:max-w-[320px]'
      : 'max-w-[245px] sm:max-w-[285px]';

  const glowStop = darkSurface ? '#26364A' : '#F5EFE5';

  return (
    <svg
      viewBox="0 0 292 246"
      className={`mx-auto block w-full ${widthClass} ${
        darkSurface
          ? 'drop-shadow-[0_24px_42px_rgba(0,0,0,0.42)]'
          : 'drop-shadow-[0_22px_36px_rgba(38,54,74,0.20)]'
      }`}
      role="img"
      aria-label={
        lit
          ? 'Layered birthday cake with three flickering lit candles'
          : 'Layered birthday cake with candles blown out'
      }
    >
      <defs>
        <radialGradient id={`cakeGlow-${size}-${darkSurface}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E8CB92" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#D8C3A5" stopOpacity="0.22" />
          <stop offset="100%" stopColor={glowStop} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`standGrad-${size}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8F764A" />
          <stop offset="32%" stopColor="#D8C3A5" />
          <stop offset="68%" stopColor="#B69A65" />
          <stop offset="100%" stopColor="#8F764A" />
        </linearGradient>
        <linearGradient id={`tierBottom-${size}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#DFCCB2" />
          <stop offset="28%" stopColor="#F4EBDD" />
          <stop offset="72%" stopColor="#EFE2CF" />
          <stop offset="100%" stopColor="#D5BFA1" />
        </linearGradient>
        <linearGradient id={`tierTop-${size}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ECE1D0" />
          <stop offset="30%" stopColor="#FFFFFF" />
          <stop offset="76%" stopColor="#F8F2E8" />
          <stop offset="100%" stopColor="#E5D5BE" />
        </linearGradient>
        <linearGradient id={`icingTop-${size}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F2E9DB" />
        </linearGradient>
      </defs>

      {/* Soft ambient warm candlelight halo */}
      <AnimatePresence>
        {lit && (
          <motion.ellipse
            key="ambient-glow"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.34, 0.44, 0.36] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            cx="146"
            cy="56"
            rx="102"
            ry="48"
            fill={`url(#cakeGlow-${size}-${darkSurface})`}
          />
        )}
      </AnimatePresence>

      {/* Ground shadow beneath cake stand */}
      <ellipse
        cx="146"
        cy="232"
        rx="68"
        ry="7"
        fill={darkSurface ? 'rgba(0,0,0,0.34)' : 'rgba(38,54,74,0.14)'}
      />

      {/* Brass/Champagne Gold Pedestal Stand */}
      <path
        d="M132 208 L128 225 L164 225 L160 208 Z"
        fill={`url(#standGrad-${size})`}
      />
      <ellipse cx="146" cy="226" rx="50" ry="7.5" fill={`url(#standGrad-${size})`} />
      <ellipse cx="146" cy="204" rx="112" ry="13" fill={`url(#standGrad-${size})`} />
      <ellipse cx="146" cy="202" rx="108" ry="10.5" fill="#F2E6D3" opacity="0.55" />

      {/* Bottom Tier */}
      <rect x="56" y="148" width="180" height="55" rx="9" fill={`url(#tierBottom-${size})`} />
      {/* Subtle tier seam shading */}
      <ellipse cx="146" cy="148" rx="90" ry="9" fill="#E8DAC5" />
      {/* Muted Rose satin ribbon */}
      <rect x="56" y="182" width="180" height="11" fill="#8B5E5E" opacity="0.9" />
      <line x1="56" y1="183.5" x2="236" y2="183.5" stroke="#B69A65" strokeWidth="0.9" opacity="0.55" />
      <line x1="56" y1="191.5" x2="236" y2="191.5" stroke="#6B4444" strokeWidth="0.9" opacity="0.45" />
      {/* Buttercream pearls along base */}
      {[68, 86, 104, 122, 140, 158, 176, 194, 212, 224].map((cx) => (
        <circle key={cx} cx={cx} cy="200" r="3.4" fill="#FCF9F3" stroke="#D8C3A5" strokeWidth="0.5" />
      ))}
      {/* Realistic scalloped icing drips on bottom tier */}
      <path
        d="M56 149 Q66 171 78 154 Q90 176 104 155 Q118 171 132 154 Q146 178 160 154 Q174 173 188 155 Q204 175 218 155 Q228 169 236 151 L236 146 L56 146 Z"
        fill={`url(#icingTop-${size})`}
      />

      {/* Top Tier */}
      <rect x="84" y="106" width="124" height="44" rx="7" fill={`url(#tierTop-${size})`} />
      {/* Top surface ellipse */}
      <ellipse cx="146" cy="106" rx="62" ry="8" fill="#FFFFFF" />
      {/* Fine soft-gold band */}
      <rect x="84" y="139" width="124" height="5" fill="#B69A65" opacity="0.72" />
      {/* Subtle frosting drips on top tier */}
      <path
        d="M84 107 Q94 126 105 111 Q117 129 128 110 Q140 124 151 111 Q163 128 175 111 Q186 125 196 110 Q204 120 208 107 L208 104 L84 104 Z"
        fill="#FFFFFF"
      />

      {/* Delicate sugar rose & gold dragee accents */}
      <circle cx="146" cy="105" r="4.5" fill="#8B5E5E" />
      <circle cx="136" cy="107" r="2.8" fill="#B69A65" />
      <circle cx="156" cy="107" r="2.8" fill="#B69A65" />
      <circle cx="96" cy="107" r="2.3" fill="#D8C3A5" />
      <circle cx="196" cy="107" r="2.3" fill="#D8C3A5" />

      {/* Three Striped Candles */}
      {candles.map((c, idx) => (
        <g key={idx}>
          {/* Candle wax base collar */}
          <ellipse cx={c.x} cy={c.y + c.h} rx="6" ry="2.2" fill="#E8DCC8" />
          {/* Candle body */}
          <rect
            x={c.x - 4.5}
            y={c.y}
            width="9"
            height={c.h}
            rx="2"
            fill={idx === 1 ? '#FBF7F0' : '#F5EFE5'}
            stroke="#B69A65"
            strokeWidth="0.6"
          />
          {/* Subtle diagonal stripes */}
          <line x1={c.x - 4} y1={c.y + 8} x2={c.x + 4} y2={c.y + 16} stroke={c.stripe} strokeWidth="1.4" opacity="0.55" />
          <line x1={c.x - 4} y1={c.y + 18} x2={c.x + 4} y2={c.y + 26} stroke={c.stripe} strokeWidth="1.4" opacity="0.55" />
          <line x1={c.x - 4} y1={c.y + 28} x2={c.x + 4} y2={c.y + 34} stroke={c.stripe} strokeWidth="1.4" opacity="0.4" />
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

          {/* Flame vs rising smoke */}
          {lit ? (
            <motion.g
              style={{
                transformBox: 'fill-box',
                transformOrigin: '50% 100%',
              }}
              animate={{
                scaleY: [1, 1.11, 0.92, 1.06, 1],
                scaleX: [1, 0.93, 1.05, 0.96, 1],
                rotate: [-1.8, 2.2, -2, 1.4, -1.8],
              }}
              transition={{
                duration: 1.85 + idx * 0.22,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {/* Soft outer halo */}
              <path
                d={`M${c.x} ${c.y - 29} Q${c.x + 11} ${c.y - 13} ${c.x} ${c.y - 5} Q${c.x - 11} ${c.y - 13} ${c.x} ${c.y - 29} Z`}
                fill="#E8C27A"
                opacity="0.32"
              />
              {/* Main golden flame */}
              <path
                d={`M${c.x} ${c.y - 26} Q${c.x + 8.5} ${c.y - 12} ${c.x} ${c.y - 6} Q${c.x - 8.5} ${c.y - 12} ${c.x} ${c.y - 26} Z`}
                fill="#E3B35C"
              />
              {/* Warm bright core */}
              <path
                d={`M${c.x} ${c.y - 18} Q${c.x + 4.2} ${c.y - 10.5} ${c.x} ${c.y - 7} Q${c.x - 4.2} ${c.y - 10.5} ${c.x} ${c.y - 18} Z`}
                fill="#FFF5DC"
              />
            </motion.g>
          ) : (
            <>
              <motion.path
                initial={{ opacity: 0, y: 0, pathLength: 0 }}
                animate={{ opacity: [0, 0.65, 0], y: -28, pathLength: 1 }}
                transition={{ duration: 2.1, delay: idx * 0.14, ease: 'easeOut' }}
                d={`M${c.x} ${c.y - 8} Q${c.x - 8} ${c.y - 19} ${c.x + 5} ${c.y - 31} T${c.x - 3} ${c.y - 48}`}
                fill="none"
                stroke={darkSurface ? '#D8C3A5' : '#8B7B6B'}
                strokeWidth="2"
                strokeLinecap="round"
              />
              <motion.path
                initial={{ opacity: 0, y: -4, pathLength: 0 }}
                animate={{ opacity: [0, 0.42, 0], y: -36, pathLength: 1 }}
                transition={{ duration: 2.6, delay: 0.28 + idx * 0.12, ease: 'easeOut' }}
                d={`M${c.x} ${c.y - 10} Q${c.x + 9} ${c.y - 22} ${c.x - 4} ${c.y - 35} T${c.x + 3} ${c.y - 54}`}
                fill="none"
                stroke={darkSurface ? '#F5EFE5' : '#A99988'}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </>
          )}
        </g>
      ))}

      {/* Subtle vertical slice line revealed once cake is cut */}
      <AnimatePresence>
        {cut && (
          <motion.line
            key="cake-slice"
            x1="146"
            y1="100"
            x2="146"
            y2="204"
            stroke="#5D4432"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.72 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>

      {/* Elegant champagne-gold cake knife animation during cut */}
      <AnimatePresence>
        {cutting && (
          <motion.g
            key="cake-knife"
            initial={{ y: -42, x: 26, rotate: -14, opacity: 0 }}
            animate={{ y: 44, x: 0, rotate: 0, opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '146px 100px' }}
          >
            {/* Blade */}
            <path
              d="M144 58 L149 58 L147.5 140 Q146 146 144.5 140 Z"
              fill="#F5EFE5"
              stroke="#B69A65"
              strokeWidth="0.9"
            />
            {/* Handle */}
            <rect
              x="143"
              y="26"
              width="7"
              height="33"
              rx="3"
              fill="#8B5E5E"
              stroke="#B69A65"
              strokeWidth="0.8"
            />
            <circle cx="146.5" cy="30" r="1.4" fill="#D8C3A5" />
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  );
}
