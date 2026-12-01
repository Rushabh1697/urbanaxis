import { useCallback } from 'react';
import { useLenis } from 'lenis/react';

/** Height of the fixed top bar; matches h-[72px] in TopBar.jsx and HouseStory.jsx. */
export const BAR_HEIGHT = 72;

/** Returns scrollTo(id), which glides to a section. Use 'top' for the hero. */
export function useScrollToSection() {
  const lenis = useLenis();

  return useCallback(
    (id, { immediate = false } = {}) => {
      const target = id === 'top' ? null : document.getElementById(id);
      if (id !== 'top' && !target) return;

      let top = 0;
      if (target) {
        // On narrow screens the drawing panel stays above the story, so land below it.
        const panel =
          target.hasAttribute('data-stage') && !window.matchMedia('(min-width: 1024px)').matches
            ? document.querySelector('[data-story-visual]')?.offsetHeight ?? 0
            : 0;
        top = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - BAR_HEIGHT - panel));
      }

      const instant = immediate || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (lenis) {
        lenis.scrollTo(top, instant ? { immediate: true, force: true } : { duration: 1.2 });
      } else {
        window.scrollTo({ top, behavior: instant ? 'auto' : 'smooth' });
      }
      window.history.replaceState(null, '', id === 'top' ? '/' : `/#${id}`);
    },
    [lenis],
  );
}
