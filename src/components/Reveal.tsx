import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { LUXURY_EASE } from '../lib/motion';

export type RevealVariant =
  | 'text'
  | 'image'
  | 'rule'
  | 'stem'
  | 'side'
  | 'fade';

interface RevealProps {
  children?: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  ready?: boolean;
  className?: string;
}

const VIEWPORT_OPTIONS = {
  once: true,
  amount: 'some',
  margin: '-16px 0px -16px 0px',
} as const;

export function Reveal({
  children,
  variant = 'text',
  delay = 0,
  ready = true,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, VIEWPORT_OPTIONS);
  const reducedMotion = useReducedMotion();
  const { isRtl } = useLanguage();

  const enterDelay = Math.max(0, delay) / 1000;
  const isVisible = reducedMotion ? true : ready && isInView;

  if (variant === 'image') {
    const outerHidden = {
      opacity: 0,
      y: 14,
      clipPath: 'inset(0% 0% 5% 0%)',
    };
    const outerVisible = {
      opacity: 1,
      y: 0,
      clipPath: 'inset(0% 0% 0% 0%)',
    };

    return (
      <motion.div
        ref={ref}
        data-reveal=""
        initial={reducedMotion ? false : outerHidden}
        animate={reducedMotion ? outerVisible : isVisible ? outerVisible : outerHidden}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.95, delay: enterDelay, ease: LUXURY_EASE }
        }
        className={`editorial-hover-frame relative overflow-hidden will-change-[opacity,transform,clip-path] ${className}`}
      >
        <motion.div
          initial={reducedMotion ? false : { scale: 1.045 }}
          animate={reducedMotion ? { scale: 1 } : isVisible ? { scale: 1 } : { scale: 1.045 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 1.25, delay: enterDelay, ease: LUXURY_EASE }
          }
          className="relative h-full w-full origin-center will-change-transform"
        >
          {children}
          <div
            aria-hidden="true"
            className="hero-film-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-soft-light"
          />
        </motion.div>
      </motion.div>
    );
  }

  if (variant === 'rule') {
    const hidden = { opacity: 0, scaleX: 0 };
    const visible = { opacity: 1, scaleX: 1 };

    return (
      <motion.div
        ref={ref}
        data-reveal=""
        aria-hidden={children ? undefined : 'true'}
        initial={reducedMotion ? false : hidden}
        animate={reducedMotion ? visible : isVisible ? visible : hidden}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.9, delay: enterDelay, ease: LUXURY_EASE }
        }
        style={{ transformOrigin: isRtl ? 'right center' : 'left center' }}
        className={`will-change-[opacity,transform] ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  if (variant === 'stem') {
    const hidden = { opacity: 0, scaleY: 0 };
    const visible = { opacity: 1, scaleY: 1 };

    return (
      <motion.div
        ref={ref}
        data-reveal=""
        aria-hidden={children ? undefined : 'true'}
        initial={reducedMotion ? false : hidden}
        animate={reducedMotion ? visible : isVisible ? visible : hidden}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.88, delay: enterDelay, ease: LUXURY_EASE }
        }
        style={{ transformOrigin: 'top center' }}
        className={`will-change-[opacity,transform] ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  const hiddenState =
    variant === 'side'
      ? { opacity: 0, x: isRtl ? -18 : 18 }
      : variant === 'fade'
        ? { opacity: 0 }
        : { opacity: 0, y: 18 };

  const visibleState =
    variant === 'side'
      ? { opacity: 1, x: 0 }
      : variant === 'fade'
        ? { opacity: 1 }
        : { opacity: 1, y: 0 };

  const enterDuration = variant === 'fade' ? 0.85 : 0.88;

  return (
    <motion.div
      ref={ref}
      data-reveal=""
      initial={reducedMotion ? false : hiddenState}
      animate={reducedMotion ? visibleState : isVisible ? visibleState : hiddenState}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { duration: enterDuration, delay: enterDelay, ease: LUXURY_EASE }
      }
      className={`will-change-[opacity,transform] ${className}`}
    >
      {children}
    </motion.div>
  );
}
