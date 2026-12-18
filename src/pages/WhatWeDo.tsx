import { EditorialButton } from '../components/EditorialButton';
import { EditorialImage } from '../components/EditorialImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';
import { DAMAS_IMAGERY } from '../data/places';
import {
  ALSO_AVAILABLE,
  PROCESS_STEPS,
  SERVICE_PILLARS,
} from '../data/services';
import type { EventNature, ServicePillarItem } from '../data/types';
import { useSectionScroll } from '../hooks/useSectionScroll';
import { formatOrdinal } from '../lib/format';
import { buildPath } from '../lib/routing';
import {
  getAccentFontClass,
  getBodyCopyClass,
  getSectionHeadingClass,
} from '../lib/typography';

interface WhatWeDoProps {
  onBookService: (nature: EventNature, serviceTitle: string) => void;
  scrollToSectionId?: string | null;
  onClearScrollTarget?: () => void;
}

function ServicePillarSection({
  pillar,
  index,
}: {
  pillar: ServicePillarItem;
  index: number;
}) {
  const { lang, isRtl } = useLanguage();
  const localized = pillar.copy[lang];

  const isEven = index % 2 === 0;
  const bgTone = isEven ? 'bg-[#FBF8F3]' : 'bg-[#F1EADF]';
  const mobileMatTone = isEven ? 'bg-[#F1EADF]' : 'bg-[#E6DDD0]';

  const title = localized.title;
  const deliverables = localized.deliverables;
  const alt = localized.alt;
  const numberDisplay = localized.number;

  return (
    <section
      id={`service-pillar-${pillar.id}`}
      className={`scroll-mt-24 ${bgTone} py-[84px] sm:py-[104px] md:py-[144px]`}
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
          <div
            className={`relative pb-4 pe-4 sm:pb-5 sm:pe-5 md:col-span-6 md:pb-0 md:pe-0 ${
              isEven ? 'md:order-1' : 'md:order-2'
            }`}
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute end-0 bottom-0 top-4 start-4 ${mobileMatTone} md:hidden`}
            />
            <Reveal
              variant="image"
              delay={0}
              className="relative aspect-[3/2] max-h-[68svh] w-full shrink-0 md:aspect-[4/5] md:max-h-none"
            >
              <EditorialImage
                src={pillar.image}
                alt={alt}
                className={`absolute inset-0 block h-full w-full object-cover ${
                  pillar.id === 'design' ? 'object-[50%_35%]' : 'object-center'
                } opacity-100`}
              />
            </Reveal>
          </div>

          <div
            className={`flex flex-col justify-center overflow-visible text-start md:col-span-6 ${
              isEven ? 'md:order-2' : 'md:order-1'
            }`}
          >
            <Reveal delay={70}>
              <span className="block overflow-visible py-1 font-serif text-[clamp(2.5rem,3.6vw,3.25rem)] leading-[1.25] font-normal tabular-nums tracking-normal text-[#8A6A3A]">
                {numberDisplay}
              </span>
            </Reveal>

            <div className="mt-[20px] space-y-[20px] overflow-visible">
              <Reveal delay={180}>
                <h2
                  className={
                    isRtl
                      ? 'overflow-visible font-arabic text-[clamp(1.4rem,1.9vw,1.65rem)] font-normal leading-[1.52] tracking-normal text-[#2B211B]'
                      : 'overflow-visible font-serif text-[clamp(1.7rem,2.2vw,2.05rem)] font-normal leading-[1.22] tracking-normal text-[#2B211B]'
                  }
                >
                  {title}
                </h2>
              </Reveal>

              <ul
                className={
                  isRtl
                    ? 'max-w-[52ch] space-y-2 font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                    : 'max-w-[52ch] space-y-2 font-serif text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                }
              >
                {deliverables.map((item, itemIdx) => (
                  <li key={item}>
                    <Reveal delay={Math.min(230 + itemIdx * 65, 500)}>
                      <span>{item}</span>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatWeDo({
  onBookService,
  scrollToSectionId = null,
  onClearScrollTarget,
}: WhatWeDoProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.services;
  const accentClass = getAccentFontClass(isRtl);
  const steps = PROCESS_STEPS.map((step) => step.copy[lang]);
  const alsoList = ALSO_AVAILABLE[lang];

  useSectionScroll(scrollToSectionId, onClearScrollTarget);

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
        />
      ))}

      <section
        aria-labelledby="brief-process-heading"
        className="relative w-full scroll-mt-24 overflow-hidden bg-[#1A1410] px-6 py-[88px] text-[#FBF8F3] sm:px-8 md:px-14 md:py-[144px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <Reveal variant="image" delay={0} className="h-full w-full">
            <EditorialImage
              src={DAMAS_IMAGERY.servicesProcessBanner}
              alt=""
              hoverZoom={false}
              className="h-full w-full object-cover object-center brightness-[0.84] contrast-[1.06] saturate-[0.88]"
            />
          </Reveal>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1A1410]/78 via-[#1E1611]/74 to-[#18120E]/85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(18,13,9,0.48)_0%,transparent_76%)]"
          />
          <div
            aria-hidden="true"
            className="hero-film-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-soft-light"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <Reveal delay={60} className="mx-auto max-w-2xl text-center">
            <h2
              id="brief-process-heading"
              className={`${getSectionHeadingClass(isRtl, 'ivory')} [text-shadow:0_2px_18px_rgba(14,10,7,0.65)]`}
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

          <div className="mt-[56px] grid grid-cols-1 gap-x-[32px] gap-y-[56px] sm:mt-[64px] sm:grid-cols-2 sm:gap-y-[68px] lg:grid-cols-4">
            {steps.map((step, idx) => (
              <div key={step.number} className="space-y-[16px] text-center">
                <Reveal delay={Math.min(idx * 90, 420)}>
                  <p className="font-serif text-[13.5px] font-medium tracking-[0.2em] tabular-nums text-[#DFC496] [text-shadow:0_1px_12px_rgba(14,10,7,0.65)]">
                    {step.number}
                  </p>
                </Reveal>
                <Reveal delay={Math.min(idx * 90 + 60, 460)}>
                  <h3
                    className={`${
                      isRtl
                        ? 'font-arabic text-[22px] font-normal leading-[1.5] tracking-normal text-[#DFC496]'
                        : 'font-serif text-[25px] font-normal italic leading-[1.25] tracking-normal text-[#DFC496]'
                    } [text-shadow:0_2px_16px_rgba(14,10,7,0.65)]`}
                  >
                    {step.title}
                  </h3>
                </Reveal>
                <Reveal delay={Math.min(idx * 90 + 130, 500)}>
                  <p
                    className={`mx-auto max-w-[32ch] ${getBodyCopyClass(isRtl, 'ivory')} [text-shadow:0_2px_16px_rgba(14,10,7,0.65)]`}
                  >
                    {step.description}
                  </p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="also-available-heading"
        className="bg-[#F1EADF] py-[88px] md:py-[144px]"
      >
        <div className="mx-auto w-full max-w-7xl px-6 text-start sm:px-8 md:px-14">
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-14 lg:gap-16">
            <div className="space-y-4 md:sticky md:top-[104px] md:col-span-5">
              <Reveal delay={0}>
                <h2
                  id="also-available-heading"
                  className={
                    isRtl
                      ? 'text-balance overflow-visible py-1 font-arabic text-[clamp(1.55rem,2.3vw,2.05rem)] font-normal leading-[1.58] tracking-normal text-[#2B211B]'
                      : 'text-balance overflow-visible py-1 font-serif text-[clamp(1.9rem,2.85vw,2.55rem)] font-normal leading-[1.22] tracking-[-0.005em] text-[#2B211B]'
                  }
                >
                  {copy.alsoAvailableLabel}
                </h2>
              </Reveal>
            </div>

            <div className="md:col-span-7">
              <ol className="text-start">
                {alsoList.map((item, idx) => (
                  <li key={item.title} className="py-6 first:pt-0 last:pb-0">
                    <Reveal delay={Math.min(idx * 90, 450)}>
                      <div className="grid grid-cols-1 gap-y-1.5 sm:grid-cols-[3.25rem_minmax(0,1fr)] sm:items-baseline sm:gap-x-6">
                        <span
                          className={
                            isRtl
                              ? 'font-arabic text-[15px] leading-none font-normal tabular-nums text-[#8A6A3A]'
                              : 'font-serif text-[14px] leading-none font-normal tabular-nums tracking-[0.08em] text-[#8A6A3A]'
                          }
                        >
                          {formatOrdinal(idx, lang)}
                        </span>
                        <div>
                          <h3
                            className={
                              isRtl
                                ? 'font-arabic text-[clamp(1.3rem,1.7vw,1.5rem)] font-normal leading-[1.5] tracking-normal text-[#2B211B]'
                                : 'font-serif text-[clamp(1.45rem,1.9vw,1.7rem)] font-medium leading-[1.28] tracking-normal text-[#2B211B]'
                            }
                          >
                            {item.title}
                          </h3>
                          <p
                            className={
                              isRtl
                                ? 'mt-1.5 max-w-[48ch] font-arabic text-[16px] font-medium leading-[1.78] tracking-normal text-[#2B211B]/85 md:text-[18px]'
                                : 'mt-1.5 max-w-[48ch] font-serif text-[16.5px] font-medium leading-[1.68] tracking-normal text-[#2B211B]/85 md:text-[18px]'
                            }
                          >
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FBF8F3] py-[88px] text-[#2B211B] md:py-[144px]">
        <div className="mx-auto w-full max-w-7xl space-y-5 px-6 text-center sm:px-8 md:px-14">
          <Reveal delay={0}>
            <h2 className={`mx-auto max-w-3xl ${getSectionHeadingClass(isRtl)}`}>
              {copy.closingHeadingBefore}
              <span
                className={
                  isRtl
                    ? 'font-arabic-accent text-[#2B211B]'
                    : 'font-normal italic text-[#2B211B]'
                }
              >
                {copy.closingHeadingAccent}
              </span>
              {copy.closingHeadingSuffix}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <div className="flex justify-center pt-2">
              <EditorialButton
                href={buildPath('atelier', lang)}
                tone="ink"
                onNavigate={() => onBookService('Brand launch', '')}
                aria-label={copy.closingCtaAria}
              >
                {copy.closingCta}
              </EditorialButton>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
