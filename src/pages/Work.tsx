import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { EditorialButton } from '../components/EditorialButton';
import { EditorialImage } from '../components/EditorialImage';
import { PageHero } from '../components/PageHero';
import { ProjectRow } from '../components/ProjectRow';
import { ProjectStudyModal } from '../components/ProjectStudyModal';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import type {
  BriefOrigin,
  EventNature,
  PortfolioCategory,
  PreferredVenueOption,
  ProjectItem,
} from '../data/types';
import { formatLocalizedNumber } from '../lib/date';
import { LUXURY_EASE } from '../lib/motion';
import { buildPath, resolvePortfolioCategoryFromSearch } from '../lib/routing';
import {
  getAccentFontClass,
  getEyebrowClass,
  getSectionHeadingClass,
} from '../lib/typography';

interface WorkProps {
  initialCategory?: PortfolioCategory;
  onCategoryChange?: (category: PortfolioCategory) => void;
  onSelectConcept: (
    nature: EventNature,
    conceptTitle: string,
    origin?: BriefOrigin,
    venue?: PreferredVenueOption
  ) => void;
}

export function Work({
  initialCategory = 'All',
  onCategoryChange,
  onSelectConcept,
}: WorkProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.portfolio;
  const prefersReducedMotion = useReducedMotion();
  const accentClass = getAccentFontClass(isRtl);
  const briefHref = buildPath('atelier', lang);

  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>(() => {
    const urlCategory = resolvePortfolioCategoryFromSearch();
    return urlCategory !== 'All' ? urlCategory : initialCategory;
  });
  const [hasFiltered, setHasFiltered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);
  const prevInitialCategoryRef = useRef<PortfolioCategory>(initialCategory);

  const rowRefs = useRef<(HTMLElement | null)[]>([]);
  const hoveredIndexRef = useRef<number | null>(null);
  const focusedIndexRef = useRef<number | null>(null);
  const ratiosRef = useRef<number[]>([]);
  const hasScrolledRef = useRef(false);

  const previewRef = useRef<HTMLDivElement | null>(null);
  const isPreviewInView = useInView(previewRef, { once: true, amount: 'some' });

  useEffect(() => {
    if (prevInitialCategoryRef.current !== initialCategory) {
      prevInitialCategoryRef.current = initialCategory;
      setActiveCategory(initialCategory);
      setActiveIndex(0);
      hoveredIndexRef.current = null;
      focusedIndexRef.current = null;
      ratiosRef.current = [];
      hasScrolledRef.current = false;
    }
  }, [initialCategory]);

  const filteredStories = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const activeStory =
    filteredStories[activeIndex] ?? filteredStories[0] ?? null;

  useEffect(() => {
    rowRefs.current = rowRefs.current.slice(0, filteredStories.length);
    ratiosRef.current = new Array(filteredStories.length).fill(0);
    hasScrolledRef.current = false;

    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      filteredStories.length <= 1
    ) {
      return;
    }

    const desktopQuery = window.matchMedia('(min-width: 1024px)');

    const pickMostVisible = () => {
      if (!desktopQuery.matches) return;
      if (!hasScrolledRef.current) return;
      if (hoveredIndexRef.current !== null || focusedIndexRef.current !== null) {
        return;
      }

      let bestIdx = -1;
      let bestRatio = 0;
      ratiosRef.current.forEach((ratio, idx) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestIdx = idx;
        }
      });

      if (bestIdx >= 0) {
        setActiveIndex(bestIdx);
      }
    };

    const handleScroll = () => {
      hasScrolledRef.current = true;
      pickMostVisible();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = rowRefs.current.indexOf(entry.target as HTMLElement);
          if (idx >= 0) {
            ratiosRef.current[idx] = entry.isIntersecting
              ? entry.intersectionRatio
              : 0;
          }
        });
        pickMostVisible();
      },
      {
        rootMargin: '-20% 0px -30% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    const frameId = window.requestAnimationFrame(() => {
      rowRefs.current.forEach((el) => {
        if (el) observer.observe(el);
      });
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [filteredStories]);

  const activeModalIndex = useMemo(() => {
    if (!selectedStoryId) return -1;
    return filteredStories.findIndex((s) => s.id === selectedStoryId);
  }, [filteredStories, selectedStoryId]);

  const activeModalStory =
    activeModalIndex >= 0 ? filteredStories[activeModalIndex] : null;

  const handlePlanSimilar = (
    eventNature: EventNature,
    venue: PreferredVenueOption
  ) => {
    setSelectedStoryId(null);
    onSelectConcept(eventNature, '', 'portfolio', venue);
  };

  const handleInspectStory = (story: ProjectItem) => {
    setSelectedStoryId(story.id);
  };

  const handlePrevStudy = () => {
    if (filteredStories.length <= 1 || activeModalIndex < 0) return;
    const prevIdx =
      (activeModalIndex - 1 + filteredStories.length) % filteredStories.length;
    setSelectedStoryId(filteredStories[prevIdx].id);
  };

  const handleNextStudy = () => {
    if (filteredStories.length <= 1 || activeModalIndex < 0) return;
    const nextIdx = (activeModalIndex + 1) % filteredStories.length;
    setSelectedStoryId(filteredStories[nextIdx].id);
  };

  return (
    <div>
      <PageHero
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
      >
        <Reveal delay={200} className="w-full">
          <div
            role="group"
            aria-label={copy.categoriesLabel}
            className="no-scrollbar -mx-1 flex w-full flex-nowrap items-center justify-start gap-[32px] overflow-x-auto px-1 py-1"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const categoryLabel = copy.categories[category];
              return (
                <button
                  key={category}
                  aria-pressed={isActive}
                  aria-label={copy.categoryTabAria(categoryLabel)}
                  type="button"
                  onClick={() => {
                    setHasFiltered(true);
                    setActiveCategory(category);
                    setActiveIndex(0);
                    hoveredIndexRef.current = null;
                    focusedIndexRef.current = null;
                    setSelectedStoryId(null);
                    onCategoryChange?.(category);
                  }}
                  className={`relative inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-none border-0 bg-transparent px-0 py-1 not-italic tracking-normal transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
                    isRtl
                      ? 'font-arabic text-[16px] leading-[1.75] md:text-[18px]'
                      : 'font-serif text-[17px] leading-[1.5] md:text-[19px]'
                  } ${
                    isActive
                      ? 'font-semibold text-[#8A6A3A]'
                      : 'font-medium text-[#2B211B]/75 hover:text-[#8A6A3A]'
                  }`}
                >
                  <span>{categoryLabel}</span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </PageHero>

      <section className="bg-[#FBF8F3] py-[72px] md:py-[112px]">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
          <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
            {`${copy.categories[activeCategory]} — ${formatLocalizedNumber(filteredStories.length, lang)}`}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: {
                      duration: prefersReducedMotion ? 0 : 0.3,
                      ease: LUXURY_EASE,
                    },
                  }}
                  exit={{
                    opacity: 0,
                    transition: {
                      duration: prefersReducedMotion ? 0 : 0.2,
                      ease: LUXURY_EASE,
                    },
                  }}
                  className="flex flex-col space-y-[52px] lg:space-y-[36px]"
                >
                  {filteredStories.map((story, idx) => (
                    <ProjectRow
                      key={story.id}
                      story={story}
                      index={idx}
                      isActive={idx === activeIndex}
                      skipReveal={hasFiltered}
                      delay={idx * 75}
                      rowRef={(el) => {
                        rowRefs.current[idx] = el;
                      }}
                      onHoverEnter={() => {
                        hoveredIndexRef.current = idx;
                        setActiveIndex(idx);
                      }}
                      onHoverLeave={() => {
                        if (hoveredIndexRef.current === idx) {
                          hoveredIndexRef.current = null;
                        }
                      }}
                      onFocusRow={() => {
                        focusedIndexRef.current = idx;
                        setActiveIndex(idx);
                      }}
                      onBlurRow={() => {
                        if (focusedIndexRef.current === idx) {
                          focusedIndexRef.current = null;
                        }
                      }}
                      onInspectStory={handleInspectStory}
                      onPlanSimilar={handlePlanSimilar}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              ref={previewRef}
              className="hidden lg:sticky lg:top-[max(6.5rem,14svh)] lg:col-span-6 lg:col-start-7 lg:block"
            >
              {activeStory && (
                <button
                  type="button"
                  onClick={() => handleInspectStory(activeStory)}
                  aria-label={copy.viewStudyAria(activeStory.copy[lang].title)}
                  className="group ms-auto block w-full max-w-[min(100%,calc(76svh*0.8))] cursor-pointer border-0 bg-transparent p-0 text-start focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A]"
                >
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? false
                        : { clipPath: 'inset(0% 0% 100% 0%)' }
                    }
                    animate={
                      prefersReducedMotion || isPreviewInView
                        ? { clipPath: 'inset(0% 0% 0% 0%)' }
                        : { clipPath: 'inset(0% 0% 100% 0%)' }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 1.1, ease: LUXURY_EASE }
                    }
                    className="editorial-hover-frame relative aspect-[4/5] w-full overflow-hidden bg-[#E6DDD0]"
                  >
                    {PROJECTS.map((project) => {
                      const isCurrent = project.id === activeStory.id;
                      return (
                        <div
                          key={project.id}
                          aria-hidden={!isCurrent}
                          className={`absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                            isCurrent
                              ? 'z-10 opacity-100'
                              : 'pointer-events-none z-0 opacity-0'
                          }`}
                        >
                          <EditorialImage
                            src={project.leadImage}
                            alt={isCurrent ? project.copy[lang].leadAlt : ''}
                            priority={isCurrent}
                            hoverZoom={true}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      );
                    })}
                    <div
                      aria-hidden="true"
                      className="hero-film-grain pointer-events-none absolute inset-0 z-20 opacity-[0.05] mix-blend-soft-light"
                    />
                  </motion.div>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#3A2D24] py-[88px] text-[#FBF8F3] md:py-[144px]">
        <div className="mx-auto w-full max-w-7xl space-y-5 px-6 text-center sm:px-8 md:px-14">
          <Reveal delay={60}>
            <p className={getEyebrowClass(isRtl, 'gold-light')}>
              {copy.closingEyebrow}
            </p>
          </Reveal>
          <Reveal delay={140}>
            <h2 className={`mx-auto max-w-3xl ${getSectionHeadingClass(isRtl, 'ivory')}`}>
              {copy.closingHeading}
            </h2>
          </Reveal>
          <Reveal delay={220}>
            <div className="flex justify-center pt-2">
              <EditorialButton
                href={briefHref}
                tone="ivory"
                onNavigate={() =>
                  onSelectConcept('Celebration', copy.closingHeading)
                }
                aria-label={copy.closingCtaAria}
              >
                {copy.closingCta}
              </EditorialButton>
            </div>
          </Reveal>
        </div>
      </section>

      <ProjectStudyModal
        story={activeModalStory}
        storyIndex={Math.max(activeModalIndex, 0)}
        totalCount={filteredStories.length}
        onClose={() => setSelectedStoryId(null)}
        onPrev={handlePrevStudy}
        onNext={handleNextStudy}
        onPlanSimilar={handlePlanSimilar}
      />
    </div>
  );
}
