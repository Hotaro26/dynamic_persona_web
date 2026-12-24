import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowUpRight, Copy, Trash2, Skull } from 'lucide-react';
import { FaGithub, FaDiscord, FaPinterest } from 'react-icons/fa';
import { TbBrandSpacehey } from 'react-icons/tb';
import { SiSubstack } from 'react-icons/si';
import { useState, useEffect } from 'react';
import contactSticker from '../assets/contact-sticker.png';
import contactSticker2 from '../assets/contact-sticker-2.png';
import { AsciiSticker } from '../components/AsciiSticker';
import { TuiDialog } from '../components/TuiDialog';
import type { AsciiStickerKey } from '../data/asciiStickers';

const STICKERS = [contactSticker, contactSticker2];
const ASCII_KEYS: AsciiStickerKey[] = ['contact1', 'contact2'];

const THOUGHTS = [
  "Oh look, a visitor. Don't be shy, the email button won't bite.",
  "Still staring? Just click one of those links already. The Discord button even copies it for you.",
  "I wonder if they prefer dark mode... I think it suits me better. *smiles*",
  "Do you think they'll notice my cute little hair accessory? *blushes*",
  "Coding is fun, but receiving a new message is even better. Hint hint...",
  "If you click that Pinterest link, you might find some hidden gems!"
];

export const Contact = ({ stickersEnabled = true, asciiMode = true }: { stickersEnabled?: boolean; asciiMode?: boolean }) => {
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
    <section id="contact" className="technical-grid" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '64px' }}>
      <div style={{ gridColumn: '1 / span 12', marginBottom: '32px' }}>
        <h2 className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>[ 05: CONTACT_PROTOCOL ]</h2>
      </div>

      <div className="grid-span-12 tablet-span-12">
        <motion.div 
          className="contact-card-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          style={{
            position: 'relative',
            borderRadius: '24px',
            border: '1px solid var(--border-strong)',
            background: 'color-mix(in srgb, var(--bg-secondary) 40%, transparent)',
            backdropFilter: 'blur(20px)',
            padding: '60px 32px 96px 32px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.05)',
          }}
        >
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
            {stickersEnabled && (
              <div className="contact-image-wrapper" style={{ flex: '1 1 320px', minWidth: '300px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
                <AnimatePresence mode="wait">
                  <TuiDialog
                    key={`dialog-${currentThoughtIndex}`}
                    asciiMode={asciiMode}
                    tail="right"
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.8 }}
                    className="contact-dialog-box"
                    bubbleStyle={{
                      position: 'absolute',
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      padding: '12px 16px',
                      borderRadius: '24px 24px 0px 24px',
                      border: '1px solid var(--border-subtle)',
                      borderRight: '3px solid var(--accent)',
                      fontSize: '10px',
                      fontStyle: 'italic',
                      lineHeight: 1.5,
                      maxWidth: '160px',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                      zIndex: 10,
                      pointerEvents: 'none'
                    }}
                  >
                    {THOUGHTS[currentThoughtIndex]}
                  </TuiDialog>
                </AnimatePresence>
                <AnimatePresence mode="wait">
                  {asciiMode ? (
                    <AsciiSticker
                      key={`ascii-${currentImageIndex}`}
                      artKey={ASCII_KEYS[currentImageIndex]}
                      targetWidth={320}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      style={{ cursor: 'default' }}
                    />
                  ) : (
                    <motion.img 
                      key={currentImageIndex}
                      src={STICKERS[currentImageIndex]} 
                      alt="Contact" 
                      initial={{ filter: 'grayscale(100%)', opacity: 0, scale: 0.9 }}
                      animate={{ filter: 'grayscale(100%)', opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      style={{ width: '100%', maxWidth: '320px', objectFit: 'contain', cursor: 'default' }}
                      transition={{ type: 'spring', stiffness: 300, filter: { duration: 0.3 } }}
                    />
                  )}
                </AnimatePresence>
              </div>
            )}

            <div style={{ flex: '2 1 400px', minWidth: '320px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <h3 style={{ marginBottom: '16px', fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                Let's build something.
              </h3>
              <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', marginBottom: '48px', maxWidth: '500px', lineHeight: 1.8 }}>
                <span className="contact-keyword">Available</span> for{' '}
                <span className="contact-keyword">collaboration</span>,{' '}
                <span className="contact-keyword">hiring</span>, or just a friendly chat. Reach out across any of these platforms.
              </p>
              
              <motion.div layout style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <motion.a 
                  layout
                  href="mailto:sakibreza035@gmail.com"
                  whileHover={{ y: -4, background: 'var(--bg-tertiary)', borderColor: 'var(--accent)' }}
                  className="cursor-target"
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 28px', textDecoration: 'none', color: 'var(--text-primary)', transition: 'background 0.2s ease, border-color 0.2s ease', borderRadius: '100px', border: '1px solid var(--border-subtle)', background: 'var(--bg-primary)' }}
                >
                  <Mail size={18} style={{ color: 'var(--accent)' }} />
                  <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>Email</span>
                  <ArrowUpRight size={14} style={{ opacity: 0.5 }} />
                </motion.a>
                
                <motion.a 
                  layout
                  href="https://github.com/Hotaro26"
                  target="_blank" rel="noopener noreferrer"
                  whileHover={{ y: -4, background: 'var(--bg-tertiary)', borderColor: 'var(--accent)' }}
                  className="cursor-target"
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 28px', textDecoration: 'none', color: 'var(--text-primary)', transition: 'background 0.2s ease, border-color 0.2s ease', borderRadius: '100px', border: '1px solid var(--border-subtle)', background: 'var(--bg-primary)' }}
                >
                  <FaGithub size={18} style={{ color: 'var(--accent)' }} />
                  <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>GitHub</span>
                  <ArrowUpRight size={14} style={{ opacity: 0.5 }} />
                </motion.a>
                
                <motion.button 
                  layout
                  onClick={handleCopyDiscord}
                  whileHover={{ y: -4, background: 'var(--bg-tertiary)', borderColor: 'var(--accent)' }}
                  className="cursor-target"
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 28px', color: 'var(--text-primary)', transition: 'background 0.2s ease, border-color 0.2s ease', borderRadius: '100px', border: '1px solid var(--border-subtle)', background: 'var(--bg-primary)', cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  <FaDiscord size={18} style={{ color: 'var(--accent)' }} />
                  <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>{copied ? 'Copied!' : 'flawed_mango'}</span>
                  <Copy size={14} style={{ opacity: 0.5 }} />
                </motion.button>
                <motion.button 
                  layout
                  onClick={handleCopyDiscordAlt}
                  whileHover={{ y: -4, background: 'var(--bg-tertiary)', borderColor: 'var(--accent)' }}
                  className="cursor-target"
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 28px', color: 'var(--text-primary)', transition: 'background 0.2s ease, border-color 0.2s ease', borderRadius: '100px', border: '1px solid var(--border-subtle)', background: 'var(--bg-primary)', cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  <FaDiscord size={18} style={{ color: 'var(--accent)' }} />
                  <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>{copiedAlt ? 'Copied!' : 'forest.nnymph'}</span>
                  <Copy size={14} style={{ opacity: 0.5 }} />
                </motion.button>

                      <motion.a 
                        layout
                        href="https://pin.it/6pwDten3K"
                        target="_blank" rel="noopener noreferrer"
                        whileHover={{ y: -4, background: 'var(--bg-tertiary)', borderColor: 'var(--accent)' }}
                        className="cursor-target"
                        style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 28px', textDecoration: 'none', color: 'var(--text-primary)', transition: 'background 0.2s ease, border-color 0.2s ease', borderRadius: '100px', border: '1px solid var(--border-subtle)', background: 'var(--bg-primary)', whiteSpace: 'nowrap' }}
                      >
                        <FaPinterest size={18} style={{ color: 'var(--accent)' }} />
                        <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>Pinterest</span>
                        <ArrowUpRight size={14} style={{ opacity: 0.5 }} />
                      </motion.a>

                <AnimatePresence>
                  {showExtraLinks && (
                    <>
                      
                      <motion.a 
                        layout
                        initial={{ opacity: 0, scale: 0.8, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 0.8, filter: 'blur(4px)' }}
                        transition={{ duration: 0.2, delay: 0.05 }}
                        href="https://spacehey.com/hotaro"
                        target="_blank" rel="noopener noreferrer"
                        whileHover={{ y: -4, background: 'var(--bg-tertiary)', borderColor: 'var(--accent)' }}
                        className="cursor-target"
                        style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 28px', textDecoration: 'none', color: 'var(--text-primary)', transition: 'background 0.2s ease, border-color 0.2s ease', borderRadius: '100px', border: '1px solid var(--border-subtle)', background: 'var(--bg-primary)', whiteSpace: 'nowrap' }}
                      >
                        <TbBrandSpacehey size={18} style={{ color: 'var(--accent)' }} />
                        <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>SpaceHey</span>
                        <ArrowUpRight size={14} style={{ opacity: 0.5 }} />
                      </motion.a>


                      <motion.a 
                        layout
                        initial={{ opacity: 0, scale: 0.8, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 0.8, filter: 'blur(4px)' }}
                        transition={{ duration: 0.2, delay: 0.15 }}
                        href="https://substack.com/@hotaro344?r=8kfre5&utm_campaign=profile&utm_medium=profile-page"
                        target="_blank" rel="noopener noreferrer"
                        whileHover={{ y: -4, background: 'var(--bg-tertiary)', borderColor: 'var(--accent)' }}
                        className="cursor-target"
                        style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 28px', textDecoration: 'none', color: 'var(--text-primary)', transition: 'background 0.2s ease, border-color 0.2s ease', borderRadius: '100px', border: '1px solid var(--border-subtle)', background: 'var(--bg-primary)', whiteSpace: 'nowrap' }}
                      >
                        <SiSubstack size={18} style={{ color: 'var(--accent)' }} />
                        <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>Substack</span>
                        <ArrowUpRight size={14} style={{ opacity: 0.5 }} />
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

        .contact-dialog-box {
          top: 10px;
          left: -80px;
        }

        @media (max-width: 900px) {
          .contact-dialog-box {
            top: -30px;
            left: 0px;
            border-radius: 24px 24px 24px 0px !important;
            border-right: 1px solid var(--border-subtle) !important;
            border-left: 3px solid var(--accent) !important;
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
