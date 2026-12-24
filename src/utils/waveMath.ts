export const WAVE_PERIOD = 48;
export const WAVE_AMPLITUDE = 3.0; // Exact quadratic Bezier peak/trough of M 0 7 Q 12 1, 24 7 T 48 7
export const CONTAINER_PADDING_X = 32; // calc(var(--grid-unit) * 4)

/**
 * Computes the vertical offset (px, negative = up) of the WavyDivider curve
 * at a given horizontal coordinate relative to the SVG's left edge.
 */
export function getWaveOffsetY(svgX: number, timeSec: number): number {
  const waveShift = (timeSec % 3) * (WAVE_PERIOD / 3);
  return -Math.sin(((svgX - waveShift) / WAVE_PERIOD) * Math.PI * 2) * WAVE_AMPLITUDE;
}
