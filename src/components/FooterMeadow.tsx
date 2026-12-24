import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export type MeadowFlavourId = 'snow' | 'wildflower' | 'lavender' | 'golden' | 'moonlight';
export type MeadowFlavourSetting = 'random' | MeadowFlavourId;

export const MEADOW_FLAVOUR_IDS: MeadowFlavourId[] = ['snow', 'wildflower', 'lavender', 'golden', 'moonlight'];
export const MEADOW_FLAVOUR_CYCLE: MeadowFlavourSetting[] = ['random', ...MEADOW_FLAVOUR_IDS];

interface MeadowTheme {
  stem: string;
  leaf: string;
  leafAlt: string;
  flowerA: string;
  flowerB: string;
  flowerC: string;
  center: string;
  butterfly: string;
  isSnow?: boolean;
}

const MEADOW_THEMES: Record<MeadowFlavourId, MeadowTheme> = {
  snow: {
    stem: '#52626e',
    leaf: '#687a87',
    leafAlt: '#8fa3b0',
    flowerA: '#ffffff',
    flowerB: '#e7f5ff',
    flowerC: '#a5d8ff',
    center: '#dee2e6',
    butterfly: '#d0ebff',
    isSnow: true,
  },
  wildflower: {
    stem: '#5c7054',
    leaf: '#6c8262',
    leafAlt: '#8aa17e',
    flowerA: '#f4a4b8',
    flowerB: '#f8d3de',
    flowerC: '#c94f7c',
    center: '#ffd43b',
    butterfly: '#fcc2d7',
  },
  lavender: {
    stem: '#546350',
    leaf: '#697864',
    leafAlt: '#8c9985',
    flowerA: '#b197fc',
    flowerB: '#e5dbff',
    flowerC: '#7048e8',
    center: '#ffe066',
    butterfly: '#d0bfff',
  },
  golden: {
    stem: '#5f6b47',
    leaf: '#788558',
    leafAlt: '#9aa876',
    flowerA: '#ffd43b',
    flowerB: '#fff3bf',
    flowerC: '#f08c00',
    center: '#5c3a1e',
    butterfly: '#ffe066',
  },
  moonlight: {
    stem: '#495866',
    leaf: '#5f7080',
    leafAlt: '#8697a6',
    flowerA: '#e9ecef',
    flowerB: '#ffffff',
    flowerC: '#74c0fc',
    center: '#ced4da',
    butterfly: '#a5d8ff',
  },
};

const CosmosFlower: React.FC<{ x: number; y: number; r: number; color: string; center: string; rotate?: number }> = ({
  x,
  y,
  r,
  color,
  center,
  rotate = 0,
}) => {
  const petals = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      {petals.map((deg) => (
        <path
          key={deg}
          d={`M 0 0 C ${-r * 0.28} ${-r * 0.4}, ${-r * 0.34} ${-r * 0.95}, 0 ${-r} C ${r * 0.34} ${-r * 0.95}, ${r * 0.28} ${-r * 0.4}, 0 0 Z`}
          fill={color}
          opacity="0.92"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r={r * 0.22} fill={center} />
    </g>
  );
};

const LavenderSpike: React.FC<{ x: number; topY: number; bottomY: number; color: string; stem: string }> = ({
  x,
  topY,
  bottomY,
  color,
  stem,
}) => (
  <g>
    <path d={`M ${x} ${bottomY} Q ${x - 3} ${(topY + bottomY) * 0.5}, ${x} ${topY}`} stroke={stem} strokeWidth="1.3" fill="none" />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const fy = topY + i * 5.5;
      return (
        <g key={i}>
          <ellipse cx={x - 2.6} cy={fy} rx="2.4" ry="1.6" fill={color} transform={`rotate(-25 ${x - 2.6} ${fy})`} />
          <ellipse cx={x + 2.6} cy={fy + 1.5} rx="2.4" ry="1.6" fill={color} transform={`rotate(25 ${x + 2.6} ${fy + 1.5})`} />
        </g>
      );
    })}
  </g>
);

const MeadowTile: React.FC<{ theme: MeadowTheme; offsetX: number }> = ({ theme, offsetX }) => (
  <g transform={`translate(${offsetX}, 0)`}>
    <path d="M 38 96 Q 32 54, 42 22" stroke={theme.stem} strokeWidth="1.5" fill="none" />
    <path d="M 38 72 Q 24 62, 20 52 Q 30 56, 38 66 Z" fill={theme.leaf} />
    <path d="M 38 56 Q 52 46, 56 36 Q 46 40, 38 50 Z" fill={theme.leafAlt} />
    <CosmosFlower x={42} y={20} r={11} color={theme.flowerA} center={theme.center} rotate={12} />

    <path d="M 88 96 Q 94 64, 84 40" stroke={theme.stem} strokeWidth="1.4" fill="none" />
    <path d="M 89 76 Q 76 68, 72 58 Q 82 62, 89 70 Z" fill={theme.leafAlt} />
    <CosmosFlower x={84} y={38} r={8.5} color={theme.flowerB} center={theme.center} rotate={-18} />

    <LavenderSpike x={132} topY={26} bottomY={96} color={theme.flowerC} stem={theme.stem} />

    <path d="M 164 96 Q 158 68, 150 48" stroke={theme.leaf} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M 170 96 Q 176 64, 184 42" stroke={theme.leafAlt} strokeWidth="1.6" fill="none" strokeLinecap="round" />

    <path d="M 212 96 Q 206 58, 218 28" stroke={theme.stem} strokeWidth="1.5" fill="none" />
    <path d="M 211 66 Q 198 56, 194 46 Q 204 50, 211 60 Z" fill={theme.leaf} />
    <CosmosFlower x={218} y={26} r={12} color={theme.flowerB} center={theme.center} rotate={24} />

    <LavenderSpike x={262} topY={34} bottomY={96} color={theme.flowerA} stem={theme.stem} />

    <path d="M 304 96 Q 310 62, 298 32" stroke={theme.stem} strokeWidth="1.4" fill="none" />
    <path d="M 304 70 Q 318 60, 322 50 Q 312 54, 304 64 Z" fill={theme.leaf} />
    <CosmosFlower x={298} y={30} r={9.5} color={theme.flowerC} center={theme.center} rotate={-10} />

    <path d="M 15 96 Q 8 78, 4 68 Q 14 72, 18 96 Z" fill={theme.leafAlt} opacity="0.8" />
    <path d="M 112 96 Q 108 76, 102 64 Q 114 70, 116 96 Z" fill={theme.leaf} opacity="0.8" />
    <path d="M 240 96 Q 236 74, 244 60 Q 248 76, 244 96 Z" fill={theme.leafAlt} opacity="0.85" />
    <CosmosFlower x={62} y={76} r={6} color={theme.flowerC} center={theme.center} rotate={5} />
    <CosmosFlower x={188} y={72} r={6.5} color={theme.flowerA} center={theme.center} rotate={30} />
    <CosmosFlower x={328} y={74} r={6} color={theme.flowerB} center={theme.center} rotate={-22} />
  </g>
);

interface MeadowButterfly {
  id: number;
  x: number;
  y: number;
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  targetX: number;
  targetY: number;
  progress: number;
  duration: number;
  isFlying: boolean;
  restTimer: number;
  wingPhase: number;
  tilt: number;
  scale: number;
}

/**
 * Animated botanical wildflower meadow with butterflies fluttering across it
 * and optional falling snow / drifting petals.
 */
export const FooterMeadow: React.FC<{ flavour?: MeadowFlavourId }> = ({ flavour = 'snow' }) => {
  const theme = MEADOW_THEMES[flavour];
  const tiles = [0, 340, 680, 1020, 1360, 1700];
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);
  const [, setTick] = useState(0);

  const butterfliesRef = useRef<MeadowButterfly[]>(
    Array.from({ length: 4 }, (_, i) => ({
      id: i,
      x: 120 + i * 240,
      y: 35,
      startX: 120 + i * 240,
      startY: 35,
      ctrlX: 180 + i * 240,
      ctrlY: 12,
      targetX: 240 + i * 240,
      targetY: 32,
      progress: 0,
      duration: 2.0,
      isFlying: true,
      restTimer: 0,
      wingPhase: i * 1.5,
      tilt: 0,
      scale: 0.78 + (i % 3) * 0.12,
    }))
  );

  useEffect(() => {
    const pickTarget = (b: MeadowButterfly) => {
      const w = containerRef.current?.clientWidth || window.innerWidth;
      const minX = 40;
      const maxX = Math.max(minX + 80, w - 40);
      b.startX = b.x;
      b.startY = b.y;
      b.targetX = minX + Math.random() * (maxX - minX);
      b.targetY = 22 + Math.random() * 44; // Land near flower heads
      b.ctrlX = (b.startX + b.targetX) * 0.5 + (Math.random() - 0.5) * 90;
      b.ctrlY = Math.min(b.startY, b.targetY) - (18 + Math.random() * 24);
      const dist = Math.hypot(b.targetX - b.startX, b.targetY - b.startY);
      b.duration = Math.max(1.2, Math.min(3.2, dist / 110 + 0.7));
      b.progress = 0;
      b.isFlying = true;
    };

    butterfliesRef.current.forEach(pickTarget);

    const animate = (now: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = now;
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      for (const b of butterfliesRef.current) {
        if (b.isFlying) {
          b.wingPhase += dt * 22;
          b.progress += dt / b.duration;
          if (b.progress >= 1) {
            b.progress = 1;
            b.x = b.targetX;
            b.y = b.targetY;
            b.isFlying = false;
            b.restTimer = 1.6 + Math.random() * 2.2;
            b.tilt = (Math.random() - 0.5) * 14;
          } else {
            const rawT = b.progress;
            const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;
            const inv = 1 - t;
            const prevX = b.x;
            const prevY = b.y;
            b.x = inv * inv * b.startX + 2 * inv * t * b.ctrlX + t * t * b.targetX + Math.sin(now * 0.008 + b.id) * 4 * Math.sin(rawT * Math.PI);
            b.y = inv * inv * b.startY + 2 * inv * t * b.ctrlY + t * t * b.targetY + Math.cos(now * 0.011 + b.id) * 3 * Math.sin(rawT * Math.PI);
            const dx = b.x - prevX;
            const dy = b.y - prevY;
            if (Math.hypot(dx, dy) > 0.04) {
              b.tilt += (Math.max(-30, Math.min(30, dx * 5 + dy * 2)) - b.tilt) * 0.16;
            }
          }
        } else {
          b.wingPhase += dt * 2.6;
          b.restTimer -= dt;
          if (b.restTimer <= 0) pickTarget(b);
        }
      }

      setTick((t) => (t + 1) % 100000);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const motes = [
    { left: '12%', delay: 0, dur: 5.2 },
    { left: '26%', delay: 1.4, dur: 6.1 },
    { left: '41%', delay: 2.8, dur: 5.6 },
    { left: '58%', delay: 0.9, dur: 6.4 },
    { left: '74%', delay: 2.1, dur: 5.4 },
    { left: '89%', delay: 3.5, dur: 6.0 },
  ];

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 64px)',
        maxWidth: 'var(--container-max)',
        bottom: 0,
        height: '104px',
        overflow: 'hidden',
        maskImage: 'linear-gradient(90deg, transparent 0%, black 4%, black 96%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 4%, black 96%, transparent 100%)',
        pointerEvents: 'none',
        zIndex: 0,
      }}
      aria-hidden="true"
    >
      {/* Gentle wind sway of meadow */}
      <motion.div
        animate={{ skewX: [0, 1.8, -1.1, 1.4, 0], y: [0, -1, 0.5, -0.8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '96px',
          transformOrigin: 'bottom center',
        }}
      >
        <svg
          width="100%"
          height="96"
          viewBox="0 0 1920 96"
          preserveAspectRatio="xMidYMax slice"
          fill="none"
          style={{ display: 'block' }}
        >
          {tiles.map((tx) => (
            <MeadowTile key={tx} theme={theme} offsetX={tx} />
          ))}
        </svg>
      </motion.div>

      {/* Falling snow / drifting petals over the meadow */}
      {motes.map((m, idx) => (
        <motion.div
          key={idx}
          initial={{ y: -8, opacity: 0 }}
          animate={{
            y: [0, 96],
            x: [0, idx % 2 === 0 ? 18 : -18, idx % 2 === 0 ? -8 : 10],
            opacity: [0, 0.85, 0],
          }}
          transition={{
            duration: m.dur,
            delay: m.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: m.left,
            width: theme.isSnow ? '4px' : '5px',
            height: theme.isSnow ? '4px' : '3px',
            borderRadius: '50%',
            background: theme.isSnow ? '#ffffff' : theme.flowerA,
          }}
        />
      ))}

      {/* Butterflies fluttering & resting on the meadow flowers */}
      {butterfliesRef.current.map((b) => {
        const flap = b.isFlying
          ? 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(b.wingPhase))
          : 0.65 + 0.35 * (0.5 + 0.5 * Math.sin(b.wingPhase));
        const wingLiftY = b.isFlying ? Math.sin(b.wingPhase) * 1.2 : Math.sin(b.wingPhase) * 0.4;

        return (
          <div
            key={b.id}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              transform: `translate3d(${b.x - 12}px, ${b.y - 10}px, 0) scale(${b.scale}) rotate(${b.tilt.toFixed(1)}deg)`,
              transformOrigin: '12px 10px',
              willChange: 'transform',
            }}
          >
            <svg width="24" height="20" viewBox="0 0 24 20" fill="none">
              {[-1, 1].map((side) => (
                <g key={side} transform={`translate(12, 10) scale(${side * flap}, 1) translate(-12, -10)`}>
                  <path
                    d={`M 11.6 9.6 C 9 ${4.5 + wingLiftY}, 2.8 ${3 + wingLiftY}, 2.4 ${6.5 + wingLiftY} C 2 ${9.5 + wingLiftY}, 6.2 11, 11.4 11 Z`}
                    fill={theme.butterfly}
                    opacity="0.92"
                  />
                  <path
                    d="M 11.4 11 C 7.5 11, 4.5 13, 5.5 15.4 C 6.6 17.4, 10 15.8, 11.5 12.8 Z"
                    fill={theme.butterfly}
                    opacity="0.78"
                  />
                </g>
              ))}
              <path d="M 12 6.5 C 12.5 8.5, 12.5 12.5, 12 14.5 C 11.5 12.5, 11.5 8.5, 12 6.5 Z" fill={theme.butterfly} />
            </svg>
          </div>
        );
      })}
    </div>
  );
};
