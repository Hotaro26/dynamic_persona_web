import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BlurText from '../components/BlurText';
import DecryptedText from '../components/DecryptedText';

const ROLES = ['An Artist.', 'A Stud.', 'A Nerd.', 'Building & Learning.', 'Open for collaboration.', 'Available for hiring.'];

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="technical-grid" style={{ paddingTop: '12vh', paddingBottom: '8vh', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="grid-span-8 tablet-span-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <div style={{ marginBottom: '16px' }}>
            <span className="eyebrow-badge mono">
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 8px var(--accent)' }} />
              SYSTEM: ACTIVE & LISTENING
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.8rem, 6.5vw, 4.4rem)', lineHeight: 1.08, margin: '0.75rem 0 1.25rem', letterSpacing: '-0.035em' }}>
            <DecryptedText 
              text="Hotaro" 
              animateOn="view" 
              revealDirection="center" 
              speed={40}
              className="revealed"
              encryptedClassName="encrypted"
            /> <br />
            <AnimatePresence mode="wait">
              <motion.div
                key={ROLES[roleIndex]}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                style={{ display: 'inline-block' }}
              >
                <BlurText
                  text={ROLES[roleIndex]}
                  delay={40}
                  animateBy="letters"
                  direction="top"
                  className="hero-role"
                />
              </motion.div>
            </AnimatePresence>
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', maxWidth: '520px', lineHeight: 1.7, letterSpacing: '-0.01em' }}>
            💮 doin all ts cuz comp is so fun. <br />
            Exploring cross-platform dev, productivity systems, and high-craft desktop environments.
          </p>
        </motion.div>
      </div>
      
      <div className="grid-span-4 tablet-span-12" style={{ display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'center' }}>
        <div className="hero-info-grid">
          {[
            { label: 'STATUS', value: 'ACTIVE_ON_SYSTEM', dot: true },
            { label: 'LOCATION', value: 'IST [UTC+05:30]' },
            { label: 'FOCUS', value: 'CROSS_PLATFORM_DEV' }
          ].map((item) => (
            <motion.div 
              key={item.label}
              whileHover={{ y: -3, scale: 1.01 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="double-bezel-shell" 
              style={{ cursor: 'default' }}
            >
              <div className="double-bezel-core mono" style={{ padding: '12px 16px', fontSize: '11px' }}>
                <div style={{ color: 'var(--text-muted)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', letterSpacing: '0.05em' }}>
                  {item.dot && <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />}
                  {item.label}
                </div>
                <div className="hover-text-accent" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.value}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .hero-role {
          display: inline-flex;
          font-weight: 700;
          color: var(--text-primary);
        }
        .revealed {
          color: var(--text-primary);
        }
        .encrypted {
          color: var(--accent);
          filter: blur(1px);
          opacity: 0.7;
        }
      `}</style>
    </section>
  );
};
