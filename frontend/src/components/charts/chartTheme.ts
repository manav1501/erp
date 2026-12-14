/** Ordered indigo-led data-viz palette (primary, secondary, comparison, warning, contrast, success). */
export const chartColors = [
  'var(--sr-chart-1)',
  'var(--sr-chart-2)',
  'var(--sr-chart-3)',
  'var(--sr-chart-4)',
  'var(--sr-chart-5)',
  'var(--sr-chart-6)',
] as const;

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
