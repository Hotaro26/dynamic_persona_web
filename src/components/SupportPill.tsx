import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiBuymeacoffee } from 'react-icons/si';
import { ArrowUpRight, X } from 'lucide-react';
import kofiQrCode from '../assets/kofi_qr_code.png';

export const SupportPill = ({ onOpenChange }: { onOpenChange?: (isOpen: boolean) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div 
      ref={containerRef}
      style={{
        position: 'fixed',
        left: 0,
        top: '35vh',
        transform: 'translateY(-50%)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            whileHover={{ scale: 1.05, paddingRight: '20px', color: '#FFDD00' }}
            onClick={() => setIsOpen(true)}
            className="cursor-target"
            style={{
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-subtle)',
              borderLeft: 'none',
              borderRadius: '0 50px 50px 0',
              padding: '16px 16px 16px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--accent)',
              boxShadow: '4px 4px 20px rgba(0,0,0,0.05)',
              transition: 'padding 0.2s ease, background 0.2s ease',
            }}
            title="Support Me"
          >
            <SiBuymeacoffee size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -20, scale: 0.95 }}
            animate={{ opacity: 1, x: 24, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="double-bezel-shell"
            style={{
              position: 'absolute',
              left: 0,
              width: '300px',
              padding: '4px',
              borderRadius: '28px',
              boxShadow: 'var(--outer-glow)'
            }}
          >
            <div className="double-bezel-core" style={{
              borderRadius: '24px',
              padding: '24px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
              position: 'relative'
            }}>
              <button 
                onClick={() => setIsOpen(false)}
                className="cursor-target"
                style={{
                  position: 'absolute',
                  top: '14px',
                  right: '14px',
                  background: 'var(--bg-tertiary)',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '6px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'color 0.2s ease'
                }}
              >
                <X size={16} />
              </button>
              
              <div style={{ textAlign: 'center' }}>
                <span className="eyebrow-badge mono" style={{ fontSize: '9px', marginBottom: '8px' }}>
                  DONATIONS & COFFEE
                </span>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', letterSpacing: '-0.02em', margin: 0 }}>Support Me</h3>
              </div>
              
              <div style={{
                background: '#ffffff',
                padding: '12px',
                borderRadius: '16px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                maxWidth: '200px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.08)'
              }}>
                <img 
                  src={kofiQrCode} 
                  alt="Buy Me a Coffee QR Code" 
                  style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
                />
              </div>
              
              <motion.a 
                href="https://buymeacoffee.com/oi.hotaro"
                target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="btn-nested-pill cursor-target"
                style={{ 
                  width: '100%',
                  justifyContent: 'center',
                  boxSizing: 'border-box'
                }}
              >
                <SiBuymeacoffee size={18} style={{ color: 'var(--accent)' }} />
                <span>Buy Me a Coffee</span>
                <span className="btn-nested-icon">
                  <ArrowUpRight size={13} />
                </span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
