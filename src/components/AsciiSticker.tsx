import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ASCII_STICKERS, type AsciiStickerKey } from '../data/asciiStickers';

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

/**
 * Renders a character sticker as monospace ASCII art sized to match the original image.
 */
export const AsciiSticker: React.FC<AsciiStickerProps> = ({
  artKey,
  targetWidth,
  targetHeight,
  fontSize,
  className = '',
  style,
  onClick,
  initial,
  animate,
  exit,
  transition,
  whileHover,
}) => {
  const art = ASCII_STICKERS[artKey];

  const computedFontSize = useMemo(() => {
    if (fontSize) return fontSize;
    const lines = art.split('\n');
    const maxCols = Math.max(...lines.map((l) => l.length), 1);
    const rows = Math.max(lines.length, 1);
    if (targetHeight) {
      return `calc((${targetHeight}) / ${rows})`;
    }
    if (targetWidth) {
      // Standard monospace glyph width is ~0.60em at line-height 1.0
      return `${(targetWidth / (maxCols * 0.6)).toFixed(2)}px`;
    }
    return '7px';
  }, [art, fontSize, targetWidth, targetHeight]);

  return (
    <motion.pre
      className={`ascii-sticker ${className}`}
      onClick={onClick}
      initial={initial}
      animate={animate}
      exit={exit}
      transition={transition}
      whileHover={whileHover ?? { scale: 1.03, color: 'var(--accent)' }}
      style={{
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
        fontSize: computedFontSize,
        lineHeight: 1.0,
        letterSpacing: '0px',
        margin: 0,
        padding: 0,
        whiteSpace: 'pre',
        color: 'var(--text-primary)',
        userSelect: 'none',
        pointerEvents: 'auto',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'color 0.25s ease',
        ...style,
      }}
    >
      {art}
    </motion.pre>
  );
};
