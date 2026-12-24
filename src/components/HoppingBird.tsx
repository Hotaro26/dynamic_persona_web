import React, { useEffect, useRef, useState } from 'react';
import { CONTAINER_PADDING_X, getWaveOffsetY } from '../utils/waveMath';

interface HoppingBirdProps {
  containerWidth: number;
}

/**
 * Organic, non-geometric songbird that hops along the wavy divider,
 * occasionally pausing to peck at the wave or flutter its wing.
 */
export const HoppingBird: React.FC<HoppingBirdProps> = ({ containerWidth }) => {
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef({
    x: CONTAINER_PADDING_X + 120,
    dir: 1 as 1 | -1,
    hopProgress: 0, // 0..1 during a hop
    isHopping: false,
    hopStartX: CONTAINER_PADDING_X + 120,
    hopEndX: CONTAINER_PADDING_X + 148,
    pauseTimer: 0.9,
    peckPhase: 0,
    isPecking: false,
    blinkTimer: 2.0,
    isBlinking: false,
    lastTime: 0,
  });

  const [, setTick] = useState(0);

  useEffect(() => {
    const animate = (now: number) => {
      const s = stateRef.current;
      if (!s.lastTime) s.lastTime = now;
      const dt = Math.min(0.05, (now - s.lastTime) / 1000);
      s.lastTime = now;

      s.blinkTimer -= dt;
      if (s.blinkTimer <= 0) {
        s.isBlinking = !s.isBlinking;
        s.blinkTimer = s.isBlinking ? 0.12 : 2.0 + Math.random() * 3.0;
      }

      const minX = CONTAINER_PADDING_X + 12;
      const maxX = Math.max(minX + 40, containerWidth - CONTAINER_PADDING_X - 42);

      if (s.isHopping) {
        s.hopProgress += dt * 2.5; // ~0.4s per hop
        if (s.hopProgress >= 1) {
          s.hopProgress = 0;
          s.isHopping = false;
          s.x = s.hopEndX;
          s.pauseTimer = 0.45 + Math.random() * 1.1;
          s.isPecking = Math.random() < 0.35;
          s.peckPhase = 0;
        } else {
          // Smooth horizontal ease across hop
          const t = s.hopProgress;
          s.x = s.hopStartX + (s.hopEndX - s.hopStartX) * t;
        }
      } else {
        if (s.isPecking) {
          s.peckPhase += dt * 8.5;
        }
        s.pauseTimer -= dt;
        if (s.pauseTimer <= 0) {
          s.isPecking = false;
          const step = 22 + Math.random() * 14;
          let nextX = s.x + s.dir * step;
          if (nextX >= maxX) {
            s.dir = -1;
            nextX = Math.max(minX, s.x - step);
          } else if (nextX <= minX) {
            s.dir = 1;
            nextX = Math.min(maxX, s.x + step);
          }
          s.hopStartX = s.x;
          s.hopEndX = nextX;
          s.hopProgress = 0;
          s.isHopping = true;
        }
      }

      setTick((t) => (t + 1) % 100000);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [containerWidth]);

  const s = stateRef.current;
  const nowSec = performance.now() / 1000;
  const svgX = s.x - CONTAINER_PADDING_X + 16;
  const waveY = getWaveOffsetY(svgX, nowSec);

  // Parabolic hop arc strictly above the wave
  const hopArcY = s.isHopping ? -Math.sin(s.hopProgress * Math.PI) * 9.5 : 0;
  const wingLift = s.isHopping ? Math.sin(s.hopProgress * Math.PI * 2) * 3.5 : 0;
  const peckTilt = s.isPecking ? Math.max(0, Math.sin(s.peckPhase)) * 18 : 0;
  const breathe = !s.isHopping ? Math.sin(nowSec * 2.5) * 0.35 : 0;

  // Tuck legs slightly upward during hop
  const legTuck = s.isHopping ? Math.sin(s.hopProgress * Math.PI) * 2.2 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        // Feet at y=22.5 inside 24px SVG (1.5px above bottom) -> bottom: 6.5px keeps feet strictly above the wave
        bottom: '6.5px',
        transform: `translate3d(${s.x}px, ${waveY + hopArcY}px, 0) scaleX(${s.dir}) rotate(${peckTilt.toFixed(1)}deg)`,
        transformOrigin: '16px 21px',
        pointerEvents: 'none',
        willChange: 'transform',
      }}
      aria-hidden="true"
    >
      <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
        {/* Slender articulated legs */}
        <g stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M 13.5 16.5 L ${13 - legTuck * 0.5} ${22 - legTuck}`} />
          <path d={`M 16.5 16.5 L ${17 - legTuck * 0.4} ${22.2 - legTuck}`} />
        </g>

        {/* Organic tail feathers */}
        <path
          d={`M 9.5 ${14 + breathe} C 6 ${13 + breathe}, 3.5 ${10.5 + breathe}, 2.5 ${8.5 + breathe} C 4.5 ${9 + breathe}, 7.5 ${10.5 + breathe}, 10.5 ${12 + breathe} Z`}
          fill="var(--accent)"
        />

        {/* Plump curved songbird body + head + beak */}
        <path
          d={`M 9.5 ${13.5 + breathe}
              C 10 ${9.5 + breathe}, 14.5 ${8 + breathe}, 17.5 ${8.2 + breathe}
              C 18.5 ${5.2 + breathe}, 21.5 ${4.2 + breathe}, 23.8 ${5.8 + breathe}
              C 24.5 ${6.4 + breathe}, 24.8 ${7.3 + breathe}, 25.2 ${7.8 + breathe}
              L 28 ${8.5 + breathe}
              L 25 ${9.6 + breathe}
              C 24.5 ${12.2 + breathe}, 22 ${16.2 + breathe}, 17 ${17 + breathe}
              C 13.2 ${17.4 + breathe}, 9.5 ${16 + breathe}, 9.5 ${13.5 + breathe} Z`}
          fill="var(--accent)"
        />

        {/* Wing (flutters during hop) */}
        <path
          d={`M 12 ${11.8 + breathe}
              C 14.5 ${10 + breathe - wingLift}, 18.5 ${10.5 + breathe - wingLift}, 20 ${13 + breathe - wingLift * 0.4}
              C 17.5 ${14.8 + breathe}, 13.5 ${14.5 + breathe}, 12 ${11.8 + breathe} Z`}
          fill="var(--bg-primary)"
          opacity="0.35"
        />

        {/* Eye */}
        {s.isBlinking ? (
          <path d={`M 21.3 ${7.4 + breathe} Q 22.1 ${7.9 + breathe}, 22.9 ${7.4 + breathe}`} stroke="var(--bg-primary)" strokeWidth="1" strokeLinecap="round" />
        ) : (
          <circle cx="22.1" cy={7.4 + breathe} r="0.85" fill="var(--bg-primary)" />
        )}
      </svg>
    </div>
  );
};
