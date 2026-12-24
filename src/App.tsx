import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from './components/ThemeToggle';
import { AccentPicker } from './components/AccentPicker';
import { ScrollToTop } from './components/ScrollToTop';
import { WelcomePopup } from './components/WelcomePopup';
import { LeftPopup } from './components/LeftPopup';
import { ConfirmModal } from './components/ConfirmModal';
import { LoadingScreen } from './components/LoadingScreen';
import { BootBatSwarm } from './components/BootBatSwarm';
import {
  BootShredOverlay,
  CONCRETE_OPENING_EFFECTS,
  OPENING_EFFECT_STYLES,
  type BgRevealVariant,
  type OpeningEffectStyle,
} from './components/BootShredOverlay';
import { Archive, Scroll, User, Menu, X } from 'lucide-react';
import { CatMenuPopup } from './components/CatMenuPopup';
import { WavyDivider } from './components/WavyDivider';
import { RoamingButterflies } from './components/RoamingButterflies';
import { StickmanFight } from './components/StickmanFight';
import { ASCII_ANIM_STYLES, type AsciiAnimStyle } from './components/AsciiSticker';
import { DIALOG_ANIM_STYLES, type DialogAnimStyle } from './components/TuiDialog';
import {
  SakuraBranches,
  SAKURA_FLAVOUR_CYCLE,
  SAKURA_FLAVOUR_IDS,
  type SakuraFlavourId,
  type SakuraFlavourSetting,
} from './components/SakuraBranches';
import {
  FooterMeadow,
  MEADOW_FLAVOUR_CYCLE,
  MEADOW_FLAVOUR_IDS,
  type MeadowFlavourId,
  type MeadowFlavourSetting,
} from './components/FooterMeadow';
import { useRef } from 'react';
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
import { LastFmPill, preloadLastFmTrack } from './components/LastFmPill';

function App() {
  const [terminalEnabled, setTerminalEnabled] = useState(() => {
    return localStorage.getItem('terminal-bg') === 'true';
  });
  const [accentColor, setAccentColor] = useState(() => {
    const saved = localStorage.getItem('accent');
    const isDark = (localStorage.getItem('theme') || 'dark') === 'dark';
    if (!isDark && saved?.toLowerCase() === '#ffffff') return '#495057';
    return saved || (isDark ? '#ffffff' : '#495057');
  });
  const [theme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });
  const [currentView, setCurrentView] = useState<'home' | 'archive' | 'about'>('home');
  const [stickersEnabled, setStickersEnabled] = useState(() => {
    return typeof window !== 'undefined' ? window.innerWidth > 768 : true;
  });
  const [asciiMode, setAsciiMode] = useState(() => {
    return localStorage.getItem('ascii-stickers') !== 'false';
  });
  const [petsEnabled, setPetsEnabled] = useState(() => {
    return localStorage.getItem('animated-pets') !== 'false';
  });
  const [dinoEnabled, setDinoEnabled] = useState(() => {
    const saved = localStorage.getItem('fire-dino');
    if (saved !== null) return saved === 'true';
    return typeof window !== 'undefined' ? window.innerWidth > 768 : true;
  });
  const [fightEnabled, setFightEnabled] = useState(() => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768) return false;
    const saved = localStorage.getItem('stickman-fight');
    return saved !== null ? saved === 'true' : true;
  });
  const [sakuraEnabled, setSakuraEnabled] = useState(() => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768) return false;
    return localStorage.getItem('sakura-branches') !== 'false';
  });
  const [sakuraFlavourSetting, setSakuraFlavourSetting] = useState<SakuraFlavourSetting>(() => {
    const saved = localStorage.getItem('sakura-flavour') as SakuraFlavourSetting | null;
    return saved && SAKURA_FLAVOUR_CYCLE.includes(saved) ? saved : 'snow';
  });
  const [activeSakuraFlavour, setActiveSakuraFlavour] = useState<SakuraFlavourId>(() => {
    const saved = localStorage.getItem('sakura-flavour') as SakuraFlavourSetting | null;
    if (saved === 'random') {
      return SAKURA_FLAVOUR_IDS[Math.floor(Math.random() * SAKURA_FLAVOUR_IDS.length)];
    }
    if (saved && SAKURA_FLAVOUR_IDS.includes(saved)) {
      return saved;
    }
    return 'snow';
  });
  const [meadowEnabled, setMeadowEnabled] = useState(() => {
    return localStorage.getItem('footer-meadow') === 'true';
  });
  const [meadowFlavourSetting, setMeadowFlavourSetting] = useState<MeadowFlavourSetting>(() => {
    const saved = localStorage.getItem('meadow-flavour') as MeadowFlavourSetting | null;
    return saved && MEADOW_FLAVOUR_CYCLE.includes(saved) ? saved : 'snow';
  });
  const [activeMeadowFlavour, setActiveMeadowFlavour] = useState<MeadowFlavourId>(() => {
    const saved = localStorage.getItem('meadow-flavour') as MeadowFlavourSetting | null;
    if (saved === 'random') {
      return MEADOW_FLAVOUR_IDS[Math.floor(Math.random() * MEADOW_FLAVOUR_IDS.length)];
    }
    if (saved && MEADOW_FLAVOUR_IDS.includes(saved)) {
      return saved;
    }
    return 'snow';
  });
  const [asciiAnimEnabled, setAsciiAnimEnabled] = useState(() => {
    return localStorage.getItem('ascii-anim-enabled') !== 'false';
  });
  const [asciiAnimStyle, setAsciiAnimStyle] = useState<AsciiAnimStyle>(() => {
    const saved = localStorage.getItem('ascii-anim-style') as AsciiAnimStyle | null;
    return saved && ASCII_ANIM_STYLES.includes(saved) ? saved : 'random';
  });
  const [dialogAnimStyle, setDialogAnimStyle] = useState<DialogAnimStyle>(() => {
    const saved = localStorage.getItem('dialog-anim-style') as DialogAnimStyle | null;
    return saved && DIALOG_ANIM_STYLES.includes(saved) ? saved : 'random';
  });
  const [openingEffectStyle, setOpeningEffectStyle] = useState<OpeningEffectStyle>(() => {
    const saved = localStorage.getItem('opening-fx') as OpeningEffectStyle | null;
    return saved && OPENING_EFFECT_STYLES.includes(saved) ? saved : 'random';
  });
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isCatMenuOpen, setIsCatMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeOpeningEffect, setActiveOpeningEffect] = useState<'bats' | BgRevealVariant | null>(null);
  const [openingPreviewKey, setOpeningPreviewKey] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSupportPillOpen, setIsSupportPillOpen] = useState(false);
  const [isLastFmPillOpen, setIsLastFmPillOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const toggleAsciiMode = () => {
    setAsciiMode((prev) => {
      const next = !prev;
      localStorage.setItem('ascii-stickers', String(next));
      return next;
    });
  };

  const togglePets = () => {
    setPetsEnabled((prev) => {
      const next = !prev;
      localStorage.setItem('animated-pets', String(next));
      return next;
    });
  };

  const toggleDino = () => {
    setDinoEnabled((prev) => {
      const next = !prev;
      localStorage.setItem('fire-dino', String(next));
      return next;
    });
  };

  const toggleFight = () => {
    setFightEnabled((prev) => {
      const next = !prev;
      localStorage.setItem('stickman-fight', String(next));
      return next;
    });
  };

  const toggleSakura = () => {
    setSakuraEnabled((prev) => {
      const next = !prev;
      localStorage.setItem('sakura-branches', String(next));
      return next;
    });
  };

  const cycleSakuraFlavour = () => {
    const idx = SAKURA_FLAVOUR_CYCLE.indexOf(sakuraFlavourSetting);
    const next = SAKURA_FLAVOUR_CYCLE[(idx + 1) % SAKURA_FLAVOUR_CYCLE.length];
    setSakuraFlavourSetting(next);
    localStorage.setItem('sakura-flavour', next);
    if (next === 'random') {
      setActiveSakuraFlavour(SAKURA_FLAVOUR_IDS[Math.floor(Math.random() * SAKURA_FLAVOUR_IDS.length)]);
    } else {
      setActiveSakuraFlavour(next);
    }
  };

  const toggleMeadow = () => {
    setMeadowEnabled((prev) => {
      const next = !prev;
      localStorage.setItem('footer-meadow', String(next));
      return next;
    });
  };

  const cycleMeadowFlavour = () => {
    const idx = MEADOW_FLAVOUR_CYCLE.indexOf(meadowFlavourSetting);
    const next = MEADOW_FLAVOUR_CYCLE[(idx + 1) % MEADOW_FLAVOUR_CYCLE.length];
    setMeadowFlavourSetting(next);
    localStorage.setItem('meadow-flavour', next);
    if (next === 'random') {
      setActiveMeadowFlavour(MEADOW_FLAVOUR_IDS[Math.floor(Math.random() * MEADOW_FLAVOUR_IDS.length)]);
    } else {
      setActiveMeadowFlavour(next);
    }
  };

  const toggleAsciiAnim = () => {
    setAsciiAnimEnabled((prev) => {
      const next = !prev;
      localStorage.setItem('ascii-anim-enabled', String(next));
      return next;
    });
  };

  const cycleAsciiAnimStyle = () => {
    const idx = ASCII_ANIM_STYLES.indexOf(asciiAnimStyle);
    const next = ASCII_ANIM_STYLES[(idx + 1) % ASCII_ANIM_STYLES.length];
    setAsciiAnimStyle(next);
    localStorage.setItem('ascii-anim-style', next);
  };

  const cycleDialogAnimStyle = () => {
    const idx = DIALOG_ANIM_STYLES.indexOf(dialogAnimStyle);
    const next = DIALOG_ANIM_STYLES[(idx + 1) % DIALOG_ANIM_STYLES.length];
    setDialogAnimStyle(next);
    localStorage.setItem('dialog-anim-style', next);
  };

  const cycleOpeningEffectStyle = () => {
    const idx = OPENING_EFFECT_STYLES.indexOf(openingEffectStyle);
    const next = OPENING_EFFECT_STYLES[(idx + 1) % OPENING_EFFECT_STYLES.length];
    setOpeningEffectStyle(next);
    localStorage.setItem('opening-fx', next);
    if (next === 'off') {
      setActiveOpeningEffect(null);
    } else if (next !== 'random') {
      setOpeningPreviewKey((k) => k + 1);
      setActiveOpeningEffect(next);
    }
  };

  useEffect(() => {
    preloadLastFmTrack();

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
        {isLoading && (
          <LoadingScreen
            key="loading"
            asciiMode={asciiMode}
            onComplete={() => {
              setIsLoading(false);
              if (openingEffectStyle === 'off') {
                setActiveOpeningEffect(null);
                return;
              }
              const pool = asciiMode
                ? CONCRETE_OPENING_EFFECTS
                : CONCRETE_OPENING_EFFECTS.filter((fx) => fx !== 'bats');
              let chosen: 'bats' | BgRevealVariant =
                openingEffectStyle === 'random'
                  ? pool[Math.floor(Math.random() * pool.length)]
                  : openingEffectStyle;
              if (chosen === 'bats' && !asciiMode) {
                chosen = 'shred';
              }
              setOpeningPreviewKey((k) => k + 1);
              setActiveOpeningEffect(chosen);
            }}
          />
        )}
      </AnimatePresence>

      {!isLoading && activeOpeningEffect === 'bats' && (
        <BootBatSwarm key={`bats-${openingPreviewKey}`} onComplete={() => setActiveOpeningEffect(null)} />
      )}
      {!isLoading && activeOpeningEffect && activeOpeningEffect !== 'bats' && (
        <BootShredOverlay
          key={`${activeOpeningEffect}-${openingPreviewKey}`}
          variant={activeOpeningEffect}
          onComplete={() => setActiveOpeningEffect(null)}
        />
      )}

      {!isLoading && (
        <motion.div
          key="main-app"
          initial={{ opacity: activeOpeningEffect ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: activeOpeningEffect ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ background: 'var(--bg-primary)', minHeight: '100vh', transition: 'background-color 0.3s ease', position: 'relative' }}
        >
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
      <LastFmPill onOpenChange={setIsLastFmPillOpen} />
      {stickersEnabled && <WelcomePopup asciiMode={asciiMode} />}
      {stickersEnabled && currentView === 'home' && <LeftPopup isHidden={isSupportPillOpen || isLastFmPillOpen} asciiMode={asciiMode} />}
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
      <CatMenuPopup
        isOpen={isCatMenuOpen}
        onClose={() => setIsCatMenuOpen(false)}
        stickersEnabled={stickersEnabled}
        asciiMode={asciiMode}
        petsEnabled={petsEnabled}
        dinoEnabled={dinoEnabled}
        fightEnabled={fightEnabled}
        sakuraEnabled={sakuraEnabled}
        sakuraFlavourSetting={sakuraFlavourSetting}
        meadowEnabled={meadowEnabled}
        meadowFlavourSetting={meadowFlavourSetting}
        asciiAnimEnabled={asciiAnimEnabled}
        asciiAnimStyle={asciiAnimStyle}
        dialogAnimStyle={dialogAnimStyle}
        openingEffectStyle={openingEffectStyle}
        onToggleStickers={() => setStickersEnabled((prev) => !prev)}
        onToggleAsciiMode={toggleAsciiMode}
        onTogglePets={togglePets}
        onToggleDino={toggleDino}
        onToggleFight={toggleFight}
        onToggleSakura={toggleSakura}
        onCycleSakuraFlavour={cycleSakuraFlavour}
        onToggleMeadow={toggleMeadow}
        onCycleMeadowFlavour={cycleMeadowFlavour}
        onToggleAsciiAnim={toggleAsciiAnim}
        onCycleAsciiAnimStyle={cycleAsciiAnimStyle}
        onCycleDialogAnimStyle={cycleDialogAnimStyle}
        onCycleOpeningEffectStyle={cycleOpeningEffectStyle}
        scrollRef={scrollRef}
      />
      
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ 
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
                onClick={() => setIsCatMenuOpen((prev) => !prev)}
                whileHover={{ scale: 1.1, color: 'var(--accent)' }}
                className="cursor-target"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: isCatMenuOpen ? 'var(--accent)' : (stickersEnabled ? 'var(--text-primary)' : 'var(--text-muted)'),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease',
                  padding: '8px'
                }}
                title="Scroll Settings"
              >
                <Scroll size={20} />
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
      </motion.header>

      <main ref={mainRef} style={{ position: 'relative', zIndex: 1 }}>
        {sakuraEnabled && <SakuraBranches flavour={activeSakuraFlavour} />}
        {petsEnabled && <RoamingButterflies containerRef={mainRef} isScrollOpen={isCatMenuOpen} scrollRef={scrollRef} />}
        {fightEnabled && currentView === 'home' && <StickmanFight containerRef={mainRef} />}
        {currentView === 'home' ? (
          <>
            <Hero />
            <WavyDivider creature={petsEnabled ? 'cat' : undefined} />
            <Skills />
            <WavyDivider creature={petsEnabled ? 'bird' : undefined} />
            <Projects petsEnabled={petsEnabled} dinoEnabled={dinoEnabled} />
            <WavyDivider />
            <Experience />
            <WavyDivider creature={petsEnabled ? 'seal' : undefined} />
            <Contact stickersEnabled={stickersEnabled} asciiMode={asciiMode} petsEnabled={petsEnabled} />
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

      <WavyDivider creature={petsEnabled ? 'fox' : undefined} />
      <footer style={{ marginTop: '16px', position: 'relative', overflow: 'hidden' }}>
        {meadowEnabled && <FooterMeadow flavour={activeMeadowFlavour} />}
        <div style={{ 
          maxWidth: 'var(--container-max)', 
          margin: '0 auto', 
          width: '100%', 
          padding: '24px 32px 108px 32px',
          display: 'flex',
          justifyContent: 'center',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1
        }}>
          <motion.p 
            whileHover={{ color: 'var(--text-primary)' }}
            className="mono" 
            style={{ fontSize: '11px', color: 'var(--text-muted)', cursor: 'default', transition: 'color 0.2s' }}
          >
            © 2026 hotaro. ALL_RIGHTS_RESERVED.
          </motion.p>
        </div>
      </footer>
    </motion.div>
      )}
    </>
  );
}

export default App;
