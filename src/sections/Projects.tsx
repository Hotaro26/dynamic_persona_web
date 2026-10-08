import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import PixelCard from '../components/PixelCard';
import DecryptedText from '../components/DecryptedText';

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
    title: 'miko',
    description: 'A manga reader app built purely with kotlin and jetpack compose.',
    longDescription: 'A native Android manga reader app built entirely with Kotlin and Jetpack Compose. It features the latest Material Expressive 3 UI and seamless AniList tracker integration.',
    tech: ['Kotlin', 'Jetpack Compose', 'Android', 'Manga'],
    links: { github: 'https://github.com/Hotaro26/miko' }
  }
];

export const Projects = () => {
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (selected) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selected]);

  return (
    <section className="technical-grid" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '80px', paddingTop: '64px' }}>
      <div style={{ gridColumn: '1 / span 12', marginBottom: '24px' }}>
        <span className="eyebrow-badge mono">02 // SELECTED REPOSITORIES</span>
      </div>

      {PROJECTS.map((project) => {
        return (
          <div key={project.id} className="grid-span-4 tablet-span-12">
            <div className="double-bezel-shell" style={{ height: '100%' }}>
              <PixelCard variant="pink" speed={20} gap={6} noFocus={false} style={{ borderRadius: '20px', height: '100%' }}>
                <motion.div
                  style={{ padding: '24px', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column' }}
                  onClick={() => setSelected(project.id)}
                  whileHover={{ 
                    y: -3, 
                    background: 'rgba(255, 255, 255, 0.03)',
                  }}
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span className="mono" style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                      ID_{project.id.toUpperCase()}
                    </span>
                    <span className="mono" style={{ fontSize: '9px', color: 'var(--accent)', background: 'var(--accent-muted)', padding: '2px 8px', borderRadius: '100px', border: '1px solid var(--border-subtle)' }}>
                      EXP
                    </span>
                  </div>
                  <h3 style={{ marginBottom: '10px', fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
                    <DecryptedText 
                      text={project.title}
                      animateOn="view"
                      speed={40}
                      className="revealed"
                      encryptedClassName="encrypted"
                    />
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px', flexGrow: 1, lineHeight: 1.6 }}>
                    {project.description}
                  </p>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: 'auto' }}>
                    {project.tech.map(t => (
                      <span key={t} className="mono" style={{ fontSize: '10px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '100px', padding: '3px 8px', color: 'var(--text-primary)' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </PixelCard>
            </div>
          </div>
        );
      })}

      <AnimatePresence>
        {selected && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 101, padding: '16px' }}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(0,0,0,0.7)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                cursor: 'zoom-out'
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="double-bezel-shell project-modal"
              style={{
                width: '100%',
                maxWidth: '680px',
                position: 'relative',
                zIndex: 102,
                borderRadius: '28px',
                boxShadow: '0 24px 60px rgba(0,0,0,0.4)',
                padding: '4px'
              }}
            >
              <div className="double-bezel-core" style={{ padding: '36px', borderRadius: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                  <div>
                    <div className="mono eyebrow-badge" style={{ marginBottom: '10px' }}>
                      [ REPO_SPECS ]
                    </div>
                    <h3 style={{ fontSize: '2rem', letterSpacing: '-0.03em' }}>{PROJECTS.find(p => p.id === selected)?.title}</h3>
                  </div>
                  <button onClick={() => setSelected(null)} style={{ border: 'none', padding: '8px', borderRadius: '50%', background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>
                    <X size={18} />
                  </button>
                </div>

                <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '28px', lineHeight: 1.7 }}>
                  {PROJECTS.find(p => p.id === selected)?.longDescription}
                </p>

                <div style={{ display: 'flex', gap: '16px', borderTop: '1px solid var(--border-subtle)', paddingTop: '24px', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {PROJECTS.find(p => p.id === selected)?.tech.map(t => (
                      <span key={t} className="mono" style={{ fontSize: '10px', background: 'var(--accent-muted)', border: '1px solid var(--border-subtle)', borderRadius: '100px', padding: '4px 10px', color: 'var(--accent)' }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <a 
                    href={PROJECTS.find(p => p.id === selected)?.links.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-nested-pill cursor-target"
                  >
                    <Terminal size={14} style={{ color: 'var(--accent)' }} />
                    <span>View Repository</span>
                    <span className="btn-nested-icon">↗</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
