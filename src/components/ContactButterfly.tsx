import React, { useEffect, useRef, useState } from 'react';

interface ContactButterflyProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  count?: number;
}

interface ButterflyState {
  id: number;
  scale: number;
  opacity: number;
  x: number;
  y: number;
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  targetX: number;
  targetY: number;
  targetIndex: number;
  flightProgress: number;
  flightDuration: number;
  isFlying: boolean;
  restTimer: number;
  wingPhase: number;
  tilt: number;
}

function createButterfly(id: number): ButterflyState {
  const scales = [0.95, 0.8, 1.05, 0.75];
  const opacities = [0.95, 0.82, 0.9, 0.78];
  return {
    id,
    scale: scales[id % scales.length],
    opacity: opacities[id % opacities.length],
    x: 40 + id * 75,
    y: -20 - id * 8,
    startX: 40 + id * 75,
    startY: -20 - id * 8,
    ctrlX: 100 + id * 60,
    ctrlY: -50,
    targetX: 120 + id * 70,
    targetY: 4,
    targetIndex: -1,
    flightProgress: 0,
    flightDuration: 1.4 + id * 0.2,
    isFlying: true,
    restTimer: 0,
    wingPhase: id * 1.7,
    tilt: 0,
  };
}

/**
 * A group of organic butterflies that flutter across the Contact section
 * and gently perch directly on the contact pill buttons.
 */
export const ContactButterfly: React.FC<ContactButterflyProps> = ({ containerRef, count = 4 }) => {
  const rafRef = useRef<number | null>(null);
  const butterfliesRef = useRef<ButterflyState[]>(
    Array.from({ length: count }, (_, i) => createButterfly(i))
  );
  const lastTimeRef = useRef(0);
  const [, setTick] = useState(0);

  useEffect(() => {
    const pickNextTarget = (b: ButterflyState) => {
      const container = containerRef.current;
      if (!container) return;

      const pills = Array.from(container.querySelectorAll('a, button')) as HTMLElement[];
      if (pills.length === 0) return;

      const containerRect = container.getBoundingClientRect();
      let idx = Math.floor(Math.random() * pills.length);
      if (pills.length > 1 && idx === b.targetIndex) {
        idx = (idx + 1) % pills.length;
      }
      b.targetIndex = idx;

      const pillRect = pills[idx].getBoundingClientRect();
      // Land directly on the pill's top surface/border
      const relX = pillRect.left - containerRect.left + pillRect.width * (0.2 + Math.random() * 0.6);
      const relY = pillRect.top - containerRect.top + 3;

      b.startX = b.x;
      b.startY = b.y;
      b.targetX = relX;
      b.targetY = relY;

      const midX = (b.startX + b.targetX) * 0.5 + (Math.random() - 0.5) * 85;
      const arcLift = 28 + Math.random() * 38;
      b.ctrlX = midX;
      b.ctrlY = Math.min(b.startY, b.targetY) - arcLift;

      const dist = Math.hypot(b.targetX - b.startX, b.targetY - b.startY);
      b.flightDuration = Math.max(1.1, Math.min(2.4, dist / 135 + 0.65));
      b.flightProgress = 0;
      b.isFlying = true;
    };

    const initTimers = butterfliesRef.current.map((b, i) =>
      setTimeout(() => pickNextTarget(b), 200 + i * 350)
    );

    const animate = (now: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = now;
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      for (const b of butterfliesRef.current) {
        if (b.isFlying) {
          b.wingPhase += dt * 22;
          b.flightProgress += dt / b.flightDuration;

          if (b.flightProgress >= 1) {
            b.flightProgress = 1;
            b.x = b.targetX;
            b.y = b.targetY;
            b.isFlying = false;
            b.restTimer = 2.4 + Math.random() * 2.8;
            b.tilt = (Math.random() - 0.5) * 16;
          } else {
            const rawT = b.flightProgress;
            const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;
            const inv = 1 - t;

            const baseX = inv * inv * b.startX + 2 * inv * t * b.ctrlX + t * t * b.targetX;
            const baseY = inv * inv * b.startY + 2 * inv * t * b.ctrlY + t * t * b.targetY;

            const flutterAmp = Math.sin(rawT * Math.PI);
            const wobbleX = Math.sin(now * 0.008 + b.id * 2.1) * 5.5 * flutterAmp;
            const wobbleY = Math.cos(now * 0.012 + b.id * 1.4) * 4.5 * flutterAmp;

            const prevX = b.x;
            const prevY = b.y;
            b.x = baseX + wobbleX;
            b.y = baseY + wobbleY;

            const dx = b.x - prevX;
            const dy = b.y - prevY;
            if (Math.hypot(dx, dy) > 0.05) {
              const targetTilt = Math.max(-32, Math.min(32, dx * 6 + dy * 2));
              b.tilt += (targetTilt - b.tilt) * 0.18;
            }
          }
        } else {
          b.wingPhase += dt * 2.5;
          b.restTimer -= dt;
          if (b.restTimer <= 0) {
            pickNextTarget(b);
          }
        }
      }

      setTick((t) => (t + 1) % 100000);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      initTimers.forEach(clearTimeout);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [containerRef]);

  return (
    <>
      {butterfliesRef.current.map((b) => {
        const flap = b.isFlying
          ? 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(b.wingPhase))
          : 0.65 + 0.35 * (0.5 + 0.5 * Math.sin(b.wingPhase));

        const wingLiftY = b.isFlying ? Math.sin(b.wingPhase) * 1.4 : Math.sin(b.wingPhase) * 0.5;

        return (
          <div
            key={b.id}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              opacity: b.opacity,
              // Anchor at (14, 15) so the butterfly perches right on the pill's top edge
              transform: `translate3d(${b.x - 14}px, ${b.y - 15}px, 0) scale(${b.scale}) rotate(${b.tilt.toFixed(1)}deg)`,
              transformOrigin: '14px 15px',
              pointerEvents: 'none',
              zIndex: 15,
              willChange: 'transform',
            }}
            aria-hidden="true"
          >
            <svg width="28" height="24" viewBox="0 0 28 24" fill="none">
              <g transform={`translate(14, 13) scale(${flap}, 1) translate(-14, -13)`}>
                <path
                  d={`M 13.5 12.5
                      C 10.5 ${6.5 + wingLiftY}, 3 ${3.5 + wingLiftY}, 2.2 ${7.5 + wingLiftY}
                      C 1.5 ${11 + wingLiftY}, 6.5 13.8, 13.2 13.8 Z`}
                  fill="var(--accent)"
                  opacity="0.92"
                />
                <path
                  d={`M 13.2 13.8
                      C 8.5 13.8, 4.5 16, 5.8 18.8
                      C 7.2 21.2, 11.5 19.2, 13.4 15.6 Z`}
                  fill="var(--accent)"
                  opacity="0.78"
                />
                <circle cx="7.2" cy={8.6 + wingLiftY * 0.6} r="1.2" fill="var(--bg-primary)" opacity="0.32" />
              </g>

              <g transform={`translate(14, 13) scale(${flap}, 1) translate(-14, -13)`}>
                <path
                  d={`M 14.5 12.5
                      C 17.5 ${6.5 + wingLiftY}, 25 ${3.5 + wingLiftY}, 25.8 ${7.5 + wingLiftY}
                      C 26.5 ${11 + wingLiftY}, 21.5 13.8, 14.8 13.8 Z`}
                  fill="var(--accent)"
                  opacity="0.92"
                />
                <path
                  d={`M 14.8 13.8
                      C 19.5 13.8, 23.5 16, 22.2 18.8
                      C 20.8 21.2, 16.5 19.2, 14.6 15.6 Z`}
                  fill="var(--accent)"
                  opacity="0.78"
                />
                <circle cx="20.8" cy={8.6 + wingLiftY * 0.6} r="1.2" fill="var(--bg-primary)" opacity="0.32" />
              </g>

              <path
                d="M 14 8.5 C 14.6 11, 14.6 15.5, 14 18.2 C 13.4 15.5, 13.4 11, 14 8.5 Z"
                fill="var(--accent)"
              />
              <path
                d="M 13.6 9 C 12.6 6.8, 11.2 5.6, 10.2 5.8"
                stroke="var(--accent)"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
              <path
                d="M 14.4 9 C 15.4 6.8, 16.8 5.6, 17.8 5.8"
                stroke="var(--accent)"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </svg>
          </div>
        );
      })}
    </>
  );
};
