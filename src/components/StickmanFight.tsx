import React, { useEffect, useRef, useState } from 'react';

interface StickmanFightProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

type WeaponMode = 'fists' | 'sword' | 'gun' | 'power';
type StoryAct = 'intro' | 'approach' | 'clash' | 'gunfight' | 'power_clash' | 'climax';

interface Fighter {
  id: 'kuro' | 'aka';
  name: string;
  color: string;
  x: number;
  y: number;
  vx: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  jumpProgress: number;
  isJumping: boolean;
  dir: 1 | -1;
  weapon: WeaponMode;
  pose: 'idle' | 'run' | 'attack' | 'aim' | 'hit' | 'charge';
  poseTimer: number;
  poseDuration: number;
  walkPhase: number;
  speech: string | null;
  speechTimer: number;
}

interface FxParticle {
  id: number;
  type: 'slash' | 'bullet' | 'bolt' | 'fireball' | 'ring' | 'spark' | 'muzzle';
  x: number;
  y: number;
  vx: number;
  vy: number;
  dir: 1 | -1;
  color: string;
  life: number;
  maxLife: number;
  size: number;
}

interface Surface {
  left: number;
  right: number;
  top: number;
}

const INTRO_LINES: [string, string][] = [
  ["You're on my wavy line.", "Make me move, pixel."],
  ["Ready for round two?", "I never stopped training."],
  ["Nice boxes. Let's spar.", "Bring it on!"],
];

const CLASH_LINES = ['Too slow!', 'Parried!', 'Watch the edge!', 'Not bad!', 'Dodge this!'];
const GUN_LINES = ['Eat lead!', 'Nice aim!', 'Missed me!', 'Take cover!'];
const POWER_LINES: Record<'kuro' | 'aka', string[]> = {
  kuro: ['AZURE_STRIKE!', 'LIGHTNING_DASH!', 'TEMPEST!'],
  aka: ['CRIMSON_FLARE!', 'SOLAR_BLAST!', 'INFERNO!'],
};
const CLIMAX_LINES: [string, string][] = [
  ['Okay... truce for now?', 'Deal. Next section is mine.'],
  ['Huff... that was close.', 'Same time tomorrow.'],
  ['Draw?', 'Until the next scroll!'],
];

export const StickmanFight: React.FC<StickmanFightProps> = ({ containerRef }) => {
  const rafRef = useRef<number | null>(null);
  const fxIdRef = useRef(1);
  const stateRef = useRef({
    f1: {
      id: 'kuro' as const,
      name: 'Kuro',
      color: '#74c0fc',
      x: 180,
      y: 300,
      vx: 0,
      startX: 180,
      startY: 300,
      targetX: 180,
      targetY: 300,
      jumpProgress: 0,
      isJumping: false,
      dir: 1 as 1 | -1,
      weapon: 'sword' as WeaponMode,
      pose: 'idle' as Fighter['pose'],
      poseTimer: 0,
      poseDuration: 0.35,
      walkPhase: 0,
      speech: null as string | null,
      speechTimer: 0,
    },
    f2: {
      id: 'aka' as const,
      name: 'Aka',
      color: '#ff6b6b',
      x: 290,
      y: 300,
      vx: 0,
      startX: 290,
      startY: 300,
      targetX: 290,
      targetY: 300,
      jumpProgress: 0,
      isJumping: false,
      dir: -1 as 1 | -1,
      weapon: 'sword' as WeaponMode,
      pose: 'idle' as Fighter['pose'],
      poseTimer: 0,
      poseDuration: 0.35,
      walkPhase: 0,
      speech: null as string | null,
      speechTimer: 0,
    },
    act: 'intro' as StoryAct,
    actTimer: 0.7,
    stepInAct: 0,
    fx: [] as FxParticle[],
    lastTime: 0,
    initialized: false,
  });

  const [, setTick] = useState(0);

  useEffect(() => {
    const getSurfaces = (): Surface[] => {
      const main = containerRef.current;
      if (!main) return [{ left: 60, right: 600, top: 320 }];
      const mainRect = main.getBoundingClientRect();
      const els = Array.from(
        main.querySelectorAll('[data-project-card="true"], .border-box, .wavy-divider-track')
      ) as HTMLElement[];

      const list: Surface[] = [];
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.width > 110 && r.height > 8) {
          list.push({
            left: r.left - mainRect.left + 24,
            right: r.right - mainRect.left - 24,
            top: r.top - mainRect.top + (el.classList.contains('wavy-divider-track') ? 6 : 0),
          });
        }
      }
      return list.length > 0 ? list : [{ left: 60, right: Math.max(240, mainRect.width - 60), top: 320 }];
    };

    const spawnFx = (p: Omit<FxParticle, 'id'>) => {
      stateRef.current.fx.push({ ...p, id: fxIdRef.current++ });
    };

    const jumpFighterTo = (f: Fighter, x: number, y: number) => {
      f.startX = f.x;
      f.startY = f.y;
      f.targetX = x;
      f.targetY = y;
      f.jumpProgress = 0;
      f.isJumping = true;
      f.vx = 0;
      f.dir = x >= f.x ? 1 : -1;
    };

    const jumpBothToRandomSurface = () => {
      const surfaces = getSurfaces();
      const surf = surfaces[Math.floor(Math.random() * surfaces.length)];
      const span = Math.max(60, surf.right - surf.left);
      const mid = surf.left + span * (0.25 + Math.random() * 0.5);
      const gap = Math.min(95, span * 0.35);
      jumpFighterTo(stateRef.current.f1, Math.max(surf.left, mid - gap), surf.top);
      jumpFighterTo(stateRef.current.f2, Math.min(surf.right, mid + gap), surf.top);
    };

    const animate = (now: number) => {
      const s = stateRef.current;
      if (!s.lastTime) s.lastTime = now;
      const dt = Math.min(0.05, (now - s.lastTime) / 1000);
      s.lastTime = now;

      if (!s.initialized) {
        s.initialized = true;
        const surfaces = getSurfaces();
        const first = surfaces[0];
        const mid = (first.left + first.right) * 0.5;
        s.f1.x = mid - 75;
        s.f1.y = first.top;
        s.f2.x = mid + 75;
        s.f2.y = first.top;
      }

      for (const f of [s.f1, s.f2]) {
        if (f.speechTimer > 0) {
          f.speechTimer -= dt;
          if (f.speechTimer <= 0) f.speech = null;
        }
        if (f.poseTimer > 0) {
          f.poseTimer -= dt;
          if (f.poseTimer <= 0) f.pose = 'idle';
        }

        // Smooth knockback / dash velocity with damping
        if (!f.isJumping && Math.abs(f.vx) > 1) {
          f.x += f.vx * dt;
          f.vx *= Math.exp(-7 * dt);
        } else if (!f.isJumping) {
          f.vx = 0;
        }

        if (f.isJumping) {
          f.jumpProgress += dt * 1.85;
          if (f.jumpProgress >= 1) {
            f.jumpProgress = 1;
            f.isJumping = false;
            f.x = f.targetX;
            f.y = f.targetY;
          } else {
            const t = f.jumpProgress;
            f.x = f.startX + (f.targetX - f.startX) * t;
            const linearY = f.startY + (f.targetY - f.startY) * t;
            f.y = linearY - Math.sin(t * Math.PI) * 62;
            f.walkPhase += dt * 12;
          }
        } else if (f.pose === 'run') {
          f.walkPhase += dt * 15;
        } else {
          f.walkPhase += dt * 2.5;
        }
      }

      // Update FX particles
      for (const p of s.fx) {
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.type === 'spark') {
          p.vy += 260 * dt;
        }
        if (p.type === 'bullet' || p.type === 'fireball') {
          const target = p.color === s.f1.color ? s.f2 : s.f1;
          if (!target.isJumping && Math.abs(p.x - target.x) < 16 && Math.abs(p.y - (target.y - 18)) < 22) {
            p.life = 0;
            target.pose = 'hit';
            target.poseDuration = 0.42;
            target.poseTimer = 0.42;
            target.vx = p.dir * 95;
            spawnFx({ type: 'ring', x: target.x, y: target.y - 18, vx: 0, vy: 0, dir: 1, color: p.color, life: 0.35, maxLife: 0.35, size: 24 });
            for (let k = 0; k < 7; k++) {
              spawnFx({
                type: 'spark',
                x: target.x,
                y: target.y - 18,
                vx: (Math.random() - 0.5) * 180,
                vy: (Math.random() - 0.85) * 150,
                dir: 1,
                color: p.color,
                life: 0.38,
                maxLife: 0.38,
                size: 3,
              });
            }
          }
        }
      }
      s.fx = s.fx.filter((p) => p.life > 0);

      // Smooth running approach during 'approach'
      if (s.act === 'approach' && !s.f1.isJumping && !s.f2.isJumping) {
        const dist = Math.abs(s.f2.x - s.f1.x);
        if (dist > 44) {
          const mid = (s.f1.x + s.f2.x) * 0.5;
          s.f1.dir = mid >= s.f1.x ? 1 : -1;
          s.f2.dir = mid >= s.f2.x ? 1 : -1;
          s.f1.pose = 'run';
          s.f2.pose = 'run';
          s.f1.x += s.f1.dir * 135 * dt;
          s.f2.x += s.f2.dir * 135 * dt;
        } else {
          s.f1.pose = 'idle';
          s.f2.pose = 'idle';
          s.act = 'clash';
          s.stepInAct = 0;
          s.actTimer = 0.15;
        }
      }

      // Story director
      s.actTimer -= dt;
      if (s.act !== 'approach' && s.actTimer <= 0 && !s.f1.isJumping && !s.f2.isJumping) {
        if (s.act === 'intro') {
          if (s.stepInAct === 0) {
            const pair = INTRO_LINES[Math.floor(Math.random() * INTRO_LINES.length)];
            s.f1.dir = s.f2.x >= s.f1.x ? 1 : -1;
            s.f2.dir = (-s.f1.dir) as 1 | -1;
            s.f1.speech = pair[0];
            s.f1.speechTimer = 1.9;
            s.stepInAct = 1;
            s.actTimer = 1.4;
          } else if (s.stepInAct === 1) {
            const pair = INTRO_LINES[Math.floor(Math.random() * INTRO_LINES.length)];
            s.f2.speech = pair[1];
            s.f2.speechTimer = 1.8;
            s.stepInAct = 2;
            s.actTimer = 1.4;
          } else {
            s.f1.weapon = 'sword';
            s.f2.weapon = Math.random() < 0.65 ? 'sword' : 'fists';
            s.act = 'approach';
            s.stepInAct = 0;
          }
        } else if (s.act === 'clash') {
          const attacker = s.stepInAct % 2 === 0 ? s.f1 : s.f2;
          const defender = attacker === s.f1 ? s.f2 : s.f1;
          attacker.dir = defender.x >= attacker.x ? 1 : -1;
          defender.dir = (-attacker.dir) as 1 | -1;

          // Smooth dash & knockback instead of teleporting
          attacker.vx = attacker.dir * 85;
          attacker.pose = 'attack';
          attacker.poseDuration = 0.36;
          attacker.poseTimer = 0.36;

          defender.pose = Math.random() < 0.45 ? 'hit' : 'attack';
          defender.poseDuration = 0.36;
          defender.poseTimer = 0.36;
          if (defender.pose === 'hit') {
            defender.vx = attacker.dir * 70;
          }

          const clashX = (attacker.x + defender.x) * 0.5;
          spawnFx({
            type: 'slash',
            x: clashX,
            y: attacker.y - 18,
            vx: 0,
            vy: 0,
            dir: attacker.dir,
            color: attacker.color,
            life: 0.3,
            maxLife: 0.3,
            size: 28,
          });
          spawnFx({
            type: 'ring',
            x: clashX,
            y: attacker.y - 18,
            vx: 0,
            vy: 0,
            dir: 1,
            color: '#ffd43b',
            life: 0.25,
            maxLife: 0.25,
            size: 16,
          });
          for (let k = 0; k < 4; k++) {
            spawnFx({
              type: 'spark',
              x: clashX,
              y: attacker.y - 18,
              vx: (Math.random() - 0.5) * 160,
              vy: (Math.random() - 0.8) * 130,
              dir: 1,
              color: '#ffd43b',
              life: 0.3,
              maxLife: 0.3,
              size: 3,
            });
          }

          if (Math.random() < 0.55) {
            attacker.speech = CLASH_LINES[Math.floor(Math.random() * CLASH_LINES.length)];
            attacker.speechTimer = 1.2;
          }

          s.stepInAct++;
          if (s.stepInAct >= 4) {
            s.act = Math.random() < 0.5 ? 'gunfight' : 'power_clash';
            s.stepInAct = 0;
            jumpBothToRandomSurface();
            s.actTimer = 1.1;
          } else {
            s.actTimer = 0.55;
          }
        } else if (s.act === 'gunfight') {
          const shooter = s.stepInAct % 2 === 0 ? s.f1 : s.f2;
          const target = shooter === s.f1 ? s.f2 : s.f1;
          shooter.weapon = 'gun';
          target.weapon = Math.random() < 0.5 ? 'gun' : 'sword';
          shooter.dir = target.x >= shooter.x ? 1 : -1;
          target.dir = (-shooter.dir) as 1 | -1;

          shooter.pose = 'aim';
          shooter.poseDuration = 0.38;
          shooter.poseTimer = 0.38;
          shooter.vx = -shooter.dir * 35; // recoil

          spawnFx({
            type: 'muzzle',
            x: shooter.x + shooter.dir * 18,
            y: shooter.y - 22,
            vx: 0,
            vy: 0,
            dir: shooter.dir,
            color: '#ffe066',
            life: 0.12,
            maxLife: 0.12,
            size: 10,
          });
          spawnFx({
            type: 'bullet',
            x: shooter.x + shooter.dir * 18,
            y: shooter.y - 22,
            vx: shooter.dir * 360,
            vy: (Math.random() - 0.5) * 16,
            dir: shooter.dir,
            color: shooter.color,
            life: 0.9,
            maxLife: 0.9,
            size: 12,
          });

          if (Math.random() < 0.55) {
            shooter.speech = GUN_LINES[Math.floor(Math.random() * GUN_LINES.length)];
            shooter.speechTimer = 1.2;
          }

          if (Math.random() < 0.5) {
            jumpFighterTo(target, target.x + (Math.random() - 0.5) * 130, target.y);
          }

          s.stepInAct++;
          if (s.stepInAct >= 4) {
            s.act = 'power_clash';
            s.stepInAct = 0;
            s.actTimer = 0.8;
          } else {
            s.actTimer = 0.65;
          }
        } else if (s.act === 'power_clash') {
          const caster = s.stepInAct % 2 === 0 ? s.f1 : s.f2;
          const foe = caster === s.f1 ? s.f2 : s.f1;
          caster.weapon = 'power';
          caster.dir = foe.x >= caster.x ? 1 : -1;
          caster.pose = 'charge';
          caster.poseDuration = 0.58;
          caster.poseTimer = 0.58;

          const lines = POWER_LINES[caster.id];
          caster.speech = lines[Math.floor(Math.random() * lines.length)];
          caster.speechTimer = 1.5;

          if (caster.id === 'kuro') {
            spawnFx({
              type: 'bolt',
              x: foe.x,
              y: foe.y - 80,
              vx: 0,
              vy: 0,
              dir: 1,
              color: caster.color,
              life: 0.45,
              maxLife: 0.45,
              size: 80,
            });
            foe.pose = 'hit';
            foe.poseDuration = 0.45;
            foe.poseTimer = 0.45;
            foe.vx = caster.dir * 85;
            spawnFx({ type: 'ring', x: foe.x, y: foe.y - 18, vx: 0, vy: 0, dir: 1, color: caster.color, life: 0.4, maxLife: 0.4, size: 28 });
          } else {
            spawnFx({
              type: 'fireball',
              x: caster.x + caster.dir * 16,
              y: caster.y - 20,
              vx: caster.dir * 250,
              vy: 0,
              dir: caster.dir,
              color: caster.color,
              life: 1.2,
              maxLife: 1.2,
              size: 12,
            });
          }

          s.stepInAct++;
          if (s.stepInAct >= 3) {
            s.act = 'climax';
            s.stepInAct = 0;
            s.actTimer = 1.0;
          } else {
            s.actTimer = 0.9;
          }
        } else if (s.act === 'climax') {
          if (s.stepInAct === 0) {
            const pair = CLIMAX_LINES[Math.floor(Math.random() * CLIMAX_LINES.length)];
            s.f1.weapon = 'fists';
            s.f2.weapon = 'fists';
            s.f1.speech = pair[0];
            s.f1.speechTimer = 1.8;
            s.stepInAct = 1;
            s.actTimer = 1.4;
          } else if (s.stepInAct === 1) {
            const pair = CLIMAX_LINES[Math.floor(Math.random() * CLIMAX_LINES.length)];
            s.f2.speech = pair[1];
            s.f2.speechTimer = 1.8;
            s.stepInAct = 2;
            s.actTimer = 1.6;
          } else {
            s.act = 'intro';
            s.stepInAct = 0;
            jumpBothToRandomSurface();
            s.actTimer = 1.3;
          }
        }
      }

      setTick((t) => (t + 1) % 100000);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [containerRef]);

  const s = stateRef.current;

  const renderFighter = (f: Fighter) => {
    const tPose = f.poseDuration > 0 ? 1 - Math.max(0, f.poseTimer / f.poseDuration) : 1;
    const isRun = f.pose === 'run';
    const isAttack = f.pose === 'attack';
    const isAim = f.pose === 'aim';
    const isHit = f.pose === 'hit';
    const isCharge = f.pose === 'charge';

    // Smooth continuous limb kinematics
    const breathe = f.pose === 'idle' && !f.isJumping ? Math.sin(f.walkPhase) * 1.1 : 0;
    const hoverY = isCharge ? -5 - Math.sin(tPose * Math.PI) * 4 : 0;
    const lean = isHit
      ? -18 * Math.sin(tPose * Math.PI)
      : isRun
        ? 14
        : isAttack
          ? -10 + tPose * 28
          : isCharge
            ? -8
            : f.isJumping
              ? 10
              : 0;

    // Articulated 2-segment legs
    const stride1 = isRun || f.isJumping ? Math.sin(f.walkPhase) * 7 : isAttack ? 8 : 4;
    const kneeLift1 = isRun || f.isJumping ? Math.max(0, -Math.cos(f.walkPhase)) * 5 : 0;
    const stride2 = isRun || f.isJumping ? Math.sin(f.walkPhase + Math.PI) * 7 : isAttack ? -6 : -4;
    const kneeLift2 = isRun || f.isJumping ? Math.max(0, -Math.cos(f.walkPhase + Math.PI)) * 5 : 0;

    // Smooth sword slash sweep (-120deg windup -> +35deg follow-through)
    const weaponArmAngle = isAttack
      ? -120 + tPose * 155
      : isAim
        ? -12 * Math.exp(-tPose * 5) // gun recoil kick
        : isCharge
          ? -115 + Math.sin(tPose * Math.PI * 3) * 10
          : isRun
            ? Math.sin(f.walkPhase) * 28
            : f.isJumping
              ? -45
              : 24 + breathe * 3;

    const backArmAngle = isRun
      ? -Math.sin(f.walkPhase) * 28
      : isCharge
        ? -130
        : isAttack
          ? 40
          : 150 - breathe * 3;

    return (
      <div
        key={f.id}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          transform: `translate3d(${f.x - 22}px, ${f.y - 38 + hoverY}px, 0)`,
          pointerEvents: 'none',
          zIndex: 18,
          willChange: 'transform',
        }}
        aria-hidden="true"
      >
        {f.speech && (
          <div
            className="mono"
            style={{
              position: 'absolute',
              bottom: '44px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'var(--bg-primary)',
              color: f.color,
              border: `1px solid ${f.color}`,
              padding: '3px 7px',
              fontSize: '9px',
              whiteSpace: 'nowrap',
              zIndex: 25,
            }}
          >
            {f.speech}
          </div>
        )}

        <svg width="44" height="40" viewBox="0 0 44 40" fill="none" style={{ overflow: 'visible' }}>
          <g transform={`translate(22, 38) scale(${f.dir}, 1) rotate(${lean.toFixed(1)}) translate(-22, -38)`}>
            {isCharge && (
              <circle
                cx="22"
                cy="20"
                r={12 + Math.sin(tPose * Math.PI * 4) * 3}
                stroke={f.color}
                strokeWidth="1.2"
                strokeDasharray="3 3"
                opacity="0.7"
              />
            )}

            {/* Head */}
            <circle cx="22" cy={8 + breathe * 0.5} r="4.2" stroke={f.color} strokeWidth="1.9" fill="var(--bg-primary)" />

            {/* Torso */}
            <path d={`M 22 ${12.2 + breathe * 0.5} L 22 ${25 + breathe * 0.2}`} stroke={f.color} strokeWidth="2" strokeLinecap="round" />

            {/* Articulated back leg (hip -> knee -> foot) */}
            <path
              d={`M 22 ${25 + breathe * 0.2} L ${22 + stride2 * 0.65} ${31 - kneeLift2 * 0.6} L ${22 + stride2} ${37 - kneeLift2}`}
              stroke={f.color}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.75"
            />

            {/* Articulated front leg (hip -> knee -> foot) */}
            <path
              d={`M 22 ${25 + breathe * 0.2} L ${22 + stride1 * 0.65} ${31 - kneeLift1 * 0.6} L ${22 + stride1} ${37 - kneeLift1}`}
              stroke={f.color}
              strokeWidth="1.95"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Back arm */}
            <g transform={`translate(22, ${15 + breathe * 0.4}) rotate(${backArmAngle.toFixed(1)})`}>
              <path d="M 0 0 L 6 4 L 11 2" stroke={f.color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
            </g>

            {/* Weapon / front arm */}
            <g transform={`translate(22, ${15 + breathe * 0.4}) rotate(${weaponArmAngle.toFixed(1)})`}>
              <path d="M 0 0 L 6 2 L 11 0" stroke={f.color} strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" />
              {f.weapon === 'sword' && (
                <path d="M 11 0 L 24 -7 M 10 -2 L 12 2" stroke={f.color} strokeWidth="1.6" strokeLinecap="round" />
              )}
              {f.weapon === 'gun' && (
                <path d="M 10 -1 L 17 -1 L 17 1.5 M 12 0 L 12 3.5" stroke={f.color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </g>
          </g>
        </svg>
      </div>
    );
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 18,
      }}
      aria-hidden="true"
    >
      {renderFighter(s.f1)}
      {renderFighter(s.f2)}

      {s.fx.map((p) => {
        const alpha = Math.max(0, p.life / p.maxLife);
        if (p.type === 'slash') {
          return (
            <svg
              key={p.id}
              width="40"
              height="40"
              viewBox="0 0 40 40"
              style={{
                position: 'absolute',
                left: p.x - 20,
                top: p.y - 20,
                opacity: alpha,
                transform: `scaleX(${p.dir}) scale(${1 + (1 - alpha) * 0.25})`,
                pointerEvents: 'none',
              }}
            >
              <path d="M 6 6 Q 32 20, 8 34" stroke={p.color} strokeWidth="2.6" strokeLinecap="round" fill="none" />
            </svg>
          );
        }
        if (p.type === 'muzzle') {
          return (
            <div
              key={p.id}
              style={{
                position: 'absolute',
                left: p.x - 5,
                top: p.y - 5,
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: p.color,
                boxShadow: `0 0 12px ${p.color}`,
                opacity: alpha,
              }}
            />
          );
        }
        if (p.type === 'bullet') {
          return (
            <div
              key={p.id}
              style={{
                position: 'absolute',
                left: p.x - 6,
                top: p.y - 1.5,
                width: '12px',
                height: '3px',
                borderRadius: '2px',
                background: p.color,
                boxShadow: `0 0 8px ${p.color}`,
              }}
            />
          );
        }
        if (p.type === 'fireball') {
          return (
            <div
              key={p.id}
              style={{
                position: 'absolute',
                left: p.x - 7,
                top: p.y - 7,
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: `radial-gradient(circle, #ffe066 20%, ${p.color} 75%)`,
                boxShadow: `0 0 14px ${p.color}`,
              }}
            />
          );
        }
        if (p.type === 'bolt') {
          return (
            <svg
              key={p.id}
              width="28"
              height="80"
              viewBox="0 0 28 80"
              style={{
                position: 'absolute',
                left: p.x - 14,
                top: p.y,
                opacity: alpha,
                pointerEvents: 'none',
              }}
            >
              <path d="M 16 0 L 6 28 L 16 32 L 4 64 L 20 38 L 10 30 Z" fill={p.color} />
            </svg>
          );
        }
        if (p.type === 'ring') {
          const scale = 1 + (1 - alpha) * 1.5;
          return (
            <div
              key={p.id}
              style={{
                position: 'absolute',
                left: p.x - p.size * 0.5,
                top: p.y - p.size * 0.5,
                width: `${p.size}px`,
                height: `${p.size}px`,
                borderRadius: '50%',
                border: `1.5px solid ${p.color}`,
                opacity: alpha,
                transform: `scale(${scale})`,
              }}
            />
          );
        }
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: p.x - 2,
              top: p.y - 2,
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              background: p.color,
              opacity: alpha,
            }}
          />
        );
      })}
    </div>
  );
};
