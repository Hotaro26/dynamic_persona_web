import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BlurText from '../components/BlurText';

const HOTARO_ASCII = [
  '⣿⠀⠀⠀⠀⠀⠀⠀⠀⠀⢰⡆',
  '⣿⠎⠉⢷⠀⢠⡞⠉⠻⡆⢹⡏⠉⠀⢈⣉⣙⣦⠀⣿⠎⠙⢠⡞⠉⠻⡆',
  '⣿⠀⠀⢸⠀⠸⣇⠀⣠⡏⠘⣇⠀⠀⣿⠀⢀⣿⠀⣿⠀⠀⠸⣇⠀⣠⡏',
  '⠉⠀⠀⠈⠀⠀⠈⠉⠉⠀⠀⠉⠉⠀⠈⠉⠁⠉⠀⠉⠀⠀⠀⠈⠉⠉',
].join('\n');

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
    <section className="technical-grid" style={{ paddingTop: '10vh' }}>
      <div className="grid-span-12 tablet-span-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="mono" style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: 600 }}>
            [ SYSTEM: INITIALIZED ]
          </span>
          <pre
            className="mono"
            aria-label="hotaro"
            style={{
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
              fontSize: 'clamp(7px, 1.15vw, 10px)',
              lineHeight: 1.05,
              letterSpacing: '0px',
              color: 'var(--accent)',
              margin: '1rem 0 0.75rem 0',
              whiteSpace: 'pre',
              overflowX: 'auto',
              userSelect: 'none',
            }}
          >
            {HOTARO_ASCII}
          </pre>
          <h1 style={{ fontSize: '4rem', lineHeight: 1.1, margin: '0 0 1rem 0' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={ROLES[roleIndex]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                style={{ display: 'inline-block' }}
              >
                <BlurText
                  text={ROLES[roleIndex]}
                  delay={50}
                  animateBy="letters"
                  direction="top"
                  className="hero-role"
                />
              </motion.div>
            </AnimatePresence>
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '500px' }}>
            💮 doin all ts cuz comp is so fun. <br />
            Exploring cross-platform dev, productivity tools, and system-level customization.
          </p>
        </motion.div>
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
