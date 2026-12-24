import React from 'react';
import { motion } from 'framer-motion';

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
 * Renders character dialogue as a TUI terminal box in ASCII mode,
 * or as a rounded speech bubble in image mode.
 */
export const TuiDialog: React.FC<TuiDialogProps> = ({
  asciiMode,
  tail = 'left',
  className = '',
  style,
  bubbleStyle,
  children,
  initial,
  animate,
  exit,
  transition,
}) => {
  if (!asciiMode) {
    return (
      <motion.div
        initial={initial}
        animate={animate}
        exit={exit}
        transition={transition}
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
      initial={initial}
      animate={animate}
      exit={exit}
      transition={transition}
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
