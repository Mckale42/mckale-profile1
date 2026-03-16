export function clampProgress(progress: number) {
  return Math.max(0, Math.min(progress, 1));
}

export const overlayRanges = {
  intro: {
    y: [0, 0.2],
    opacity: [0, 0.1, 0.2],
  },
  left: {
    y: [0.2, 0.35, 0.5],
    opacity: [0.2, 0.3, 0.4, 0.5],
  },
  right: {
    y: [0.5, 0.65, 0.8],
    opacity: [0.5, 0.6, 0.7, 0.8],
  },
};
