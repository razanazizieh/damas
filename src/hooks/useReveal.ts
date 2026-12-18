import { useEffect, useState, type RefObject } from 'react';

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

const REVEAL_TRANSFORM_OFFSET_PX = 24;

const REVEAL_OBSERVER_OPTIONS: IntersectionObserverInit = {
  threshold: 0.01,
  rootMargin: `0px 0px ${REVEAL_TRANSFORM_OFFSET_PX}px 0px`,
};

type RevealCallback = () => void;

const observerCallbacks = new Map<HTMLElement, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;
let scrollFailsafeTimerId: number | null = null;
let scrollListenerAttached = false;

// TEMPORARY DEV LOG — remove before final release
const trackedElements = new Set<HTMLElement>();
const revealedElements = new Set<HTMLElement>();
let devLogTimerId: number | null = null;

function scheduleDevMountLog(): void {
  if (!import.meta.env.DEV || typeof window === 'undefined') return;
  if (devLogTimerId !== null) {
    window.clearTimeout(devLogTimerId);
  }
  devLogTimerId = window.setTimeout(() => {
    devLogTimerId = null;
    const total = trackedElements.size;
    const visible = revealedElements.size;
    const hidden = Math.max(0, total - visible);
    // TEMPORARY DEV LOG — remove before final release
    console.log(
      `[reveal] total ${total}, visible ${visible}, hidden ${hidden}`
    );
  }, 300);
}

function flushInOrAboveViewport(): void {
  if (typeof window === 'undefined') return;
  const vh = window.innerHeight || document.documentElement.clientHeight;
  observerCallbacks.forEach((reveal, el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh + REVEAL_TRANSFORM_OFFSET_PX) {
      reveal();
    }
  });
}

function scheduleScrollFailsafe(): void {
  if (typeof window === 'undefined') return;
  if (scrollFailsafeTimerId !== null) {
    window.clearTimeout(scrollFailsafeTimerId);
  }
  scrollFailsafeTimerId = window.setTimeout(() => {
    scrollFailsafeTimerId = null;
    flushInOrAboveViewport();
  }, 2500);
}

function ensureScrollFailsafeListener(): void {
  if (scrollListenerAttached || typeof window === 'undefined') return;
  scrollListenerAttached = true;
  window.addEventListener('scroll', scheduleScrollFailsafe, { passive: true });
  window.addEventListener('resize', scheduleScrollFailsafe, { passive: true });
}

function getSharedObserver(): IntersectionObserver | null {
  if (
    typeof window === 'undefined' ||
    typeof IntersectionObserver === 'undefined'
  ) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          const target = entry.target as HTMLElement;
          const reveal = observerCallbacks.get(target);
          if (reveal) {
            reveal();
          }
        }
      });
    }, REVEAL_OBSERVER_OPTIONS);
  }
  return sharedObserver;
}

export function useReveal(ref: RefObject<HTMLElement | null>): boolean {
  const [isVisible, setIsVisible] = useState<boolean>(() =>
    prefersReducedMotion()
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    trackedElements.add(el);
    scheduleDevMountLog();

    if (prefersReducedMotion()) {
      revealedElements.add(el);
      setIsVisible(true);
      return () => {
        trackedElements.delete(el);
        revealedElements.delete(el);
      };
    }

    let revealed = false;
    let rafId: number | null = null;
    let mountTimerId: number | null = null;
    let failsafeTimerId: number | null = null;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      if (mountTimerId !== null) {
        window.clearTimeout(mountTimerId);
        mountTimerId = null;
      }
      if (failsafeTimerId !== null) {
        window.clearTimeout(failsafeTimerId);
        failsafeTimerId = null;
      }
      observerCallbacks.delete(el);
      sharedObserver?.unobserve(el);
      revealedElements.add(el);
      setIsVisible(true);
    };

    const measureAndObserve = () => {
      if (revealed) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const isInViewport =
        rect.top < vh + REVEAL_TRANSFORM_OFFSET_PX && rect.bottom > 0;
      const isAboveViewport = rect.bottom <= 0;

      if (isAboveViewport) {
        reveal();
        return;
      }

      if (isInViewport) {
        mountTimerId = window.setTimeout(reveal, 150);
        return;
      }

      const observer = getSharedObserver();
      if (!observer) {
        reveal();
        return;
      }

      observerCallbacks.set(el, reveal);
      observer.observe(el);
      ensureScrollFailsafeListener();

      failsafeTimerId = window.setTimeout(() => {
        const currentRect = el.getBoundingClientRect();
        const currentVh =
          window.innerHeight || document.documentElement.clientHeight;
        if (currentRect.top < currentVh + REVEAL_TRANSFORM_OFFSET_PX) {
          reveal();
        }
      }, 2500);
    };

    rafId = window.requestAnimationFrame(() => {
      rafId = null;
      measureAndObserve();
    });

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!revealed && observerCallbacks.has(el)) {
          const currentRect = el.getBoundingClientRect();
          const currentVh =
            window.innerHeight || document.documentElement.clientHeight;
          if (currentRect.top < currentVh + REVEAL_TRANSFORM_OFFSET_PX) {
            reveal();
          }
        }
      });
    }

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (mountTimerId !== null) {
        window.clearTimeout(mountTimerId);
      }
      if (failsafeTimerId !== null) {
        window.clearTimeout(failsafeTimerId);
      }
      observerCallbacks.delete(el);
      sharedObserver?.unobserve(el);
      trackedElements.delete(el);
      revealedElements.delete(el);
    };
  }, [ref]);

  return isVisible;
}
