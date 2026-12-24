import React, { useEffect, useRef, useState } from 'react';
import { CONTAINER_PADDING_X, getWaveOffsetY } from '../utils/waveMath';

interface HoppingBirdProps {
  containerWidth: number;
}

interface Crumb {
  id: number;
  x: number;
}

/**
 * Organic songbird that hops from crumb to crumb along the wavy divider,
 * pecking to eat each seed before seeking the next one.
 */
export const HoppingBird: React.FC<HoppingBirdProps> = ({ containerWidth }) => {
  const rafRef = useRef<number | null>(null);
  const nextCrumbId = useRef(1);
  const stateRef = useRef({
    x: CONTAINER_PADDING_X + 120,
    dir: 1 as 1 | -1,
    hopProgress: 0,
    isHopping: false,
    hopStartX: CONTAINER_PADDING_X + 120,
    hopEndX: CONTAINER_PADDING_X + 148,
    pauseTimer: 0.6,
    peckPhase: 0,
    isPecking: false,
    targetCrumbId: null as number | null,
    crumbs: [] as Crumb[],
    blinkTimer: 2.0,
    isBlinking: false,
    lastTime: 0,
  });

  const [, setTick] = useState(0);

  useEffect(() => {
    const minX = CONTAINER_PADDING_X + 24;
    const maxX = Math.max(minX + 60, containerWidth - CONTAINER_PADDING_X - 48);

    const spawnCrumb = (): Crumb => ({
      id: nextCrumbId.current++,
      x: minX + Math.random() * (maxX - minX),
    });

    if (stateRef.current.crumbs.length === 0) {
      stateRef.current.crumbs = [spawnCrumb(), spawnCrumb(), spawnCrumb()];
    }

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

      // Keep 2-3 crumbs on the line
      if (s.crumbs.length < 2) {
        s.crumbs.push(spawnCrumb());
      }

      if (s.isHopping) {
        s.hopProgress += dt * 2.7;
        if (s.hopProgress >= 1) {
          s.hopProgress = 0;
          s.isHopping = false;
          s.x = s.hopEndX;

          // Check if we reached a crumb
          const reachedIdx = s.crumbs.findIndex((c) => Math.abs(c.x - (s.x + 16)) < 14);
          if (reachedIdx !== -1) {
            s.isPecking = true;
            s.peckPhase = 0;
            s.pauseTimer = 0.85;
            s.targetCrumbId = s.crumbs[reachedIdx].id;
          } else {
            s.isPecking = Math.random() < 0.25;
            s.peckPhase = 0;
            s.pauseTimer = 0.25 + Math.random() * 0.45;
          }
        } else {
          s.x = s.hopStartX + (s.hopEndX - s.hopStartX) * s.hopProgress;
        }
      } else {
        if (s.isPecking) {
          s.peckPhase += dt * 11;
        }
        s.pauseTimer -= dt;
        if (s.pauseTimer <= 0) {
          // Eat the crumb if we were pecking at one
          if (s.targetCrumbId !== null) {
            s.crumbs = s.crumbs.filter((c) => c.id !== s.targetCrumbId);
            s.targetCrumbId = null;
            if (s.crumbs.length < 3) {
              s.crumbs.push(spawnCrumb());
            }
          }
          s.isPecking = false;

          // Pick nearest crumb to forage
          const birdCenter = s.x + 16;
          let target = s.crumbs[0];
          let bestDist = Infinity;
          for (const c of s.crumbs) {
            const d = Math.abs(c.x - birdCenter);
            if (d < bestDist) {
              bestDist = d;
              target = c;
            }
          }

          if (target) {
            const diff = target.x - birdCenter;
            s.dir = diff >= 0 ? 1 : -1;
            const step = Math.min(Math.abs(diff), 26 + Math.random() * 10);
            s.hopStartX = s.x;
            s.hopEndX = Math.max(minX - 16, Math.min(maxX, s.x + s.dir * step));
          } else {
            const step = 22;
            s.hopStartX = s.x;
            s.hopEndX = Math.max(minX - 16, Math.min(maxX, s.x + s.dir * step));
          }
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

  const hopArcY = s.isHopping ? -Math.sin(s.hopProgress * Math.PI) * 9.5 : 0;
  const wingLift = s.isHopping ? Math.sin(s.hopProgress * Math.PI * 2) * 3.5 : 0;
  const peckTilt = s.isPecking ? Math.max(0, Math.sin(s.peckPhase)) * 22 : 0;
  const breathe = !s.isHopping ? Math.sin(nowSec * 2.5) * 0.35 : 0;
  const legTuck = s.isHopping ? Math.sin(s.hopProgress * Math.PI) * 2.2 : 0;

  return (
    <>
      {/* Seeds / crumbs resting on the wavy line */}
      {s.crumbs.map((crumb) => {
        const cWaveY = getWaveOffsetY(crumb.x - CONTAINER_PADDING_X, nowSec);
        return (
          <div
            key={crumb.id}
            style={{
              position: 'absolute',
              left: 0,
              bottom: '8px',
              width: '3.5px',
              height: '3.5px',
              borderRadius: '50%',
              background: 'var(--accent)',
              opacity: 0.75,
              transform: `translate3d(${crumb.x}px, ${cWaveY}px, 0)`,
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          />
        );
      })}

      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: '6.5px',
          transform: `translate3d(${s.x}px, ${waveY + hopArcY}px, 0) scaleX(${s.dir}) rotate(${peckTilt.toFixed(1)}deg)`,
          transformOrigin: '16px 21px',
          pointerEvents: 'none',
          willChange: 'transform',
        }}
        aria-hidden="true"
      >
        <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
          <g stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d={`M 13.5 16.5 L ${13 - legTuck * 0.5} ${22 - legTuck}`} />
            <path d={`M 16.5 16.5 L ${17 - legTuck * 0.4} ${22.2 - legTuck}`} />
          </g>

          <path
            d={`M 9.5 ${14 + breathe} C 6 ${13 + breathe}, 3.5 ${10.5 + breathe}, 2.5 ${8.5 + breathe} C 4.5 ${9 + breathe}, 7.5 ${10.5 + breathe}, 10.5 ${12 + breathe} Z`}
            fill="var(--accent)"
          />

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

          <path
            d={`M 12 ${11.8 + breathe}
                C 14.5 ${10 + breathe - wingLift}, 18.5 ${10.5 + breathe - wingLift}, 20 ${13 + breathe - wingLift * 0.4}
                C 17.5 ${14.8 + breathe}, 13.5 ${14.5 + breathe}, 12 ${11.8 + breathe} Z`}
            fill="var(--bg-primary)"
            opacity="0.35"
          />

          {s.isBlinking ? (
            <path d={`M 21.3 ${7.4 + breathe} Q 22.1 ${7.9 + breathe}, 22.9 ${7.4 + breathe}`} stroke="var(--bg-primary)" strokeWidth="1" strokeLinecap="round" />
          ) : (
            <circle cx="22.1" cy={7.4 + breathe} r="0.85" fill="var(--bg-primary)" />
          )}
        </svg>
      </div>
    </>
  );
};
