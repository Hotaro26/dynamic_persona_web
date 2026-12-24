import React, { useEffect, useRef, useState } from 'react';

export type ButterflySpecies = 'swallowtail' | 'monarch' | 'morpho' | 'pierid' | 'luna';

interface RoamingButterfliesProps {
  containerRef: React.RefObject<HTMLElement | null>;
  isScrollOpen?: boolean;
  scrollRef?: React.RefObject<HTMLDivElement | null>;
}

interface RoamingButterflyState {
  id: number;
  species: ButterflySpecies;
  scale: number;
  x: number;
  y: number;
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  targetX: number;
  targetY: number;
  flightProgress: number;
  flightDuration: number;
  isFlying: boolean;
  restTimer: number;
  wingPhase: number;
  flapSpeed: number;
  tilt: number;
}

const SPECIES_LIST: ButterflySpecies[] = ['swallowtail', 'monarch', 'morpho', 'pierid', 'luna'];

function createRoamingButterfly(id: number, width: number, height: number): RoamingButterflyState {
  const species = SPECIES_LIST[id % SPECIES_LIST.length];
  const x = Math.max(40, Math.random() * Math.max(200, width - 80));
  // Seed first 4 butterflies in the upper Hero/Skills area so they're immediately visible
  const y = id < 4
    ? 90 + Math.random() * 520
    : 80 + Math.random() * Math.max(300, height - 160);
  const scales: Record<ButterflySpecies, number> = {
    swallowtail: 1.05,
    monarch: 0.98,
    morpho: 1.08,
    pierid: 0.78,
    luna: 1.12,
  };
  const flapSpeeds: Record<ButterflySpecies, number> = {
    swallowtail: 18,
    monarch: 19,
    morpho: 15,
    pierid: 25,
    luna: 14,
  };
  return {
    id,
    species,
    scale: scales[species],
    x,
    y,
    startX: x,
    startY: y,
    ctrlX: x + 60,
    ctrlY: y - 80,
    targetX: x + 120,
    targetY: y + 100,
    flightProgress: 0,
    flightDuration: 3.5,
    isFlying: true,
    restTimer: 0,
    wingPhase: id * 1.9,
    flapSpeed: flapSpeeds[species],
    tilt: 0,
  };
}

function renderSpeciesSvg(species: ButterflySpecies, flap: number, wingLiftY: number) {
  if (species === 'swallowtail') {
    const color = 'var(--accent)';
    return (
      <svg width="32" height="28" viewBox="0 0 32 28" fill="none">
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(16, 13) scale(${side * flap}, 1) translate(-16, -13)`}>
            {/* Long pointed forewing */}
            <path
              d={`M 15.5 12.5 C 12 ${5 + wingLiftY}, 3 ${2 + wingLiftY}, 2 ${6.5 + wingLiftY} C 1.2 ${10 + wingLiftY}, 7 13.5, 15.2 13.8 Z`}
              fill={color}
              opacity="0.92"
            />
            {/* Hindwing with swallowtail tip */}
            <path
              d="M 15.2 13.8 C 10 13.8, 5.5 16.2, 6.8 19.5 C 7.5 21.2, 7.2 24.5, 6 26 C 8.2 24.2, 9.5 21.8, 10.5 20.5 C 12.5 19.5, 14.5 17.5, 15.4 15.4 Z"
              fill={color}
              opacity="0.82"
            />
            <circle cx="8.2" cy={8.2 + wingLiftY * 0.5} r="1.2" fill="var(--bg-primary)" opacity="0.35" />
          </g>
        ))}
        <path d="M 16 8.5 C 16.6 11, 16.6 16, 16 19 C 15.4 16, 15.4 11, 16 8.5 Z" fill={color} />
        <path d="M 15.6 9 C 14.6 6.8, 13.2 5.4, 12.2 5.6" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
        <path d="M 16.4 9 C 17.4 6.8, 18.8 5.4, 19.8 5.6" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
      </svg>
    );
  }

  if (species === 'monarch') {
    const color = 'color-mix(in srgb, #ff922b 62%, var(--accent))';
    return (
      <svg width="30" height="26" viewBox="0 0 30 26" fill="none">
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(15, 13) scale(${side * flap}, 1) translate(-15, -13)`}>
            <path
              d={`M 14.5 12.5 C 11 ${5.5 + wingLiftY}, 2.8 ${3.5 + wingLiftY}, 2.4 ${8 + wingLiftY} C 2 ${11.5 + wingLiftY}, 7.2 13.8, 14.2 13.8 Z`}
              fill={color}
              opacity="0.92"
            />
            <path
              d="M 14.2 13.8 C 9 14, 5 16.5, 6.2 19.4 C 7.6 22, 12.2 19.8, 14.4 15.8 Z"
              fill={color}
              opacity="0.82"
            />
            <path d={`M 6 ${8.5 + wingLiftY * 0.5} L 12 12`} stroke="var(--bg-primary)" strokeWidth="0.9" opacity="0.4" strokeLinecap="round" />
            <circle cx="5.2" cy={7.8 + wingLiftY * 0.6} r="0.9" fill="var(--bg-primary)" opacity="0.45" />
          </g>
        ))}
        <path d="M 15 8.5 C 15.6 11, 15.6 15.5, 15 18.2 C 14.4 15.5, 14.4 11, 15 8.5 Z" fill={color} />
        <path d="M 14.6 9 C 13.6 6.8, 12.2 5.6, 11.2 5.8" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
        <path d="M 15.4 9 C 16.4 6.8, 17.8 5.6, 18.8 5.8" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
      </svg>
    );
  }

  if (species === 'morpho') {
    const color = 'color-mix(in srgb, #4dabf7 62%, var(--accent))';
    return (
      <svg width="32" height="26" viewBox="0 0 32 26" fill="none">
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(16, 13) scale(${side * flap}, 1) translate(-16, -13)`}>
            {/* Broad rounded iridescent wings */}
            <path
              d={`M 15.5 12 C 12 ${4.5 + wingLiftY}, 3.5 ${3 + wingLiftY}, 2.5 ${8 + wingLiftY} C 1.8 ${12 + wingLiftY}, 7.5 14.2, 15.2 14 Z`}
              fill={color}
              opacity="0.9"
            />
            <path
              d="M 15.2 14 C 9.5 14, 4.5 16.8, 6 20.2 C 7.8 23, 13 20.5, 15.4 16 Z"
              fill={color}
              opacity="0.78"
            />
            <path d={`M 5.5 ${10 + wingLiftY * 0.5} Q 9.5 11.5, 13.5 13`} stroke="var(--bg-primary)" strokeWidth="0.8" opacity="0.3" fill="none" />
          </g>
        ))}
        <path d="M 16 8.5 C 16.6 11, 16.6 15.5, 16 18.5 C 15.4 15.5, 15.4 11, 16 8.5 Z" fill={color} />
        <path d="M 15.6 9 C 14.6 6.8, 13.2 5.6, 12.2 5.8" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
        <path d="M 16.4 9 C 17.4 6.8, 18.8 5.6, 19.8 5.8" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
      </svg>
    );
  }

  if (species === 'luna') {
    const color = 'color-mix(in srgb, #69db7c 58%, var(--accent))';
    return (
      <svg width="34" height="30" viewBox="0 0 34 30" fill="none">
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(17, 13) scale(${side * flap}, 1) translate(-17, -13)`}>
            <path
              d={`M 16.5 12 C 13 ${4.5 + wingLiftY}, 3.5 ${2.5 + wingLiftY}, 2.5 ${7.5 + wingLiftY} C 1.8 ${11.5 + wingLiftY}, 8 14, 16.2 13.8 Z`}
              fill={color}
              opacity="0.88"
            />
            <path
              d="M 16.2 13.8 C 10.5 14, 5.5 16.5, 7 20.5 C 8 23.2, 8.2 26.8, 6.8 28.5 C 9 26.5, 10.2 23.5, 11.2 21.5 C 13.5 20.2, 15.5 18, 16.4 15.5 Z"
              fill={color}
              opacity="0.76"
            />
            <circle cx="9.2" cy={9 + wingLiftY * 0.5} r="1.1" fill="var(--bg-primary)" opacity="0.35" />
          </g>
        ))}
        <path d="M 17 8.5 C 17.6 11, 17.6 16, 17 19 C 16.4 16, 16.4 11, 17 8.5 Z" fill={color} />
      </svg>
    );
  }

  // Pierid / small nimble white-accent butterfly
  const color = 'var(--accent)';
  return (
    <svg width="24" height="22" viewBox="0 0 24 22" fill="none">
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(12, 11) scale(${side * flap}, 1) translate(-12, -11)`}>
          <path
            d={`M 11.6 10.6 C 9 ${5.5 + wingLiftY}, 2.8 ${4 + wingLiftY}, 2.4 ${7.5 + wingLiftY} C 2 ${10.5 + wingLiftY}, 6.2 12, 11.4 12 Z`}
            fill={color}
            opacity="0.86"
          />
          <path
            d="M 11.4 12 C 7.5 12, 4.5 14, 5.5 16.4 C 6.6 18.4, 10 16.8, 11.5 13.8 Z"
            fill={color}
            opacity="0.72"
          />
        </g>
      ))}
      <path d="M 12 7.5 C 12.5 9.5, 12.5 13.5, 12 15.5 C 11.5 13.5, 11.5 9.5, 12 7.5 Z" fill={color} />
    </svg>
  );
}

/**
 * Multi-species butterflies that fly freely across all page sections,
 * crossing dividers and occasionally pausing mid-flight.
 */
export const RoamingButterflies: React.FC<RoamingButterfliesProps> = ({
  containerRef,
  isScrollOpen = false,
  scrollRef,
}) => {
  const rafRef = useRef<number | null>(null);
  const butterfliesRef = useRef<RoamingButterflyState[]>([]);
  const lastTimeRef = useRef(0);
  const isScrollOpenRef = useRef(isScrollOpen);
  const wasScrollOpenRef = useRef(false);
  const [, setTick] = useState(0);

  useEffect(() => {
    isScrollOpenRef.current = isScrollOpen;
  }, [isScrollOpen]);

  useEffect(() => {
    const getBounds = () => {
      const el = containerRef.current;
      return {
        w: el?.clientWidth || window.innerWidth,
        h: el?.scrollHeight || 2400,
      };
    };

    const pickNextFlight = (b: RoamingButterflyState) => {
      const { w, h } = getBounds();
      const padX = 48;
      const minX = padX;
      const maxX = Math.max(minX + 100, w - padX);
      const minY = 60;
      const maxY = Math.max(minY + 200, h - 80);

      b.startX = b.x;
      b.startY = b.y;

      // Cross-section flight: travel 220..650px vertically and horizontally across sections
      const deltaY = (Math.random() - 0.5) * 700;
      const deltaX = (Math.random() - 0.5) * Math.min(700, w * 0.75);

      b.targetX = Math.max(minX, Math.min(maxX, b.x + deltaX));
      b.targetY = Math.max(minY, Math.min(maxY, b.y + deltaY));

      b.ctrlX = (b.startX + b.targetX) * 0.5 + (Math.random() - 0.5) * 180;
      b.ctrlY = (b.startY + b.targetY) * 0.5 + (Math.random() - 0.5) * 160;

      const dist = Math.hypot(b.targetX - b.startX, b.targetY - b.startY);
      b.flightDuration = Math.max(2.2, Math.min(5.5, dist / 95 + 0.8));
      b.flightProgress = 0;
      b.isFlying = true;
    };

    const { w, h } = getBounds();
    if (butterfliesRef.current.length === 0) {
      butterfliesRef.current = Array.from({ length: 10 }, (_, i) => {
        const b = createRoamingButterfly(i, w, h);
        return b;
      });
      butterfliesRef.current.forEach(pickNextFlight);
    }

    const animate = (now: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = now;
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      for (const b of butterfliesRef.current) {
        if (isScrollOpenRef.current && scrollRef?.current && containerRef.current) {
          // Fly toward and orbit around the open scroll (even while dragged)
          const mainRect = containerRef.current.getBoundingClientRect();
          const sRect = scrollRef.current.getBoundingClientRect();
          const centerX = sRect.left - mainRect.left + sRect.width * 0.5;
          const centerY = sRect.top - mainRect.top + sRect.height * 0.5;

          const angle = now * 0.0014 * (b.id % 2 === 0 ? 1 : -1) + (b.id * Math.PI * 2) / butterfliesRef.current.length;
          const radiusX = 128 + (b.id % 3) * 26;
          const radiusY = 112 + ((b.id + 1) % 3) * 24;
          const goalX = centerX + Math.cos(angle) * radiusX + Math.sin(now * 0.004 + b.id) * 8;
          const goalY = centerY + Math.sin(angle) * radiusY + Math.cos(now * 0.005 + b.id) * 8;

          const prevX = b.x;
          const prevY = b.y;
          const followRate = 1 - Math.exp(-3.4 * dt);
          b.x += (goalX - b.x) * followRate;
          b.y += (goalY - b.y) * followRate;
          b.isFlying = true;
          b.wingPhase += dt * b.flapSpeed * 1.15;

          const dx = b.x - prevX;
          const dy = b.y - prevY;
          if (Math.hypot(dx, dy) > 0.04) {
            const targetTilt = Math.max(-35, Math.min(35, dx * 4.5 + dy * 1.5));
            b.tilt += (targetTilt - b.tilt) * 0.16;
          }
          continue;
        }

        if (wasScrollOpenRef.current && !isScrollOpenRef.current) {
          // Scroll just closed: disperse back across sections
          pickNextFlight(b);
        }

        if (b.isFlying) {
          b.wingPhase += dt * b.flapSpeed;
          b.flightProgress += dt / b.flightDuration;

          if (b.flightProgress >= 1) {
            b.flightProgress = 1;
            b.x = b.targetX;
            b.y = b.targetY;
            if (Math.random() < 0.45) {
              b.isFlying = false;
              b.restTimer = 1.2 + Math.random() * 1.8;
            } else {
              pickNextFlight(b);
            }
          } else {
            const rawT = b.flightProgress;
            const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;
            const inv = 1 - t;

            const baseX = inv * inv * b.startX + 2 * inv * t * b.ctrlX + t * t * b.targetX;
            const baseY = inv * inv * b.startY + 2 * inv * t * b.ctrlY + t * t * b.targetY;

            const wobbleAmp = Math.sin(rawT * Math.PI);
            const wobbleX = Math.sin(now * 0.005 + b.id * 2.3) * 14 * wobbleAmp;
            const wobbleY = Math.cos(now * 0.008 + b.id * 1.7) * 10 * wobbleAmp;

            const prevX = b.x;
            const prevY = b.y;
            b.x = baseX + wobbleX;
            b.y = baseY + wobbleY;

            const dx = b.x - prevX;
            const dy = b.y - prevY;
            if (Math.hypot(dx, dy) > 0.05) {
              const targetTilt = Math.max(-35, Math.min(35, dx * 4.5 + dy * 1.5));
              b.tilt += (targetTilt - b.tilt) * 0.14;
            }
          }
        } else {
          b.wingPhase += dt * 3.0;
          b.restTimer -= dt;
          if (b.restTimer <= 0) {
            pickNextFlight(b);
          }
        }
      }

      wasScrollOpenRef.current = isScrollOpenRef.current;
      setTick((t) => (t + 1) % 100000);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [containerRef, scrollRef]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 8,
      }}
      aria-hidden="true"
    >
      {butterfliesRef.current.map((b) => {
        const flap = b.isFlying
          ? 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(b.wingPhase))
          : 0.65 + 0.35 * (0.5 + 0.5 * Math.sin(b.wingPhase));
        const wingLiftY = b.isFlying ? Math.sin(b.wingPhase) * 1.5 : Math.sin(b.wingPhase) * 0.5;

        return (
          <div
            key={b.id}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              transform: `translate3d(${b.x - 16}px, ${b.y - 13}px, 0) scale(${b.scale}) rotate(${b.tilt.toFixed(1)}deg)`,
              transformOrigin: '16px 13px',
              pointerEvents: 'none',
              willChange: 'transform',
            }}
          >
            {renderSpeciesSvg(b.species, flap, wingLiftY)}
          </div>
        );
      })}
    </div>
  );
};
