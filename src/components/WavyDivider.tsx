import React, { useId } from 'react';

interface WavyDividerProps {
  maxWidth?: string;
}

/**
 * Animated seamless SVG sine-wave section divider.
 */
export const WavyDivider: React.FC<WavyDividerProps> = ({ maxWidth = 'var(--container-max)' }) => {
  const patternId = `wave-${useId().replace(/:/g, '')}`;

  return (
    <div
      style={{
        width: '100%',
        maxWidth,
        margin: '0 auto',
        padding: '0 calc(var(--grid-unit) * 4)',
        lineHeight: 0,
      }}
    >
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
