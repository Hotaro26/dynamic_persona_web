import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowUpRight, Copy, Trash2, Skull } from 'lucide-react';
import { FaGithub, FaDiscord, FaPinterest } from 'react-icons/fa';
import { TbBrandSpacehey } from 'react-icons/tb';
import { SiSubstack } from 'react-icons/si';
import { useState, useEffect } from 'react';
import contactSticker from '../assets/contact-sticker.png';
import contactSticker2 from '../assets/contact-sticker-2.png';

const STICKERS = [contactSticker, contactSticker2];

const THOUGHTS = [
  "Oh look, a visitor. Don't be shy, the email button won't bite.",
  "Still staring? Just click one of those links already. The Discord button even copies it for you.",
  "I wonder if they prefer dark mode... I think it suits me better. *smiles*",
  "Do you think they'll notice my cute little hair accessory? *blushes*",
  "Coding is fun, but receiving a new message is even better. Hint hint...",
  "If you click that Pinterest link, you might find some hidden gems!"
];

export const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [copiedAlt, setCopiedAlt] = useState(false);
  const [showExtraLinks, setShowExtraLinks] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentThoughtIndex, setCurrentThoughtIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % STICKERS.length);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentThoughtIndex((prev) => (prev + 1) % THOUGHTS.length);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

const handleCopyDiscord = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText('flawed_mango');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyDiscordAlt = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText('forest.nnymph');
    setCopiedAlt(true);
    setTimeout(() => setCopiedAlt(false), 2000);
  };

  return (
    <section id="contact" className="technical-grid" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '96px', paddingTop: '64px' }}>
      <div style={{ gridColumn: '1 / span 12', marginBottom: '24px' }}>
        <span className="eyebrow-badge mono">05 // INITIATE TRANSMISSION</span>
      </div>

      <div className="grid-span-12 tablet-span-12">
        <motion.div 
          className="double-bezel-shell contact-card-container"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          viewport={{ once: true }}
          style={{
            position: 'relative',
            borderRadius: '32px',
          }}
        >
          <div className="double-bezel-core" style={{
            position: 'relative',
            borderRadius: '28px',
            padding: '56px 32px 84px 32px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            overflow: 'hidden'
          }}>
          {/* Subtle gradient orb for premium feel */}
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 'inherit', pointerEvents: 'none' }}>
            <div style={{
              position: 'absolute',
              top: '-50%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '400px',
              height: '400px',
              background: 'var(--accent)',
              filter: 'blur(150px)',
              opacity: 0.15,
              pointerEvents: 'none'
            }} />
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '48px',
            flexWrap: 'wrap',
            position: 'relative',
            zIndex: 1,
            width: '100%'
          }}>
            <div className="contact-image-wrapper" style={{ flex: '1 1 440px', minWidth: '300px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
              <div className="contact-character-layout">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`dialog-${currentThoughtIndex}`}
                    initial={{ opacity: 0, x: -8, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -8, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.2 }}
                    className="mono contact-dialog-box"
                  >
                    {THOUGHTS[currentThoughtIndex]}
                  </motion.div>
                </AnimatePresence>
                <div className="contact-sticker-frame">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={currentImageIndex}
                      src={STICKERS[currentImageIndex]} 
                      alt="Contact" 
                      initial={{ filter: 'grayscale(100%)', opacity: 0, scale: 0.95 }}
                      animate={{ filter: 'grayscale(100%)', opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      style={{ width: '100%', maxWidth: '290px', objectFit: 'contain', cursor: 'default' }}
                      transition={{ type: 'spring', stiffness: 300, filter: { duration: 0.3 } }}
                    />
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div style={{ flex: '2 1 400px', minWidth: '320px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <h3 style={{ marginBottom: '16px', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, letterSpacing: '-0.025em', color: 'var(--text-primary)' }}>
                Let's build something.
              </h3>
              <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', marginBottom: '40px', maxWidth: '500px', lineHeight: 1.75 }}>
                <span className="contact-keyword">Available</span> for{' '}
                <span className="contact-keyword">collaboration</span>,{' '}
                <span className="contact-keyword">hiring</span>, or just a friendly chat. Reach out across any of these platforms.
              </p>
              
              <motion.div layout style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <motion.a 
                  layout
                  href="mailto:sakibreza035@gmail.com"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-nested-pill cursor-target"
                >
                  <Mail size={16} style={{ color: 'var(--accent)' }} />
                  <span>Email</span>
                  <span className="btn-nested-icon">
                    <ArrowUpRight size={13} />
                  </span>
                </motion.a>
                
                <motion.a 
                  layout
                  href="https://github.com/Hotaro26"
                  target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-nested-pill cursor-target"
                >
                  <FaGithub size={16} style={{ color: 'var(--accent)' }} />
                  <span>GitHub</span>
                  <span className="btn-nested-icon">
                    <ArrowUpRight size={13} />
                  </span>
                </motion.a>
                
                <motion.button 
                  layout
                  onClick={handleCopyDiscord}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-nested-pill cursor-target"
                >
                  <FaDiscord size={16} style={{ color: 'var(--accent)' }} />
                  <span>{copied ? 'Copied!' : 'flawed_mango'}</span>
                  <span className="btn-nested-icon">
                    <Copy size={13} />
                  </span>
                </motion.button>
                <motion.button 
                  layout
                  onClick={handleCopyDiscordAlt}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-nested-pill cursor-target"
                >
                  <FaDiscord size={16} style={{ color: 'var(--accent)' }} />
                  <span>{copiedAlt ? 'Copied!' : 'forest.nnymph'}</span>
                  <span className="btn-nested-icon">
                    <Copy size={13} />
                  </span>
                </motion.button>

                <motion.a 
                  layout
                  href="https://pin.it/6pwDten3K"
                  target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-nested-pill cursor-target"
                >
                  <FaPinterest size={16} style={{ color: 'var(--accent)' }} />
                  <span>Pinterest</span>
                  <span className="btn-nested-icon">
                    <ArrowUpRight size={13} />
                  </span>
                </motion.a>

                <AnimatePresence>
                  {showExtraLinks && (
                    <>
                      <motion.a 
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2, delay: 0.05 }}
                        href="https://spacehey.com/hotaro"
                        target="_blank" rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        className="btn-nested-pill cursor-target"
                      >
                        <TbBrandSpacehey size={16} style={{ color: 'var(--accent)' }} />
                        <span>SpaceHey</span>
                        <span className="btn-nested-icon">
                          <ArrowUpRight size={13} />
                        </span>
                      </motion.a>

                      <motion.a 
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2, delay: 0.15 }}
                        href="https://substack.com/@hotaro344?r=8kfre5&utm_campaign=profile&utm_medium=profile-page"
                        target="_blank" rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        className="btn-nested-pill cursor-target"
                      >
                        <SiSubstack size={16} style={{ color: 'var(--accent)' }} />
                        <span>Substack</span>
                        <span className="btn-nested-icon">
                          <ArrowUpRight size={13} />
                        </span>
                      </motion.a>
                    </>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
          
          <div className="graveyard-toggle">
            <div className="graveyard-tooltip">
              <Skull size={14} style={{ color: 'inherit' }} />
              Graveyard
            </div>
            <button 
              onClick={() => setShowExtraLinks(!showExtraLinks)}
              className={`graveyard-btn ${showExtraLinks ? 'active' : ''}`}
              title="Toggle Graveyard Links"
            >
              <Trash2 size={20} />
            </button>
          </div>
          </div> {/* close double-bezel-core */}
        </motion.div>
      </div>
      <style>{`
        .graveyard-toggle {
          position: absolute;
          bottom: 24px;
          right: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 10;
        }

        .graveyard-tooltip {
          position: absolute;
          bottom: 100%;
          margin-bottom: 12px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: 12px;
          padding: 8px 12px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-primary);
          font-size: 0.85rem;
          font-weight: 500;
          pointer-events: none;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
          white-space: nowrap;
          opacity: 0;
          transform: translateY(10px) scale(0.9);
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .graveyard-toggle:hover .graveyard-tooltip {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .graveyard-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          color: var(--text-secondary);
          border-radius: 100px;
          border: 1px solid var(--border-subtle);
          background: var(--bg-primary);
          cursor: pointer;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        .graveyard-toggle:hover .graveyard-btn,
        .graveyard-btn.active {
          background: var(--bg-tertiary);
          border-color: var(--accent);
          color: var(--accent);
        }
        
        .graveyard-toggle:hover .graveyard-btn {
          transform: scale(1.05);
        }

        .graveyard-btn:active {
          transform: scale(0.95);
        }

        .contact-character-layout {
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          justify-content: center;
          position: relative;
          width: 100%;
        }

        .contact-dialog-box {
          position: relative;
          background: var(--bg-secondary);
          color: var(--text-primary);
          padding: 12px 14px;
          border-radius: 18px 18px 4px 18px;
          border: 1px solid var(--border-subtle);
          border-right: 3px solid var(--accent);
          font-size: 10px;
          font-style: italic;
          line-height: 1.5;
          width: 165px;
          min-width: 150px;
          max-width: 175px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
          z-index: 10;
          pointer-events: none;
          backdrop-filter: blur(12px);
          margin-top: 36px;
          margin-right: -12px;
          flex-shrink: 0;
        }

        .contact-sticker-frame {
          position: relative;
          display: flex;
          justify-content: center;
          width: 100%;
          max-width: 290px;
          flex-shrink: 0;
        }

        @media (max-width: 768px) {
          .contact-character-layout {
            flex-direction: column;
            align-items: center;
          }
          .contact-dialog-box {
            width: auto;
            max-width: 240px;
            margin-top: 0;
            margin-right: 0;
            margin-bottom: -16px;
            border-radius: 18px 18px 18px 4px;
            border-right: 1px solid var(--border-subtle);
            border-bottom: 3px solid var(--accent);
          }
        }

        @media (min-width: 1024px) {
          .contact-image-wrapper {
            margin-bottom: -96px;
            align-self: flex-end;
            align-items: flex-end;
          }
        }

        .contact-keyword {
          display: inline-block;
          background-color: color-mix(in srgb, var(--accent) 15%, transparent);
          color: var(--text-primary);
          border-bottom: 2px solid var(--accent);
          padding: 2px 6px;
          border-radius: 4px 4px 0 0;
          font-weight: 500;
          transition: background-color 0.25s ease, border-color 0.25s ease;
        }

        .contact-keyword:hover,
        .contact-card-container:hover .contact-keyword {
          background-color: rgba(244, 143, 177, 0.25) !important;
          border-bottom-color: #f48fb1 !important;
          cursor: pointer;
        }
      `}</style>
    </section>
  );
};
