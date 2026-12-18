import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { DAMAS_IMAGERY } from '../data/places';
import type { PageId } from '../data/types';
import { buildPath } from '../lib/routing';
import { EditorialButton } from './EditorialButton';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface QuoteBandProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

function formatQuoteLine(line: string): string {
  const lastSpaceIndex = line.lastIndexOf(' ');
  if (lastSpaceIndex <= 0) return line;
  return `${line.slice(0, lastSpaceIndex)}\u00A0${line.slice(lastSpaceIndex + 1)}`;
}

export function QuoteBand({ onNavigate }: QuoteBandProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.home;
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const brandSignatureClass = isRtl
    ? 'font-arabic-logo overflow-visible py-[6px] text-[38px] leading-[1.6] font-normal sm:text-[47px]'
    : 'font-script text-5xl leading-none font-normal sm:text-6xl';

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#3A2D24] py-[96px] text-[#FBF8F3] md:py-[144px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          style={reducedMotion ? undefined : { y: bgParallaxY }}
          className="h-full w-full scale-[1.14] will-change-transform motion-reduce:scale-100 motion-reduce:transform-none"
        >
          <Reveal variant="image" delay={0} className="h-full w-full">
            <EditorialImage
              src={DAMAS_IMAGERY.cinematicBanner}
              alt=""
              width={1376}
              height={768}
              hoverZoom={false}
              className="h-full w-full object-cover object-center"
            />
          </Reveal>
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[rgba(58,45,36,0.62)]"
        />
        <div
          aria-hidden="true"
          className="hero-film-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-soft-light"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 text-center sm:px-8 md:px-14">
        <blockquote
          className={
            isRtl
              ? 'mx-auto max-w-[900px] space-y-2.5 text-center font-arabic text-[clamp(19px,4.3vw,25px)] font-normal leading-[1.85] tracking-normal text-[#FBF8F3] [text-shadow:0_2px_18px_rgba(28,20,14,0.45)] sm:text-[clamp(21px,4.8vw,28px)] md:text-[clamp(24px,2.55vw,34px)]'
              : 'mx-auto max-w-[900px] space-y-2 text-center font-serif text-[clamp(21px,4.6vw,29px)] font-normal italic leading-[1.34] tracking-[0.005em] text-[#FBF8F3] [text-shadow:0_2px_18px_rgba(28,20,14,0.45)] sm:text-[clamp(24px,5.2vw,32px)] md:text-[clamp(28px,3.1vw,44px)]'
          }
        >
          {copy.quoteLines.map((line, index) => (
            <Reveal key={index} delay={80 + index * 110}>
              <span className="block text-balance">{formatQuoteLine(line)}</span>
            </Reveal>
          ))}
        </blockquote>

        <Reveal delay={280}>
          <div className="mt-8 flex justify-center overflow-visible py-[6px]">
            <p
              className={`${brandSignatureClass} visible tracking-normal text-[#FBF8F3] opacity-100`}
            >
              {t.brandMark}
            </p>
          </div>
        </Reveal>

        <Reveal delay={410}>
          <div className="mt-8 flex justify-center sm:mt-10">
            <EditorialButton
              href={buildPath('atelier', lang)}
              tone="ivory"
              className="text-[#DFC496] hover:text-[#FBF8F3] [text-shadow:0_2px_18px_rgba(18,12,8,0.6)]"
              onNavigate={() => onNavigate('atelier')}
              aria-label={copy.closingCtaAria}
            >
              {copy.closingCta}
            </EditorialButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
