import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, usePresence } from 'framer-motion';
import { ASCII_STICKERS, type AsciiStickerKey } from '../data/asciiStickers';

export type AsciiAnimStyle = 'crumble' | 'matrix' | 'explode' | 'typewriter' | 'random';
export const ASCII_ANIM_STYLES: AsciiAnimStyle[] = ['crumble', 'matrix', 'explode', 'typewriter', 'random'];

interface AsciiStickerProps {
  artKey: AsciiStickerKey;
  targetWidth?: number;
  targetHeight?: string;
  fontSize?: string;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  initial?: any;
  animate?: any;
  exit?: any;
  transition?: any;
  whileHover?: any;
}

interface CharParticle {
  ch: string;
  tx: number;
  ty: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  delay: number;
  alpha: number;
}

const MONO_FONT = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
const CONCRETE_STYLES: Exclude<AsciiAnimStyle, 'random'>[] = ['crumble', 'matrix', 'explode', 'typewriter'];

function getActiveAnimConfig(): { enabled: boolean; style: Exclude<AsciiAnimStyle, 'random'> } {
  if (typeof window === 'undefined') return { enabled: true, style: 'crumble' };
  const enabled = localStorage.getItem('ascii-anim-enabled') !== 'false';
  const saved = (localStorage.getItem('ascii-anim-style') as AsciiAnimStyle | null) || 'random';
  if (saved === 'random') {
    return {
      enabled,
      style: CONCRETE_STYLES[Math.floor(Math.random() * CONCRETE_STYLES.length)],
    };
  }
  const style = saved && CONCRETE_STYLES.includes(saved as any) ? (saved as Exclude<AsciiAnimStyle, 'random'>) : 'crumble';
  return { enabled, style };
}

/**
 * Renders a character sticker as monospace ASCII art sized to match the original image,
 * with configurable canvas-based character animations on appear and disappear.
 */
export const AsciiSticker: React.FC<AsciiStickerProps> = ({
  artKey,
  targetWidth,
  targetHeight,
  fontSize,
  className = '',
  style,
  onClick,
  whileHover,
}) => {
  const art = ASCII_STICKERS[artKey];
  const preRef = useRef<HTMLPreElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPresent, safeToRemove] = usePresence();
  const [phase, setPhase] = useState<'entering' | 'idle' | 'exiting'>(() =>
    getActiveAnimConfig().enabled ? 'entering' : 'idle'
  );
  const rafRef = useRef<number | null>(null);

  const { lines, maxCols, rows } = useMemo(() => {
    const split = art.split('\n');
    const cols = Math.max(...split.map((l) => l.length), 1);
    return { lines: split, maxCols: cols, rows: Math.max(split.length, 1) };
  }, [art]);

  const computedFontSize = useMemo(() => {
    if (fontSize) return fontSize;
    if (targetHeight) {
      return `calc((${targetHeight}) / ${rows})`;
    }
    if (targetWidth) {
      return `${(targetWidth / (maxCols * 0.6)).toFixed(2)}px`;
    }
    return '7px';
  }, [fontSize, targetWidth, targetHeight, maxCols, rows]);

  useEffect(() => {
    if (!isPresent) {
      if (getActiveAnimConfig().enabled) {
        setPhase('exiting');
      } else {
        safeToRemove?.();
      }
    } else {
      setPhase((prev) => (prev === 'exiting' ? 'entering' : prev));
    }
  }, [isPresent, safeToRemove]);

  useEffect(() => {
    if (phase === 'idle') return;
    const { enabled, style: animStyle } = getActiveAnimConfig();
    if (!enabled) {
      if (phase === 'entering') setPhase('idle');
      else safeToRemove?.();
      return;
    }

    const pre = preRef.current;
    const canvas = canvasRef.current;
    if (!pre || !canvas) return;

    const rect = pre.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    const padX = 56;
    const padTop = 90;
    const padBottom = 110;
    const cw = w + padX * 2;
    const ch = h + padTop + padBottom;
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    canvas.style.width = `${cw}px`;
    canvas.style.height = `${ch}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const computed = getComputedStyle(pre);
    const pxSize = parseFloat(computed.fontSize) || 7;
    const color = computed.color || '#ffffff';
    const charW = w / maxCols;
    const lineH = h / rows;
    const centerX = w * 0.5;
    const centerY = h * 0.5;

    const particles: CharParticle[] = [];
    for (let r = 0; r < lines.length; r++) {
      const line = lines[r];
      for (let c = 0; c < line.length; c++) {
        const chVal = line[c];
        if (chVal === ' ') continue;
        const tx = c * charW;
        const ty = r * lineH;

        if (phase === 'entering') {
          if (animStyle === 'matrix') {
            particles.push({
              ch: chVal,
              tx,
              ty,
              x: tx,
              y: -30 - (c % 5) * 18,
              vx: 0,
              vy: 0,
              delay: (c / maxCols) * 0.25 + (r / rows) * 0.12,
              alpha: 0,
            });
          } else if (animStyle === 'explode') {
            const ang = Math.atan2(ty - centerY, tx - centerX) + (Math.random() - 0.5) * 0.5;
            const dist = 45 + Math.random() * 65;
            particles.push({
              ch: chVal,
              tx,
              ty,
              x: tx + Math.cos(ang) * dist,
              y: ty + Math.sin(ang) * dist,
              vx: 0,
              vy: 0,
              delay: Math.random() * 0.18,
              alpha: 0,
            });
          } else if (animStyle === 'typewriter') {
            particles.push({
              ch: chVal,
              tx,
              ty,
              x: tx - 4,
              y: ty,
              vx: 0,
              vy: 0,
              delay: (r / rows) * 0.35 + (c / maxCols) * 0.08,
              alpha: 0,
            });
          } else {
            // crumble / rain
            particles.push({
              ch: chVal,
              tx,
              ty,
              x: tx + (Math.random() - 0.5) * 14,
              y: ty - 45 - Math.random() * 70,
              vx: 0,
              vy: 0,
              delay: ((rows - r) / rows) * 0.22 + Math.random() * 0.14,
              alpha: 0,
            });
          }
        } else {
          if (animStyle === 'matrix') {
            particles.push({
              ch: chVal,
              tx,
              ty,
              x: tx,
              y: ty,
              vx: 0,
              vy: 90 + (c % 4) * 35,
              delay: (c / maxCols) * 0.22,
              alpha: 1,
            });
          } else if (animStyle === 'explode') {
            const ang = Math.atan2(ty - centerY, tx - centerX) + (Math.random() - 0.5) * 0.6;
            const spd = 90 + Math.random() * 140;
            particles.push({
              ch: chVal,
              tx,
              ty,
              x: tx,
              y: ty,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 40,
              delay: Math.random() * 0.08,
              alpha: 1,
            });
          } else if (animStyle === 'typewriter') {
            particles.push({
              ch: chVal,
              tx,
              ty,
              x: tx,
              y: ty,
              vx: 50,
              vy: 20,
              delay: (r / rows) * 0.3,
              alpha: 1,
            });
          } else {
            particles.push({
              ch: chVal,
              tx,
              ty,
              x: tx,
              y: ty,
              vx: (Math.random() - 0.5) * 75,
              vy: -20 + Math.random() * 45,
              delay: (r / rows) * 0.18 + Math.random() * 0.16,
              alpha: 1,
            });
          }
        }
      }
    }

    let startTime = 0;
    let lastTime = 0;
    const enterDur = animStyle === 'typewriter' ? 0.22 : 0.52;
    const exitTotal = 0.95;

    const frame = (now: number) => {
      if (!startTime) {
        startTime = now;
        lastTime = now;
      }
      const elapsed = (now - startTime) / 1000;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);
      ctx.font = `${pxSize}px ${MONO_FONT}`;
      ctx.textBaseline = 'top';
      ctx.fillStyle = color;

      let allDone = true;

      for (const p of particles) {
        const localT = elapsed - p.delay;
        if (phase === 'entering') {
          if (localT <= 0) {
            allDone = false;
            continue;
          }
          const progress = Math.min(1, localT / enterDur);
          if (progress < 1) allDone = false;
          const ease = 1 - Math.pow(1 - progress, 3);
          const curX = p.x + (p.tx - p.x) * ease;
          const curY = p.y + (p.ty - p.y) * ease;
          ctx.globalAlpha = ease;
          ctx.fillText(p.ch, padX + curX, padTop + curY);
        } else {
          if (localT <= 0) {
            allDone = false;
            ctx.globalAlpha = 1;
            ctx.fillText(p.ch, padX + p.x, padTop + p.y);
            continue;
          }
          if (animStyle === 'crumble' || animStyle === 'explode') {
            p.vy += 460 * dt;
          } else if (animStyle === 'matrix') {
            p.vy += 260 * dt;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          const fadeDur = animStyle === 'typewriter' ? 0.25 : 0.62;
          p.alpha = Math.max(0, 1 - localT / fadeDur);
          if (p.alpha > 0.01) {
            allDone = false;
            ctx.globalAlpha = p.alpha;
            ctx.fillText(p.ch, padX + p.x, padTop + p.y);
          }
        }
      }

      if (phase === 'entering' && allDone) {
        setPhase('idle');
        return;
      }
      if (phase === 'exiting' && (allDone || elapsed >= exitTotal)) {
        safeToRemove?.();
        return;
      }

      rafRef.current = requestAnimationFrame(frame);
    };

    rafRef.current = requestAnimationFrame(frame);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [phase, lines, maxCols, rows, safeToRemove]);

  return (
    <motion.div
      className={`ascii-sticker ${className}`}
      onClick={onClick}
      whileHover={whileHover ?? { scale: 1.03, filter: 'brightness(1.15)' }}
      style={{
        position: 'relative',
        display: 'inline-block',
        userSelect: 'none',
        pointerEvents: 'auto',
        cursor: onClick ? 'pointer' : 'default',
        color: 'var(--accent)',
        ...style,
      }}
    >
      <pre
        ref={preRef}
        style={{
          fontFamily: MONO_FONT,
          fontSize: computedFontSize,
          lineHeight: 1.0,
          letterSpacing: '0px',
          margin: 0,
          padding: 0,
          whiteSpace: 'pre',
          color: 'inherit',
          opacity: phase === 'idle' ? 1 : 0,
          transition: 'color 0.25s ease',
        }}
      >
        {art}
      </pre>

      {phase !== 'idle' && (
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute',
            left: '-56px',
            top: '-90px',
            pointerEvents: 'none',
          }}
        />
      )}
    </motion.div>
  );
};
