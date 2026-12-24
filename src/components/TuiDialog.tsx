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
        border: '1px solid var(--accent)',
        borderLeft: '1px solid var(--accent)',
        borderRight: '1px solid var(--accent)',
        borderRadius: '0px',
        padding: '0px',
        boxShadow: '4px 4px 0px color-mix(in srgb, var(--accent) 45%, transparent)',
        fontStyle: 'normal',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '4px 10px',
          borderBottom: '1px dashed color-mix(in srgb, var(--accent) 50%, transparent)',
          fontSize: '9px',
          letterSpacing: '0.06em',
          color: 'var(--accent)',
          background: 'color-mix(in srgb, var(--accent) 8%, transparent)',
        }}
      >
        <span>{tail === 'left' ? '┌─[ >_ SYS_MSG ]' : '[ SYS_MSG _< ]─┐'}</span>
        <span>{tail === 'left' ? '─┐' : '┌─'}</span>
      </div>
      <div className="pixel-font" style={{ padding: '10px 12px', fontFamily: 'var(--pixel)', fontSize: '13px', lineHeight: 1.45 }}>
        {children}
      </div>
    </motion.div>
  );
};
