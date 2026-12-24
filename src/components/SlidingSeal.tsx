import React, { useEffect, useRef, useState } from 'react';
import { CONTAINER_PADDING_X, getWaveOffsetY } from '../utils/waveMath';

interface SlidingSealProps {
  containerWidth: number;
}

/**
 * Organic chubby seal that glides and slides smoothly along the wavy divider,
 * with periodic flipper-push bursts, blinks, and wave-surface pitch.
 */
export const SlidingSeal: React.FC<SlidingSealProps> = ({ containerWidth }) => {
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef({
    x: CONTAINER_PADDING_X + 60,
    dir: 1 as 1 | -1,
    velocity: 38,
    glidePhase: 0,
    pauseTimer: 0,
    blinkTimer: 2.2,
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
        s.blinkTimer = s.isBlinking ? 0.13 : 2.1 + Math.random() * 3.0;
      }

      const minX = CONTAINER_PADDING_X + 10;
      const maxX = Math.max(minX + 40, containerWidth - CONTAINER_PADDING_X - 58);

      if (s.pauseTimer > 0) {
        s.pauseTimer -= dt;
        s.glidePhase += dt * 1.8;
      } else {
        // Gentle surge-and-glide seal propulsion
        s.glidePhase += dt * 3.6;
        const surge = 0.65 + 0.55 * Math.max(0, Math.sin(s.glidePhase));
        const speed = s.velocity * surge;
        s.x += s.dir * speed * dt;

        if (s.x >= maxX) {
          s.x = maxX;
          s.dir = -1;
          s.pauseTimer = 1.0;
        } else if (s.x <= minX) {
          s.x = minX;
          s.dir = 1;
          s.pauseTimer = 1.0;
        } else if (Math.random() < 0.0015) {
          s.pauseTimer = 1.1 + Math.random() * 1.1;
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
  const isGliding = s.pauseTimer <= 0;

  const svgBaseX = s.x - CONTAINER_PADDING_X;
  const tailSvgX = s.dir === 1 ? svgBaseX + 10 : svgBaseX + 42;
  const chestSvgX = s.dir === 1 ? svgBaseX + 36 : svgBaseX + 16;

  const tailWaveY = getWaveOffsetY(tailSvgX, nowSec);
  const chestWaveY = getWaveOffsetY(chestSvgX, nowSec);
  const midWaveY = Math.min(tailWaveY, chestWaveY) - 0.5;
  const slopeDeg = ((Math.atan2(chestWaveY - tailWaveY, 26) * 180) / Math.PI) * 0.7;

  const squish = isGliding ? Math.sin(s.glidePhase) * 0.8 : Math.sin(nowSec * 2) * 0.35;
  const tailFlip = isGliding ? Math.sin(s.glidePhase * 1.2) * 2.2 : Math.sin(nowSec * 1.8) * 1.0;
  const flipperSwing = isGliding ? Math.cos(s.glidePhase) * 2.8 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        // Keep belly strictly above the wavy line
        bottom: '6.5px',
        transform: `translate3d(${s.x}px, ${midWaveY}px, 0) scaleX(${s.dir}) rotate(${slopeDeg.toFixed(2)}deg)`,
        transformOrigin: '26px 21px',
        pointerEvents: 'none',
        willChange: 'transform',
      }}
      aria-hidden="true"
    >
      <svg width="52" height="24" viewBox="0 0 52 24" fill="none">
        {/* Tail flippers */}
        <path
          d={`M 9 ${18.5}
              C 5 ${17 + tailFlip * 0.4}, 2 ${14 + tailFlip * 0.6}, 1.5 ${12 + tailFlip * 0.6}
              C 3.5 ${12.2}, 6.5 ${14.5}, 10 ${16.5}
              C 6.5 ${18.2}, 3 ${20 + tailFlip * 0.3}, 1.8 ${21.5 + tailFlip * 0.3}
              C 4.5 ${21.5}, 7.5 ${20.2}, 10.5 ${19.5} Z`}
          fill="var(--accent)"
          opacity="0.9"
        />

        {/* Chubby, organic seal body + curved head */}
        <path
          d={`M 9 ${18}
              C 13 ${13.5 - squish}, 22 ${10.5 - squish}, 30 ${10 - squish * 0.6}
              C 33 ${7.2}, 36.5 ${4.5}, 40.5 ${4.8}
              C 44.5 ${5.1}, 47 ${7.8}, 47.8 ${10.8}
              C 49.2 ${11.5}, 49.8 ${13.2}, 48.6 ${14.4}
              C 46.8 ${16.2}, 43.2 ${17.5}, 39.5 ${18.6}
              C 34 ${20.2}, 21 ${21.2}, 9 ${19.5} Z`}
          fill="var(--accent)"
        />

        {/* Side paddle flipper */}
        <path
          d={`M ${29 + flipperSwing * 0.4} 17.2
              C ${26 + flipperSwing} 18.8, ${23 + flipperSwing} 21, ${25.5 + flipperSwing * 0.6} 21.5
              C ${28.5 + flipperSwing * 0.3} 21.6, ${32 + flipperSwing * 0.2} 19.6, ${33} 17.8 Z`}
          fill="var(--bg-primary)"
          opacity="0.28"
        />

        {/* Blinking eye */}
        {s.isBlinking ? (
          <path d="M 41.2 9.4 Q 42.3 10.2, 43.4 9.4" stroke="var(--bg-primary)" strokeWidth="1.15" strokeLinecap="round" />
        ) : (
          <circle cx="42.3" cy="9.4" r="1.15" fill="var(--bg-primary)" />
        )}

        {/* Tiny nose */}
        <circle cx="48.2" cy="11.6" r="0.85" fill="var(--bg-primary)" opacity="0.85" />
      </svg>
    </div>
  );
};
