import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  ALSO_AVAILABLE,
  BRIEF_PROCESS_STEPS,
  DAMAS_IMAGERY,
  SERVICE_PILLARS,
  type EventNature,
  type ServicePillar,
} from '../data/damasData';
import { SERVICES_COPY } from '../data/translations';
import { EditorialButton } from './EditorialButton';
import { EditorialImage } from './EditorialImage';
import { PageHero } from './PageHero';
import { Reveal } from './Reveal';

interface ServicesPageProps {
  onBookService: (nature: EventNature, serviceTitle: string) => void;
  scrollToSectionId?: string | null;
  onClearScrollTarget?: () => void;
}

const ARABIC_NUMERALS: Record<string, string> = {
  '01': '٠١',
  '02': '٠٢',
  '03': '٠٣',
};

function ServicePillarSection({
  pillar,
  index,
  onBookService,
}: {
  pillar: ServicePillar;
  index: number;
  onBookService: (nature: EventNature, serviceTitle: string) => void;
}) {
  const { lang, isRtl } = useLanguage();
  const copy = SERVICES_COPY[lang];
  const localized = copy.pillars[pillar.id];

  const isEven = index % 2 === 0;
  const bgTone = isEven ? 'bg-[#FBF8F3]' : 'bg-[#F1EADF]';

  const title = localized?.title ?? pillar.title;
  const deliverables = localized?.deliverables ?? pillar.deliverables;
  const alt = localized?.alt ?? pillar.alt;
  const numberDisplay = isRtl
    ? ARABIC_NUMERALS[pillar.number] ?? pillar.number
    : pillar.number;

  return (
    <section
      id={`service-pillar-${pillar.id}`}
      className={`scroll-mt-24 ${bgTone} py-[96px] md:py-[144px]`}
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16">
          <Reveal
            variant="image"
            delay={0}
            className={`aspect-[4/5] w-full shrink-0 lg:col-span-6 ${
              isEven ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <EditorialImage
              src={pillar.image}
              alt={alt}
              className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
            />
          </Reveal>

          <div
            className={`flex flex-col justify-center overflow-visible text-start lg:col-span-6 ${
              isEven ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <Reveal variant="text" delay={0}>
              <span className="block overflow-visible font-serif text-[clamp(2.5rem,3.6vw,3.25rem)] leading-none font-normal tabular-nums tracking-normal text-[#B8935A]">
                {numberDisplay}
              </span>
            </Reveal>

            <Reveal
              variant="stagger"
              delay={0.1}
              className="mt-[20px] space-y-[20px] overflow-visible"
            >
              <h2
                className={
                  isRtl
                    ? 'overflow-visible font-arabic text-[28px] font-normal leading-[1.48] tracking-normal text-[#2B211B]'
                    : 'overflow-visible font-serif text-[36px] font-normal leading-[1.2] tracking-normal text-[#2B211B]'
                }
              >
                {title}
              </h2>

              <ul
                className={
                  isRtl
                    ? 'max-w-[52ch] space-y-1.5 font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                    : 'max-w-[52ch] space-y-1.5 font-serif text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                }
              >
                {deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {index === SERVICE_PILLARS.length - 1 && (
                <div className="pt-3">
                  <EditorialButton
                    variant="primary"
                    tone="ink"
                    onClick={() => onBookService(pillar.eventNature, title)}
                    aria-label={copy.startBriefPillarAria(title)}
                  >
                    {copy.startBrief}
                  </EditorialButton>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesPage({
  onBookService,
  scrollToSectionId = null,
  onClearScrollTarget,
}: ServicesPageProps) {
  const { lang, isRtl } = useLanguage();
  const copy = SERVICES_COPY[lang];
  const accentClass = isRtl
    ? 'font-arabic-accent tracking-normal'
    : 'font-normal italic';
  const steps = copy.steps.length > 0 ? copy.steps : BRIEF_PROCESS_STEPS;
  const alsoList =
    copy.alsoAvailable.length > 0 ? copy.alsoAvailable : ALSO_AVAILABLE;

  useEffect(() => {
    const targetId =
      scrollToSectionId ||
      (window.location.hash ? window.location.hash.slice(1) : null);
    if (!targetId) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      onClearScrollTarget?.();
    }, 180);

    return () => window.clearTimeout(timer);
  }, [scrollToSectionId, onClearScrollTarget]);

  return (
    <div>
      <PageHero
        eyebrow={copy.eyebrow}
        title={
          <>
            {copy.titleBefore}
            <span
              className={`${accentClass} ${
                isRtl ? 'leading-[1.65]' : 'leading-[1.15]'
              } text-[#2B211B]`}
            >
              {copy.titleAccent}
            </span>
          </>
        }
        subtitle={copy.subtitle}
        description={copy.description}
      />

      {SERVICE_PILLARS.map((pillar, index) => (
        <ServicePillarSection
          key={pillar.id}
          pillar={pillar}
          index={index}
          onBookService={onBookService}
        />
      ))}

      {/* "How a brief becomes an evening" (#4A3B30) */}
      <section
        aria-labelledby="brief-process-heading"
        className="relative w-full scroll-mt-24 overflow-hidden bg-[#4A3B30] px-6 py-[96px] text-[#FBF8F3] sm:px-8 md:px-14 md:py-[144px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.22]"
        >
          <EditorialImage
            src={DAMAS_IMAGERY.servicesProcessBanner}
            alt=""
            hoverZoom={false}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="hero-film-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-soft-light"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <Reveal variant="text" className="mx-auto max-w-2xl text-center">
            <h2
              id="brief-process-heading"
              className={
                isRtl
                  ? 'font-arabic text-[clamp(1.6rem,2.4vw,2.15rem)] font-normal leading-[1.48] tracking-normal text-[#FBF8F3]'
                  : 'font-serif text-[clamp(1.85rem,2.8vw,2.5rem)] font-normal leading-[1.18] tracking-normal text-[#FBF8F3]'
              }
              style={{ textWrap: 'balance' }}
            >
              {copy.processBefore}
              <span
                className={
                  isRtl
                    ? 'font-arabic-accent text-[#FBF8F3]'
                    : 'font-normal italic text-[#FBF8F3]'
                }
              >
                {copy.processAccent}
              </span>
            </h2>
          </Reveal>

          <div className="mt-[64px] grid grid-cols-1 gap-x-[32px] gap-y-[80px] sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, idx) => (
              <Reveal
                key={step.number}
                variant="stagger"
                delay={idx * 0.1}
                className="space-y-[20px] text-center"
              >
                <h3
                  className={
                    isRtl
                      ? 'font-arabic text-[22px] font-normal leading-[1.5] tracking-normal text-[#FBF8F3]'
                      : 'font-serif text-[25px] font-normal italic leading-[1.25] tracking-normal text-[#FBF8F3]'
                  }
                >
                  {step.title}
                </h3>
                <p
                  className={
                    isRtl
                      ? 'mx-auto max-w-[32ch] font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#FBF8F3]/95 md:text-[18px]'
                      : 'mx-auto max-w-[32ch] font-serif text-[16px] font-medium leading-[1.6] tracking-normal text-[#FBF8F3]/95 md:text-[18px]'
                  }
                >
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FBF8F3] py-[96px] md:py-[144px]">
        <Reveal
          variant="stagger"
          className="mx-auto w-full max-w-7xl space-y-[64px] px-6 text-center sm:px-8 md:px-14"
        >
          <p
            className={
              isRtl
                ? 'font-arabic text-[15px] font-semibold leading-[1.68] tracking-normal text-[#2B211B]/80'
                : 'font-serif text-[13px] font-semibold leading-[1.52] tracking-[0.18em] uppercase text-[#2B211B]/80'
            }
          >
            {copy.alsoAvailableLabel}
          </p>
          <p
            className={
              isRtl
                ? 'mx-auto flex max-w-[52ch] flex-wrap items-center justify-center gap-x-8 gap-y-3 font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                : 'mx-auto flex max-w-[52ch] flex-wrap items-center justify-center gap-x-8 gap-y-3 font-serif text-[21px] font-medium leading-[1.52] tracking-normal text-[#2B211B]/90 md:text-2xl'
            }
          >
            {alsoList.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </p>
        </Reveal>
      </section>
    </div>
  );
}
