// ============================================================================
// math.ts — Mathematical utility functions for animations
// ============================================================================

/** Linear interpolation between two values */
export const lerp = (start: number, end: number, factor: number): number =>
  start + (end - start) * factor;

/** Clamp a value between min and max */
export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

/** Map a value from one range to another */
export const mapRange = (
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number => outMin + ((value - inMin) * (outMax - outMin)) / (inMax - inMin);

/** Get distance between two 2D points */
export const distance = (
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number => Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

/** Convert degrees to radians */
export const degToRad = (deg: number): number => (deg * Math.PI) / 180;

/** Random float in range */
export const randomFloat = (min: number, max: number): number =>
  Math.random() * (max - min) + min;

/** Random integer in range (inclusive) */
export const randomInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

/** Smooth step interpolation */
export const smoothStep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};
