import React, { useEffect, useRef, useState } from 'react';
import { CONTAINER_PADDING_X, getWaveOffsetY } from '../utils/waveMath';

interface WalkingCatProps {
  containerWidth: number;
}

/**
 * Organic, articulated SVG cat that walks along the wavy divider,
 * planting its front and back paws directly onto the undulating curve.
 */
export const WalkingCat: React.FC<WalkingCatProps> = ({ containerWidth }) => {
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef({
    x: CONTAINER_PADDING_X + 24,
    dir: 1 as 1 | -1,
    phase: 0,
    tailPhase: 0,
    pauseTimer: 0,
    blinkTimer: 2.5,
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

      s.tailPhase += dt * 3.1;

      s.blinkTimer -= dt;
      if (s.blinkTimer <= 0) {
        if (!s.isBlinking) {
          s.isBlinking = true;
          s.blinkTimer = 0.14;
        } else {
          s.isBlinking = false;
          s.blinkTimer = 2.2 + Math.random() * 3.2;
        }
      }

      const minX = CONTAINER_PADDING_X + 8;
      const maxX = Math.max(minX + 40, containerWidth - CONTAINER_PADDING_X - 52);

      if (s.pauseTimer > 0) {
        s.pauseTimer -= dt;
      } else {
        const speed = 34;
        s.x += s.dir * speed * dt;
        s.phase += dt * 6.2;

        if (s.x >= maxX) {
          s.x = maxX;
          s.dir = -1;
          s.pauseTimer = 1.1;
        } else if (s.x <= minX) {
          s.x = minX;
          s.dir = 1;
          s.pauseTimer = 1.1;
        } else if (Math.random() < 0.0018) {
          s.pauseTimer = 1.2 + Math.random() * 1.2;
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
  const isWalking = s.pauseTimer <= 0;
  const nowSec = performance.now() / 1000;

  // Compute wave height under back paws (x=13 in local cat space) and front paws (x=31)
  const svgBaseX = s.x - CONTAINER_PADDING_X;
  const backSvgX = s.dir === 1 ? svgBaseX + 13 : svgBaseX + (48 - 13);
  const frontSvgX = s.dir === 1 ? svgBaseX + 31 : svgBaseX + (48 - 31);

  const backWaveY = getWaveOffsetY(backSvgX, nowSec);
  const frontWaveY = getWaveOffsetY(frontSvgX, nowSec);
  // Keep paws riding cleanly on top of the curve without ever poking below it
  const midWaveY = Math.min(backWaveY, frontWaveY) - 0.5;
  const slopeDeg = (Math.atan2(frontWaveY - backWaveY, 18) * 180) / Math.PI * 0.65;

  // 4-beat feline gait offsets; planted paws stick to the wave surface, lifted paws arc above
  const stride = (offset: number, localWaveDelta: number) => {
    if (!isWalking) return { x: 0, y: localWaveDelta, knee: 0 };
    const p = s.phase + offset;
    const swing = Math.sin(p);
    const lift = Math.max(0, -Math.cos(p));
    return {
      x: swing * 4.5,
      y: localWaveDelta - lift * 5.2,
      knee: lift * 3.8,
    };
  };

  const backDelta = backWaveY - midWaveY;
  const frontDelta = frontWaveY - midWaveY;

  const fl = stride(0, frontDelta);
  const br = stride(Math.PI * 0.5, backDelta);
  const fr = stride(Math.PI, frontDelta);
  const bl = stride(Math.PI * 1.5, backDelta);

  const bodyBob = isWalking ? Math.abs(Math.sin(s.phase)) * -1.0 : Math.sin(s.tailPhase * 0.6) * 0.3;
  const headNod = isWalking ? Math.sin(s.phase * 2) * 0.65 : Math.sin(s.tailPhase * 0.5) * 0.45;
  const tailWave1 = Math.sin(s.tailPhase) * 5.5;
  const tailWave2 = Math.cos(s.tailPhase * 0.85) * 6.5;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        // Wave centerline is at y=7 inside the 14px divider; keep rounded paw caps strictly above the line
        bottom: '6.5px',
        transform: `translate3d(${s.x}px, ${midWaveY}px, 0) scaleX(${s.dir}) rotate(${slopeDeg.toFixed(2)}deg)`,
        transformOrigin: '24px 27px',
        pointerEvents: 'none',
        willChange: 'transform',
      }}
      aria-hidden="true"
    >
      <svg width="48" height="30" viewBox="0 0 48 30" fill="none">
        {/* Sinuous organic tail */}
        <path
          d={`M 11 ${14 + bodyBob} C ${5} ${11 + bodyBob + tailWave1 * 0.4}, ${3} ${4 + tailWave2 * 0.5}, ${7 + tailWave1 * 0.45} ${2 + tailWave2 * 0.35}`}
          stroke="var(--accent)"
          strokeWidth="2.3"
          strokeLinecap="round"
        />

        {/* Far legs */}
        <g opacity="0.65" stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M 13 ${18 + bodyBob} Q ${11 + bl.x * 0.5 - bl.knee * 0.4} ${23 + bl.y * 0.4}, ${12 + bl.x} ${27.5 + bl.y}`} />
          <path d={`M 29 ${17 + bodyBob} Q ${30 + fl.x * 0.5 + fl.knee * 0.5} ${22 + fl.y * 0.4}, ${30 + fl.x} ${27.5 + fl.y}`} />
        </g>

        {/* Organic supple torso */}
        <path
          d={`M 11 ${14.5 + bodyBob}
              C 13 ${10.5 + bodyBob}, 24 ${10.5 + bodyBob}, 31 ${12.5 + bodyBob}
              C 33.5 ${13.5 + bodyBob}, 34 ${17 + bodyBob}, 31 ${19 + bodyBob}
              C 26 ${20.5 + bodyBob}, 16 ${20 + bodyBob}, 11.5 ${18.5 + bodyBob}
              C 9.5 ${17.5 + bodyBob}, 9.5 ${15.5 + bodyBob}, 11 ${14.5 + bodyBob} Z`}
          fill="var(--accent)"
        />

        {/* Near legs */}
        <g stroke="var(--accent)" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M 14.5 ${18 + bodyBob} Q ${12.5 + br.x * 0.5 - br.knee * 0.4} ${23 + br.y * 0.4}, ${14 + br.x} ${27.5 + br.y}`} />
          <path d={`M 30.5 ${17 + bodyBob} Q ${32 + fr.x * 0.5 + fr.knee * 0.5} ${22 + fr.y * 0.4}, ${31.5 + fr.x} ${27.5 + fr.y}`} />
        </g>

        {/* Organic head, curved ears, and subtle muzzle */}
        <g transform={`translate(0, ${bodyBob + headNod})`}>
          <path
            d="M 30 13.5
               C 29.5 10, 31 6.5, 32 4.5
               C 32.8 4.2, 34 6.2, 34.8 7.5
               C 36 7.1, 37.3 7.1, 38.4 7.5
               C 39 5.9, 40.2 4.2, 40.9 4.6
               C 41.8 6.4, 42.3 9.5, 42 11.8
               C 43.2 12.6, 43.8 14, 43.1 15.2
               C 42.2 16.5, 39.2 17, 36.2 16.8
               C 33.2 16.7, 30.4 15.5, 30 13.5 Z"
            fill="var(--accent)"
          />
          {s.isBlinking ? (
            <path d="M 38.2 11.5 Q 39.3 12.2, 40.3 11.5" stroke="var(--bg-primary)" strokeWidth="1.1" strokeLinecap="round" />
          ) : (
            <ellipse cx="39.3" cy="11.4" rx="0.9" ry="1.15" fill="var(--bg-primary)" />
          )}
        </g>
      </svg>
    </div>
  );
};
