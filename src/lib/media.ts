export const prefersReducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches

/** The breakpoint name is owned by CSS (--layout), so JS and styles never disagree. */
export const currentLayout = (): string =>
  getComputedStyle(document.documentElement).getPropertyValue('--layout').trim() || 'desktop'
