import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from './components/ThemeToggle';
import { AccentPicker } from './components/AccentPicker';
import { ScrollToTop } from './components/ScrollToTop';
import { WelcomePopup } from './components/WelcomePopup';
import { LeftPopup } from './components/LeftPopup';
import { ConfirmModal } from './components/ConfirmModal';
import { LoadingScreen } from './components/LoadingScreen';
import { Archive, Cat, Binary, User, Menu, X } from 'lucide-react';
import { Hero } from './sections/Hero';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Blogs } from './sections/Blogs';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';
import TargetCursor from './components/TargetCursor';
import FaultyTerminal from './components/FaultyTerminal';
import { AboutPrompt } from './components/AboutPrompt';
import { SupportPill } from './components/SupportPill';

function App() {
  const [terminalEnabled, setTerminalEnabled] = useState(() => {
    return localStorage.getItem('terminal-bg') === 'true';
  });
  const [accentColor, setAccentColor] = useState(() => {
    return localStorage.getItem('accent') || '#495057';
  });
  const [theme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  const [currentView, setCurrentView] = useState<'home' | 'archive' | 'about'>('home');
  const [stickersEnabled, setStickersEnabled] = useState(() => {
    return typeof window !== 'undefined' ? window.innerWidth > 768 : true;
  });
  const [asciiMode, setAsciiMode] = useState(() => {
    return localStorage.getItem('ascii-stickers') !== 'false';
  });
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSupportPillOpen, setIsSupportPillOpen] = useState(false);

  const toggleStickers = () => {
    if (stickersEnabled) {
      setIsConfirmModalOpen(true);
    } else {
      setStickersEnabled(true);
    }
  };

  const toggleAsciiMode = () => {
    setAsciiMode((prev) => {
      const next = !prev;
      localStorage.setItem('ascii-stickers', String(next));
      return next;
    });
  };

  useEffect(() => {
    const handleToggle = (e: any) => setTerminalEnabled(e.detail);
    window.addEventListener('terminal-bg-change', handleToggle);
    
    const observer = new MutationObserver(() => {
      const newAccent = document.documentElement.style.getPropertyValue('--accent').trim();
      if (newAccent) setAccentColor(newAccent);
    });
    
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });

    return () => {
      window.removeEventListener('terminal-bg-change', handleToggle);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loading" asciiMode={asciiMode} onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', transition: 'background-color 0.3s ease', position: 'relative' }}>
      {terminalEnabled && (
        <div style={{ 
          position: 'fixed', 
          inset: 0, 
          zIndex: 0, 
          pointerEvents: 'none', 
          opacity: theme === 'dark' ? 0.35 : 0.2 
        }}>
          <FaultyTerminal 
            tint={accentColor}
            scale={1.5}
            digitSize={1.2}
            timeScale={0.5}
            noiseAmp={1}
            brightness={theme === 'dark' ? 0.7 : 0.4}
            scanlineIntensity={0.4}
            curvature={0.1}
            mouseStrength={0.5}
            glitchAmount={1.1}
          />
        </div>
      )}
      
      <TargetCursor 
        targetSelector=".cursor-target, button, a, .border-box, .pixel-card" 
        spinDuration={8}
      />
      <ScrollToTop />
      <SupportPill onOpenChange={setIsSupportPillOpen} />
      {stickersEnabled && <WelcomePopup asciiMode={asciiMode} />}
      {stickersEnabled && currentView === 'home' && <LeftPopup isHidden={isSupportPillOpen} asciiMode={asciiMode} />}
      <AboutPrompt 
        currentView={currentView}
        stickersEnabled={stickersEnabled}
        asciiMode={asciiMode}
        onExplore={() => {
          setCurrentView('about');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
      <ConfirmModal 
        isOpen={isConfirmModalOpen} 
        asciiMode={asciiMode}
        onConfirm={() => {
          setStickersEnabled(false);
          setIsConfirmModalOpen(false);
        }} 
        onCancel={() => setIsConfirmModalOpen(false)} 
      />
      
      <header style={{ 
        height: 'auto',
        minHeight: '80px',
        borderBottom: '1px solid var(--border-strong)', 
        position: 'sticky', 
        top: 0, 
        background: 'color-mix(in srgb, var(--bg-primary), transparent 35%)', 
        backdropFilter: 'blur(16px)', 
        zIndex: 10,
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="technical-grid" style={{ 
          paddingTop: 0,
          paddingBottom: 0,
          width: '100%',
          alignItems: 'center'
        }}>
          <div className="grid-span-3 tablet-span-4 mobile-span-12 logo-container" style={{ display: 'flex', alignItems: 'center', height: '80px', justifyContent: 'space-between', width: '100%' }}>
            <motion.span 
              onClick={() => setCurrentView('home')}
              whileHover={{ color: 'var(--accent)' }}
              className="mono cursor-target" 
              style={{ fontWeight: 700, fontSize: '16px', letterSpacing: '-0.05em', cursor: 'pointer', transition: 'color 0.2s' }}
            >
              hotaro
            </motion.span>
            <button 
              className="mobile-menu-toggle cursor-target"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', position: 'relative', width: '24px', height: '24px' }}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div key="close" initial={{ opacity: 0, rotate: -90, scale: 0.8 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 90, scale: 0.8 }} transition={{ duration: 0.2 }} style={{ display: 'flex' }}>
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ opacity: 0, rotate: 90, scale: 0.8 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: -90, scale: 0.8 }} transition={{ duration: 0.2 }} style={{ display: 'flex' }}>
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
          <div className={`grid-span-9 tablet-span-8 mobile-span-12 header-actions ${isMobileMenuOpen ? 'mobile-open' : ''}`} style={{ 
            display: 'flex', 
            justifyContent: 'flex-end', 
            alignItems: 'center', 
            gap: '24px', 
            height: '80px' 
          }}>
            <AccentPicker />
            <ThemeToggle />
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <motion.button 
                onClick={toggleAsciiMode}
                whileHover={{ scale: 1.08, color: 'var(--accent)' }}
                whileTap={{ scale: 0.94 }}
                className="cursor-target mono"
                style={{
                  background: 'transparent',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '100px',
                  color: asciiMode ? 'var(--accent)' : 'var(--text-muted)',
                  borderColor: asciiMode ? 'var(--accent)' : 'var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease, border-color 0.2s ease',
                  padding: '6px 10px',
                  fontSize: '11px',
                  fontWeight: 600
                }}
                title={asciiMode ? "Switch Characters to Images" : "Switch Characters to ASCII Art"}
              >
                <Binary size={15} />
                <span className="hide-mobile">{asciiMode ? 'ASCII' : 'IMG'}</span>
              </motion.button>

              <motion.button 
                onClick={toggleStickers}
                whileHover={{ scale: 1.1, color: 'var(--accent)' }}
                className="cursor-target"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: stickersEnabled ? 'var(--text-primary)' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease',
                  padding: '8px'
                }}
                title={stickersEnabled ? "Disable Characters" : "Enable Characters"}
              >
                <Cat size={20} />
              </motion.button>

              <motion.button 
                onClick={() => {
                  setCurrentView('about');
                  setIsMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                whileHover={{ scale: 1.1, color: 'var(--accent)' }}
                className="cursor-target"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: currentView === 'about' ? 'var(--accent)' : 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease',
                  padding: '8px'
                }}
                title="About Me"
              >
                <User size={20} />
              </motion.button>

              <motion.button 
                onClick={() => {
                  setCurrentView('archive');
                  setIsMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                whileHover={{ scale: 1.1, color: 'var(--accent)' }}
                className="cursor-target"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: currentView === 'archive' ? 'var(--accent)' : 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease',
                  padding: '8px'
                }}
                title="Archive"
              >
                <Archive size={20} />
              </motion.button>
            </div>
            <motion.button 
              onClick={() => {
                setCurrentView('home');
                setIsMobileMenuOpen(false);
                setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 100);
              }}
              whileHover={{ y: -2, background: 'var(--accent)', color: 'var(--bg-primary)' }}
              className="mono cursor-target"
              style={{
                background: 'var(--bg-tertiary)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '100px',
                padding: '8px 20px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                textTransform: 'uppercase'
              }}
            >
              Contact Me
            </motion.button>
          </div>
        </div>
      </header>

      <main style={{ position: 'relative', zIndex: 1 }}>
        {currentView === 'home' ? (
          <>
            <Hero />
            <Skills />
            <Projects />
            <Experience />
            <Contact stickersEnabled={stickersEnabled} asciiMode={asciiMode} />
          </>
        ) : currentView === 'about' ? (
          <div style={{ paddingTop: '64px', minHeight: '60vh' }}>
            <About 
              stickersEnabled={stickersEnabled}
              asciiMode={asciiMode}
              onGoHome={() => {
                setCurrentView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
            />
          </div>
        ) : (
          <div style={{ paddingTop: '64px', minHeight: '60vh' }}>
            <Blogs 
              stickersEnabled={stickersEnabled}
              asciiMode={asciiMode}
              onGoHome={() => {
                setCurrentView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
            />
          </div>
        )}
      </main>

      <footer style={{ 
        borderTop: '1px solid var(--border-strong)', 
        marginTop: '64px',
      }}>
        <div style={{ 
          maxWidth: 'var(--container-max)', 
          margin: '0 auto', 
          width: '100%', 
          padding: '64px 32px',
          display: 'flex',
          justifyContent: 'center',
          textAlign: 'center'
        }}>
          <motion.p 
            whileHover={{ color: 'var(--text-primary)' }}
            className="mono" 
            style={{ fontSize: '11px', color: 'var(--text-muted)', cursor: 'default', transition: 'color 0.2s' }}
          >
            © 2026 hotaro. ALL_RIGHTS_RESERVED. <br />
            BUILT_WITH_REACT_AND_FRAMER_MOTION.
          </motion.p>
        </div>
      </footer>
    </div>
      )}
    </>
  );
}

export default App;
