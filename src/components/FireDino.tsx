import React, { useEffect, useRef, useState } from 'react';

interface FireDinoProps {
  gridRef: React.RefObject<HTMLDivElement | null>;
  projectCount: number;
  onBurnCard: (index: number | null) => void;
  onHealCard: (index: number | null) => void;
}

type DinoPhase = 'idle' | 'entering' | 'breathing' | 'leaving';

/**
 * Organic fire-breathing dinosaur that stomps up to a random project card,
 * scorches it with animated flames, walks away, and lets the card heal.
 */
export const FireDino: React.FC<FireDinoProps> = ({
  gridRef,
  projectCount,
  onBurnCard,
  onHealCard,
}) => {
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef({
    phase: 'idle' as DinoPhase,
    x: -70,
    y: 120,
    targetX: 100,
    exitX: -70,
    dir: 1 as 1 | -1,
    stridePhase: 0,
    flamePhase: 0,
    phaseTimer: 2.2, // initial wait before first visit
    targetIndex: 0,
    lastTime: 0,
  });

  const [, setTick] = useState(0);

  useEffect(() => {
    const pickTargetCard = () => {
      const grid = gridRef.current;
      const s = stateRef.current;
      if (!grid || projectCount === 0) return;

      const cards = Array.from(grid.querySelectorAll('[data-project-card="true"]')) as HTMLElement[];
      if (cards.length === 0) return;

      const gridRect = grid.getBoundingClientRect();
      const idx = Math.floor(Math.random() * cards.length);
      const cardRect = cards[idx].getBoundingClientRect();

      s.targetIndex = idx;
      const cardCenterY = cardRect.top - gridRect.top + cardRect.height * 0.42;
      s.y = cardCenterY;

      // Enter from whichever side is cleaner (left side of card if card isn't at far left, else right)
      const relLeft = cardRect.left - gridRect.left;
      const relRight = cardRect.right - gridRect.left;
      const fromLeft = relLeft > 40 || Math.random() < 0.5;

      if (fromLeft) {
        s.x = -68;
        s.targetX = Math.max(4, relLeft - 52);
        s.exitX = -72;
        s.dir = 1;
      } else {
        s.x = gridRect.width + 12;
        s.targetX = Math.min(gridRect.width - 56, relRight - 4);
        s.exitX = gridRect.width + 72;
        s.dir = -1;
      }

      s.phase = 'entering';
      s.stridePhase = 0;
    };

    const animate = (now: number) => {
      const s = stateRef.current;
      if (!s.lastTime) s.lastTime = now;
      const dt = Math.min(0.05, (now - s.lastTime) / 1000);
      s.lastTime = now;

      if (s.phase === 'idle') {
        s.phaseTimer -= dt;
        if (s.phaseTimer <= 0) {
          pickTargetCard();
        }
      } else if (s.phase === 'entering') {
        const speed = 78;
        s.stridePhase += dt * 9;
        const diff = s.targetX - s.x;
        if (Math.abs(diff) <= speed * dt) {
          s.x = s.targetX;
          s.phase = 'breathing';
          s.phaseTimer = 1.8;
          s.flamePhase = 0;
          onBurnCard(s.targetIndex);
        } else {
          s.x += Math.sign(diff) * speed * dt;
        }
      } else if (s.phase === 'breathing') {
        s.flamePhase += dt * 16;
        s.phaseTimer -= dt;
        if (s.phaseTimer <= 0) {
          s.phase = 'leaving';
          s.dir = s.exitX < s.x ? -1 : 1;
          onHealCard(s.targetIndex);
        }
      } else if (s.phase === 'leaving') {
        const speed = 82;
        s.stridePhase += dt * 9.5;
        const diff = s.exitX - s.x;
        if (Math.abs(diff) <= speed * dt) {
          s.x = s.exitX;
          s.phase = 'idle';
          s.phaseTimer = 6.5 + Math.random() * 4.5;
        } else {
          s.x += Math.sign(diff) * speed * dt;
        }
      }

      setTick((t) => (t + 1) % 100000);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [gridRef, projectCount, onBurnCard, onHealCard]);

  const s = stateRef.current;
  if (s.phase === 'idle') return null;

  const isWalking = s.phase === 'entering' || s.phase === 'leaving';
  const isBreathing = s.phase === 'breathing';

  const leg1 = isWalking ? Math.sin(s.stridePhase) * 4.5 : 0;
  const leg1Lift = isWalking ? Math.max(0, -Math.cos(s.stridePhase)) * 4.2 : 0;
  const leg2 = isWalking ? Math.sin(s.stridePhase + Math.PI) * 4.5 : 0;
  const leg2Lift = isWalking ? Math.max(0, -Math.cos(s.stridePhase + Math.PI)) * 4.2 : 0;
  const bob = isWalking ? Math.abs(Math.sin(s.stridePhase)) * -1.8 : Math.sin(s.flamePhase * 0.5) * 0.6;
  const tailWag = Math.sin((isWalking ? s.stridePhase : s.flamePhase) * 0.6) * 3.2;
  const jawOpen = isBreathing ? 4.2 + Math.sin(s.flamePhase * 0.8) * 0.9 : 0;
  const flameFlicker = Math.sin(s.flamePhase) * 3.5;
  const flameFlicker2 = Math.cos(s.flamePhase * 1.3) * 2.8;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        transform: `translate3d(${s.x}px, ${s.y - 26}px, 0) scaleX(${s.dir})`,
        transformOrigin: '32px 26px',
        pointerEvents: 'none',
        zIndex: 20,
        willChange: 'transform',
      }}
      aria-hidden="true"
    >
      <svg width="118" height="52" viewBox="0 0 118 52" fill="none" style={{ overflow: 'visible' }}>
        {/* Organic fire breath */}
        {isBreathing && (
          <g>
            {/* Outer orange flame */}
            <path
              d={`M 55 17
                  C 68 ${11 + flameFlicker * 0.5}, 86 ${6 + flameFlicker}, 106 ${12 - flameFlicker2}
                  C 96 ${18 + flameFlicker2 * 0.5}, 110 ${22 + flameFlicker}, 114 ${26 - flameFlicker}
                  C 98 ${28 + flameFlicker2}, 78 ${27 + flameFlicker * 0.4}, 55 21 Z`}
              fill="#ff6b35"
              opacity="0.88"
            />
            {/* Mid amber flame */}
            <path
              d={`M 56 17.5
                  C 67 ${13 + flameFlicker2 * 0.4}, 82 ${11 + flameFlicker * 0.7}, 96 ${16 - flameFlicker}
                  C 88 ${20 + flameFlicker * 0.4}, 98 ${23 - flameFlicker2}, 100 ${25 + flameFlicker2 * 0.4}
                  C 84 ${25 - flameFlicker * 0.3}, 70 ${24 + flameFlicker2 * 0.3}, 56 20 Z`}
              fill="#ffa94d"
              opacity="0.92"
            />
            {/* Hot yellow core */}
            <path
              d={`M 56 18
                  C 65 ${15.5 + flameFlicker * 0.3}, 75 ${15 - flameFlicker2 * 0.5}, 83 ${18 + flameFlicker * 0.4}
                  C 75 ${21 - flameFlicker * 0.3}, 65 ${21.5 + flameFlicker2 * 0.2}, 56 19.5 Z`}
              fill="#ffe066"
            />
            {/* Floating ember sparks */}
            <circle cx={88 + flameFlicker * 1.4} cy={9 - Math.abs(flameFlicker2)} r="1.4" fill="#ffd43b" opacity="0.9" />
            <circle cx={102 - flameFlicker2 * 1.2} cy={30 + Math.abs(flameFlicker)} r="1.2" fill="#ff922b" opacity="0.85" />
            <circle cx={76 + flameFlicker2} cy={28 + Math.abs(flameFlicker2)} r="1.0" fill="#ff6b35" opacity="0.8" />
          </g>
        )}

        {/* Far leg */}
        <path
          d={`M 26 ${32 + bob} Q ${24 + leg2 * 0.4} ${38 - leg2Lift * 0.4}, ${25 + leg2} ${45 - leg2Lift}`}
          stroke="var(--accent)"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Organic T-Rex / Dino body + sweeping tail + dorsal ridges */}
        <path
          d={`M 3 ${25 + tailWag * 0.5 + bob}
              C 10 ${29 + tailWag * 0.3 + bob}, 17 ${29 + bob}, 22 ${23 + bob}
              C 24 ${18 + bob}, 28 ${13 + bob}, 34 ${11 + bob}
              C 36 ${9.2 + bob}, 38 ${9.8 + bob}, 38.5 ${11.2 + bob}
              C 40 ${9.8 + bob}, 42 ${10.5 + bob}, 42.5 ${12 + bob}
              C 45 ${10.5 + bob}, 50 ${10 + bob}, 54.5 ${12 + bob}
              C 57 ${13.2 + bob}, 57.5 ${16 + bob}, 55.5 ${17 + bob}
              L 46 ${17.5 + bob}
              L 54 ${19 + jawOpen + bob}
              C 54.5 ${21 + jawOpen + bob}, 51 ${22.5 + jawOpen + bob}, 45 ${22 + bob}
              C 42 ${25 + bob}, 40 ${30 + bob}, 35 ${34 + bob}
              C 30 ${37.5 + bob}, 22 ${37 + bob}, 16 ${34 + bob}
              C 10 ${31.5 + bob}, 5 ${29 + tailWag * 0.4 + bob}, 3 ${25 + tailWag * 0.5 + bob} Z`}
          fill="var(--accent)"
        />

        {/* Tiny organic fore-arm */}
        <path
          d={`M 39 ${24 + bob} Q 43 ${25 + bob}, 45 ${27 + bob}`}
          stroke="var(--accent)"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Near leg */}
        <path
          d={`M 30 ${33 + bob} Q ${29 + leg1 * 0.4} ${39 - leg1Lift * 0.4}, ${30 + leg1} ${46 - leg1Lift}`}
          stroke="var(--accent)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Eye */}
        <circle cx="48.5" cy={13.6 + bob} r="1.35" fill="var(--bg-primary)" />
      </svg>
    </div>
  );
};
