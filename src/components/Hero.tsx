import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import type { PageId } from '../data/types';
import { LUXURY_EASE } from '../lib/motion';
import { buildPath, shouldHandleClientNav } from '../lib/routing';
import { getAccentFontClass } from '../lib/typography';
import { HeroBackdrop } from './HeroBackdrop';

interface HeroProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  curtainActive?: boolean;
}

const HERO_TEXT_SHADOW = '[text-shadow:0_2px_22px_rgba(18,12,8,0.56)]';

function getFadeUpProps(
  reducedMotion: boolean,
  shouldShow: boolean,
  delaySeconds: number,
  yOffset = 12
) {
  return {
    initial: reducedMotion ? false : { opacity: 0, y: yOffset },
    animate: shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset },
    transition: reducedMotion
      ? { duration: 0 }
      : { duration: 0.85, delay: delaySeconds, ease: LUXURY_EASE },
  };
}

export function Hero({ onNavigate, curtainActive = false }: HeroProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.home;
  const accentFontClass = getAccentFontClass(isRtl, 'script');
  const reducedMotion = Boolean(useReducedMotion());

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const [isHeroInView, setIsHeroInView] = useState(true);
  const [revealedLines, setRevealedLines] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  useEffect(() => {
    const el = heroSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          setIsHeroInView(entry.isIntersecting);
        }
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldShow = reducedMotion || !curtainActive;

  const headlineLines = [
    {
      key: 'line-1',
      before: copy.heroLineOneBefore,
      accent: copy.heroLineOneAccent,
    },
    ...(copy.heroLineTwo || copy.heroLineTwoAccent
      ? [
          {
            key: 'line-2',
            before: copy.heroLineTwo,
            accent: copy.heroLineTwoAccent ?? '',
          },
        ]
      : []),
  ];

  return (
    <section
      ref={heroSectionRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#1A1410] pt-24 pb-16 md:pt-28 md:pb-20"
    >
      <HeroBackdrop
        alt={copy.heroAlt}
        paused={!isHeroInView}
        parallaxY={reducedMotion ? undefined : bgParallaxY}
      />

      <div className="relative z-10 mx-auto w-full max-w-3xl px-6 text-center">
        <motion.div
          {...getFadeUpProps(reducedMotion, shouldShow, 0.06, 8)}
          className="mb-5"
        >
          <p
            className={`text-[#FAF7F2]/90 ${HERO_TEXT_SHADOW} ${
              isRtl
                ? 'font-arabic text-[14.5px] font-normal leading-[1.7] tracking-normal sm:text-[15.5px]'
                : 'font-serif text-[11.5px] font-medium leading-[1.6] tracking-[0.22em] uppercase sm:text-[12px]'
            }`}
          >
            {copy.heroEyebrow}
          </p>
        </motion.div>

        <h1
          className={
            isRtl
              ? `relative text-balance font-arabic text-[clamp(2.5rem,5.2vw,4.4rem)] font-normal leading-[1.48] tracking-normal text-[#FAF7F2] ${HERO_TEXT_SHADOW}`
              : `relative text-balance font-serif text-[clamp(2.5rem,5.2vw,4.4rem)] font-normal leading-[1.12] tracking-[-0.015em] text-[#FAF7F2] ${HERO_TEXT_SHADOW}`
          }
        >
          {headlineLines.map((line, idx) => {
            const isLineRevealed =
              reducedMotion || Boolean(revealedLines[line.key]);
            return (
              <span
                key={line.key}
                className={`block ${
                  isLineRevealed ? 'overflow-visible' : 'overflow-hidden'
                } px-[0.25em] pb-[0.26em] -mx-[0.25em] -mt-[0.24em] -mb-[0.5em]`}
              >
                <motion.span
                  initial={reducedMotion ? false : { y: '105%' }}
                  animate={shouldShow ? { y: '0%' } : { y: '105%' }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.95,
                          delay: 0.14 + idx * 0.12,
                          ease: LUXURY_EASE,
                        }
                  }
                  onAnimationComplete={() => {
                    if (shouldShow && !revealedLines[line.key]) {
                      setRevealedLines((prev) =>
                        prev[line.key] ? prev : { ...prev, [line.key]: true }
                      );
                    }
                  }}
                  className="block py-[0.24em] will-change-transform"
                >
                  {line.before}
                  {line.accent && (
                    <span
                      className={`max-sm:block ${accentFontClass} ${
                        isRtl
                          ? 'leading-[1.48] max-sm:mt-0.5'
                          : 'text-[1.12em] leading-[1.12] max-sm:mt-0.5'
                      } tracking-normal text-[#FAF7F2] ${HERO_TEXT_SHADOW}`}
                    >
                      {line.accent}
                    </span>
                  )}
                </motion.span>
              </span>
            );
          })}
        </h1>

        <motion.div
          {...getFadeUpProps(reducedMotion, shouldShow, 0.34, 12)}
          className="mx-auto mt-6 max-w-[46ch] will-change-[opacity,transform]"
        >
          <p
            className={`text-balance text-[#FAF7F2]/90 ${HERO_TEXT_SHADOW} ${
              isRtl
                ? 'font-arabic text-[16px] font-normal leading-[1.78] sm:text-[18px] sm:leading-[1.82]'
                : 'font-serif text-[16px] font-normal leading-[1.62] tracking-[0.01em] sm:text-[18px] sm:leading-[1.65]'
            }`}
          >
            {copy.heroSubtext}
          </p>
        </motion.div>

        <motion.div
          {...getFadeUpProps(reducedMotion, shouldShow, 0.48, 10)}
          className="mt-10 will-change-[opacity,transform]"
        >
          <a
            href={buildPath('venues', lang)}
            onClick={(e) => {
              if (shouldHandleClientNav(e)) {
                e.preventDefault();
                onNavigate('venues');
              }
            }}
            onKeyDown={(e) => {
              if (e.key === ' ') {
                e.preventDefault();
                onNavigate('venues');
              }
            }}
            aria-label={copy.heroCtaAria}
            className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-none border-0 bg-transparent px-0 py-0 no-underline outline-none ring-0 shadow-none text-[#FAF7F2]/90 transition-[color,opacity] duration-300 ease-out hover:bg-transparent hover:text-[#DFC496] hover:opacity-100 focus:outline-none focus-visible:outline-none focus-visible:ring-0 focus-visible:bg-transparent focus-visible:text-[#DFC496] motion-reduce:transition-none ${
              isRtl
                ? 'font-arabic text-sm font-normal leading-[1.6] tracking-normal not-italic'
                : 'font-serif text-xs font-medium uppercase leading-none tracking-[0.24em] not-italic sm:text-sm'
            }`}
          >
            {copy.heroCta}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
