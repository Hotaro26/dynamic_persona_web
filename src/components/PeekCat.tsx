import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PeekCatProps {
  visible: boolean;
  offsetPercent?: number;
}

/**
 * Organic cat face that peeks out from behind the top edge of a project card,
 * blinks naturally, and ducks back down.
 */
export const PeekCat: React.FC<PeekCatProps> = ({ visible, offsetPercent = 65 }) => {
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    if (!visible) return;
    let timeoutId: ReturnType<typeof setTimeout>;
    const scheduleBlink = () => {
      timeoutId = setTimeout(() => {
        setIsBlinking(true);
        setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 130);
      }, 1200 + Math.random() * 1800);
    };
    scheduleBlink();
    return () => clearTimeout(timeoutId);
  }, [visible]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: `${offsetPercent}%`,
        transform: 'translateX(-50%)',
        width: '44px',
        height: '28px',
        overflow: 'hidden',
        marginTop: '-26px',
        zIndex: 0,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ y: 28 }}
            animate={{ y: 2 }}
            exit={{ y: 28 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            style={{ width: '44px', height: '28px' }}
          >
            <svg width="44" height="28" viewBox="0 0 44 28" fill="none">
              {/* Organic peeking cat head & curved ears */}
              <path
                d="M 6 28
                   C 5.5 21, 7.5 16, 10 13.5
                   C 9.2 9.2, 10.2 4.5, 11.8 2.8
                   C 13.4 2.5, 16.2 6.4, 17.8 9.2
                   C 20.5 8.4, 23.5 8.4, 26.2 9.2
                   C 27.8 6.4, 30.6 2.5, 32.2 2.8
                   C 33.8 4.5, 34.8 9.2, 34 13.5
                   C 36.5 16, 38.5 21, 38 28 Z"
                fill="var(--accent)"
              />

              {/* Subtle inner ear accents */}
              <path d="M 11.8 6.2 C 12.6 6, 14.3 8.2, 15 10.2 C 13.3 10.4, 12 9.6, 11.8 6.2 Z" fill="var(--bg-primary)" opacity="0.28" />
              <path d="M 32.2 6.2 C 31.4 6, 29.7 8.2, 29 10.2 C 30.7 10.4, 32 9.6, 32.2 6.2 Z" fill="var(--bg-primary)" opacity="0.28" />

              {/* Expressive eyes */}
              {isBlinking ? (
                <>
                  <path d="M 14.2 16.8 Q 16 18.1, 17.8 16.8" stroke="var(--bg-primary)" strokeWidth="1.4" strokeLinecap="round" />
                  <path d="M 26.2 16.8 Q 28 18.1, 29.8 16.8" stroke="var(--bg-primary)" strokeWidth="1.4" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <ellipse cx="16" cy="16.6" rx="1.65" ry="2.0" fill="var(--bg-primary)" />
                  <ellipse cx="28" cy="16.6" rx="1.65" ry="2.0" fill="var(--bg-primary)" />
                </>
              )}

              {/* Tiny nose */}
              <path d="M 21 20.5 Q 22 21.6, 23 20.5 Q 22 19.7, 21 20.5 Z" fill="var(--bg-primary)" opacity="0.85" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
