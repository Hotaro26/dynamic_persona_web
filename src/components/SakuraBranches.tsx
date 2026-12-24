import React from 'react';
import { motion } from 'framer-motion';

export type SakuraFlavourId = 'pink' | 'lavender' | 'plum' | 'snow';
export type SakuraFlavourSetting = 'random' | SakuraFlavourId;

export const SAKURA_FLAVOUR_IDS: SakuraFlavourId[] = ['pink', 'lavender', 'plum', 'snow'];
export const SAKURA_FLAVOUR_CYCLE: SakuraFlavourSetting[] = ['random', ...SAKURA_FLAVOUR_IDS];

interface BranchTheme {
  wood: string;
  woodHighlight: string;
  petalInner: string;
  petalMid: string;
  petalOuter: string;
  center: string;
  stamen: string;
  pollen: string;
  bud: string;
  fallingPetal: string;
}

const BRANCH_THEMES: Record<SakuraFlavourId, BranchTheme> = {
  // Image 1: Classic Sakura (dark mahogany wood + blush pink petals)
  pink: {
    wood: '#4a1712',
    woodHighlight: '#732922',
    petalInner: '#ffe6ee',
    petalMid: '#f7a8c4',
    petalOuter: '#e06389',
    center: '#b03056',
    stamen: '#4a1728',
    pollen: '#ffd43b',
    bud: '#e66c90',
    fallingPetal: '#f7a8c4',
  },
  // Image 2: Lavender / Wisteria (earthy olive-brown wood + violet/purple clusters)
  lavender: {
    wood: '#4a3f31',
    woodHighlight: '#6b5c49',
    petalInner: '#e5dbff',
    petalMid: '#9775fa',
    petalOuter: '#5f3dc4',
    center: '#3b1d82',
    stamen: '#2b145e',
    pollen: '#f3d9fa',
    bud: '#7048e8',
    fallingPetal: '#9775fa',
  },
  // Image 3: Twilight Plum (deep indigo-plum wood + orchid-lilac blossoms)
  plum: {
    wood: '#2d084a',
    woodHighlight: '#50187d',
    petalInner: '#f8e1ff',
    petalMid: '#e599f7',
    petalOuter: '#ae3ec9',
    center: '#701a75',
    stamen: '#3b0764',
    pollen: '#ffe066',
    bud: '#cc5de8',
    fallingPetal: '#e599f7',
  },
  // Snow / White Plum (sumi ink wood + crisp pale-ice blossoms)
  snow: {
    wood: '#332d2b',
    woodHighlight: '#574e4b',
    petalInner: '#ffffff',
    petalMid: '#e9ecef',
    petalOuter: '#adb5bd',
    center: '#868e96',
    stamen: '#495057',
    pollen: '#ffe066',
    bud: '#dee2e6',
    fallingPetal: '#f1f3f5',
  },
};

interface BlossomProps {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  gradId: string;
  theme: BranchTheme;
}

const SakuraBlossom: React.FC<BlossomProps> = ({ x, y, scale = 1, rotate = 0, gradId, theme }) => {
  const angles = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {angles.map((deg) => (
        <path
          key={deg}
          d="M 0 0 C -3.5 -3.5, -5.5 -9.5, -1.6 -12.2 L 0 -10.4 L 1.6 -12.2 C 5.5 -9.5, 3.5 -3.5, 0 0 Z"
          fill={`url(#${gradId})`}
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="2.2" fill={theme.center} opacity="0.85" />
      {angles.map((deg) => (
        <g key={`st-${deg}`} transform={`rotate(${deg + 36})`}>
          <line x1="0" y1="0" x2="0" y2="-4.6" stroke={theme.stamen} strokeWidth="0.6" />
          <circle cx="0" cy="-4.9" r="0.7" fill={theme.pollen} />
        </g>
      ))}
    </g>
  );
};

const SakuraBud: React.FC<{ x: number; y: number; rotate?: number; scale?: number; theme: BranchTheme }> = ({
  x,
  y,
  rotate = 0,
  scale = 1,
  theme,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
    <path
      d="M 0 0 C -2.8 -1.5, -3.4 -5.8, 0 -7.8 C 3.4 -5.8, 2.8 -1.5, 0 0 Z"
      fill={theme.bud}
    />
    <path d="M -1.8 -0.4 Q 0 1.4, 1.8 -0.4" stroke={theme.wood} strokeWidth="1.1" fill="none" strokeLinecap="round" />
  </g>
);

const BranchSvg: React.FC<{ flipped?: boolean; flavour: SakuraFlavourId }> = ({ flipped = false, flavour }) => {
  const theme = BRANCH_THEMES[flavour];
  const gradId = `sakuraPetalGrad-${flavour}-${flipped ? 'r' : 'l'}`;
  const petals = [
    { x: 46, y: 36, delay: 0, dur: 6.2, drift: 28, flower: false },
    { x: 96, y: 102, delay: 1.1, dur: 7.4, drift: 36, flower: true },
    { x: 128, y: 30, delay: 2.3, dur: 6.8, drift: 22, flower: false },
    { x: 174, y: 82, delay: 0.6, dur: 7.8, drift: 42, flower: false },
    { x: 205, y: 62, delay: 3.1, dur: 6.5, drift: 26, flower: true },
    { x: 240, y: 120, delay: 1.9, dur: 7.1, drift: 34, flower: false },
    { x: 274, y: 92, delay: 4.2, dur: 7.6, drift: 30, flower: false },
    { x: 302, y: 64, delay: 2.8, dur: 6.9, drift: 24, flower: true },
    { x: 68, y: 138, delay: 5.0, dur: 7.3, drift: 32, flower: false },
  ];

  return (
    <motion.div
      animate={{ rotate: [0, 1.4, -0.6, 1.1, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        transformOrigin: 'top left',
        transform: flipped ? 'scaleX(-1)' : undefined,
        width: '100%',
        height: '100%',
      }}
    >
      <svg
        viewBox="0 0 340 220"
        fill="none"
        style={{
          width: '100%',
          height: 'auto',
          overflow: 'visible',
          transform: flipped ? 'scaleX(-1)' : undefined,
        }}
      >
        <defs>
          <radialGradient id={gradId} cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor={theme.petalInner} />
            <stop offset="60%" stopColor={theme.petalMid} />
            <stop offset="100%" stopColor={theme.petalOuter} />
          </radialGradient>
        </defs>

        <path
          d="M -8 18
             C 32 22, 58 46, 94 64
             C 128 81, 152 106, 194 114
             C 228 121, 256 106, 294 82
             C 310 72, 322 62, 334 50"
          stroke={theme.wood}
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <path
          d="M -8 18
             C 32 22, 58 46, 94 64
             C 128 81, 152 106, 194 114
             C 228 121, 256 106, 294 82"
          stroke={theme.woodHighlight}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Dense organic twigs */}
        <path d="M 48 38 C 72 24, 102 22, 134 26" stroke={theme.wood} strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 88 26 C 102 14, 118 10, 132 10" stroke={theme.wood} strokeWidth="2.0" strokeLinecap="round" />
        <path d="M 94 64 C 102 92, 92 122, 74 148" stroke={theme.wood} strokeWidth="3.4" strokeLinecap="round" />
        <path d="M 95 96 C 112 108, 126 116, 138 120" stroke={theme.wood} strokeWidth="2.0" strokeLinecap="round" />
        <path d="M 152 98 C 176 76, 202 58, 232 48" stroke={theme.wood} strokeWidth="3.0" strokeLinecap="round" />
        <path d="M 188 70 C 192 48, 202 32, 214 22" stroke={theme.wood} strokeWidth="2.0" strokeLinecap="round" />
        <path d="M 218 114 C 248 128, 278 136, 310 132" stroke={theme.wood} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 254 126 C 268 144, 282 154, 296 158" stroke={theme.wood} strokeWidth="1.9" strokeLinecap="round" />
        <path d="M 274 92 C 284 62, 286 38, 280 18" stroke={theme.wood} strokeWidth="2.2" strokeLinecap="round" />

        {/* Lush blossom clusters & buds */}
        <SakuraBlossom x={24} y={24} scale={0.9} rotate={-14} gradId={gradId} theme={theme} />
        <SakuraBlossom x={42} y={34} scale={1.08} rotate={12} gradId={gradId} theme={theme} />
        <SakuraBlossom x={68} y={28} scale={0.86} rotate={30} gradId={gradId} theme={theme} />
        <SakuraBlossom x={108} y={24} scale={0.92} rotate={34} gradId={gradId} theme={theme} />
        <SakuraBlossom x={122} y={14} scale={0.78} rotate={-22} gradId={gradId} theme={theme} />
        <SakuraBud x={138} y={26} rotate={75} scale={0.95} theme={theme} />

        <SakuraBlossom x={96} y={96} scale={0.98} rotate={-18} gradId={gradId} theme={theme} />
        <SakuraBlossom x={118} y={110} scale={0.82} rotate={14} gradId={gradId} theme={theme} />
        <SakuraBlossom x={84} y={122} scale={0.88} rotate={40} gradId={gradId} theme={theme} />
        <SakuraBlossom x={76} y={142} scale={0.82} rotate={24} gradId={gradId} theme={theme} />
        <SakuraBud x={140} y={121} rotate={95} scale={0.85} theme={theme} />
        <SakuraBud x={66} y={154} rotate={-140} scale={0.85} theme={theme} />

        <SakuraBlossom x={156} y={94} scale={0.9} rotate={-8} gradId={gradId} theme={theme} />
        <SakuraBlossom x={182} y={76} scale={1.12} rotate={8} gradId={gradId} theme={theme} />
        <SakuraBlossom x={198} y={44} scale={0.85} rotate={-28} gradId={gradId} theme={theme} />
        <SakuraBlossom x={212} y={56} scale={0.94} rotate={42} gradId={gradId} theme={theme} />
        <SakuraBud x={216} y={22} rotate={15} scale={0.85} theme={theme} />
        <SakuraBud x={235} y={46} rotate={55} scale={0.9} theme={theme} />

        <SakuraBlossom x={222} y={112} scale={0.92} rotate={18} gradId={gradId} theme={theme} />
        <SakuraBlossom x={242} y={122} scale={1.04} rotate={-25} gradId={gradId} theme={theme} />
        <SakuraBlossom x={274} y={128} scale={0.9} rotate={15} gradId={gradId} theme={theme} />
        <SakuraBlossom x={278} y={148} scale={0.78} rotate={-12} gradId={gradId} theme={theme} />
        <SakuraBud x={298} y={158} rotate={110} scale={0.82} theme={theme} />
        <SakuraBud x={312} y={132} rotate={85} scale={0.9} theme={theme} />

        <SakuraBlossom x={282} y={52} scale={0.94} rotate={-10} gradId={gradId} theme={theme} />
        <SakuraBlossom x={296} y={78} scale={0.98} rotate={20} gradId={gradId} theme={theme} />
        <SakuraBlossom x={314} y={64} scale={0.84} rotate={28} gradId={gradId} theme={theme} />
        <SakuraBud x={334} y={48} rotate={60} scale={0.88} theme={theme} />
        <SakuraBud x={280} y={16} rotate={-10} scale={0.85} theme={theme} />

        {/* Falling petals & whole blossoms */}
        {petals.map((p, idx) =>
          p.flower ? (
            <motion.g
              key={idx}
              initial={{ x: p.x, y: p.y, opacity: 0, rotate: 0 }}
              animate={{
                x: [p.x, p.x + p.drift * 0.5, p.x + p.drift],
                y: [p.y, p.y + 70, p.y + 155],
                opacity: [0, 0.9, 0],
                rotate: [0, 120, 260],
              }}
              transition={{
                duration: p.dur,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <SakuraBlossom x={0} y={0} scale={0.55} rotate={0} gradId={gradId} theme={theme} />
            </motion.g>
          ) : (
            <motion.path
              key={idx}
              d="M 0 0 C -2.5 -2, -3.5 -6, 0 -7.5 C 3.5 -6, 2.5 -2, 0 0 Z"
              fill={theme.fallingPetal}
              initial={{ x: p.x, y: p.y, opacity: 0, rotate: 0 }}
              animate={{
                x: [p.x, p.x + p.drift * 0.5, p.x + p.drift],
                y: [p.y, p.y + 65, p.y + 145],
                opacity: [0, 0.85, 0],
                rotate: [0, 140, 290],
              }}
              transition={{
                duration: p.dur,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )
        )}
      </svg>
    </motion.div>
  );
};

/**
 * Animated blossom branches anchored to both top corners, supporting 4 flavours.
 */
export const SakuraBranches: React.FC<{ flavour?: SakuraFlavourId }> = ({ flavour = 'pink' }) => {
  return (
    <>
      <div
        style={{
          position: 'fixed',
          top: '80px',
          left: 0,
          width: 'clamp(145px, 22vw, 320px)',
          pointerEvents: 'none',
          zIndex: 5,
        }}
        aria-hidden="true"
      >
        <BranchSvg flavour={flavour} />
      </div>

      <div
        style={{
          position: 'fixed',
          top: '80px',
          right: 0,
          width: 'clamp(145px, 22vw, 320px)',
          pointerEvents: 'none',
          zIndex: 5,
        }}
        aria-hidden="true"
      >
        <BranchSvg flipped flavour={flavour} />
      </div>
    </>
  );
};
