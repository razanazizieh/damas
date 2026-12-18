import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { PageId } from '../data/types';
import { buildPath, shouldHandleClientNav } from '../lib/routing';
import { getAccentFontClass } from '../lib/typography';
import { HeroBackdrop } from './HeroBackdrop';
import { Reveal } from './Reveal';

interface NotFoundProps {
  onNavigate: (page: PageId) => void;
}

export function NotFound({ onNavigate }: NotFoundProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.legal;
  const accentFontClass = getAccentFontClass(isRtl, 'script');
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#FBF8F3]"
    >
      <HeroBackdrop alt="" paused={!isInView} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#140F0B]/48 bg-[radial-gradient(ellipse_at_center,rgba(16,12,9,0.58)_0%,transparent_78%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 py-20 text-center sm:px-8 md:px-14 md:py-24">
        <Reveal delay={40}>
          <p className="relative mb-6 font-serif text-6xl font-normal tabular-nums leading-none tracking-normal text-[#8A6A3A] [text-shadow:0_2px_20px_rgba(14,10,7,0.78)] md:text-7xl">
            {copy.notFoundEyebrow}
          </p>
        </Reveal>

        <Reveal delay={130}>
          <h1
            className={
              isRtl
                ? 'text-balance relative font-arabic text-[clamp(1.75rem,3.1vw,2.5rem)] font-normal leading-[1.52] tracking-normal text-[#FBF8F3] [text-shadow:0_2px_18px_rgba(28,20,14,0.6)]'
                : 'text-balance relative font-serif text-[clamp(2.5rem,5.2vw,4.25rem)] font-normal leading-[1.12] tracking-[-0.01em] text-[#FBF8F3] [text-shadow:0_2px_18px_rgba(28,20,14,0.6)]'
            }
          >
            {copy.notFoundTitleBefore}
            <span
              className={`${accentFontClass} ${
                isRtl ? 'leading-[1.6]' : 'leading-none'
              } tracking-normal text-[#FBF8F3] [text-shadow:0_2px_18px_rgba(28,20,14,0.6)]`}
            >
              {copy.notFoundTitleAccent}
            </span>
          </h1>
        </Reveal>

        <Reveal delay={210}>
          <p
            className={`text-pretty relative mx-auto mt-6 max-w-[52ch] tracking-normal text-[#FBF8F3]/95 [text-shadow:0_2px_18px_rgba(28,20,14,0.6)] ${
              isRtl
                ? 'font-arabic text-[16.5px] font-medium leading-[1.78] md:text-[18.5px]'
                : 'font-serif text-[17px] font-medium leading-[1.68] md:text-[19px]'
            }`}
          >
            {copy.notFoundBody}
          </p>
        </Reveal>

        <Reveal delay={280}>
          <a
            href={buildPath('home', lang)}
            onClick={(e) => {
              if (shouldHandleClientNav(e)) {
                e.preventDefault();
                onNavigate('home');
              }
            }}
            onKeyDown={(e) => {
              if (e.key === ' ') {
                e.preventDefault();
                onNavigate('home');
              }
            }}
            aria-label={copy.returnHomeAria}
            className={`relative mt-7 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border-0 bg-transparent px-0 py-0 not-italic font-medium tracking-normal text-[#FBF8F3]/95 visited:text-[#FBF8F3]/95 no-underline [text-shadow:0_2px_18px_rgba(28,20,14,0.6)] transition-all duration-300 hover:text-[#DFC496] active:scale-[0.985] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#DFC496] ${
              isRtl
                ? 'font-arabic text-[17px] leading-[1.7]'
                : 'font-serif text-[17px] leading-[1.4]'
            }`}
          >
            {copy.returnHome}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
