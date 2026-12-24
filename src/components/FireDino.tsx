import React, { useEffect, useRef, useState } from 'react';

export type DinoSpecies = 'spino' | 'brachio' | 'stego' | 'sky' | 'rex';

interface FireDinoProps {
  gridRef: React.RefObject<HTMLDivElement | null>;
  projectCount: number;
  onBurnCard: (index: number | null) => void;
  onHealCard: (index: number | null) => void;
}

type DinoPhase = 'idle' | 'entering' | 'breathing' | 'leaving';

const DINO_SPECIES: DinoSpecies[] = ['spino', 'brachio', 'stego', 'sky', 'rex'];

function renderDinoBody(
  species: DinoSpecies,
  bob: number,
  leg1: number,
  leg1Lift: number,
  leg2: number,
  leg2Lift: number,
  tailWag: number,
  jawOpen: number
): { mouthX: number; mouthY: number; body: React.ReactNode } {
  if (species === 'spino') {
    const tan = '#d9a97c';
    const sage = '#668572';
    return {
      mouthX: 58,
      mouthY: 16 + bob,
      body: (
        <>
          {/* Dorsal sail */}
          <path
            d={`M 16 ${26 + bob} C 18 ${13 + bob}, 32 ${13 + bob}, 38 ${22 + bob} Z`}
            fill={sage}
          />
          {/* Far legs */}
          <rect x={20 + leg2 * 0.6} y={34 - leg2Lift + bob} width="5" height="10" rx="2" fill={tan} opacity="0.72" />
          <rect x={34 + leg1 * 0.6} y={34 - leg1Lift + bob} width="5" height="10" rx="2" fill={tan} opacity="0.72" />
          {/* Organic body + tail + neck */}
          <path
            d={`M 3 ${32 + tailWag * 0.4 + bob}
                C 10 ${28 + bob}, 16 ${22 + bob}, 27 ${21 + bob}
                C 35 ${20 + bob}, 41 ${19 + bob}, 45 ${14 + bob}
                C 47 ${10 + bob}, 53 ${9.5 + bob}, 56 ${12 + bob}
                C 58 ${13.5 + bob}, 57 ${16 + bob}, 54 ${16.5 + bob}
                L 49 ${16.8 + bob}
                L 54 ${17.8 + jawOpen + bob}
                C 53 ${20 + jawOpen + bob}, 48 ${20 + bob}, 45 ${23 + bob}
                C 43 ${29 + bob}, 41 ${35 + bob}, 33 ${37 + bob}
                C 24 ${38.5 + bob}, 14 ${37 + bob}, 3 ${32 + tailWag * 0.4 + bob} Z`}
            fill={tan}
          />
          {/* Near legs */}
          <rect x={23 + leg1 * 0.7} y={34 - leg1Lift + bob} width="5.5" height="11" rx="2" fill={tan} />
          <rect x={36 + leg2 * 0.7} y={34 - leg2Lift + bob} width="5.5" height="11" rx="2" fill={tan} />
          {/* Cream polka dots */}
          <circle cx="22" cy={29 + bob} r="1.7" fill="#f7ebd9" opacity="0.85" />
          <circle cx="29" cy={26 + bob} r="1.5" fill="#f7ebd9" opacity="0.85" />
          <circle cx="34" cy={31 + bob} r="1.8" fill="#f7ebd9" opacity="0.85" />
          <circle cx="15" cy={32 + bob} r="1.3" fill="#f7ebd9" opacity="0.85" />
          {/* Tiny arms */}
          <path d={`M 44 ${25 + bob} Q 48 ${25 + bob}, 50 ${26.5 + bob}`} stroke={tan} strokeWidth="2" strokeLinecap="round" />
          <circle cx="52" cy={12.8 + bob} r="1.1" fill="#2b1b0e" />
        </>
      ),
    };
  }

  if (species === 'brachio') {
    const rust = '#c94c24';
    return {
      mouthX: 52,
      mouthY: 11 + bob,
      body: (
        <>
          <rect x={21 + leg2 * 0.6} y={34 - leg2Lift + bob} width="4.5" height="11" rx="2" fill={rust} opacity="0.72" />
          <rect x={34 + leg1 * 0.6} y={34 - leg1Lift + bob} width="4.5" height="11" rx="2" fill={rust} opacity="0.72" />
          <path
            d={`M 2 ${38 + tailWag * 0.4 + bob}
                C 10 ${35 + bob}, 17 ${26 + bob}, 27 ${23 + bob}
                C 34 ${20.5 + bob}, 39 ${14 + bob}, 42 ${8 + bob}
                C 43.5 ${5 + bob}, 49 ${4.5 + bob}, 51.5 ${7.5 + bob}
                C 52.5 ${9 + bob}, 51.5 ${11 + bob}, 49 ${11.5 + bob}
                L 46 ${12 + bob}
                L 50 ${12.5 + jawOpen + bob}
                C 48 ${15 + jawOpen + bob}, 45 ${16 + bob}, 43 ${21 + bob}
                C 41 ${28 + bob}, 39 ${34 + bob}, 32 ${37 + bob}
                C 24 ${39 + bob}, 12 ${39.5 + bob}, 2 ${38 + tailWag * 0.4 + bob} Z`}
            fill={rust}
          />
          <rect x={24 + leg1 * 0.7} y={34 - leg1Lift + bob} width="5" height="11" rx="2" fill={rust} />
          <rect x={36 + leg2 * 0.7} y={34 - leg2Lift + bob} width="5" height="11" rx="2" fill={rust} />
          <circle cx="24" cy={28 + bob} r="1" fill="#fff3e6" opacity="0.85" />
          <circle cx="29" cy={26 + bob} r="0.9" fill="#fff3e6" opacity="0.85" />
          <circle cx="33" cy={29 + bob} r="1" fill="#fff3e6" opacity="0.85" />
          <circle cx="48.5" cy={7.8 + bob} r="1.1" fill="#1a0a04" />
        </>
      ),
    };
  }

  if (species === 'stego') {
    const cocoa = '#5c281c';
    const sage = '#668572';
    return {
      mouthX: 54,
      mouthY: 27 + bob,
      body: (
        <>
          {/* Outlined back plates */}
          {[
            { x: 18, y: 21 },
            { x: 24, y: 17 },
            { x: 31, y: 16 },
            { x: 38, y: 18 },
          ].map((p, i) => (
            <path
              key={i}
              d={`M ${p.x - 3} ${p.y + 4 + bob} L ${p.x} ${p.y - 2 + bob} L ${p.x + 3} ${p.y + 4 + bob} Z`}
              fill="var(--bg-primary)"
              stroke={sage}
              strokeWidth="1.2"
            />
          ))}
          <rect x={20 + leg2 * 0.6} y={35 - leg2Lift + bob} width="5.5" height="9.5" rx="2" fill={cocoa} opacity="0.72" />
          <rect x={35 + leg1 * 0.6} y={35 - leg1Lift + bob} width="5.5" height="9.5" rx="2" fill={cocoa} opacity="0.72" />
          <path
            d={`M 7 ${38 + tailWag * 0.4 + bob}
                C 11 ${30 + bob}, 17 ${20 + bob}, 28 ${19.5 + bob}
                C 37 ${19 + bob}, 43 ${23 + bob}, 47 ${24.5 + bob}
                C 50.5 ${24 + bob}, 53.5 ${25.5 + bob}, 53.5 ${28 + bob}
                L 49 ${28.5 + bob}
                L 53 ${29.5 + jawOpen + bob}
                C 51 ${32 + jawOpen + bob}, 46 ${32 + bob}, 43 ${34 + bob}
                C 38 ${37.5 + bob}, 21 ${38.5 + bob}, 13 ${36.5 + bob}
                C 10 ${37.5 + bob}, 8 ${39 + bob}, 7 ${38 + tailWag * 0.4 + bob} Z`}
            fill={cocoa}
          />
          <rect x={23 + leg1 * 0.7} y={35 - leg1Lift + bob} width="6" height="10" rx="2" fill={cocoa} />
          <rect x={37 + leg2 * 0.7} y={35 - leg2Lift + bob} width="6" height="10" rx="2" fill={cocoa} />
          <circle cx="25" cy={26 + bob} r="1" fill="#f7ebd9" opacity="0.8" />
          <circle cx="31" cy={25 + bob} r="1" fill="#f7ebd9" opacity="0.8" />
          <circle cx="35" cy={28 + bob} r="1" fill="#f7ebd9" opacity="0.8" />
          <circle cx="50" cy={26.5 + bob} r="1" fill="#fff" />
        </>
      ),
    };
  }

  if (species === 'sky') {
    const sky = '#b8d4e8';
    const sage = '#668572';
    return {
      mouthX: 52,
      mouthY: 16 + bob,
      body: (
        <>
          {/* Head crests */}
          <path d={`M 42 ${12 + bob} Q 37 ${9 + bob}, 36 ${11 + bob} Z`} fill={sage} />
          <path d={`M 43 ${15 + bob} Q 38 ${14 + bob}, 37 ${16 + bob} Z`} fill={sage} />
          <rect x={20 + leg2 * 0.6} y={34 - leg2Lift + bob} width="5" height="10" rx="2" fill={sky} opacity="0.72" />
          <rect x={34 + leg1 * 0.6} y={34 - leg1Lift + bob} width="5" height="10" rx="2" fill={sky} opacity="0.72" />
          <path
            d={`M 7 ${20 + tailWag * 0.5 + bob}
                C 10 ${28 + bob}, 17 ${31 + bob}, 27 ${28 + bob}
                C 35 ${26 + bob}, 40 ${19 + bob}, 42 ${14 + bob}
                C 43 ${10 + bob}, 49 ${10 + bob}, 51.5 ${13 + bob}
                C 52.5 ${14.5 + bob}, 51.5 ${16.5 + bob}, 49 ${17 + bob}
                L 46 ${17.5 + bob}
                L 50 ${18 + jawOpen + bob}
                C 48 ${20.5 + jawOpen + bob}, 45 ${22 + bob}, 43 ${27 + bob}
                C 40 ${34 + bob}, 33 ${37 + bob}, 24 ${37.5 + bob}
                C 14 ${37.5 + bob}, 8 ${31 + bob}, 7 ${20 + tailWag * 0.5 + bob} Z`}
            fill={sky}
          />
          <rect x={22 + leg1 * 0.7} y={34 - leg1Lift + bob} width="5.5" height="10.5" rx="2" fill={sky} />
          <rect x={35 + leg2 * 0.7} y={34 - leg2Lift + bob} width="5.5" height="10.5" rx="2" fill={sky} />
          <circle cx="48.5" cy={13.5 + bob} r="1.1" fill="#1b2b38" />
        </>
      ),
    };
  }

  // 'rex' (cute upright tan dino)
  const tan = '#d9a97c';
  const sage = '#668572';
  return {
    mouthX: 50,
    mouthY: 16 + bob,
    body: (
      <>
        {/* Outlined back spikes */}
        {[15, 21, 27].map((y, i) => (
          <path
            key={i}
            d={`M ${25 - i * 2} ${y + bob} L ${21 - i * 2} ${y + 2.5 + bob} L ${25 - i * 2} ${y + 5 + bob} Z`}
            fill="var(--bg-primary)"
            stroke={sage}
            strokeWidth="1.1"
          />
        ))}
        <rect x={26 + leg2 * 0.6} y={35 - leg2Lift + bob} width="5" height="10" rx="2" fill={tan} opacity="0.72" />
        <path
          d={`M 10 ${37 + tailWag * 0.4 + bob}
              C 17 ${34 + bob}, 23 ${28 + bob}, 25 ${19 + bob}
              C 26 ${12 + bob}, 31 ${8 + bob}, 39 ${8 + bob}
              C 46 ${8 + bob}, 50 ${11 + bob}, 49.5 ${14.5 + bob}
              L 43 ${15 + bob}
              L 49 ${16 + jawOpen + bob}
              C 48 ${19 + jawOpen + bob}, 43 ${20 + bob}, 41 ${23 + bob}
              C 42 ${29 + bob}, 40 ${36 + bob}, 33 ${38 + bob}
              C 25 ${39 + bob}, 16 ${39 + bob}, 10 ${37 + tailWag * 0.4 + bob} Z`}
          fill={tan}
        />
        <rect x={31 + leg1 * 0.7} y={35 - leg1Lift + bob} width="5.5" height="10.5" rx="2" fill={tan} />
        <path d={`M 39 ${24 + bob} Q 43 ${25 + bob}, 44 ${27 + bob}`} stroke="#7c522d" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        <circle cx="44" cy={12 + bob} r="1.1" fill="#2b1b0e" />
      </>
    ),
  };
}

/**
 * Group of cute storybook dinosaurs (inspired by 5 distinct species) that
 * randomly stomp up to project cards, breathe fire to scorch them, leave,
 * and let the cards heal themselves.
 */
export const FireDino: React.FC<FireDinoProps> = ({
  gridRef,
  projectCount,
  onBurnCard,
  onHealCard,
}) => {
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef({
    species: 'spino' as DinoSpecies,
    phase: 'idle' as DinoPhase,
    x: -70,
    y: 120,
    targetX: 100,
    exitX: -70,
    dir: 1 as 1 | -1,
    stridePhase: 0,
    flamePhase: 0,
    phaseTimer: 1.8,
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

      s.species = DINO_SPECIES[Math.floor(Math.random() * DINO_SPECIES.length)];
      s.targetIndex = idx;
      s.y = cardRect.top - gridRect.top + cardRect.height * 0.42;

      const relLeft = cardRect.left - gridRect.left;
      const relRight = cardRect.right - gridRect.left;
      const screenLeftX = -gridRect.left - 90;
      const screenRightX = window.innerWidth - gridRect.left + 90;
      const enterFromLeft = Math.random() < 0.5;
      const exitToLeft = Math.random() < 0.5;

      if (enterFromLeft) {
        s.x = screenLeftX;
        s.targetX = relLeft - 52;
        s.dir = 1;
      } else {
        s.x = screenRightX;
        s.targetX = relRight - 6;
        s.dir = -1;
      }

      s.exitX = exitToLeft ? screenLeftX : screenRightX;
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
        const speed = 110;
        s.stridePhase += dt * 10.5;
        const diff = s.targetX - s.x;
        if (Math.abs(diff) <= speed * dt) {
          s.x = s.targetX;
          s.phase = 'breathing';
          s.phaseTimer = 1.9;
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
        const speed = 115;
        s.stridePhase += dt * 11;
        const diff = s.exitX - s.x;
        if (Math.abs(diff) <= speed * dt) {
          s.x = s.exitX;
          s.phase = 'idle';
          s.phaseTimer = 0.4 + Math.random() * 0.8;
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

  const { mouthX, mouthY, body } = renderDinoBody(
    s.species,
    bob,
    leg1,
    leg1Lift,
    leg2,
    leg2Lift,
    tailWag,
    jawOpen
  );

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
        {isBreathing && (
          <g transform={`translate(${mouthX - 55}, ${mouthY - 17})`}>
            <path
              d={`M 55 17
                  C 68 ${11 + flameFlicker * 0.5}, 86 ${6 + flameFlicker}, 106 ${12 - flameFlicker2}
                  C 96 ${18 + flameFlicker2 * 0.5}, 110 ${22 + flameFlicker}, 114 ${26 - flameFlicker}
                  C 98 ${28 + flameFlicker2}, 78 ${27 + flameFlicker * 0.4}, 55 21 Z`}
              fill="#ff6b35"
              opacity="0.88"
            />
            <path
              d={`M 56 17.5
                  C 67 ${13 + flameFlicker2 * 0.4}, 82 ${11 + flameFlicker * 0.7}, 96 ${16 - flameFlicker}
                  C 88 ${20 + flameFlicker * 0.4}, 98 ${23 - flameFlicker2}, 100 ${25 + flameFlicker2 * 0.4}
                  C 84 ${25 - flameFlicker * 0.3}, 70 ${24 + flameFlicker2 * 0.3}, 56 20 Z`}
              fill="#ffa94d"
              opacity="0.92"
            />
            <path
              d={`M 56 18
                  C 65 ${15.5 + flameFlicker * 0.3}, 75 ${15 - flameFlicker2 * 0.5}, 83 ${18 + flameFlicker * 0.4}
                  C 75 ${21 - flameFlicker * 0.3}, 65 ${21.5 + flameFlicker2 * 0.2}, 56 19.5 Z`}
              fill="#ffe066"
            />
            <circle cx={88 + flameFlicker * 1.4} cy={9 - Math.abs(flameFlicker2)} r="1.4" fill="#ffd43b" opacity="0.9" />
            <circle cx={102 - flameFlicker2 * 1.2} cy={30 + Math.abs(flameFlicker)} r="1.2" fill="#ff922b" opacity="0.85" />
          </g>
        )}

        {body}
      </svg>
    </div>
  );
};
