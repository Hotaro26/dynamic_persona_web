import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, ArrowUpRight, X, Disc3, Loader2 } from 'lucide-react';

interface LastFmTrack {
  name: string;
  artist?: { '#text'?: string };
  album?: { '#text'?: string };
  date?: { '#text'?: string };
  image?: Array<{ '#text'?: string; size?: string }>;
  url?: string;
  '@attr'?: { nowplaying?: string };
}

const LASTFM_USER = 'hotaro344';
const LASTFM_ENDPOINT = `https://lastfm-last-played.biancarosa.com.br/${LASTFM_USER}/latest-song`;

let cachedTrack: LastFmTrack | null = null;
let inflightPromise: Promise<LastFmTrack | null> | null = null;

export function preloadLastFmTrack(): Promise<LastFmTrack | null> {
  if (inflightPromise) return inflightPromise;
  inflightPromise = fetch(LASTFM_ENDPOINT)
    .then((res) => {
      if (!res.ok) throw new Error('Failed to fetch');
      return res.json();
    })
    .then((data) => {
      cachedTrack = data?.track ?? null;
      return cachedTrack;
    })
    .catch(() => {
      inflightPromise = null;
      return null;
    });
  return inflightPromise;
}

export const LastFmPill = ({ onOpenChange }: { onOpenChange?: (isOpen: boolean) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [track, setTrack] = useState<LastFmTrack | null>(() => cachedTrack);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    if (cachedTrack) {
      setTrack(cachedTrack);
      setLoading(false);
      setError(false);
      return;
    }

    setLoading(true);
    setError(false);

    preloadLastFmTrack().then((result) => {
      if (!cancelled) {
        if (result) {
          setTrack(result);
        } else {
          setError(true);
        }
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const coverUrl =
    track?.image?.find((img) => img.size === 'extralarge')?.['#text'] ||
    track?.image?.find((img) => img.size === 'large')?.['#text'] ||
    track?.image?.[track.image.length - 1]?.['#text'] ||
    '';

  const isNowPlaying = track?.['@attr']?.nowplaying === 'true';

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        left: 0,
        top: 'calc(35vh + 72px)',
        transform: 'translateY(-50%)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            whileHover={{ scale: 1.05, paddingRight: '20px', color: 'var(--accent)' }}
            onClick={() => setIsOpen(true)}
            className="cursor-target"
            style={{
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-subtle)',
              borderLeft: 'none',
              borderRadius: '0 50px 50px 0',
              padding: '16px 16px 16px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--accent)',
              boxShadow: '4px 4px 20px rgba(0,0,0,0.05)',
              transition: 'padding 0.2s ease, background 0.2s ease',
            }}
            title="Last.fm Recent Track"
            aria-label="Last.fm Recent Track"
          >
            <Music size={22} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="pill-popup"
            initial={{ opacity: 0, x: -20, scale: 0.95 }}
            animate={{ opacity: 1, x: 24, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={{
              position: 'absolute',
              left: 0,
              background: 'color-mix(in srgb, var(--bg-secondary) 85%, transparent)',
              backdropFilter: 'blur(16px)',
              borderRadius: '20px',
              border: '1px solid var(--border-subtle)',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              boxShadow: '10px 10px 40px rgba(0,0,0,0.2)',
              width: '280px',
            }}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="cursor-target"
              style={{
                position: 'absolute',
                top: '14px',
                right: '14px',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="mono" style={{ fontSize: '10px', color: 'var(--accent)', letterSpacing: '0.06em', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Music size={12} />
              <span>{isNowPlaying ? 'NOW_PLAYING' : 'LAST_PLAYED'} // {LASTFM_USER}</span>
            </div>

            {loading ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 0', color: 'var(--text-muted)' }}>
                <Loader2 size={22} className="animate-spin" />
              </div>
            ) : error || !track ? (
              <div className="mono" style={{ fontSize: '11px', color: 'var(--text-muted)', padding: '12px 0' }}>
                Unable to load recent track.
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                {coverUrl ? (
                  <img
                    src={coverUrl}
                    alt={track.album?.['#text'] || track.name}
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '10px',
                      objectFit: 'cover',
                      flexShrink: 0,
                      border: '1px solid var(--border-subtle)',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '10px',
                      background: 'var(--bg-tertiary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: 'var(--accent)',
                    }}
                  >
                    <Disc3 size={26} />
                  </div>
                )}

                <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <div
                    style={{
                      fontSize: '14px',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                    title={track.name}
                  >
                    {track.name}
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: 'var(--text-secondary)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {track.artist?.['#text'] || 'Unknown Artist'}
                  </div>
                  {track.album?.['#text'] && (
                    <div
                      className="mono"
                      style={{
                        fontSize: '10px',
                        color: 'var(--text-muted)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {track.album['#text']}
                    </div>
                  )}
                  {!isNowPlaying && track.date?.['#text'] && (
                    <div className="mono" style={{ fontSize: '9px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {track.date['#text']}
                    </div>
                  )}
                </div>
              </div>
            )}

            <a
              href={track?.url || `https://www.last.fm/user/${LASTFM_USER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mono cursor-target"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '9px 14px',
                borderRadius: '100px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                fontSize: '11px',
                textDecoration: 'none',
                transition: 'border-color 0.2s ease, color 0.2s ease',
              }}
            >
              <span>VIEW ON LAST.FM</span>
              <ArrowUpRight size={13} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
