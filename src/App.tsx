import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from './components/ThemeToggle';
import { AccentPicker } from './components/AccentPicker';
import { ScrollToTop } from './components/ScrollToTop';
import { WelcomePopup } from './components/WelcomePopup';
import { LeftPopup } from './components/LeftPopup';
import { ConfirmModal } from './components/ConfirmModal';
import { LoadingScreen } from './components/LoadingScreen';
import { Archive, ImageOff, Image, User, Menu, X } from 'lucide-react';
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
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  const [currentView, setCurrentView] = useState<'home' | 'archive' | 'about'>('home');
  const [stickersEnabled, setStickersEnabled] = useState(() => {
    return typeof window !== 'undefined' ? window.innerWidth > 768 : true;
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

  useEffect(() => {
    const handleToggle = (e: any) => setTerminalEnabled(e.detail);
    window.addEventListener('terminal-bg-change', handleToggle);

    const handleThemeChange = (e: any) => setTheme(e.detail);
    window.addEventListener('theme-change', handleThemeChange);
    
    const observer = new MutationObserver(() => {
      const newAccent = document.documentElement.style.getPropertyValue('--accent').trim();
      if (newAccent) setAccentColor(newAccent);
    });
    
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });

    return () => {
      window.removeEventListener('terminal-bg-change', handleToggle);
      window.removeEventListener('theme-change', handleThemeChange);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loading" onComplete={() => setIsLoading(false)} />}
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
      {stickersEnabled && <WelcomePopup />}
      {stickersEnabled && currentView === 'home' && <LeftPopup isHidden={isSupportPillOpen} />}
      <AboutPrompt 
        currentView={currentView}
        stickersEnabled={stickersEnabled}
        onExplore={() => {
          setCurrentView('about');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
      <ConfirmModal 
        isOpen={isConfirmModalOpen} 
        onConfirm={() => {
          setStickersEnabled(false);
          setIsConfirmModalOpen(false);
        }} 
        onCancel={() => setIsConfirmModalOpen(false)} 
      />
      
      <header style={{ 
        position: 'sticky', 
        top: '16px', 
        zIndex: 100,
        width: '100%',
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        padding: '0 16px'
      }}>
        <div style={{
          width: '100%',
          borderRadius: '24px',
          border: '1px solid var(--border-strong)',
          background: 'color-mix(in srgb, var(--bg-primary) 80%, transparent)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          boxShadow: 'var(--outer-glow), var(--inner-highlight)',
          display: 'flex',
          flexDirection: 'column',
          transition: 'all 0.25s var(--ease-out)',
          padding: '0 20px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: '64px',
            width: '100%'
          }}>
            <div className="logo-container" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <motion.span 
                onClick={() => setCurrentView('home')}
                whileHover={{ color: 'var(--accent)', scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="mono cursor-target" 
                style={{ fontWeight: 800, fontSize: '15px', letterSpacing: '-0.04em', cursor: 'pointer', transition: 'color 0.2s' }}
              >
                hotaro
              </motion.span>
              <span className="eyebrow-badge hide-mobile" style={{ fontSize: '9px', padding: '2px 8px' }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--accent)' }} />
                PORTFOLIO
              </span>
            </div>

            <button 
              className="mobile-menu-toggle cursor-target"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', position: 'relative', width: '28px', height: '28px' }}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div key="close" initial={{ opacity: 0, rotate: -90, scale: 0.8 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 90, scale: 0.8 }} transition={{ duration: 0.2 }} style={{ display: 'flex' }}>
                    <X size={22} />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ opacity: 0, rotate: 90, scale: 0.8 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 90, scale: 0.8 }} transition={{ duration: 0.2 }} style={{ display: 'flex' }}>
                    <Menu size={22} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            <div className={`header-actions ${isMobileMenuOpen ? 'mobile-open' : ''}`} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '20px'
            }}>
              <AccentPicker />
              <ThemeToggle />
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <motion.button 
                  onClick={toggleStickers}
                  whileHover={{ scale: 1.08, color: 'var(--accent)' }}
                  whileTap={{ scale: 0.94 }}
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
                    padding: '8px',
                    borderRadius: '8px'
                  }}
                  title={stickersEnabled ? "Disable Characters" : "Enable Characters"}
                >
                  {stickersEnabled ? <ImageOff size={18} /> : <Image size={18} />}
                </motion.button>

                <motion.button 
                  onClick={() => {
                    setCurrentView('about');
                    setIsMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  whileHover={{ scale: 1.08, color: 'var(--accent)' }}
                  whileTap={{ scale: 0.94 }}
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
                    padding: '8px',
                    borderRadius: '8px'
                  }}
                  title="About Me"
                >
                  <User size={18} />
                </motion.button>

                <motion.button 
                  onClick={() => {
                    setCurrentView('archive');
                    setIsMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  whileHover={{ scale: 1.08, color: 'var(--accent)' }}
                  whileTap={{ scale: 0.94 }}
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
                    padding: '8px',
                    borderRadius: '8px'
                  }}
                  title="Archive"
                >
                  <Archive size={18} />
                </motion.button>
              </div>

              <motion.button 
                onClick={() => {
                  setCurrentView('home');
                  setIsMobileMenuOpen(false);
                  setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 100);
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="btn-nested-pill cursor-target"
                style={{
                  fontSize: '11px',
                  padding: '6px 10px 6px 16px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em'
                }}
              >
                <span>Contact</span>
                <span className="btn-nested-icon" style={{ width: '22px', height: '22px' }}>
                  <span style={{ fontSize: '11px' }}>↗</span>
                </span>
              </motion.button>
            </div>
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
            <Contact />
          </>
        ) : currentView === 'about' ? (
          <div style={{ paddingTop: '64px', minHeight: '60vh' }}>
            <About 
              stickersEnabled={stickersEnabled}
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
