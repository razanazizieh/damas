import { useEffect } from 'react';
import { useReducedMotion } from 'motion/react';

export function useSectionScroll(
  scrollToSectionId?: string | null,
  onClearScrollTarget?: () => void
): void {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const targetId =
      scrollToSectionId ||
      (window.location.hash ? window.location.hash.slice(1) : null);
    if (!targetId) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      onClearScrollTarget?.();
    }, 180);

    return () => window.clearTimeout(timer);
  }, [scrollToSectionId, onClearScrollTarget, prefersReducedMotion]);
}
