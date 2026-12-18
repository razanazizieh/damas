import { EditorialButton } from '../components/EditorialButton';
import { EditorialImage } from '../components/EditorialImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';
import { DAMAS_IMAGERY } from '../data/places';
import type { PageId } from '../data/types';
import { useSectionScroll } from '../hooks/useSectionScroll';
import { buildPath } from '../lib/routing';
import {
  getAccentFontClass,
  getBodyCopyClass,
  getEyebrowClass,
  getSectionHeadingClass,
} from '../lib/typography';

interface AboutProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  scrollToSectionId?: string | null;
  onClearScrollTarget?: () => void;
}

export function About({
  onNavigate,
  scrollToSectionId = null,
  onClearScrollTarget,
}: AboutProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.studio;
  const accentClass = getAccentFontClass(isRtl);
  const briefHref = buildPath('atelier', lang);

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
      />

      <section
        id="who-we-are"
        aria-labelledby="about-damas-heading"
        className="scroll-mt-24 bg-[#FBF8F3] py-[84px] sm:py-[104px] md:py-[144px]"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 px-6 sm:px-8 md:grid-cols-12 md:gap-12 md:px-14 lg:gap-16">
          <div className="relative pb-4 pe-4 sm:pb-5 sm:pe-5 md:col-span-5 md:pb-0 md:pe-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute end-0 bottom-0 top-4 start-4 bg-[#F1EADF] md:hidden"
            />
            <Reveal
              variant="image"
              delay={0}
              className="relative aspect-[4/3] max-h-[68svh] w-full shrink-0 md:aspect-[4/5] md:max-h-none"
            >
              <EditorialImage
                src={DAMAS_IMAGERY.damascusCourtyard}
                alt={copy.courtyardAlt}
                className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
              />
            </Reveal>
          </div>

          <div className="flex flex-col justify-start space-y-[20px] text-start md:col-span-7">
            <Reveal delay={70}>
              <p className={getEyebrowClass(isRtl)}>
                {copy.aboutEyebrow}
              </p>
            </Reveal>
            <Reveal delay={130}>
              <h2
                id="about-damas-heading"
                className={getSectionHeadingClass(isRtl)}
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
            </Reveal>

            <Reveal delay={200}>
              <p className={`max-w-[52ch] ${getBodyCopyClass(isRtl)}`}>
                {copy.aboutPara1}
              </p>
            </Reveal>
            <Reveal delay={290}>
              <p className={`max-w-[52ch] ${getBodyCopyClass(isRtl)}`}>
                {copy.aboutPara2}
              </p>
            </Reveal>

            <div className="mt-4 pt-2">
              <Reveal delay={350}>
                <p
                  className={
                    isRtl
                      ? 'font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/80'
                      : 'font-serif text-[16px] font-medium italic leading-[1.6] tracking-normal text-[#2B211B]/80'
                  }
                >
                  {copy.reachLine}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="how-we-host-heading"
        className="bg-[#F1EADF] py-[84px] sm:py-[104px] md:py-[144px]"
      >
        <div className="mx-auto w-full max-w-7xl px-6 text-start sm:px-8 md:px-14">
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-14 lg:gap-16">
            <div className="space-y-4 md:col-span-5">
              <Reveal delay={0}>
                <h2
                  id="how-we-host-heading"
                  className={
                    isRtl
                      ? 'text-balance overflow-visible py-1 font-arabic text-[clamp(1.55rem,2.3vw,2.05rem)] font-normal leading-[1.58] tracking-normal text-[#2B211B]'
                      : 'text-balance overflow-visible py-1 font-serif text-[clamp(1.9rem,2.85vw,2.55rem)] font-normal leading-[1.22] tracking-[-0.005em] text-[#2B211B]'
                  }
                >
                  {copy.howWeHostHeading}
                </h2>
              </Reveal>
            </div>

            <div className="md:col-span-7">
              <ol className="space-y-[36px] text-start md:space-y-[40px]">
                {copy.principles.map((pillar, idx) => (
                  <li key={pillar.index} className="space-y-[36px] md:space-y-[40px]">
                    <div className="grid grid-cols-1 gap-y-2 md:grid-cols-[4.5rem_minmax(0,1fr)] md:items-start md:gap-x-8 md:gap-y-0">
                      <Reveal delay={Math.min(idx * 90, 420)}>
                        <p className="overflow-visible font-serif text-[40px] leading-none font-normal tabular-nums tracking-normal text-[#8A6A3A] md:text-[42px]">
                          {pillar.index}
                        </p>
                      </Reveal>
                      <div>
                        <Reveal delay={Math.min(idx * 90 + 60, 460)}>
                          <h3
                            className={
                              isRtl
                                ? 'font-arabic text-[clamp(1.3rem,1.8vw,1.55rem)] font-normal not-italic leading-[1.5] tracking-normal text-[#2B211B]'
                                : 'font-serif text-[clamp(1.5rem,2vw,1.85rem)] font-normal not-italic leading-[1.24] tracking-normal text-[#2B211B]'
                            }
                          >
                            {pillar.title}
                          </h3>
                        </Reveal>
                        <Reveal delay={Math.min(idx * 90 + 120, 500)}>
                          <p
                            className={
                              isRtl
                                ? 'mt-2.5 max-w-[52ch] font-arabic text-[16px] font-medium leading-[1.78] tracking-normal text-[#2B211B]/85 md:text-[18px]'
                                : 'mt-2.5 max-w-[52ch] font-serif text-[16.5px] font-medium leading-[1.68] tracking-normal text-[#2B211B]/85 md:text-[18px]'
                            }
                          >
                            {pillar.copy}
                          </p>
                        </Reveal>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="in-the-details-heading"
        className="bg-[#FBF8F3] py-[84px] sm:py-[104px] md:py-[144px]"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 sm:px-8 md:grid-cols-12 md:gap-12 md:px-14 lg:gap-14">
          <div className="flex flex-col justify-center space-y-[20px] text-start md:col-span-5 lg:col-span-4">
            <Reveal delay={0}>
              <p className={getEyebrowClass(isRtl)}>
                {copy.detailsEyebrow}
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="in-the-details-heading"
                className={getSectionHeadingClass(isRtl)}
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
            </Reveal>
            <Reveal delay={180}>
              <p className={`max-w-[52ch] ${getBodyCopyClass(isRtl)}`}>
                {copy.detailsBody}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 items-start gap-x-[28px] gap-y-[36px] sm:grid-cols-2 md:col-span-7 lg:col-span-8 lg:gap-x-[32px]">
            <Reveal
              variant="image"
              delay={60}
              className="aspect-[4/5] max-h-[66svh] w-[88%] me-auto shrink-0 sm:w-full sm:me-0 md:max-h-none"
            >
              <EditorialImage
                src={DAMAS_IMAGERY.detailsFlorals}
                alt={copy.detailsFloralsAlt}
                className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
              />
            </Reveal>

            <Reveal
              variant="image"
              delay={160}
              className="aspect-[4/5] max-h-[66svh] w-[84%] ms-auto shrink-0 sm:mt-12 sm:w-full sm:ms-0 md:max-h-none"
            >
              <EditorialImage
                src={DAMAS_IMAGERY.detailsTable}
                alt={copy.detailsTableAlt}
                className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative w-full bg-[#3A2D24] px-6 py-[88px] text-[#FBF8F3] sm:px-8 md:px-14 md:py-[144px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.22]"
        >
          <Reveal variant="image" delay={0} className="h-full w-full">
            <EditorialImage
              src={DAMAS_IMAGERY.aboutClosingBanner}
              alt=""
              hoverZoom={false}
              className="h-full w-full object-cover object-center"
            />
          </Reveal>
          <div
            aria-hidden="true"
            className="hero-film-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-soft-light"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-2xl space-y-[20px] text-center">
          <Reveal delay={60}>
            <p
              className={
                isRtl
                  ? 'font-arabic text-[15px] font-medium leading-[1.68] tracking-normal text-[#DFC496]'
                  : 'font-serif text-[12.5px] font-medium leading-[1.52] tracking-[0.22em] uppercase text-[#DFC496]'
              }
            >
              {copy.closingEyebrow}
            </p>
          </Reveal>
          <Reveal delay={140}>
            <h2
              className={
                isRtl
                  ? 'text-balance mx-auto max-w-2xl overflow-visible py-1 font-arabic text-[clamp(1.55rem,2.3vw,2.05rem)] font-normal leading-[1.58] tracking-normal text-[#FBF8F3]'
                  : 'text-balance mx-auto max-w-2xl overflow-visible py-1 font-serif text-[clamp(1.9rem,2.85vw,2.55rem)] font-normal leading-[1.24] tracking-[-0.005em] text-[#FBF8F3]'
              }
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
              {copy.closingHeadingSuffix}
            </h2>
          </Reveal>
          <Reveal delay={220}>
            <div className="flex justify-center pt-2">
              <EditorialButton
                href={briefHref}
                tone="ivory"
                onNavigate={() => onNavigate('atelier')}
                aria-label={copy.closingBriefAria}
              >
                {copy.startBrief}
              </EditorialButton>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
