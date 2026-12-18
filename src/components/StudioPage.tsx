import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { DAMAS_IMAGERY, type PageId } from '../data/damasData';
import { STUDIO_COPY } from '../data/translations';
import { EditorialButton } from './EditorialButton';
import { EditorialImage } from './EditorialImage';
import { PageHero } from './PageHero';
import { Reveal } from './Reveal';

interface StudioPageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  scrollToSectionId?: string | null;
  onClearScrollTarget?: () => void;
}

export function StudioPage({
  onNavigate,
  scrollToSectionId = null,
  onClearScrollTarget,
}: StudioPageProps) {
  const { lang, isRtl } = useLanguage();
  const copy = STUDIO_COPY[lang];
  const accentClass = isRtl
    ? 'font-arabic-accent tracking-normal'
    : 'font-normal italic';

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
        bordered={false}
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
      />

      {/* About / Why Damascus (#FBF8F3) */}
      <section
        id="who-we-are"
        aria-labelledby="about-damas-heading"
        className="scroll-mt-24 bg-[#FBF8F3] py-[96px] md:py-[144px]"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-8 px-6 sm:px-8 md:px-14 lg:grid-cols-12 lg:gap-16">
          <Reveal
            variant="image"
            delay={0}
            className="aspect-[4/5] w-full shrink-0 lg:col-span-5"
          >
            <EditorialImage
              src={DAMAS_IMAGERY.damascusCourtyard}
              alt={copy.courtyardAlt}
              className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
            />
          </Reveal>

          <Reveal
            variant="stagger"
            delay={0.1}
            className="flex flex-col justify-start space-y-[20px] text-start lg:col-span-7"
          >
            <p
              className={
                isRtl
                  ? 'font-arabic text-[15px] font-semibold leading-[1.68] tracking-normal text-[#2B211B]/80'
                  : 'font-serif text-[13px] font-semibold leading-[1.6] tracking-[0.18em] uppercase text-[#2B211B]/80'
              }
            >
              {copy.aboutEyebrow}
            </p>
            <h2
              id="about-damas-heading"
              className={
                isRtl
                  ? 'font-arabic text-[clamp(1.6rem,2.4vw,2.15rem)] font-normal leading-[1.48] tracking-normal text-[#2B211B]'
                  : 'font-serif text-[clamp(1.85rem,2.8vw,2.5rem)] font-normal leading-[1.18] tracking-normal text-[#2B211B]'
              }
              style={{ textWrap: 'balance' }}
            >
              {copy.aboutHeadingBefore}
              <span
                className={
                  isRtl
                    ? 'font-arabic-accent text-[#2B211B]'
                    : 'font-normal italic text-[#2B211B]'
                }
              >
                {copy.aboutHeadingAccent}
              </span>
            </h2>

            <div
              className={
                isRtl
                  ? 'max-w-[52ch] space-y-[20px] font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                  : 'max-w-[52ch] space-y-[20px] font-serif text-[16px] font-medium leading-[1.7] tracking-normal text-[#2B211B]/90 md:text-[18px]'
              }
              style={{ textWrap: 'pretty' }}
            >
              <p>{copy.aboutPara1}</p>
              <p>{copy.aboutPara2}</p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-8 pt-2">
              <p
                className={
                  isRtl
                    ? 'font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/80'
                    : 'font-serif text-[16px] font-medium italic leading-[1.6] tracking-normal text-[#2B211B]/80'
                }
              >
                {copy.reachLine}
              </p>
              <EditorialButton
                variant="primary"
                onClick={() => onNavigate('atelier')}
                aria-label={copy.aboutBriefAria}
              >
                {copy.startBrief}
              </EditorialButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How We Host (#F1EADF, centered 3 equal columns matching Home three-kinds) */}
      <section
        aria-labelledby="how-we-host-heading"
        className="bg-[#F1EADF] py-[96px] md:py-[144px]"
      >
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
          <Reveal variant="text">
            <div className="mx-auto max-w-2xl text-center">
              <h2
                id="how-we-host-heading"
                className={
                  isRtl
                    ? 'font-arabic text-[clamp(1.6rem,2.4vw,2.15rem)] font-normal leading-[1.48] tracking-normal text-[#2B211B]'
                    : 'font-serif text-[clamp(1.85rem,2.8vw,2.5rem)] font-normal leading-[1.18] tracking-normal text-[#2B211B]'
                }
                style={{ textWrap: 'balance' }}
              >
                {copy.howWeHostHeading}
              </h2>
            </div>
          </Reveal>

          <div className="mt-[64px] grid grid-cols-1 items-start gap-x-[32px] gap-y-[80px] text-center md:grid-cols-3">
            {copy.principles.map((pillar, idx) => (
              <Reveal
                key={pillar.index}
                variant="stagger"
                delay={idx * 0.1}
                className="flex flex-col items-center text-center"
              >
                <p className="font-serif text-[13px] leading-none font-semibold uppercase tabular-nums tracking-[0.18em] text-[#8A6A3A]">
                  {pillar.index}
                </p>
                <h3
                  className={
                    isRtl
                      ? 'mt-[20px] font-arabic text-[21px] font-normal leading-[1.5] tracking-normal text-[#2B211B]'
                      : 'mt-[20px] font-serif text-[25px] font-normal italic leading-[1.3] tracking-normal text-[#2B211B]'
                  }
                >
                  {pillar.title}
                </h3>
                <p
                  className={
                    isRtl
                      ? 'mx-auto mt-[20px] max-w-[260px] font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                      : 'mx-auto mt-[20px] max-w-[260px] font-serif text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                  }
                >
                  {pillar.copy}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Craft & Details Block (#FBF8F3 ivory, editorial copy + aligned twin 4:5 diptych) */}
      <section
        aria-labelledby="in-the-details-heading"
        className="bg-[#FBF8F3] py-[96px] md:py-[144px]"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 sm:px-8 md:px-14 lg:grid-cols-12 lg:gap-14">
          <Reveal
            variant="stagger"
            delay={0}
            className="flex flex-col justify-center space-y-[20px] text-start lg:col-span-4"
          >
            <p
              className={
                isRtl
                  ? 'font-arabic text-[15px] font-semibold leading-[1.68] tracking-normal text-[#2B211B]/80'
                  : 'font-serif text-[13px] font-semibold leading-[1.6] tracking-[0.18em] uppercase text-[#2B211B]/80'
              }
            >
              {copy.detailsEyebrow}
            </p>
            <h2
              id="in-the-details-heading"
              className={
                isRtl
                  ? 'font-arabic text-[clamp(1.6rem,2.4vw,2.15rem)] font-normal leading-[1.48] tracking-normal text-[#2B211B]'
                  : 'font-serif text-[clamp(1.85rem,2.8vw,2.5rem)] font-normal leading-[1.18] tracking-normal text-[#2B211B]'
              }
              style={{ textWrap: 'balance' }}
            >
              {copy.detailsHeadingBefore}
              <span
                className={
                  isRtl
                    ? 'font-arabic-accent text-[#2B211B]'
                    : 'font-normal italic text-[#2B211B]'
                }
              >
                {copy.detailsHeadingAccent}
              </span>
            </h2>
            <p
              className={
                isRtl
                  ? 'max-w-[52ch] font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                  : 'max-w-[52ch] font-serif text-[16px] font-medium leading-[1.7] tracking-normal text-[#2B211B]/90 md:text-[18px]'
              }
              style={{ textWrap: 'pretty' }}
            >
              {copy.detailsBody}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 items-start gap-x-[32px] gap-y-[80px] sm:grid-cols-2 lg:col-span-8">
            <figure className="m-0 flex flex-col text-start">
              <Reveal
                variant="image"
                delay={0}
                className="aspect-[4/5] w-full shrink-0"
              >
                <EditorialImage
                  src={DAMAS_IMAGERY.detailsFlorals}
                  alt={copy.detailsFloralsAlt}
                  className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
                />
              </Reveal>
              <Reveal variant="text" delay={0.1}>
                <figcaption
                  className={
                    isRtl
                      ? 'mt-3 font-arabic text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/80'
                      : 'mt-3 font-serif text-[16px] font-medium italic leading-[1.55] tracking-normal text-[#2B211B]/80'
                  }
                >
                  {copy.detailsFloralsCaption}
                </figcaption>
              </Reveal>
            </figure>

            <figure className="m-0 flex flex-col text-start">
              <Reveal
                variant="image"
                delay={0.1}
                className="aspect-[4/5] w-full shrink-0"
              >
                <EditorialImage
                  src={DAMAS_IMAGERY.detailsTable}
                  alt={copy.detailsTableAlt}
                  className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
                />
              </Reveal>
              <Reveal variant="text" delay={0.2}>
                <figcaption
                  className={
                    isRtl
                      ? 'mt-3 font-arabic text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/80'
                      : 'mt-3 font-serif text-[16px] font-medium italic leading-[1.55] tracking-normal text-[#2B211B]/80'
                  }
                >
                  {copy.detailsTableCaption}
                </figcaption>
              </Reveal>
            </figure>
          </div>
        </div>
      </section>

      {/* Closing Invitation (#4A3B30) */}
      <section className="relative w-full overflow-hidden bg-[#4A3B30] px-6 py-[96px] text-[#FBF8F3] sm:px-8 md:px-14 md:py-[144px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.22]"
        >
          <EditorialImage
            src={DAMAS_IMAGERY.aboutClosingBanner}
            alt=""
            hoverZoom={false}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="hero-film-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-soft-light"
          />
        </div>

        <Reveal
          variant="stagger"
          className="relative z-10 mx-auto max-w-2xl space-y-[20px] text-center"
        >
          <p
            className={
              isRtl
                ? 'font-arabic text-[15px] font-medium leading-[1.68] tracking-normal text-[#FBF8F3]/95'
                : 'font-serif text-[13px] font-medium leading-[1.52] tracking-[0.18em] uppercase text-[#FBF8F3]/95'
            }
          >
            {copy.closingEyebrow}
          </p>
          <h2
            className={
              isRtl
                ? 'mx-auto max-w-2xl font-arabic text-[clamp(1.6rem,2.4vw,2.15rem)] font-normal leading-[1.48] tracking-normal text-[#FBF8F3]'
                : 'mx-auto max-w-2xl font-serif text-[clamp(1.85rem,2.8vw,2.5rem)] font-normal leading-[1.18] tracking-normal text-[#FBF8F3]'
            }
            style={{ textWrap: 'balance' }}
          >
            {copy.closingHeadingBefore}
            <span
              className={
                isRtl
                  ? 'font-arabic-accent text-[#FBF8F3]'
                  : 'font-normal italic text-[#FBF8F3]'
              }
            >
              {copy.closingHeadingAccent}
            </span>
            .
          </h2>
          <div className="flex justify-center pt-4">
            <EditorialButton
              tone="ivory"
              className="!text-[#FBF8F3]/95 hover:!text-[#FBF8F3]"
              onClick={() => onNavigate('atelier')}
              aria-label={copy.closingBriefAria}
            >
              {copy.startBrief}
            </EditorialButton>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
