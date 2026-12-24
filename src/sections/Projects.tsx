import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import PixelCard from '../components/PixelCard';
import DecryptedText from '../components/DecryptedText';
import { PeekCat } from '../components/PeekCat';
import { FireDino } from '../components/FireDino';

const PROJECTS = [
  {
    id: 'p1',
    title: 'Mascot',
    description: 'A <4 mb, Material 3 Expressive, alarm-focused clock app.',
    longDescription: 'An ultra-lightweight (<4 mb) alarm clock app built with Kotlin for Android. It features a modern Material 3 Expressive design and is focused on definitely getting you out of bed.',
    tech: ['Kotlin', 'Android', 'Material 3'],
    links: { github: 'https://github.com/Hotaro26/Mascot' }
  },
  {
    id: 'p2',
    title: 'chrono-zen',
    description: 'Productivity web-app for managing to-dos and pomodoro timers.',
    longDescription: 'A clean and efficient productivity suite that integrates task management with a Pomodoro timer. Built with TypeScript to ensure type safety and high performance across browsers.',
    tech: ['TypeScript', 'React', 'Tailwind', 'Productivity'],
    links: { github: 'https://github.com/Hotaro26/chrono-zen' }
  },
  {
    id: 'p3',
    title: 'QuranReader',
    description: 'A beautiful and minimalist open-source Quran reading application for Android.',
    longDescription: 'An open-source Quran reading application built natively for Android. Designed with simplicity, focus, and a seamless user experience in mind for a distraction-free reading environment.',
    tech: ['Kotlin', 'Android', 'Open Source'],
    links: { github: 'https://github.com/Hotaro26/QuranReader' }
  },
  {
    id: 'p4',
    title: 'gabi',
    description: 'All in one media/image downloader app based on yt-dlp and gallery-dl.',
    longDescription: 'An all-in-one media and image downloader app powered by yt-dlp and gallery-dl Python libraries. Features a sleek Material Expressive 3 UI for a highly fluid user experience.',
    tech: ['Kotlin', 'Android', 'Media', 'Downloader'],
    links: { github: 'https://github.com/Hotaro26/gabi' }
  },
  {
    id: 'p5',
    title: 'gorbit',
    description: 'An open source social media platform without any brain rot, ads or trackers.',
    longDescription: 'An open-source social media platform built for meaningful connections without brain rot, intrusive ads, or trackers. Built using TypeScript for a seamless and secure experience.',
    tech: ['TypeScript', 'Social Media', 'Web', 'Open Source'],
    links: { github: 'https://github.com/Hotaro26/gorbit' }
  },
  {
    id: 'p6',
    title: 'brik',
    description: 'Lock distractions behind QR codes, passwords, schedules, and strict Android enforcement.',
    longDescription: 'Free, open-source, 100% offline alternative to Brick, Opal & Screenzen with OS-level blocking via Shizuku and Device Owner enforcement, Material 3 UI, schedules, and QR/password locks.',
    tech: ['Kotlin', 'Android', 'Material 3', 'Open Source'],
    links: { github: 'https://github.com/Hotaro26/brik' }
  }
];

export const Projects = ({ petsEnabled = true, dinoEnabled = true }: { petsEnabled?: boolean; dinoEnabled?: boolean }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [peekState, setPeekState] = useState<{ index: number | null; offset: number }>({
    index: 1,
    offset: 72,
  });
  const [burnedIndex, setBurnedIndex] = useState<number | null>(null);
  const [healingIndex, setHealingIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const handleBurnCard = useCallback((idx: number | null) => {
    setHealingIndex(null);
    setBurnedIndex(idx);
  }, []);

  const handleHealCard = useCallback((idx: number | null) => {
    setBurnedIndex(null);
    setHealingIndex(idx);
    setTimeout(() => {
      setHealingIndex((cur) => (cur === idx ? null : cur));
    }, 2400);
  }, []);

  useEffect(() => {
    let showTimer: ReturnType<typeof setTimeout>;
    let hideTimer: ReturnType<typeof setTimeout>;

    const cycle = () => {
      const nextIndex = Math.floor(Math.random() * PROJECTS.length);
      const nextOffset = 22 + Math.floor(Math.random() * 56);
      setPeekState({ index: nextIndex, offset: nextOffset });

      // Stay peeking for 2.6-4.0s, then hide for 1.0-2.0s before appearing on another card
      hideTimer = setTimeout(() => {
        setPeekState((prev) => ({ ...prev, index: null }));
        showTimer = setTimeout(cycle, 1000 + Math.random() * 1000);
      }, 2600 + Math.random() * 1400);
    };

    showTimer = setTimeout(cycle, 1400);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    if (selected) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selected]);

  return (
    <section ref={gridRef} className="technical-grid" style={{ paddingBottom: '64px', position: 'relative' }}>
      {petsEnabled && dinoEnabled && (
        <FireDino
          gridRef={gridRef}
          projectCount={PROJECTS.length}
          onBurnCard={handleBurnCard}
          onHealCard={handleHealCard}
        />
      )}
      <div style={{ gridColumn: '1 / span 12', margin: '32px 0' }}>
        <h2 className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>[ 02: PINNED_REPOSITORIES ]</h2>
      </div>

      {PROJECTS.map((project, index) => {
        let borderRadius = '4px';
        if (index === 0) borderRadius = '24px 4px 4px 4px';
        else if (index === 2) borderRadius = '4px 24px 4px 4px';
        else if (index === 3) borderRadius = '4px 4px 4px 24px';
        else if (index === 5) borderRadius = '4px 4px 24px 4px';

        const isBurned = burnedIndex === index;
        const isHealing = healingIndex === index;

        return (
          <div
            key={project.id}
            data-project-card="true"
            className="grid-span-4 tablet-span-12"
            style={{ position: 'relative', zIndex: peekState.index === index ? 5 : 1 }}
          >
            <PeekCat visible={petsEnabled && peekState.index === index} offsetPercent={peekState.offset} />
            <PixelCard
              variant="pink"
              speed={20}
              gap={6}
              noFocus={false}
              style={{
                borderRadius,
                position: 'relative',
                zIndex: 1,
                background: 'var(--bg-primary)',
                borderColor: isBurned
                  ? '#ff6b35'
                  : isHealing
                    ? '#69db7c'
                    : undefined,
                boxShadow: isBurned
                  ? 'inset 0 0 28px rgba(255, 107, 53, 0.32), 0 0 18px rgba(255, 107, 53, 0.25)'
                  : isHealing
                    ? 'inset 0 0 20px rgba(105, 219, 124, 0.18)'
                    : undefined,
                transition: 'border-color 0.8s ease, box-shadow 1.2s ease',
              }}
            >
            <motion.div
              style={{ padding: '24px', cursor: 'pointer', height: '100%', position: 'relative' }}
              onClick={() => setSelected(project.id)}
              whileHover={{ 
                y: -4, 
                background: 'rgba(255, 255, 255, 0.05)',
              }}
            >
              {/* Charred soot / healing shimmer overlay */}
              <AnimatePresence>
                {(isBurned || isHealing) && (
                  <motion.div
                    key={isBurned ? 'burn' : 'heal'}
                    initial={{ opacity: isBurned ? 0 : 0.45 }}
                    animate={{ opacity: isBurned ? 0.55 : 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: isBurned ? 0.5 : 2.2, ease: 'easeOut' }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 'inherit',
                      pointerEvents: 'none',
                      background: isBurned
                        ? 'radial-gradient(circle at 30% 45%, rgba(255, 107, 53, 0.28), rgba(20, 8, 4, 0.72) 70%)'
                        : 'radial-gradient(circle at 50% 50%, rgba(105, 219, 124, 0.22), transparent 75%)',
                    }}
                  />
                )}
              </AnimatePresence>
              <div className="mono" style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '8px' }}>
                ID_{project.id.toUpperCase()}
              </div>
              <h3 style={{ marginBottom: '12px' }}>
                <DecryptedText 
                  text={project.title}
                  animateOn="view"
                  speed={40}
                  className="revealed"
                  encryptedClassName="encrypted"
                />
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                {project.description}
              </p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {project.tech.map(t => (
                  <span key={t} className="mono" style={{ fontSize: '10px', background: 'var(--bg-tertiary)', padding: '2px 6px' }}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </PixelCard>
        </div>
        );
      })}

      <AnimatePresence>
        {selected && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 101 }}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setSelected(null)}
              style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(0,0,0,0.8)',
                backdropFilter: 'blur(4px)',
                cursor: 'zoom-out'
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="border-box project-modal"
              style={{
                width: '90%',
                maxWidth: '700px',
                background: 'var(--bg-primary)',
                position: 'relative',
                zIndex: 102,
                boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                <div>
                  <div className="mono" style={{ fontSize: '10px', color: 'var(--accent)', marginBottom: '8px' }}>
                    [ REPO_SPECS ]
                  </div>
                  <h3 style={{ fontSize: '2rem' }}>{PROJECTS.find(p => p.id === selected)?.title}</h3>
                </div>
                <button onClick={() => setSelected(null)} style={{ border: 'none', padding: '8px' }}>
                  <X size={20} />
                </button>
              </div>

              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: 1.6 }}>
                {PROJECTS.find(p => p.id === selected)?.longDescription}
              </p>

              <div style={{ display: 'flex', gap: '16px', borderTop: '1px solid var(--border-subtle)', paddingTop: '24px' }}>
                <a href={PROJECTS.find(p => p.id === selected)?.links.github} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                  <button className="mono" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
                    <Terminal size={14} /> GITHUB_REPO
                  </button>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
