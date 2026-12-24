import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export type DialogAnimStyle = 'random' | 'paper' | 'shred' | 'smoke';
export const DIALOG_ANIM_STYLES: DialogAnimStyle[] = ['random', 'paper', 'shred', 'smoke'];
const CONCRETE_DIALOG_STYLES: Exclude<DialogAnimStyle, 'random'>[] = ['paper', 'shred', 'smoke'];

function getDialogAnimStyle(): Exclude<DialogAnimStyle, 'random'> {
  if (typeof window === 'undefined') return 'paper';
  const saved = (localStorage.getItem('dialog-anim-style') as DialogAnimStyle | null) || 'random';
  if (saved === 'random' || !CONCRETE_DIALOG_STYLES.includes(saved as any)) {
    return CONCRETE_DIALOG_STYLES[Math.floor(Math.random() * CONCRETE_DIALOG_STYLES.length)];
  }
  return saved as Exclude<DialogAnimStyle, 'random'>;
}

interface TuiDialogProps {
  asciiMode: boolean;
  tail?: 'left' | 'right';
  className?: string;
  style?: React.CSSProperties;
  bubbleStyle?: React.CSSProperties;
  children: React.ReactNode;
  initial?: any;
  animate?: any;
  exit?: any;
  transition?: any;
}

/**
 * Renders character dialogue as a minimal ASCII box in ASCII mode
 * or a rounded speech bubble in image mode, with paper-crumple,
 * shredding, or smoke entrance/exit animations.
 */
export const TuiDialog: React.FC<TuiDialogProps> = ({
  asciiMode,
  tail = 'left',
  className = '',
  style,
  bubbleStyle,
  children,
  transition,
}) => {
  const animStyle = useMemo(() => getDialogAnimStyle(), []);

  const motionVariants = useMemo(() => {
    if (animStyle === 'paper') {
      return {
        initial: { opacity: 0, scale: 0.45, rotate: -7, skewX: 10 },
        animate: { opacity: 1, scale: 1, rotate: 0, skewX: 0 },
        exit: { opacity: 0, scale: 0.32, rotate: 14, skewX: -16, y: 12 },
        transition: transition ?? { type: 'spring', stiffness: 260, damping: 20 },
      };
    }
    if (animStyle === 'shred') {
      return {
        initial: { opacity: 0, clipPath: 'inset(0 0 100% 0)', y: -10 },
        animate: { opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 },
        exit: {
          opacity: 0,
          clipPath: 'polygon(0% 0%, 15% 40%, 30% 10%, 48% 55%, 65% 15%, 82% 60%, 100% 20%, 100% 100%, 0% 100%)',
          y: 42,
          scaleY: 1.12,
          skewX: 4,
        },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
      };
    }
    // smoke
    return {
      initial: { opacity: 0, scale: 0.9, y: 14, filter: 'blur(8px)' },
      animate: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
      exit: { opacity: 0, scale: 1.08, y: -24, filter: 'blur(12px)' },
      transition: { duration: 0.48, ease: 'easeOut' as const },
    };
  }, [animStyle, transition]);

  if (!asciiMode) {
    return (
      <motion.div
        initial={motionVariants.initial}
        animate={motionVariants.animate}
        exit={motionVariants.exit}
        transition={motionVariants.transition}
        className={`pixel-font ${className}`}
        style={{
          ...bubbleStyle,
          ...style,
          fontFamily: 'var(--pixel)',
          fontSize: '13px',
        }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={motionVariants.initial}
      animate={motionVariants.animate}
      exit={motionVariants.exit}
      transition={motionVariants.transition}
      className={`mono tui-dialog ${className}`}
      style={{
        ...bubbleStyle,
        ...style,
        background: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        border: '1px solid color-mix(in srgb, var(--accent) 65%, var(--border-strong))',
        borderLeft: '1px solid color-mix(in srgb, var(--accent) 65%, var(--border-strong))',
        borderRight: '1px solid color-mix(in srgb, var(--accent) 65%, var(--border-strong))',
        borderRadius: '0px',
        padding: '8px 12px',
        boxShadow: 'none',
        fontStyle: 'normal',
      }}
    >
      <div
        style={{
          fontSize: '9px',
          lineHeight: 1,
          letterSpacing: '0.04em',
          color: 'var(--accent)',
          marginBottom: '6px',
          display: 'flex',
          justifyContent: 'space-between',
          opacity: 0.85,
        }}
      >
        <span>{tail === 'left' ? '+--[ msg ]' : '[ msg ]--+'}</span>
        <span>{tail === 'left' ? '--+' : '+--'}</span>
      </div>
      <div className="pixel-font" style={{ fontFamily: 'var(--pixel)', fontSize: '13px', lineHeight: 1.45 }}>
        {children}
      </div>
    </motion.div>
  );
};
