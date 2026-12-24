import React, { useEffect, useRef, useState } from 'react';
import { CONTAINER_PADDING_X, getWaveOffsetY } from '../utils/waveMath';

interface WalkingCatProps {
  containerWidth: number;
}

interface CatEntity {
  x: number;
  dir: 1 | -1;
  phase: number;
  tailPhase: number;
  blinkTimer: number;
  isBlinking: boolean;
}

const renderCatSvg = (
  cat: CatEntity,
  isWalking: boolean,
  nowSec: number,
  opacity = 1
) => {
  const svgBaseX = cat.x - CONTAINER_PADDING_X;
  const backSvgX = cat.dir === 1 ? svgBaseX + 13 : svgBaseX + (48 - 13);
  const frontSvgX = cat.dir === 1 ? svgBaseX + 31 : svgBaseX + (48 - 31);

  const backWaveY = getWaveOffsetY(backSvgX, nowSec);
  const frontWaveY = getWaveOffsetY(frontSvgX, nowSec);
  const midWaveY = Math.min(backWaveY, frontWaveY) - 0.5;
  const slopeDeg = ((Math.atan2(frontWaveY - backWaveY, 18) * 180) / Math.PI) * 0.65;

  const stride = (offset: number, localWaveDelta: number) => {
    if (!isWalking) return { x: 0, y: localWaveDelta, knee: 0 };
    const p = cat.phase + offset;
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

  const bodyBob = isWalking ? Math.abs(Math.sin(cat.phase)) * -1.0 : Math.sin(cat.tailPhase * 0.6) * 0.3;
  const headNod = isWalking ? Math.sin(cat.phase * 2) * 0.65 : Math.sin(cat.tailPhase * 0.5) * 0.45;
  const tailWave1 = Math.sin(cat.tailPhase) * 5.5;
  const tailWave2 = Math.cos(cat.tailPhase * 0.85) * 6.5;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        bottom: '6.5px',
        opacity,
        transform: `translate3d(${cat.x}px, ${midWaveY}px, 0) scaleX(${cat.dir}) rotate(${slopeDeg.toFixed(2)}deg)`,
        transformOrigin: '24px 27px',
        pointerEvents: 'none',
        willChange: 'transform',
      }}
      aria-hidden="true"
    >
      <svg width="48" height="30" viewBox="0 0 48 30" fill="none">
        <path
          d={`M 11 ${14 + bodyBob} C ${5} ${11 + bodyBob + tailWave1 * 0.4}, ${3} ${4 + tailWave2 * 0.5}, ${7 + tailWave1 * 0.45} ${2 + tailWave2 * 0.35}`}
          stroke="var(--accent)"
          strokeWidth="2.3"
          strokeLinecap="round"
        />

        <g opacity="0.65" stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M 13 ${18 + bodyBob} Q ${11 + bl.x * 0.5 - bl.knee * 0.4} ${23 + bl.y * 0.4}, ${12 + bl.x} ${27.5 + bl.y}`} />
          <path d={`M 29 ${17 + bodyBob} Q ${30 + fl.x * 0.5 + fl.knee * 0.5} ${22 + fl.y * 0.4}, ${30 + fl.x} ${27.5 + fl.y}`} />
        </g>

        <path
          d={`M 11 ${14.5 + bodyBob}
              C 13 ${10.5 + bodyBob}, 24 ${10.5 + bodyBob}, 31 ${12.5 + bodyBob}
              C 33.5 ${13.5 + bodyBob}, 34 ${17 + bodyBob}, 31 ${19 + bodyBob}
              C 26 ${20.5 + bodyBob}, 16 ${20 + bodyBob}, 11.5 ${18.5 + bodyBob}
              C 9.5 ${17.5 + bodyBob}, 9.5 ${15.5 + bodyBob}, 11 ${14.5 + bodyBob} Z`}
          fill="var(--accent)"
        />

        <g stroke="var(--accent)" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M 14.5 ${18 + bodyBob} Q ${12.5 + br.x * 0.5 - br.knee * 0.4} ${23 + br.y * 0.4}, ${14 + br.x} ${27.5 + br.y}`} />
          <path d={`M 30.5 ${17 + bodyBob} Q ${32 + fr.x * 0.5 + fr.knee * 0.5} ${22 + fr.y * 0.4}, ${31.5 + fr.x} ${27.5 + fr.y}`} />
        </g>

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
          {cat.isBlinking ? (
            <path d="M 38.2 11.5 Q 39.3 12.2, 40.3 11.5" stroke="var(--bg-primary)" strokeWidth="1.1" strokeLinecap="round" />
          ) : (
            <ellipse cx="39.3" cy="11.4" rx="0.9" ry="1.15" fill="var(--bg-primary)" />
          )}
        </g>
      </svg>
    </div>
  );
};

/**
 * Two organic cats walking along the wavy divider to meet each other,
 * pausing for a nose-to-nose greeting before strolling apart and repeating.
 */
export const WalkingCat: React.FC<WalkingCatProps> = ({ containerWidth }) => {
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef({
    cat1: { x: CONTAINER_PADDING_X + 24, dir: 1 as 1 | -1, phase: 0, tailPhase: 0, blinkTimer: 2.5, isBlinking: false },
    cat2: { x: Math.max(CONTAINER_PADDING_X + 180, containerWidth - CONTAINER_PADDING_X - 72), dir: -1 as 1 | -1, phase: 1.8, tailPhase: 1.2, blinkTimer: 1.8, isBlinking: false },
    mode: 'approach' as 'approach' | 'greet' | 'separate',
    timer: 0,
    lastTime: 0,
  });

  const [, setTick] = useState(0);

  useEffect(() => {
    const animate = (now: number) => {
      const s = stateRef.current;
      if (!s.lastTime) s.lastTime = now;
      const dt = Math.min(0.05, (now - s.lastTime) / 1000);
      s.lastTime = now;

      const updateBlink = (c: CatEntity) => {
        c.tailPhase += dt * 3.1;
        c.blinkTimer -= dt;
        if (c.blinkTimer <= 0) {
          c.isBlinking = !c.isBlinking;
          c.blinkTimer = c.isBlinking ? 0.14 : 2.2 + Math.random() * 3.0;
        }
      };
      updateBlink(s.cat1);
      updateBlink(s.cat2);

      const minX = CONTAINER_PADDING_X + 8;
      const maxX = Math.max(minX + 110, containerWidth - CONTAINER_PADDING_X - 52);

      if (s.mode === 'approach') {
        s.cat1.dir = 1;
        s.cat2.dir = -1;
        s.cat1.x += 34 * dt;
        s.cat2.x -= 30 * dt;
        s.cat1.phase += dt * 6.4;
        s.cat2.phase += dt * 5.8;

        // Meet nose-to-nose (~46px apart center-to-center)
        if (s.cat2.x - s.cat1.x <= 46) {
          s.mode = 'greet';
          s.timer = 2.2;
        }
      } else if (s.mode === 'greet') {
        s.timer -= dt;
        if (s.timer <= 0) {
          s.mode = 'separate';
          s.cat1.dir = -1;
          s.cat2.dir = 1;
        }
      } else {
        s.cat1.dir = -1;
        s.cat2.dir = 1;
        s.cat1.x = Math.max(minX, s.cat1.x - 32 * dt);
        s.cat2.x = Math.min(maxX, s.cat2.x + 32 * dt);
        s.cat1.phase += dt * 6.0;
        s.cat2.phase += dt * 6.0;

        if (s.cat1.x <= minX + 4 && s.cat2.x >= maxX - 4) {
          s.mode = 'approach';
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
  const isWalking = s.mode !== 'greet';
  const meetMidX = (s.cat1.x + s.cat2.x) * 0.5 + 22;
  const meetWaveY = getWaveOffsetY(meetMidX - CONTAINER_PADDING_X, nowSec);

  return (
    <>
      {renderCatSvg(s.cat1, isWalking, nowSec, 1)}
      {renderCatSvg(s.cat2, isWalking, nowSec, 0.85)}
      {s.mode === 'greet' && (
        <div
          className="mono"
          style={{
            position: 'absolute',
            left: 0,
            bottom: '34px',
            transform: `translate3d(${meetMidX - 4}px, ${meetWaveY - Math.abs(Math.sin(nowSec * 3)) * 3}px, 0)`,
            fontSize: '10px',
            color: 'var(--accent)',
            pointerEvents: 'none',
            opacity: 0.9,
          }}
          aria-hidden="true"
        >
          ♥
        </div>
      )}
    </>
  );
};
