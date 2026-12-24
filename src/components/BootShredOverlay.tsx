import React, { useLayoutEffect, useRef } from 'react';

export type BgRevealVariant =
  | 'shred'
  | 'smoke'
  | 'fire'
  | 'glitch'
  | 'curtain'
  | 'blinds'
  | 'pixelate'
  | 'iris'
  | 'rain'
  | 'origami'
  | 'blackhole'
  | 'tornado';

export type OpeningEffectStyle = 'bats' | BgRevealVariant | 'random' | 'off';

export const OPENING_EFFECT_STYLES: OpeningEffectStyle[] = [
  'bats',
  'shred',
  'smoke',
  'fire',
  'glitch',
  'curtain',
  'blinds',
  'pixelate',
  'iris',
  'rain',
  'origami',
  'blackhole',
  'tornado',
  'random',
  'off',
];

export const CONCRETE_OPENING_EFFECTS: ('bats' | BgRevealVariant)[] = [
  'bats',
  'shred',
  'smoke',
  'fire',
  'glitch',
  'curtain',
  'blinds',
  'pixelate',
  'iris',
  'rain',
  'origami',
  'blackhole',
  'tornado',
];

interface BootShredOverlayProps {
  variant?: BgRevealVariant;
  onComplete: () => void;
}

const MONO_FONT = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
const RAIN_GLYPHS = '01アイウエオカキクケコ#@*+=~';

function easeInCubic(t: number): number {
  return t * t * t;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Full-screen canvas opening effect supporting multiple solid-background reveal styles:
 * - shred: slices into vertical strips that alternate sliding/tilting away
 * - smoke: dissolves into billowing smoke clouds & drifting ash
 * - fire: burns away with a glowing flame front & rising embers
 * - glitch: fractures into horizontal scan-slices that jitter and snap away
 * - curtain: splits down the center with an accent seam and slides apart
 * - blinds: horizontal slats that flip/collapse open in a staggered wave
 * - pixelate: breaks into a tile grid that shrinks & fades diagonally
 * - iris: expands a glowing accent portal from center outward
 * - rain: vertical digital rain columns melt away the solid background
 * - origami: diagonal geometric shards slide & rotate toward the corners
 * - blackhole: gravitational singularity with accretion ring & spiraling vortex
 * - tornado: sweeping cyclone funnel tears away the background into spinning debris
 */
export const BootShredOverlay: React.FC<BootShredOverlayProps> = ({
  variant = 'shred',
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useLayoutEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onCompleteRef.current();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.scale(dpr, dpr);

    const isDark = (localStorage.getItem('theme') || 'dark') === 'dark';
    const rootStyles = getComputedStyle(document.documentElement);
    const bgColor =
      rootStyles.getPropertyValue('--bg-primary').trim() || (isDark ? '#0d0d0d' : '#f8f9fa');
    const accentColor =
      rootStyles.getPropertyValue('--accent').trim() || (isDark ? '#ffffff' : '#495057');
    const edgeColor = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)';

    // Paint solid background synchronously before first browser paint to prevent any homepage flash
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    // 1. Shred strips
    const strips: {
      x: number;
      w: number;
      vx: number;
      vAngle: number;
      delay: number;
      duration: number;
      life: number;
      direction: number;
    }[] = [];

    if (variant === 'shred') {
      const numStrips = width < 640 ? 14 : 24;
      let cursorX = 0;
      const avgW = width / numStrips;
      for (let i = 0; i < numStrips; i++) {
        const remaining = width - cursorX;
        const w =
          i === numStrips - 1
            ? remaining + 2
            : Math.max(18, avgW * (0.78 + Math.random() * 0.44));
        const distFromCenter = Math.abs(i / (numStrips - 1) - 0.5) * 2;
        const alternatingDir = i % 2 === 0 ? 1 : -1;
        strips.push({
          x: cursorX,
          w: w + 0.75,
          vx: (Math.random() - 0.5) * 90,
          vAngle: (Math.random() - 0.5) * 0.24,
          delay: 0.08 + distFromCenter * 0.26 + Math.random() * 0.08,
          duration: 0.95 + Math.random() * 0.35,
          life: 0,
          direction: alternatingDir,
        });
        cursorX += w;
      }
    }

    // 2. Smoke puffs
    const smokePuffs: {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      delay: number;
      life: number;
      duration: number;
      seed: number;
    }[] = [];

    if (variant === 'smoke') {
      const count = width < 640 ? 65 : 115;
      for (let i = 0; i < count; i++) {
        const col = Math.random();
        const row = Math.random();
        const delay = (1 - row) * 0.55 + Math.random() * 0.25;
        smokePuffs.push({
          x: col * width,
          y: row * height,
          r: (width < 640 ? 55 : 90) + Math.random() * 110,
          vx: (Math.random() - 0.5) * 95,
          vy: -(90 + Math.random() * 150),
          delay,
          life: 0,
          duration: 1.05 + Math.random() * 0.65,
          seed: Math.random() * Math.PI * 2,
        });
      }
    }

    // 3. Fire embers
    const fireEmbers: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      life: number;
      maxLife: number;
      hue: number;
    }[] = [];
    const fireCols = Math.max(24, Math.floor(width / 26));
    const colOffsets = Array.from({ length: fireCols + 1 }, () => Math.random() * 0.22);

    // 4. Glitch slices
    const glitchSlices: {
      y: number;
      h: number;
      dir: number;
      delay: number;
      life: number;
      duration: number;
      tint: boolean;
    }[] = [];

    if (variant === 'glitch') {
      let cy = 0;
      while (cy < height) {
        const h = Math.min(height - cy + 2, 12 + Math.random() * 38);
        glitchSlices.push({
          y: cy,
          h: h + 1,
          dir: Math.random() < 0.5 ? -1 : 1,
          delay: Math.random() * 0.42,
          life: 0,
          duration: 0.45 + Math.random() * 0.35,
          tint: Math.random() < 0.35,
        });
        cy += h;
      }
    }

    // 5. Pixelate tiles
    const pixelTiles: {
      x: number;
      y: number;
      size: number;
      delay: number;
      life: number;
      duration: number;
    }[] = [];

    if (variant === 'pixelate') {
      const tileSize = width < 640 ? 44 : 56;
      const cols = Math.ceil(width / tileSize);
      const rows = Math.ceil(height / tileSize);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const diag = (r / Math.max(1, rows) + c / Math.max(1, cols)) * 0.5;
          pixelTiles.push({
            x: c * tileSize,
            y: r * tileSize,
            size: tileSize + 0.75,
            delay: diag * 0.55 + Math.random() * 0.18,
            life: 0,
            duration: 0.42 + Math.random() * 0.2,
          });
        }
      }
    }

    // 6. Rain columns
    const rainCols: {
      x: number;
      w: number;
      y: number;
      speed: number;
      delay: number;
      glyph: string;
    }[] = [];

    if (variant === 'rain') {
      const colW = width < 640 ? 22 : 26;
      const count = Math.ceil(width / colW);
      for (let i = 0; i < count; i++) {
        rainCols.push({
          x: i * colW,
          w: colW + 0.75,
          y: 0,
          speed: height * (0.95 + Math.random() * 0.7),
          delay: Math.random() * 0.28,
          glyph: RAIN_GLYPHS[Math.floor(Math.random() * RAIN_GLYPHS.length)],
        });
      }
    }

    // 7. Blackhole spiral particles
    const bhParticles: {
      angle: number;
      radius: number;
      speed: number;
      size: number;
      useAccent: boolean;
    }[] = [];

    if (variant === 'blackhole') {
      const maxR = Math.hypot(width / 2, height / 2) * 1.05;
      for (let i = 0; i < 140; i++) {
        bhParticles.push({
          angle: Math.random() * Math.PI * 2,
          radius: 40 + Math.random() * maxR,
          speed: 2.2 + Math.random() * 3.5,
          size: 1.5 + Math.random() * 3.2,
          useAccent: Math.random() < 0.55,
        });
      }
    }

    // 8. Tornado debris & wind rings
    const tornadoDebris: {
      yNorm: number;
      phase: number;
      orbitAmp: number;
      speed: number;
      size: number;
      isChunk: boolean;
    }[] = [];

    if (variant === 'tornado') {
      for (let i = 0; i < 95; i++) {
        const yNorm = Math.random();
        tornadoDebris.push({
          yNorm,
          phase: Math.random() * Math.PI * 2,
          orbitAmp: (1 - yNorm * 0.72) * (width < 640 ? 95 : 155) + 18,
          speed: 7 + Math.random() * 6,
          size: 4 + Math.random() * 14,
          isChunk: Math.random() < 0.45,
        });
      }
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      if (variant === 'shred') {
        let anyAlive = false;
        for (let i = 0; i < strips.length; i++) {
          const s = strips[i];
          if (elapsed < s.delay) {
            anyAlive = true;
            ctx.save();
            ctx.fillStyle = bgColor;
            ctx.fillRect(s.x, 0, s.w, height);
            const sliceProgress = smoothstep(0, s.delay, elapsed);
            if (sliceProgress > 0.2) {
              ctx.strokeStyle = accentColor;
              ctx.globalAlpha = sliceProgress * 0.35;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(s.x, 0);
              ctx.lineTo(s.x, height * sliceProgress);
              ctx.stroke();
            }
            ctx.restore();
            continue;
          }

          s.life += dt;
          const p = Math.min(1, s.life / s.duration);
          if (p < 1) anyAlive = true;

          const moveEase = easeInCubic(p);
          const offsetY = moveEase * (height * 1.15) * s.direction;
          const offsetX = s.vx * p;
          const rot = s.vAngle * p;
          const alpha = 1 - smoothstep(0.62, 1, p);
          if (alpha <= 0.01) continue;

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(s.x + s.w / 2 + offsetX, height / 2 + offsetY);
          ctx.rotate(rot);
          ctx.fillStyle = bgColor;
          ctx.fillRect(-s.w / 2, -height / 2, s.w, height);
          ctx.strokeStyle = edgeColor;
          ctx.lineWidth = 1;
          ctx.strokeRect(-s.w / 2, -height / 2, s.w, height);
          ctx.restore();
        }
        if (anyAlive) rafId = requestAnimationFrame(tick);
        else onCompleteRef.current();
        return;
      }

      if (variant === 'smoke') {
        const totalDur = 2.05;
        const bgFade = 1 - smoothstep(0.75, 1.35, elapsed);

        if (bgFade > 0.01) {
          ctx.save();
          ctx.globalAlpha = bgFade;
          ctx.fillStyle = bgColor;
          ctx.fillRect(0, 0, width, height);

          ctx.globalCompositeOperation = 'destination-out';
          for (let i = 0; i < smokePuffs.length; i++) {
            const p = smokePuffs[i];
            if (elapsed < p.delay) continue;
            const t = Math.min(1, (elapsed - p.delay) / (p.duration * 0.85));
            const holeR = p.r * easeOutCubic(t) * 1.35;
            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, holeR);
            grad.addColorStop(0, 'rgba(0,0,0,1)');
            grad.addColorStop(0.65, 'rgba(0,0,0,0.75)');
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, holeR, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        const smokeRgb = isDark ? '185, 190, 200' : '90, 95, 105';
        let anySmoke = elapsed < totalDur;

        for (let i = 0; i < smokePuffs.length; i++) {
          const p = smokePuffs[i];
          if (elapsed < p.delay) {
            anySmoke = true;
            continue;
          }
          p.life += dt;
          const t = Math.min(1, p.life / p.duration);
          if (t < 1) anySmoke = true;

          p.x += (p.vx + Math.sin(elapsed * 2.5 + p.seed) * 35) * dt;
          p.y += p.vy * dt;

          const curR = p.r * (0.55 + easeOutCubic(t) * 0.95);
          const alpha = smoothstep(0, 0.2, t) * (1 - smoothstep(0.42, 1, t)) * 0.42;
          if (alpha <= 0.008) continue;

          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, curR);
          grad.addColorStop(0, `rgba(${smokeRgb}, ${alpha})`);
          grad.addColorStop(0.55, `rgba(${smokeRgb}, ${alpha * 0.5})`);
          grad.addColorStop(1, `rgba(${smokeRgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, curR, 0, Math.PI * 2);
          ctx.fill();
        }

        if (anySmoke) rafId = requestAnimationFrame(tick);
        else onCompleteRef.current();
        return;
      }

      if (variant === 'fire') {
        const burnDuration = 1.45;
        const progress = Math.min(1, elapsed / burnDuration);
        const colW = width / fireCols;

        if (progress < 1) {
          ctx.save();
          ctx.fillStyle = bgColor;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(width, 0);

          for (let i = fireCols; i >= 0; i--) {
            const x = i * colW;
            const localP = Math.max(0, Math.min(1, progress * 1.24 - colOffsets[i]));
            const wave = Math.sin(elapsed * 14 + i * 0.9) * 14 * (1 - localP);
            const burnY = height * (1 - easeInOutCubic(localP)) + wave;
            ctx.lineTo(x, burnY);
          }
          ctx.closePath();
          ctx.fill();

          ctx.lineWidth = 10;
          ctx.strokeStyle = 'rgba(255, 72, 0, 0.75)';
          ctx.shadowColor = '#ff5500';
          ctx.shadowBlur = 22;
          ctx.beginPath();
          for (let i = 0; i <= fireCols; i++) {
            const x = i * colW;
            const localP = Math.max(0, Math.min(1, progress * 1.24 - colOffsets[i]));
            const wave = Math.sin(elapsed * 14 + i * 0.9) * 14 * (1 - localP);
            const burnY = height * (1 - easeInOutCubic(localP)) + wave;
            if (i === 0) ctx.moveTo(x, burnY);
            else ctx.lineTo(x, burnY);

            if (localP > 0.02 && localP < 0.98 && Math.random() < 0.35) {
              fireEmbers.push({
                x: x + (Math.random() - 0.5) * colW,
                y: burnY,
                vx: (Math.random() - 0.5) * 110,
                vy: -(120 + Math.random() * 240),
                size: 2 + Math.random() * 4.5,
                life: 0,
                maxLife: 0.45 + Math.random() * 0.55,
                hue: 15 + Math.random() * 35,
              });
            }
          }
          ctx.stroke();

          ctx.lineWidth = 3;
          ctx.strokeStyle = '#ffd27d';
          ctx.stroke();
          ctx.restore();
        }

        for (let i = fireEmbers.length - 1; i >= 0; i--) {
          const e = fireEmbers[i];
          e.life += dt;
          if (e.life >= e.maxLife) {
            fireEmbers.splice(i, 1);
            continue;
          }
          e.x += e.vx * dt + Math.sin(elapsed * 10 + i) * 18 * dt;
          e.y += e.vy * dt;
          const alpha = 1 - smoothstep(0.3, 1, e.life / e.maxLife);
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = `hsl(${e.hue}, 100%, 62%)`;
          ctx.shadowColor = `hsl(${e.hue}, 100%, 55%)`;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.size * (1 - (e.life / e.maxLife) * 0.5), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        if (progress < 1 || fireEmbers.length > 0) rafId = requestAnimationFrame(tick);
        else onCompleteRef.current();
        return;
      }

      if (variant === 'glitch') {
        let anyAlive = false;
        for (let i = 0; i < glitchSlices.length; i++) {
          const s = glitchSlices[i];
          if (elapsed < s.delay) {
            anyAlive = true;
            const jitter = elapsed > s.delay - 0.1 ? (Math.random() - 0.5) * 18 : 0;
            ctx.fillStyle = bgColor;
            ctx.fillRect(jitter, s.y, width, s.h);
            if (jitter !== 0 && s.tint) {
              ctx.fillStyle = accentColor;
              ctx.globalAlpha = 0.25;
              ctx.fillRect(0, s.y, width, 2);
              ctx.globalAlpha = 1;
            }
            continue;
          }

          s.life += dt;
          const p = Math.min(1, s.life / s.duration);
          if (p < 1) anyAlive = true;

          const offsetX = easeInCubic(p) * width * 1.1 * s.dir;
          const alpha = 1 - smoothstep(0.55, 1, p);
          if (alpha <= 0.01) continue;

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = bgColor;
          ctx.fillRect(offsetX, s.y, width, s.h);
          if (s.tint) {
            ctx.fillStyle = accentColor;
            ctx.globalAlpha = alpha * 0.45;
            ctx.fillRect(offsetX, s.y, width, 2);
          }
          ctx.restore();
        }

        if (anyAlive) rafId = requestAnimationFrame(tick);
        else onCompleteRef.current();
        return;
      }

      if (variant === 'curtain') {
        const seamDur = 0.22;
        const openDur = 0.85;
        const total = seamDur + openDur;
        if (elapsed >= total) {
          onCompleteRef.current();
          return;
        }

        const halfW = width / 2;
        const openProgress = elapsed < seamDur ? 0 : easeInOutCubic((elapsed - seamDur) / openDur);
        const slide = openProgress * (halfW + 12);
        const alpha = 1 - smoothstep(0.75, 1, openProgress);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = bgColor;
        ctx.fillRect(-slide, 0, halfW + 1, height);
        ctx.fillRect(halfW + slide, 0, halfW + 1, height);

        const seamAlpha = elapsed < seamDur ? elapsed / seamDur : 1 - openProgress;
        ctx.strokeStyle = accentColor;
        ctx.globalAlpha = seamAlpha * 0.85;
        ctx.lineWidth = 2;
        ctx.shadowColor = accentColor;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.moveTo(halfW - slide, 0);
        ctx.lineTo(halfW - slide, height);
        ctx.moveTo(halfW + slide, 0);
        ctx.lineTo(halfW + slide, height);
        ctx.stroke();
        ctx.restore();

        rafId = requestAnimationFrame(tick);
        return;
      }

      if (variant === 'blinds') {
        const numSlats = 14;
        const slatH = height / numSlats;
        let anyAlive = false;

        for (let i = 0; i < numSlats; i++) {
          const delay = (i / numSlats) * 0.42;
          const dur = 0.52;
          const t = Math.max(0, Math.min(1, (elapsed - delay) / dur));
          if (t < 1) anyAlive = true;

          const curH = (slatH + 1) * (1 - easeInOutCubic(t));
          if (curH <= 0.5) continue;

          ctx.save();
          ctx.fillStyle = bgColor;
          ctx.fillRect(0, i * slatH, width, curH);
          ctx.strokeStyle = edgeColor;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, i * slatH + curH);
          ctx.lineTo(width, i * slatH + curH);
          ctx.stroke();
          ctx.restore();
        }

        if (anyAlive) rafId = requestAnimationFrame(tick);
        else onCompleteRef.current();
        return;
      }

      if (variant === 'pixelate') {
        let anyAlive = false;
        for (let i = 0; i < pixelTiles.length; i++) {
          const t = pixelTiles[i];
          if (elapsed < t.delay) {
            anyAlive = true;
            ctx.fillStyle = bgColor;
            ctx.fillRect(t.x, t.y, t.size, t.size);
            continue;
          }
          t.life += dt;
          const p = Math.min(1, t.life / t.duration);
          if (p < 1) anyAlive = true;

          const scale = 1 - easeInCubic(p);
          const alpha = 1 - smoothstep(0.45, 1, p);
          if (scale <= 0.02 || alpha <= 0.01) continue;

          const s = t.size * scale;
          const cx = t.x + t.size / 2;
          const cy = t.y + t.size / 2;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = bgColor;
          ctx.fillRect(cx - s / 2, cy - s / 2, s, s);
          ctx.strokeStyle = edgeColor;
          ctx.lineWidth = 1;
          ctx.strokeRect(cx - s / 2, cy - s / 2, s, s);
          ctx.restore();
        }

        if (anyAlive) rafId = requestAnimationFrame(tick);
        else onCompleteRef.current();
        return;
      }

      if (variant === 'iris') {
        const dur = 1.05;
        if (elapsed >= dur) {
          onCompleteRef.current();
          return;
        }
        const p = easeInOutCubic(elapsed / dur);
        const maxR = Math.hypot(width / 2, height / 2) * 1.05;
        const r = p * maxR;

        ctx.save();
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Glowing accent portal ring
        ctx.save();
        ctx.strokeStyle = accentColor;
        ctx.globalAlpha = (1 - smoothstep(0.75, 1, elapsed / dur)) * 0.85;
        ctx.lineWidth = 2.5;
        ctx.shadowColor = accentColor;
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        rafId = requestAnimationFrame(tick);
        return;
      }

      if (variant === 'rain') {
        let anyAlive = false;
        ctx.font = `700 13px ${MONO_FONT}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = 0; i < rainCols.length; i++) {
          const c = rainCols[i];
          if (elapsed < c.delay) {
            anyAlive = true;
            ctx.fillStyle = bgColor;
            ctx.fillRect(c.x, 0, c.w, height);
            continue;
          }
          c.y += c.speed * dt;
          if (c.y < height + 60) anyAlive = true;

          const remainingH = height - c.y;
          if (remainingH > 0) {
            ctx.fillStyle = bgColor;
            ctx.fillRect(c.x, c.y, c.w, remainingH);
          }

          if (c.y < height + 36) {
            if (Math.random() < 0.25) {
              c.glyph = RAIN_GLYPHS[Math.floor(Math.random() * RAIN_GLYPHS.length)];
            }
            const alpha = c.y > height ? Math.max(0, 1 - (c.y - height) / 60) : 0.9;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = accentColor;
            ctx.shadowColor = accentColor;
            ctx.shadowBlur = 8;
            ctx.fillText(c.glyph, c.x + c.w / 2, c.y);
            ctx.restore();
          }
        }

        if (anyAlive) rafId = requestAnimationFrame(tick);
        else onCompleteRef.current();
        return;
      }

      if (variant === 'blackhole') {
        const dur = 1.65;
        if (elapsed >= dur) {
          onCompleteRef.current();
          return;
        }
        const t = elapsed / dur;
        const cx = width / 2;
        const cy = height / 2;
        const maxR = Math.hypot(cx, cy) * 1.1;

        // Solid background shrinks into the gravitational event horizon, then expands open
        // First 0.35: singularity forms & pulls bg inward; 0.35..1.0: void expands to reveal web
        const voidR = t < 0.28 ? easeOutCubic(t / 0.28) * 58 : 58 + easeInCubic((t - 0.28) / 0.72) * maxR;
        const bgAlpha = 1 - smoothstep(0.75, 1, t);

        if (bgAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = bgAlpha;
          ctx.fillStyle = bgColor;
          ctx.fillRect(0, 0, width, height);
          ctx.globalCompositeOperation = 'destination-out';
          ctx.beginPath();
          ctx.arc(cx, cy, voidR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Swirling accretion ring & inward-spiraling particles
        const ringAlpha = smoothstep(0, 0.12, t) * (1 - smoothstep(0.72, 1, t));
        ctx.save();
        ctx.globalAlpha = ringAlpha;
        ctx.strokeStyle = accentColor;
        ctx.shadowColor = accentColor;
        ctx.shadowBlur = 24;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, voidR + 2, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 1.5;
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.65)' : 'rgba(0,0,0,0.45)';
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(4, voidR * 0.88), 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < bhParticles.length; i++) {
          const p = bhParticles[i];
          p.angle += p.speed * dt * (1.2 + t * 2.5);
          p.radius = Math.max(voidR * 0.7, p.radius - (160 + t * 320) * dt);
          const px = cx + Math.cos(p.angle) * p.radius;
          const py = cy + Math.sin(p.angle) * p.radius;
          const tailX = cx + Math.cos(p.angle - 0.18) * (p.radius + 14);
          const tailY = cy + Math.sin(p.angle - 0.18) * (p.radius + 14);

          ctx.strokeStyle = p.useAccent ? accentColor : edgeColor;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(px, py);
          ctx.stroke();
        }
        ctx.restore();

        rafId = requestAnimationFrame(tick);
        return;
      }

      if (variant === 'tornado') {
        const dur = 1.65;
        if (elapsed >= dur) {
          onCompleteRef.current();
          return;
        }
        const t = elapsed / dur;
        const funnelX = -width * 0.15 + easeInOutCubic(t) * (width * 1.35);
        const bgAlpha = 1 - smoothstep(0.72, 1, t);

        // Solid background gets torn away behind the sweeping cyclone
        if (bgAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = bgAlpha;
          ctx.fillStyle = bgColor;
          ctx.fillRect(0, 0, width, height);

          ctx.globalCompositeOperation = 'destination-out';
          ctx.beginPath();
          ctx.moveTo(0, 0);
          const steps = 20;
          for (let i = 0; i <= steps; i++) {
            const y = (i / steps) * height;
            const yNorm = i / steps;
            const funnelHalfW = (1 - yNorm * 0.65) * (width < 640 ? 90 : 150) + 35;
            const sway = Math.sin(elapsed * 12 + yNorm * 6) * 24;
            ctx.lineTo(funnelX + funnelHalfW + sway, y);
          }
          ctx.lineTo(0, height);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // Draw swirling tornado wind rings & torn background debris
        const funnelAlpha = smoothstep(0, 0.1, t) * (1 - smoothstep(0.75, 1, t));
        ctx.save();
        ctx.globalAlpha = funnelAlpha;

        for (let r = 0; r < 14; r++) {
          const yNorm = r / 13;
          const y = yNorm * height;
          const rx = (1 - yNorm * 0.68) * (width < 640 ? 85 : 140) + 18;
          const ry = rx * 0.24;
          const sway = Math.sin(elapsed * 10 + yNorm * 5) * 22;
          ctx.strokeStyle = r % 3 === 0 ? accentColor : edgeColor;
          ctx.lineWidth = r % 3 === 0 ? 1.8 : 1.2;
          ctx.beginPath();
          ctx.ellipse(funnelX + sway, y, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        for (let i = 0; i < tornadoDebris.length; i++) {
          const d = tornadoDebris[i];
          d.phase += d.speed * dt;
          const y = d.yNorm * height;
          const sway = Math.sin(elapsed * 10 + d.yNorm * 5) * 22;
          const dx = funnelX + sway + Math.cos(d.phase) * d.orbitAmp;
          const dy = y + Math.sin(d.phase) * (d.orbitAmp * 0.22);

          if (d.isChunk) {
            ctx.fillStyle = bgColor;
            ctx.strokeStyle = edgeColor;
            ctx.lineWidth = 1;
            ctx.fillRect(dx - d.size / 2, dy - d.size / 2, d.size, d.size * 0.7);
            ctx.strokeRect(dx - d.size / 2, dy - d.size / 2, d.size, d.size * 0.7);
          } else {
            ctx.fillStyle = accentColor;
            ctx.beginPath();
            ctx.arc(dx, dy, d.size * 0.22, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();

        rafId = requestAnimationFrame(tick);
        return;
      }

      // 10. 'origami': diagonal split into 4 triangular shards sliding & rotating outward
      const dur = 1.05;
      if (elapsed >= dur) {
        onCompleteRef.current();
        return;
      }
      const p = easeInOutCubic(elapsed / dur);
      const alpha = 1 - smoothstep(0.65, 1, elapsed / dur);
      const cx = width / 2;
      const cy = height / 2;
      const dist = Math.hypot(width, height) * 0.65 * p;

      const shards: { pts: [number, number][]; dirX: number; dirY: number; rot: number }[] = [
        { pts: [[0, 0], [width, 0], [cx, cy]], dirX: 0, dirY: -1, rot: -0.18 * p },
        { pts: [[width, 0], [width, height], [cx, cy]], dirX: 1, dirY: 0, rot: 0.18 * p },
        { pts: [[width, height], [0, height], [cx, cy]], dirX: 0, dirY: 1, rot: 0.18 * p },
        { pts: [[0, height], [0, 0], [cx, cy]], dirX: -1, dirY: 0, rot: -0.18 * p },
      ];

      for (const sh of shards) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(cx + sh.dirX * dist, cy + sh.dirY * dist);
        ctx.rotate(sh.rot);
        ctx.translate(-cx, -cy);

        ctx.fillStyle = bgColor;
        ctx.beginPath();
        ctx.moveTo(sh.pts[0][0], sh.pts[0][1]);
        ctx.lineTo(sh.pts[1][0], sh.pts[1][1]);
        ctx.lineTo(sh.pts[2][0], sh.pts[2][1]);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = edgeColor;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
};
