import React, { useEffect, useId, useRef, useState } from 'react';
import { WalkingCat } from './WalkingCat';
import { HoppingBird } from './HoppingBird';
import { SleepingFox } from './SleepingFox';
import { SlidingSeal } from './SlidingSeal';

export type DividerCreature = 'cat' | 'bird' | 'fox' | 'seal';

interface WavyDividerProps {
  maxWidth?: string;
  creature?: DividerCreature;
}

/**
 * Animated seamless SVG sine-wave section divider with optional organic creature.
 */
export const WavyDivider: React.FC<WavyDividerProps> = ({
  maxWidth = 'var(--container-max)',
  creature,
}) => {
  const patternId = `wave-${useId().replace(/:/g, '')}`;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(800);

  useEffect(() => {
    if (!creature || !wrapperRef.current) return;
    const el = wrapperRef.current;
    const update = () => setWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [creature]);

  return (
    <div
      ref={wrapperRef}
      className="wavy-divider-track"
      style={{
        position: 'relative',
        width: '100%',
        maxWidth,
        margin: '0 auto',
        padding: '0 calc(var(--grid-unit) * 4)',
        lineHeight: 0,
      }}
    >
      {creature === 'cat' && <WalkingCat containerWidth={width} />}
      {creature === 'bird' && <HoppingBird containerWidth={width} />}
      {creature === 'fox' && <SleepingFox containerWidth={width} />}
      {creature === 'seal' && <SlidingSeal containerWidth={width} />}
      <svg
        width="100%"
        height="14"
        style={{ display: 'block', overflow: 'hidden' }}
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={patternId}
            width="48"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 7 Q 12 1, 24 7 T 48 7"
              fill="none"
              stroke="color-mix(in srgb, var(--accent) 55%, var(--border-strong))"
              strokeWidth="1.25"
            />
            <animateTransform
              attributeName="patternTransform"
              type="translate"
              from="0 0"
              to="48 0"
              dur="3s"
              repeatCount="indefinite"
            />
          </pattern>
        </defs>
        <rect width="100%" height="14" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
};
