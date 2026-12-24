import React, { useEffect, useRef, useState } from 'react';
import { CONTAINER_PADDING_X, getWaveOffsetY } from '../utils/waveMath';

interface SleepingFoxProps {
  containerWidth: number;
}

/**
 * Curled-up sleeping fox resting gently on the wavy divider,
 * breathing softly with occasional ear twitches and tail swishes.
 */
export const SleepingFox: React.FC<SleepingFoxProps> = ({ containerWidth }) => {
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef({
    earTwitch: 0,
    nextTwitch: 3.5,
    lastTime: 0,
  });
  const [, setTick] = useState(0);

  useEffect(() => {
    const animate = (now: number) => {
      const s = stateRef.current;
      if (!s.lastTime) s.lastTime = now;
      const dt = Math.min(0.05, (now - s.lastTime) / 1000);
      s.lastTime = now;

      s.nextTwitch -= dt;
      if (s.nextTwitch <= 0) {
        s.earTwitch = 0.25;
        s.nextTwitch = 3.5 + Math.random() * 4.5;
      }
      if (s.earTwitch > 0) {
        s.earTwitch = Math.max(0, s.earTwitch - dt);
      }

      setTick((t) => (t + 1) % 100000);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const nowSec = performance.now() / 1000;
  const xPos = Math.max(CONTAINER_PADDING_X + 24, containerWidth - CONTAINER_PADDING_X - 84);
  const waveY = getWaveOffsetY(xPos - CONTAINER_PADDING_X + 22, nowSec);

  const breathe = Math.sin(nowSec * 1.8) * 0.65;
  const tailSway = Math.sin(nowSec * 1.2) * 1.4;
  const earOffset = stateRef.current.earTwitch > 0 ? Math.sin(stateRef.current.earTwitch * 28) * 1.3 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        // Keep base of curled fox strictly above the wave line
        bottom: '7px',
        transform: `translate3d(${xPos}px, ${waveY}px, 0)`,
        pointerEvents: 'none',
        willChange: 'transform',
      }}
      aria-hidden="true"
    >
      <svg width="46" height="24" viewBox="0 0 46 24" fill="none">
        {/* Curled fluffy tail wrapping around */}
        <path
          d={`M 10 ${17}
              C 5 ${16.5 + tailSway * 0.4}, 3 ${11.5 + tailSway * 0.6}, 6.5 ${8.5 + tailSway * 0.4}
              C 10 ${6 + tailSway * 0.3}, 16 ${8.5 + tailSway * 0.2}, 18 ${12.5}
              C 14.5 ${14.5}, 12 ${16.5}, 10 ${17} Z`}
          fill="var(--accent)"
          opacity="0.88"
        />

        {/* Soft breathing curled torso */}
        <path
          d={`M 10 ${17.5}
              C 10.5 ${11.5 - breathe}, 18 ${8 - breathe}, 26 ${9.5 - breathe}
              C 31 ${10.5 - breathe * 0.6}, 34.5 ${14.5}, 34 ${18.5}
              C 29 ${20.2}, 15 ${20.2}, 10 ${17.5} Z`}
          fill="var(--accent)"
        />

        {/* Tucked head & pointed ears */}
        <path
          d={`M 25.5 14
              C 26 11, 27.5 8.5, ${28.3 + earOffset} 6.2
              C 29.4 6.1, 30.6 8.2, 31.3 9.4
              C 32.5 9.1, 33.8 9.1, 34.8 9.5
              C 35.4 8, 36.6 6.2, 37.4 6.5
              C 38.2 8.2, 38.5 11.2, 38.2 13.4
              C 39.5 14.2, 40.3 15.6, 39.5 16.8
              C 38.2 18.2, 34 18.8, 30.2 18.2
              C 27.2 17.8, 25.2 16, 25.5 14 Z`}
          fill="var(--accent)"
        />

        {/* Closed sleeping eye */}
        <path
          d="M 33.5 14.1 Q 34.8 15.1, 36.1 14.1"
          stroke="var(--bg-primary)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
