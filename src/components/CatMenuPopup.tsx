import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CatMenuPopupProps {
  isOpen: boolean;
  onClose: () => void;
  stickersEnabled: boolean;
  asciiMode: boolean;
  onToggleStickers: () => void;
  onToggleAsciiMode: () => void;
}

/**
 * Minimal TUI popover anchored to the header Cat icon for toggling
 * sticker visibility and switching between ASCII and normal stickers.
 */
export const CatMenuPopup: React.FC<CatMenuPopupProps> = ({
  isOpen,
  onClose,
  stickersEnabled,
  asciiMode,
  onToggleStickers,
  onToggleAsciiMode,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    // Defer listener so the opening click doesn't immediately close it
    const id = setTimeout(() => {
      document.addEventListener('mousedown', handlePointerDown);
      document.addEventListener('keydown', handleKeyDown);
    }, 0);
    return () => {
      clearTimeout(id);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.96 }}
          transition={{ duration: 0.15 }}
          className="mono"
          style={{
            position: 'absolute',
            top: 'calc(100% + 10px)',
            right: 0,
            width: '220px',
            background: 'var(--bg-primary)',
            border: '1px solid var(--accent)',
            boxShadow: '4px 4px 0px color-mix(in srgb, var(--accent) 45%, transparent)',
            zIndex: 200,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '5px 10px',
              borderBottom: '1px dashed color-mix(in srgb, var(--accent) 50%, transparent)',
              fontSize: '9px',
              letterSpacing: '0.06em',
              color: 'var(--accent)',
              background: 'color-mix(in srgb, var(--accent) 8%, transparent)',
            }}
          >
            <span>┌─[ STICKER_CTL ]</span>
            <span>─┐</span>
          </div>

          <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button
              onClick={onToggleStickers}
              className="mono cursor-target"
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '8px 10px',
                background: 'var(--bg-secondary)',
                border: `1px solid ${stickersEnabled ? 'var(--accent)' : 'var(--border-subtle)'}`,
                color: stickersEnabled ? 'var(--text-primary)' : 'var(--text-muted)',
                fontSize: '11px',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>STICKERS</span>
              <span style={{ color: stickersEnabled ? 'var(--accent)' : 'var(--text-muted)' }}>
                {stickersEnabled ? '[ ON ]' : '[ OFF ]'}
              </span>
            </button>

            <button
              onClick={onToggleAsciiMode}
              className="mono cursor-target"
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '8px 10px',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '11px',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>STYLE</span>
              <span style={{ color: 'var(--accent)' }}>
                {asciiMode ? '[ ASCII ]' : '[ NORMAL ]'}
              </span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
