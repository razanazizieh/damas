import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { DAMAS_IMAGERY } from '../data/places';

interface EntryCurtainProps {
  active: boolean;
  onComplete: () => void;
}

const MIN_CURTAIN_MS = 700;
const FAILSAFE_CURTAIN_MS = 2500;
const SLIDE_UP_DURATION_MS = 950;

function waitForHeroImageDecode(): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = DAMAS_IMAGERY.hero;

    const finish = () => resolve();

    if (img.complete) {
      if (typeof img.decode === 'function') {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
      return;
    }

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
  });
}

export function EntryCurtain({ active, onComplete }: EntryCurtainProps) {
  const { isRtl, t } = useLanguage();
  const [logoVisible, setLogoVisible] = useState(false);
  const [slidingUp, setSlidingUp] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!active) return;

    let cancelled = false;
    let doneTimer: number | undefined;

    const rafId = window.requestAnimationFrame(() => {
      setLogoVisible(true);
    });

    const minDelay = new Promise<void>((resolve) => {
      window.setTimeout(resolve, MIN_CURTAIN_MS);
    });

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.then(
            () => undefined,
            () => undefined
          )
        : Promise.resolve();

    const heroDecode = waitForHeroImageDecode();

    const failsafe = new Promise<void>((resolve) => {
      window.setTimeout(resolve, FAILSAFE_CURTAIN_MS);
    });

    Promise.race([
      Promise.all([minDelay, fontsReady, heroDecode]),
      failsafe,
    ]).then(() => {
      if (cancelled) return;
      setSlidingUp(true);
      doneTimer = window.setTimeout(() => {
        if (!cancelled) {
          onCompleteRef.current();
        }
      }, SLIDE_UP_DURATION_MS);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (doneTimer !== undefined) {
        window.clearTimeout(doneTimer);
      }
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FBF8F3] transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        slidingUp
          ? 'pointer-events-none -translate-y-full'
          : 'pointer-events-auto translate-y-0'
      }`}
    >
      <p
        className={`transition-[opacity,transform] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          logoVisible
            ? 'translate-y-0 scale-100 opacity-100'
            : 'translate-y-2 scale-[0.985] opacity-0'
        } ${
          isRtl
            ? 'font-arabic-logo overflow-visible py-[6px] text-[44px] leading-[1.65] md:text-[52px]'
            : 'font-script text-[52px] leading-none md:text-[64px]'
        } font-normal tracking-normal text-[#2B211B]`}
      >
        {t.brandMark}
      </p>
    </div>
  );
}
