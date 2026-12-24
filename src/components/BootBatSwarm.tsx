import React, { useEffect, useRef } from 'react';
import { ASCII_STICKERS } from '../data/asciiStickers';

interface BootBatSwarmProps {
  onComplete: () => void;
}

interface BatParticle {
  leftCh: string;
  centerCh: string;
  rightCh: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  scale: number;
  flapPhase: number;
  flapSpeed: number;
  wobbleAmp: number;
  wobbleFreq: number;
  delay: number;
  life: number;
  duration: number;
  useAccent: boolean;
}

const MONO_FONT = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Full-screen canvas overlay triggered after boot completes:
 * takes the actual ASCII characters/slices from the boot-screen waifu sticker
 * and animates them as flapping ASCII bats covering the whole page before fading out smoothly.
 */
export const BootBatSwarm: React.FC<BootBatSwarmProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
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

    const rootStyles = getComputedStyle(document.documentElement);
    const textColor = rootStyles.getPropertyValue('--text-primary').trim() || '#f8f9fa';
    const accentColor = rootStyles.getPropertyValue('--accent').trim() || textColor;

    // Parse the boot-screen waifu sticker (ASCII_STICKERS.loading)
    const lines = ASCII_STICKERS.loading.split('\n');
    const numRows = lines.length;
    const numCols = Math.max(...lines.map((l) => l.length));

    // Match LoadingScreen's bottom-left sticker geometry: left: 16px, bottom: 8px, height: max(550px, 80vh)
    const stickerH = Math.max(550, height * 0.8);
    const stickerW = stickerH * (numCols / numRows) * 0.6;
    const originLeft = 16;
    const originTop = height - 8 - stickerH;

    // Group adjacent non-space characters from the waifu sticker into 3-char bat triplets
    const clusters: { leftCh: string; centerCh: string; rightCh: string; x: number; y: number }[] = [];
    for (let r = 0; r < numRows; r++) {
      const line = lines[r];
      let c = 0;
      while (c < line.length) {
        if (line[c] === ' ') {
          c++;
          continue;
        }
        const ch1 = line[c];
        const ch2 = c + 1 < line.length && line[c + 1] !== ' ' ? line[c + 1] : ch1;
        const ch3 = c + 2 < line.length && line[c + 2] !== ' ' ? line[c + 2] : ch1;
        const centerCol = c + 1;

        clusters.push({
          leftCh: ch1,
          centerCh: ch2,
          rightCh: ch3,
          x: originLeft + (centerCol / numCols) * stickerW,
          y: originTop + (r / numRows) * stickerH,
        });
        c += 3;
      }
    }

    const targetCount = Math.min(420, Math.max(220, Math.floor((width * height) / 3800)));
    const step = Math.max(1, Math.floor(clusters.length / targetCount));
    const bats: BatParticle[] = [];

    for (let i = 0; i < clusters.length && bats.length < targetCount; i += step) {
      const src = clusters[i];
      // Spread destinations across the entire viewport so the flock covers the whole page
      const spreadX = Math.random() * width * 1.12 - width * 0.04;
      const spreadY = Math.random() * height * 1.04 - height * 0.06;
      const angle = Math.atan2(spreadY - src.y, spreadX - src.x);
      const speed = 260 + Math.random() * 440;

      bats.push({
        leftCh: src.leftCh,
        centerCh: src.centerCh,
        rightCh: src.rightCh,
        x: src.x,
        y: src.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        targetX: spreadX,
        targetY: spreadY,
        scale: 0.8 + Math.random() * 1.15,
        flapPhase: Math.random() * Math.PI * 2,
        flapSpeed: 12 + Math.random() * 8,
        wobbleAmp: 18 + Math.random() * 30,
        wobbleFreq: 2.4 + Math.random() * 2.4,
        delay: Math.random() * 0.32,
        life: 0,
        duration: 2.15 + Math.random() * 0.85,
        useAccent: Math.random() < 0.25,
      });
    }

    let rafId = 0;
    let lastTime = performance.now();

    const drawStickerBat = (bat: BatParticle, alpha: number) => {
      if (alpha <= 0.01) return;

      const flap = Math.sin(bat.flapPhase);
      const wingLift = flap * 4.8 * bat.scale;
      const wingTilt = flap * 0.38;
      const fontSize = Math.round(11 * bat.scale);
      const wingSpan = 8.5 * bat.scale;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = bat.useAccent ? accentColor : textColor;
      ctx.font = `700 ${fontSize}px ${MONO_FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Center body glyph from the waifu sticker
      ctx.fillText(bat.centerCh, bat.x, bat.y);

      // Left wing glyph from the waifu sticker, flapping and tilting
      ctx.save();
      ctx.translate(bat.x - wingSpan, bat.y - wingLift);
      ctx.rotate(-wingTilt);
      ctx.fillText(bat.leftCh, 0, 0);
      ctx.restore();

      // Right wing glyph from the waifu sticker, flapping and tilting symmetrically
      ctx.save();
      ctx.translate(bat.x + wingSpan, bat.y - wingLift);
      ctx.rotate(wingTilt);
      ctx.fillText(bat.rightCh, 0, 0);
      ctx.restore();

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      let anyAlive = false;

      for (let i = 0; i < bats.length; i++) {
        const b = bats[i];
        if (b.delay > 0) {
          b.delay -= dt;
          anyAlive = true;
          ctx.save();
          ctx.globalAlpha = 0.5;
          ctx.fillStyle = textColor;
          ctx.font = `600 10px ${MONO_FONT}`;
          ctx.fillText(`${b.leftCh}${b.centerCh}${b.rightCh}`, b.x, b.y);
          ctx.restore();
          continue;
        }

        b.life += dt;
        const p = Math.min(1, b.life / b.duration);
        if (p < 1) anyAlive = true;

        b.flapPhase += b.flapSpeed * dt;

        const ease = easeOutCubic(p);
        b.x = b.x + (b.targetX - b.x) * dt * (1.8 + ease * 1.2) + b.vx * dt * 0.28;
        b.y =
          b.y +
          (b.targetY - b.y) * dt * (1.8 + ease * 1.2) +
          b.vy * dt * 0.22 -
          Math.sin(b.life * b.wobbleFreq) * b.wobbleAmp * dt * 2.2;

        const fadeIn = smoothstep(0, 0.14, p);
        const fadeOut = 1 - smoothstep(0.55, 1, p);
        const alpha = fadeIn * fadeOut * 0.92;

        drawStickerBat(b, alpha);
      }

      if (anyAlive) {
        rafId = requestAnimationFrame(tick);
      } else {
        onCompleteRef.current();
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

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
