import { EditorialImage } from '../components/EditorialImage';
import { Hero } from '../components/Hero';
import { PlacesSlider } from '../components/PlacesSlider';
import { QuoteBand } from '../components/QuoteBand';
import { Reveal } from '../components/Reveal';
import { SelectedWork } from '../components/SelectedWork';
import { ThreeKinds } from '../components/ThreeKinds';
import { useLanguage } from '../context/LanguageContext';
import { DAMAS_IMAGERY } from '../data/places';
import type {
  BriefOrigin,
  EventNature,
  PageId,
  PortfolioCategory,
  PreferredVenueOption,
} from '../data/types';
import {
  getBodyCopyClass,
  getEyebrowClass,
  getSectionHeadingClass,
} from '../lib/typography';

interface HomeProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenWorkCategory?: (category: PortfolioCategory) => void;
  onSelectConcept?: (
    nature: EventNature,
    conceptTitle: string,
    origin?: BriefOrigin,
    venue?: PreferredVenueOption
  ) => void;
  curtainActive?: boolean;
}

export function Home({
  onNavigate,
  onOpenWorkCategory,
  onSelectConcept,
  curtainActive = false,
}: HomeProps) {
  const { isRtl, t } = useLanguage();
  const copy = t.home;

  return (
    <div>
      <Hero onNavigate={onNavigate} curtainActive={curtainActive} />

      <ThreeKinds
        onNavigate={onNavigate}
        onOpenWorkCategory={onOpenWorkCategory}
      />

      <section
        id="home-philosophy"
        className="scroll-mt-[68px] bg-[#FBF8F3] py-[84px] sm:py-[104px] md:py-[144px]"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 sm:px-8 md:grid-cols-12 md:gap-12 md:px-14 lg:gap-16">
          <div className="md:col-span-6">
            <Reveal
              variant="image"
              delay={0}
              className="relative aspect-[4/3] max-h-[68svh] w-full shrink-0 md:aspect-[4/5] md:max-h-none"
            >
              <EditorialImage
                src={DAMAS_IMAGERY.philosophyEditorial}
                alt={copy.philosophyImageAlt}
                className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
              />
            </Reveal>
          </div>

          <div className="flex flex-col justify-center space-y-[20px] text-start md:col-span-6">
            <Reveal delay={80}>
              <p className={getEyebrowClass(isRtl)}>
                {copy.philosophyEyebrow}
              </p>
            </Reveal>

            <Reveal delay={160}>
              <h2 className={getSectionHeadingClass(isRtl)}>
                {copy.philosophyTitleBefore}
                <span
                  className={
                    isRtl
                      ? 'font-arabic-accent text-[#2B211B]'
                      : 'font-normal italic text-[#2B211B]'
                  }
                >
                  {copy.philosophyTitleAccent}
                </span>
              </h2>
            </Reveal>

            <Reveal delay={230}>
              <p className={`max-w-[52ch] ${getBodyCopyClass(isRtl)}`}>
                {copy.philosophyBody}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <PlacesSlider onNavigate={onNavigate} />

      <SelectedWork
        onNavigate={onNavigate}
        onSelectConcept={onSelectConcept}
      />

      <QuoteBand onNavigate={onNavigate} />
    </div>
  );
}
