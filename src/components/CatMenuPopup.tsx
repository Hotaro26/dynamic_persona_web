import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SakuraFlavourSetting } from './SakuraBranches';
import type { MeadowFlavourSetting } from './FooterMeadow';
import type { AsciiAnimStyle } from './AsciiSticker';
import type { DialogAnimStyle } from './TuiDialog';
import type { OpeningEffectStyle } from './BootShredOverlay';

export type ScrollFlavourId = 'parchment' | 'bamboo' | 'sakura' | 'midnight' | 'crimson';
export type ScrollFlavourSetting = 'random' | ScrollFlavourId;

interface ScrollTheme {
  label: string;
  paperBg: string;
  border: string;
  text: string;
  muted: string;
  btnBg: string;
  btnBorder: string;
  onColor: string;
  offColor: string;
  rollerStops: [string, string, string, string];
  capStops: [string, string, string];
  highlight: string;
}

const SCROLL_THEMES: Record<ScrollFlavourId, ScrollTheme> = {
  parchment: {
    label: 'PARCHMENT',
    paperBg: 'linear-gradient(180deg, #dcc29b 0%, #f3e4c8 12%, #f5ead2 50%, #efdcb9 88%, #d4b589 100%)',
    border: '#9d7546',
    text: '#2b1b0e',
    muted: '#5c3a1e',
    btnBg: 'rgba(92, 58, 30, 0.08)',
    btnBorder: 'rgba(92, 58, 30, 0.35)',
    onColor: '#2b5e2e',
    offColor: '#8b2626',
    rollerStops: ['#8c5a32', '#c48b55', '#6e4220', '#3d2210'],
    capStops: ['#5a3519', '#a36d3b', '#2c1709'],
    highlight: '#f2dfc0',
  },
  bamboo: {
    label: 'BAMBOO',
    paperBg: 'linear-gradient(180deg, #c8d9c3 0%, #e4efe0 14%, #eaf3e6 50%, #dcead6 86%, #b8cca9 100%)',
    border: '#5e7d54',
    text: '#1b2b18',
    muted: '#3c5936',
    btnBg: 'rgba(60, 89, 54, 0.09)',
    btnBorder: 'rgba(60, 89, 54, 0.35)',
    onColor: '#236629',
    offColor: '#9c2b2b',
    rollerStops: ['#47663e', '#7ea36d', '#3a5431', '#22331c'],
    capStops: ['#2b3d24', '#638556', '#172113'],
    highlight: '#eef6ea',
  },
  sakura: {
    label: 'SAKURA',
    paperBg: 'linear-gradient(180deg, #ebc4cf 0%, #fae3ea 14%, #fdf0f4 50%, #f6d8e1 86%, #deb0be 100%)',
    border: '#a86479',
    text: '#381824',
    muted: '#6e3448',
    btnBg: 'rgba(110, 52, 72, 0.08)',
    btnBorder: 'rgba(110, 52, 72, 0.35)',
    onColor: '#2c6b3f',
    offColor: '#a62639',
    rollerStops: ['#6e3a4a', '#b37186', '#542937', '#30141e'],
    capStops: ['#451f2b', '#8f5265', '#210c13'],
    highlight: '#fff2f6',
  },
  midnight: {
    label: 'MIDNIGHT',
    paperBg: 'linear-gradient(180deg, #161b2e 0%, #1f2740 14%, #232c47 50%, #1c243b 86%, #121726 100%)',
    border: '#5e73a8',
    text: '#e6ecff',
    muted: '#9db2e6',
    btnBg: 'rgba(157, 178, 230, 0.1)',
    btnBorder: 'rgba(157, 178, 230, 0.32)',
    onColor: '#69db7c',
    offColor: '#ff8787',
    rollerStops: ['#2c354d', '#5c6b94', '#21283b', '#101420'],
    capStops: ['#1b2030', '#48567a', '#0a0d14'],
    highlight: '#cad8ff',
  },
  crimson: {
    label: 'CRIMSON',
    paperBg: 'linear-gradient(180deg, #61141c 0%, #801d28 14%, #8a222d 50%, #731822 86%, #4f0e15 100%)',
    border: '#d4a656',
    text: '#fff3d6',
    muted: '#f0cf88',
    btnBg: 'rgba(240, 207, 136, 0.12)',
    btnBorder: 'rgba(212, 166, 86, 0.45)',
    onColor: '#8ce99a',
    offColor: '#ffc9c9',
    rollerStops: ['#3d1d0f', '#9c6e2f', '#2e1409', '#1a0a04'],
    capStops: ['#6e4d1e', '#d4a656', '#33220a'],
    highlight: '#ffe8b3',
  },
};

const FLAVOUR_IDS: ScrollFlavourId[] = ['parchment', 'bamboo', 'sakura', 'midnight', 'crimson'];
const FLAVOUR_CYCLE: ScrollFlavourSetting[] = ['random', ...FLAVOUR_IDS];

interface CatMenuPopupProps {
  isOpen: boolean;
  onClose: () => void;
  stickersEnabled: boolean;
  asciiMode: boolean;
  petsEnabled: boolean;
  dinoEnabled: boolean;
  fightEnabled: boolean;
  sakuraEnabled: boolean;
  sakuraFlavourSetting: SakuraFlavourSetting;
  meadowEnabled: boolean;
  meadowFlavourSetting: MeadowFlavourSetting;
  asciiAnimEnabled: boolean;
  asciiAnimStyle: AsciiAnimStyle;
  dialogAnimStyle: DialogAnimStyle;
  openingEffectStyle: OpeningEffectStyle;
  onToggleStickers: () => void;
  onToggleAsciiMode: () => void;
  onTogglePets: () => void;
  onToggleDino: () => void;
  onToggleFight: () => void;
  onToggleSakura: () => void;
  onCycleSakuraFlavour: () => void;
  onToggleMeadow: () => void;
  onCycleMeadowFlavour: () => void;
  onToggleAsciiAnim: () => void;
  onCycleAsciiAnimStyle: () => void;
  onCycleDialogAnimStyle: () => void;
  onCycleOpeningEffectStyle: () => void;
  scrollRef?: React.RefObject<HTMLDivElement | null>;
}

const ScrollRoller: React.FC<{ theme: ScrollTheme; idPrefix: string }> = ({ theme, idPrefix }) => (
  <svg width="268" height="22" viewBox="0 0 268 22" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <defs>
      <linearGradient id={`${idPrefix}-wood`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={theme.rollerStops[0]} />
        <stop offset="35%" stopColor={theme.rollerStops[1]} />
        <stop offset="70%" stopColor={theme.rollerStops[2]} />
        <stop offset="100%" stopColor={theme.rollerStops[3]} />
      </linearGradient>
      <linearGradient id={`${idPrefix}-cap`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={theme.capStops[0]} />
        <stop offset="45%" stopColor={theme.capStops[1]} />
        <stop offset="100%" stopColor={theme.capStops[2]} />
      </linearGradient>
    </defs>
    <path d="M 2 11 L 10 6 L 16 6 L 16 16 L 10 16 Z" fill={`url(#${idPrefix}-cap)`} />
    <rect x="16" y="4" width="6" height="14" rx="2" fill={`url(#${idPrefix}-cap)`} />
    <rect x="22" y="5" width="224" height="12" rx="3" fill={`url(#${idPrefix}-wood)`} />
    <rect x="28" y="6.5" width="212" height="3" rx="1.5" fill={theme.highlight} opacity="0.28" />
    <rect x="246" y="4" width="6" height="14" rx="2" fill={`url(#${idPrefix}-cap)`} />
    <path d="M 266 11 L 258 6 L 252 6 L 252 16 L 258 16 Z" fill={`url(#${idPrefix}-cap)`} />
  </svg>
);

/**
 * Draggable vintage unrolling scroll popup with 5 selectable/random flavours
 * and controls for stickers, ASCII style, and animated pets.
 */
export const CatMenuPopup: React.FC<CatMenuPopupProps> = ({
  isOpen,
  onClose,
  stickersEnabled,
  asciiMode,
  petsEnabled,
  dinoEnabled,
  fightEnabled,
  sakuraEnabled,
  sakuraFlavourSetting,
  meadowEnabled,
  meadowFlavourSetting,
  asciiAnimEnabled,
  asciiAnimStyle,
  dialogAnimStyle,
  openingEffectStyle,
  onToggleStickers,
  onToggleAsciiMode,
  onTogglePets,
  onToggleDino,
  onToggleFight,
  onToggleSakura,
  onCycleSakuraFlavour,
  onToggleMeadow,
  onCycleMeadowFlavour,
  onToggleAsciiAnim,
  onCycleAsciiAnimStyle,
  onCycleDialogAnimStyle,
  onCycleOpeningEffectStyle,
  scrollRef,
}) => {
  const internalRef = React.useRef<HTMLDivElement>(null);
  const activeRef = scrollRef ?? internalRef;
  const onCloseRef = React.useRef(onClose);
  onCloseRef.current = onClose;

  const [pos, setPos] = useState({ left: '50%', top: '28%' });
  const [flavourSetting, setFlavourSetting] = useState<ScrollFlavourSetting>(() => {
    const saved = localStorage.getItem('scroll-flavour') as ScrollFlavourSetting | null;
    return saved && FLAVOUR_CYCLE.includes(saved) ? saved : 'random';
  });
  const [activeFlavour, setActiveFlavour] = useState<ScrollFlavourId>('parchment');

  // Randomize position and flavour ONLY when the scroll opens
  useEffect(() => {
    if (!isOpen) return;

    if (flavourSetting === 'random') {
      const next = FLAVOUR_IDS[Math.floor(Math.random() * FLAVOUR_IDS.length)];
      setActiveFlavour(next);
    } else {
      setActiveFlavour(flavourSetting);
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scrollW = 268;
    const scrollH = 340;
    const minX = 16;
    const maxX = Math.max(minX, vw - scrollW - 16);
    const minY = 96;
    const maxY = Math.max(minY, vh - scrollH - 24);

    const randX = Math.round(window.scrollX + minX + Math.random() * (maxX - minX));
    const randY = Math.round(window.scrollY + minY + Math.random() * (maxY - minY));
    setPos({ left: `${randX}px`, top: `${randY}px` });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Outside click and Escape listeners
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (activeRef.current && !activeRef.current.contains(e.target as Node)) {
        onCloseRef.current();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };

    const id = setTimeout(() => {
      document.addEventListener('mousedown', handlePointerDown);
      document.addEventListener('keydown', handleKeyDown);
    }, 0);
    return () => {
      clearTimeout(id);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeRef]);

  const cycleFlavour = () => {
    const idx = FLAVOUR_CYCLE.indexOf(flavourSetting);
    const next = FLAVOUR_CYCLE[(idx + 1) % FLAVOUR_CYCLE.length];
    setFlavourSetting(next);
    localStorage.setItem('scroll-flavour', next);
    if (next === 'random') {
      setActiveFlavour(FLAVOUR_IDS[Math.floor(Math.random() * FLAVOUR_IDS.length)]);
    } else {
      setActiveFlavour(next);
    }
  };

  const theme = SCROLL_THEMES[activeFlavour];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={activeRef}
          className="cat-scroll-popup"
          drag
          dragMomentum={false}
          dragElastic={0.05}
          whileDrag={{ cursor: 'grabbing', scale: 1.02 }}
          initial={{ opacity: 0, scaleY: 0.15 }}
          animate={{ opacity: 1, scaleY: 1 }}
          exit={{ opacity: 0, scaleY: 0.15 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          style={{
            position: 'absolute',
            left: pos.left,
            top: pos.top,
            width: '268px',
            transformOrigin: 'top center',
            zIndex: 300,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            cursor: 'grab',
            userSelect: 'none',
            filter: 'drop-shadow(0 16px 28px rgba(0, 0, 0, 0.45))',
          }}
        >
          <ScrollRoller theme={theme} idPrefix={`top-${activeFlavour}`} />

          <div
            className="pixel-font cat-scroll-body"
            style={{
              width: '220px',
              background: theme.paperBg,
              color: theme.text,
              padding: '14px 16px',
              borderLeft: `2px solid ${theme.border}`,
              borderRight: `2px solid ${theme.border}`,
              boxShadow: 'inset 8px 0 14px -8px rgba(0, 0, 0, 0.35), inset -8px 0 14px -8px rgba(0, 0, 0, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div
              className="mono"
              style={{
                textAlign: 'center',
                fontSize: '10px',
                letterSpacing: '0.08em',
                color: theme.muted,
                borderBottom: `1px dashed ${theme.btnBorder}`,
                paddingBottom: '6px',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              ~* {theme.label} SCROLL *~
            </div>

            <div
              className="cat-scroll-list"
              onPointerDown={(e) => e.stopPropagation()}
              style={{
                height: 'min(280px, 48vh)',
                overflowY: 'auto',
                overscrollBehavior: 'contain',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                paddingRight: '4px',
                scrollbarColor: `${theme.border} transparent`,
              }}
            >
            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onToggleStickers}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>STICKERS</span>
              <span style={{ color: stickersEnabled ? theme.onColor : theme.offColor }}>
                {stickersEnabled ? '[ ON ]' : '[ OFF ]'}
              </span>
            </button>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onToggleAsciiMode}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>STYLE</span>
              <span style={{ color: theme.muted }}>
                {asciiMode ? '[ ASCII ]' : '[ NORMAL ]'}
              </span>
            </button>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onToggleAsciiAnim}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>ASCII_FX</span>
              <span style={{ color: asciiAnimEnabled ? theme.onColor : theme.offColor }}>
                {asciiAnimEnabled ? '[ ON ]' : '[ OFF ]'}
              </span>
            </button>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onCycleAsciiAnimStyle}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>FX_STYLE</span>
              <span style={{ color: theme.muted }}>
                [{asciiAnimStyle.toUpperCase()}]
              </span>
            </button>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onCycleDialogAnimStyle}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>DIALOG_FX</span>
              <span style={{ color: theme.muted }}>
                [{dialogAnimStyle.toUpperCase()}]
              </span>
            </button>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onCycleOpeningEffectStyle}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>OPEN_FX</span>
              <span style={{ color: theme.muted }}>
                [{openingEffectStyle.toUpperCase()}]
              </span>
            </button>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onTogglePets}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>PETS</span>
              <span style={{ color: petsEnabled ? theme.onColor : theme.offColor }}>
                {petsEnabled ? '[ ON ]' : '[ OFF ]'}
              </span>
            </button>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onToggleDino}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>DINOS</span>
              <span style={{ color: dinoEnabled ? theme.onColor : theme.offColor }}>
                {dinoEnabled ? '[ ON ]' : '[ OFF ]'}
              </span>
            </button>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onToggleFight}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>FIGHT</span>
              <span style={{ color: fightEnabled ? theme.onColor : theme.offColor }}>
                {fightEnabled ? '[ ON ]' : '[ OFF ]'}
              </span>
            </button>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onToggleSakura}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>SAKURA</span>
              <span style={{ color: sakuraEnabled ? theme.onColor : theme.offColor }}>
                {sakuraEnabled ? '[ ON ]' : '[ OFF ]'}
              </span>
            </button>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onCycleSakuraFlavour}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>BRANCH</span>
              <span style={{ color: theme.muted }}>
                [{sakuraFlavourSetting.toUpperCase()}]
              </span>
            </button>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onToggleMeadow}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>MEADOW</span>
              <span style={{ color: meadowEnabled ? theme.onColor : theme.offColor }}>
                {meadowEnabled ? '[ ON ]' : '[ OFF ]'}
              </span>
            </button>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onCycleMeadowFlavour}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>FLORA</span>
              <span style={{ color: theme.muted }}>
                [{meadowFlavourSetting.toUpperCase()}]
              </span>
            </button>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={cycleFlavour}
              className="mono cursor-target"
              style={{
                width: '100%',
                padding: '7px 10px',
                background: theme.btnBg,
                border: `1px solid ${theme.btnBorder}`,
                color: theme.text,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>SCROLL</span>
              <span style={{ color: theme.muted }}>
                [{flavourSetting.toUpperCase()}]
              </span>
            </button>
            </div>

            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onClose}
              className="mono cursor-target"
              style={{
                marginTop: '2px',
                alignSelf: 'center',
                background: 'transparent',
                border: 'none',
                color: theme.muted,
                fontSize: '10px',
                cursor: 'pointer',
                padding: '2px 8px',
                textDecoration: 'underline',
              }}
            >
              [ ROLL_UP ]
            </button>
          </div>

          <ScrollRoller theme={theme} idPrefix={`bot-${activeFlavour}`} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
