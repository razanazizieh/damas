import { useState } from 'react';
import kindCelebrationsCourtyard from '../assets/images/kind_celebrations_pavilion_1796830645610.jpg';
import kindLaunchesGallery from '../assets/images/kind_launches_gallery_1796559341308.jpg';
import kindOfficialColonnade from '../assets/images/kind_official_colonnade_1796559342700.jpg';
import { useLanguage } from '../context/LanguageContext';
import type { PageId, PortfolioCategory, ProjectCategory } from '../data/types';
import { buildPath, shouldHandleClientNav } from '../lib/routing';
import { getEyebrowClass } from '../lib/typography';
import { EditorialButton } from './EditorialButton';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface ThreeKindsProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenWorkCategory?: (category: PortfolioCategory) => void;
}

const KIND_IMAGES: Record<ProjectCategory, string> = {
  Launches: kindLaunchesGallery,
  Official: kindOfficialColonnade,
  Celebrations: kindCelebrationsCourtyard,
};

const ROW_NUMERALS_EN = ['01', '02', '03'] as const;
const ROW_NUMERALS_AR = ['٠١', '٠٢', '٠٣'] as const;

const MOBILE_PLATE_LAYOUT = [
  {
    wrapper: 'w-[94%] me-auto sm:w-full',
    aspect: 'aspect-[16/10] sm:aspect-[4/5]',
  },
  {
    wrapper: 'w-[84%] ms-auto sm:w-full',
    aspect: 'aspect-[4/5]',
  },
  {
    wrapper: 'w-[92%] mx-auto sm:w-full',
    aspect: 'aspect-[5/4] sm:aspect-[4/5]',
  },
] as const;

export function ThreeKinds({
  onNavigate,
  onOpenWorkCategory,
}: ThreeKindsProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.home;
  const [activeIndex, setActiveIndex] = useState(0);

  const openCategory = (category: PortfolioCategory) => {
    if (onOpenWorkCategory) {
      onOpenWorkCategory(category);
    } else {
      onNavigate('portfolio');
    }
  };

  const activeKind = copy.threeKinds[activeIndex] ?? copy.threeKinds[0];
  const activeHref = buildPath('portfolio', lang, {
    category: activeKind.category,
  });

  return (
    <section
      id="home-three-kinds"
      className="scroll-mt-[68px] bg-[#F1EADF] py-[84px] sm:py-[104px] md:py-[144px]"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-8 md:px-14 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col justify-center text-start lg:col-span-6">
          <Reveal delay={0}>
            <p className={getEyebrowClass(isRtl)}>
              {copy.threeKindsEyebrow}
            </p>
          </Reveal>

          <div className="mt-8 space-y-12 md:mt-10 md:space-y-9">
            {copy.threeKinds.map((kind, idx) => {
              const numeral = isRtl
                ? ROW_NUMERALS_AR[idx]
                : ROW_NUMERALS_EN[idx];
              const categoryHref = buildPath('portfolio', lang, {
                category: kind.category,
              });
              const handleOpenCategory = () => openCategory(kind.category);
              const baseDelay = idx * 90;
              const plate = MOBILE_PLATE_LAYOUT[idx % 3];

              return (
                <article
                  key={kind.category}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocusCapture={() => setActiveIndex(idx)}
                  className="group text-start"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center sm:gap-8 lg:block">
                    <div
                      aria-hidden="true"
                      className={`block sm:col-span-5 lg:hidden ${
                        idx % 2 === 1 ? 'sm:order-2' : 'sm:order-1'
                      } ${plate.wrapper}`}
                    >
                      <Reveal
                        variant="image"
                        delay={baseDelay}
                        className={`w-full bg-[#E6DDD0] ${plate.aspect}`}
                      >
                        <EditorialImage
                          src={KIND_IMAGES[kind.category]}
                          alt=""
                          hoverZoom={true}
                          className="h-full w-full object-cover object-center"
                        />
                      </Reveal>
                    </div>

                    <div
                      className={`flex items-start gap-4 sm:col-span-7 sm:gap-5 ${
                        idx % 2 === 1 ? 'sm:order-1' : 'sm:order-2'
                      }`}
                    >
                      <Reveal delay={baseDelay + 60}>
                        <span className="block shrink-0 pt-[14px] font-serif text-[14px] leading-none font-normal tabular-nums tracking-[0.06em] text-[#8A6A3A]">
                          {numeral}
                        </span>
                      </Reveal>

                      <div className="min-w-0 flex-1">
                        <Reveal delay={baseDelay + 90}>
                          <h2>
                            <a
                              href={categoryHref}
                              onClick={(e) => {
                                if (shouldHandleClientNav(e)) {
                                  e.preventDefault();
                                  handleOpenCategory();
                                }
                              }}
                              onKeyDown={(e) => {
                                if (e.key === ' ') {
                                  e.preventDefault();
                                  handleOpenCategory();
                                }
                              }}
                              className={
                                isRtl
                                  ? 'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center border-0 bg-transparent p-0 text-start font-arabic text-[clamp(1.3rem,1.8vw,1.55rem)] font-normal leading-[1.5] tracking-normal text-[#2B211B] no-underline transition-colors duration-500 hover:text-[#8A6A3A] group-hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A]'
                                  : 'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center border-0 bg-transparent p-0 text-start font-serif text-[clamp(1.5rem,2vw,1.85rem)] font-normal leading-[1.24] tracking-normal text-[#2B211B] no-underline transition-colors duration-500 hover:text-[#8A6A3A] group-hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A]'
                              }
                            >
                              {kind.title}
                            </a>
                          </h2>
                        </Reveal>

                        <Reveal delay={baseDelay + 140}>
                          <p
                            className={
                              isRtl
                                ? 'text-pretty mt-1.5 max-w-[44ch] font-arabic text-[16px] font-medium leading-[1.78] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                                : 'text-pretty mt-1.5 max-w-[44ch] font-serif text-[16.5px] font-medium leading-[1.68] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                            }
                          >
                            {kind.description}
                          </p>
                        </Reveal>

                        <Reveal delay={baseDelay + 190}>
                          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
                            <EditorialButton
                              href={categoryHref}
                              onNavigate={handleOpenCategory}
                              aria-label={`${kind.title} — ${kind.ctaLabel}`}
                            >
                              {kind.ctaLabel}
                            </EditorialButton>
                          </div>
                        </Reveal>
                      </div>
                    </div>
                  </div>

                </article>
              );
            })}
          </div>
        </div>

        <a
          href={activeHref}
          onClick={(e) => {
            if (shouldHandleClientNav(e)) {
              e.preventDefault();
              openCategory(activeKind.category);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === ' ') {
              e.preventDefault();
              openCategory(activeKind.category);
            }
          }}
          aria-label={`${activeKind.title} — ${activeKind.ctaLabel}`}
          className="group hidden w-full cursor-pointer border-0 bg-transparent p-0 text-start no-underline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] lg:col-span-6 lg:block"
        >
          <Reveal
            variant="image"
            delay={120}
            className="aspect-[4/5] w-full shrink-0 bg-[#E6DDD0]"
          >
            {copy.threeKinds.map((kind, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={kind.category}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                    isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
                >
                  <EditorialImage
                    src={KIND_IMAGES[kind.category]}
                    alt={isActive ? kind.alt : ''}
                    hoverZoom={true}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              );
            })}
          </Reveal>
        </a>
      </div>
    </section>
  );
}
