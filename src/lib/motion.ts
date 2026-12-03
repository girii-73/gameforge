/**
 * Single motion language tokens for GameForge.
 * Movement stays smooth on transform & opacity; the pixel aesthetic comes from
 * the artwork itself (and steps() is reserved strictly for sprite frames).
 */
export const MOTION_DURATION_MS = {
  fast: 200,
  base: 400,
  slow: 700,
} as const;

export const MOTION_DURATION_S = {
  fast: 0.2,
  base: 0.4,
  slow: 0.7,
} as const;

export const MOTION_EASING_CSS = {
  entrance: "cubic-bezier(0.16, 1, 0.3, 1)",
  state: "cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

export const MOTION_EASING_TUPLE = {
  entrance: [0.16, 1, 0.3, 1] as const,
  state: [0.4, 0, 0.2, 1] as const,
} as const;

export const MOTION_STAGGER = {
  perItemS: 0.08,
  maxItemsPerGroup: 5,
} as const;
