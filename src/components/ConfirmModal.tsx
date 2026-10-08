import { motion, AnimatePresence } from 'framer-motion';
import confirmSticker from '../assets/confirm-sticker.png';

interface ConfirmModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal = ({ isOpen, onConfirm, onCancel }: ConfirmModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none'
        }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute', inset: 0,
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(4px)',
              pointerEvents: 'auto'
            }}
            onClick={onCancel}
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="double-bezel-shell confirm-modal"
            style={{
              position: 'relative',
              width: '420px',
              maxWidth: '88%',
              borderRadius: '28px',
              boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
              pointerEvents: 'auto',
              zIndex: 2,
              padding: '4px'
            }}
          >
            <div className="double-bezel-core" style={{
              padding: '32px',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}>
            {/* Character popping out from the left side */}
            <motion.img
              className="confirm-img"
              src={confirmSticker}
              alt="Confirm Character"
              initial={{ x: -40, opacity: 0, y: '-50%' }}
              animate={{ x: -100, opacity: 1, y: '-50%' }}
              exit={{ x: -40, opacity: 0, y: '-50%' }}
              transition={{ type: 'spring', delay: 0.2, damping: 15 }}
              style={{
                position: 'absolute',
                left: '0px',
                top: '50%',
                width: '130px',
                zIndex: -1,
                filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3)) grayscale(100%)'
              }}
            />
            
            <div>
              <span className="eyebrow-badge mono" style={{ fontSize: '9px' }}>
                SYSTEM CONFIRMATION
              </span>
            </div>
            
            <h3 style={{ fontSize: '1.2rem', lineHeight: 1.5, margin: 0, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              Are you sure you want to disable the interactive guide characters?
            </h3>
            
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button 
                onClick={onCancel}
                className="mono cursor-target"
                style={{
                  background: 'transparent',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  padding: '8px 18px',
                  borderRadius: '100px',
                  cursor: 'pointer',
                  fontSize: '11px',
                  transition: 'all 0.18s ease'
                }}
              >
                CANCEL
              </button>
              <button 
                onClick={onConfirm}
                className="mono cursor-target"
                style={{
                  background: 'var(--accent)',
                  border: 'none',
                  color: 'var(--bg-primary)',
                  padding: '8px 20px',
                  borderRadius: '100px',
                  cursor: 'pointer',
                  fontSize: '11px',
                  fontWeight: 700,
                  transition: 'all 0.18s ease'
                }}
              >
                DISABLE
              </button>
            </div>
            </div> {/* close double-bezel-core */}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
