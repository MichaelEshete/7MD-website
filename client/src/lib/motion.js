/** Motion is welcome unless the visitor asks for less (or a test robot is driving). */
export const reduceMotion =
  typeof window === 'undefined' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  navigator.webdriver === true;
