import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import {
  PORTFOLIO_STORIES,
  type EventNature,
  type GatheringMood,
  type PortfolioCategory,
  type PortfolioStory,
  type PreferredVenueOption,
} from '../data/damasData';
import { ATELIER_COPY, PORTFOLIO_COPY } from '../data/translations';
import { usePageMeta } from '../hooks/usePageMeta';
import { LUXURY_EASE } from '../lib/motion';
import { EditorialButton } from './EditorialButton';
import { EditorialImage } from './EditorialImage';
import { PageHero } from './PageHero';
import { Reveal, useRevealRefresh } from './Reveal';

interface PortfolioPageProps {
  initialStoryId?: string | null;
  initialCategory?: PortfolioCategory;
  onSelectConcept: (
    nature: EventNature,
    conceptTitle: string,
    venue?: PreferredVenueOption,
    mood?: GatheringMood
  ) => void;
}

const CATEGORIES: PortfolioCategory[] = [
  'All',
  'Launches',
  'Official',
  'Celebrations',
];

const EXCLUDED_WORK_IDS = new Set([
  'official-palace-hall-dinner',
  'celebration-courtyard-house',
  'celebration-orchard-evening',
]);

export function PortfolioPage({
  initialStoryId = null,
  initialCategory = 'All',
  onSelectConcept,
}: PortfolioPageProps) {
  const { lang, isRtl } = useLanguage();
  const copy = PORTFOLIO_COPY[lang];
  const prefersReducedMotion = useReducedMotion();
  const accentClass = isRtl
    ? 'font-arabic-accent tracking-normal'
    : 'font-normal italic';

  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>(initialCategory);
  const refreshReveals = useRevealRefresh();
  const [selectedStory, setSelectedStory] = useState<PortfolioStory | null>(
    () =>
      initialStoryId
        ? PORTFOLIO_STORIES.find((s) => s.id === initialStoryId) ?? null
        : null
  );
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const studyHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const selectedLocalized = selectedStory
    ? copy.stories[selectedStory.id]
    : undefined;

  usePageMeta({
    pageId: 'portfolio',
    lang,
    description: selectedStory
      ? selectedLocalized?.editorialIntro ?? selectedStory.editorialIntro
      : undefined,
  });

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    refreshReveals();
  }, [activeCategory, selectedStory?.id, refreshReveals]);

  useEffect(() => {
    if (initialStoryId) {
      const found = PORTFOLIO_STORIES.find((s) => s.id === initialStoryId);
      if (found) {
        setSelectedStory(found);
        setActiveGalleryIndex(0);
      }
    }
  }, [initialStoryId]);

  const visibleStories = useMemo(
    () => PORTFOLIO_STORIES.filter((s) => !EXCLUDED_WORK_IDS.has(s.id)),
    []
  );

  const filteredStories = useMemo(() => {
    if (activeCategory === 'All') return visibleStories;
    return visibleStories.filter((s) => s.category === activeCategory);
  }, [activeCategory, visibleStories]);

  const openInlineStory = (
    story: PortfolioStory,
    triggerEl: HTMLButtonElement | null
  ) => {
    lastTriggerRef.current = triggerEl;
    setActiveGalleryIndex(0);
    setSelectedStory(story);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.requestAnimationFrame(() => {
      studyHeadingRef.current?.focus({ preventScroll: true });
    });
  };

  const closeInlineStory = () => {
    setSelectedStory(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const renderProjectImage = (
    story: PortfolioStory,
    aspectClass: string,
    delay = 0
  ) => {
    const localized = copy.stories[story.id];
    return (
      <Reveal
        variant="image"
        delay={delay}
        className={`block w-full ${aspectClass}`}
      >
        <EditorialImage
          src={story.leadImage}
          alt={localized?.leadAlt ?? story.leadAlt}
          hoverZoom={false}
          style={
            story.leadObjectPosition
              ? { objectPosition: story.leadObjectPosition }
              : undefined
          }
          className={`absolute inset-0 block h-full w-full object-cover ${
            story.leadObjectPosition ? '' : 'object-center '
          }opacity-100`}
        />
      </Reveal>
    );
  };

  const renderProjectText = (
    story: PortfolioStory,
    centered = false,
    delay = 0
  ) => {
    const localized = copy.stories[story.id];
    const rowLabel = copy.rowCategoryLabels[story.category] ?? story.category;
    const storyTitle = localized?.title ?? story.title;
    const storySummary = localized?.summary ?? story.summary;
    const venueLabel =
      ATELIER_COPY[lang].venueOptions[story.venue] ?? story.venue;
    const seasonLabel = localized?.season ?? story.season;
    const metaLine = `${venueLabel}${isRtl ? '، ' : ', '}${seasonLabel}`;

    return (
      <Reveal
        variant="stagger"
        delay={delay}
        className={`mt-6 space-y-3 overflow-visible ${
          centered
            ? 'text-start md:mx-auto md:max-w-2xl md:text-center'
            : 'text-start'
        }`}
      >
        <p
          className={
            isRtl
              ? 'font-arabic text-[15px] font-semibold leading-[1.6] tracking-normal text-[#8A6A3A]'
              : 'font-serif text-[13px] font-semibold leading-[1.6] tracking-[0.18em] uppercase text-[#8A6A3A]'
          }
        >
          {rowLabel}
        </p>
        <h2
          className={
            isRtl
              ? 'whitespace-normal break-words font-arabic text-[26px] font-normal leading-[1.4] tracking-normal text-[#2B211B] md:text-[28px]'
              : 'whitespace-normal break-words font-serif text-[30px] font-normal leading-[1.18] tracking-normal text-[#2B211B] md:text-[36px]'
          }
          style={{ textWrap: 'balance' }}
        >
          {storyTitle}
        </h2>
        <p
          className={
            isRtl
              ? 'font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
              : 'font-serif text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/90 md:text-[18px]'
          }
          style={{ textWrap: 'pretty' }}
        >
          {storySummary}
        </p>
        <p
          className={
            isRtl
              ? 'font-arabic text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/80'
              : 'font-serif text-[16px] font-medium leading-[1.55] tracking-normal text-[#2B211B]/80'
          }
        >
          {metaLine}
        </p>
        <div className={centered ? 'pt-1 md:flex md:justify-center' : 'pt-1'}>
          <button
            type="button"
            onClick={() => onSelectConcept(story.eventNature, '')}
            aria-label={copy.planSimilarAria(storyTitle)}
            className={`inline-flex min-h-[44px] cursor-pointer items-center border-0 bg-transparent px-0 py-1 not-italic font-semibold tracking-normal text-[#2B211B] transition-colors duration-300 hover:text-[#2B211B]/75 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B] ${
              isRtl
                ? 'font-arabic text-[17px] leading-[1.6]'
                : 'font-serif text-[17px] leading-[1.5]'
            }`}
          >
            {copy.planSimilar}
          </button>
        </div>
      </Reveal>
    );
  };

  const renderProjectCard = (
    story: PortfolioStory,
    aspectClass: string,
    centered = false,
    delay = 0
  ) => {
    return (
      <article
        key={story.id}
        className={`block w-full ${centered ? 'text-start md:text-center' : 'text-start'}`}
      >
        {renderProjectImage(story, aspectClass, delay)}
        {renderProjectText(story, centered, delay)}
      </article>
    );
  };

  const project1 = filteredStories[0];
  const storyPairs = Array.from(
    { length: Math.ceil(Math.max(0, filteredStories.length - 1) / 2) },
    (_, pairIndex) => ({
      first: filteredStories[1 + pairIndex * 2],
      second: filteredStories[2 + pairIndex * 2],
      mirrorLayout: pairIndex % 2 === 1,
    })
  );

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
      >
        <Reveal delay={0}>
          <div
            role="group"
            aria-label={copy.categoriesLabel}
            className="flex flex-wrap items-center gap-x-[32px] gap-y-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const categoryLabel = copy.categories[category];
              return (
                <button
                  key={category}
                  aria-pressed={isActive}
                  aria-label={copy.categoryTabAria(categoryLabel)}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                  }}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap rounded-none border-0 bg-transparent px-0 py-1 not-italic tracking-normal transition-colors duration-500 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B] ${
                    isRtl
                      ? 'font-arabic text-[16px] leading-[1.75] md:text-[18px]'
                      : 'font-serif text-[17px] leading-[1.5] md:text-[19px]'
                  } ${
                    isActive
                      ? 'font-semibold text-[#2B211B]'
                      : 'font-medium text-[#2B211B]/80 hover:text-[#2B211B]'
                  }`}
                >
                  {categoryLabel}
                </button>
              );
            })}
          </div>
        </Reveal>
      </PageHero>

      {selectedStory && (
        <section
          aria-labelledby="inline-case-study-title"
          className="bg-[#FBF8F3] py-[96px] md:py-[144px]"
        >
          <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
            <div className="bg-[#F1EADF] p-6 sm:p-10 md:p-12">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <Reveal variant="stagger" className="space-y-[20px]">
                  <p
                    className={
                      isRtl
                        ? 'flex flex-wrap gap-x-4 gap-y-1 font-arabic text-[16px] font-medium leading-[1.68] tracking-normal text-[#2B211B]/80'
                        : 'flex flex-wrap gap-x-4 gap-y-1 font-serif text-[16px] font-medium leading-[1.6] tracking-normal text-[#2B211B]/80'
                    }
                  >
                    <span>
                      {selectedLocalized?.categoryLabel ??
                        selectedStory.category}
                    </span>
                    <span>
                      {selectedLocalized?.location ?? selectedStory.location}
                    </span>
                    <span>
                      {selectedLocalized?.season ?? selectedStory.season}
                    </span>
                    <span>
                      {selectedLocalized?.format ?? selectedStory.format}
                    </span>
                  </p>
                  <h2
                    ref={studyHeadingRef}
                    id="inline-case-study-title"
                    tabIndex={-1}
                    className={
                      isRtl
                        ? 'font-arabic text-[clamp(1.6rem,2.4vw,2.15rem)] font-normal leading-[1.48] tracking-normal text-[#2B211B]'
                        : 'font-serif text-[clamp(1.85rem,2.8vw,2.5rem)] font-normal leading-[1.18] tracking-normal text-[#2B211B]'
                    }
                  >
                    {selectedLocalized?.title ?? selectedStory.title}
                  </h2>
                </Reveal>
                <Reveal variant="text">
                  <EditorialButton
                    onClick={closeInlineStory}
                    aria-label={copy.closeStoryAria(
                      selectedLocalized?.title ?? selectedStory.title
                    )}
                  >
                    {copy.closeStory}
                  </EditorialButton>
                </Reveal>
              </div>

              <div className="mt-[64px] grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-6">
                  <Reveal
                    variant="image"
                    className="aspect-[4/5] w-full shrink-0"
                  >
                    <EditorialImage
                      src={selectedStory.gallery[activeGalleryIndex].src}
                      alt={
                        selectedLocalized?.galleryAlts[activeGalleryIndex] ??
                        selectedStory.gallery[activeGalleryIndex].alt
                      }
                      style={
                        activeGalleryIndex === 0 &&
                        selectedStory.leadObjectPosition
                          ? { objectPosition: selectedStory.leadObjectPosition }
                          : undefined
                      }
                      className={`absolute inset-0 block h-full w-full object-cover ${
                        activeGalleryIndex === 0 &&
                        selectedStory.leadObjectPosition
                          ? ''
                          : 'object-center '
                      }opacity-100`}
                    />
                  </Reveal>
                  <Reveal variant="text">
                    <p
                      className={
                        isRtl
                          ? 'mt-5 max-w-[52ch] font-arabic text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/80'
                          : 'mt-5 max-w-[52ch] font-serif text-[16px] font-medium leading-[1.55] tracking-normal text-[#2B211B]/80'
                      }
                    >
                      {selectedLocalized?.galleryCaptions[activeGalleryIndex] ??
                        selectedStory.gallery[activeGalleryIndex].caption}
                    </p>
                  </Reveal>

                  <div className="mt-6 grid grid-cols-3 gap-4 sm:grid-cols-4">
                    {selectedStory.gallery.map((media, idx) => {
                      const isSelected = idx === activeGalleryIndex;
                      const localizedAlt =
                        selectedLocalized?.galleryAlts[idx] ?? media.alt;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveGalleryIndex(idx)}
                          aria-pressed={isSelected}
                          aria-label={copy.galleryThumbAria(
                            idx + 1,
                            selectedStory.gallery.length,
                            localizedAlt
                          )}
                          className={`editorial-hover-frame relative aspect-[4/5] w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0 transition-opacity duration-300 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B] ${
                            isSelected
                              ? 'opacity-100'
                              : 'opacity-65 hover:opacity-100'
                          }`}
                        >
                          <EditorialImage
                            src={media.src}
                            alt={localizedAlt}
                            style={
                              idx === 0 && selectedStory.leadObjectPosition
                                ? {
                                    objectPosition:
                                      selectedStory.leadObjectPosition,
                                  }
                                : undefined
                            }
                            className={`absolute inset-0 block h-full w-full object-cover ${
                              idx === 0 && selectedStory.leadObjectPosition
                                ? ''
                                : 'object-center '
                            }opacity-100`}
                          />
                          <div
                            aria-hidden="true"
                            className="hero-film-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-soft-light"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <Reveal variant="stagger" className="space-y-8 lg:col-span-6">
                  <div className="space-y-2">
                    <p
                      className={
                        isRtl
                          ? 'font-arabic text-[15px] font-semibold leading-[1.68] tracking-normal text-[#2B211B]/80'
                          : 'font-serif text-[13px] font-semibold leading-[1.52] tracking-[0.18em] uppercase text-[#2B211B]/80'
                      }
                    >
                      {copy.floralLabel}
                    </p>
                    <p
                      className={
                        isRtl
                          ? 'max-w-[52ch] font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                          : 'max-w-[52ch] font-serif text-[16px] font-medium leading-[1.7] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                      }
                    >
                      {selectedLocalized?.floralNotes ??
                        selectedStory.floralNotes}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p
                      className={
                        isRtl
                          ? 'font-arabic text-[15px] font-semibold leading-[1.68] tracking-normal text-[#2B211B]/80'
                          : 'font-serif text-[13px] font-semibold leading-[1.52] tracking-[0.18em] uppercase text-[#2B211B]/80'
                      }
                    >
                      {copy.atmosphereLabel}
                    </p>
                    <p
                      className={
                        isRtl
                          ? 'max-w-[52ch] font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                          : 'max-w-[52ch] font-serif text-[16px] font-medium leading-[1.7] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                      }
                    >
                      {selectedLocalized?.atmosphereNotes ??
                        selectedStory.atmosphereNotes}
                    </p>
                  </div>

                  <div className="pt-2">
                    <p
                      className={
                        isRtl
                          ? 'font-arabic text-[15px] font-semibold leading-[1.68] tracking-normal text-[#2B211B]/80'
                          : 'font-serif text-[13px] font-semibold leading-[1.6] tracking-[0.18em] uppercase text-[#2B211B]/80'
                      }
                    >
                      {copy.paletteLabel}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      {selectedStory.palette.map((swatch, idx) => (
                        <div
                          key={swatch.name}
                          className="flex items-center gap-3"
                        >
                          <span
                            className="h-6 w-6 shrink-0"
                            style={{ backgroundColor: swatch.hex }}
                            aria-hidden="true"
                          />
                          <span
                            className={
                              isRtl
                                ? 'font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                                : 'font-serif text-[16px] font-medium leading-[1.52] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                            }
                          >
                            {selectedLocalized?.paletteNames[idx] ??
                              swatch.name}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8">
                      <EditorialButton
                        variant="primary"
                        onClick={() =>
                          onSelectConcept(
                            selectedStory.eventNature,
                            selectedLocalized?.title ?? selectedStory.title,
                            selectedStory.venue,
                            selectedStory.mood
                          )
                        }
                        aria-label={copy.startBriefWithTitleAria(
                          selectedLocalized?.title ?? selectedStory.title
                        )}
                      >
                        {copy.startBrief}
                      </EditorialButton>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Editorial Showcase ("All" varied layout vs filtered 2-column grid) */}
      <section className="overflow-x-clip bg-[#FBF8F3] pb-[96px] md:pb-[144px]">
        <AnimatePresence mode="wait" onExitComplete={refreshReveals}>
          {activeCategory === 'All' ? (
            <motion.div
              key="all"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { duration: 0.3, ease: LUXURY_EASE },
              }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, transition: { duration: 0.25, ease: LUXURY_EASE } }
              }
              className="space-y-[96px] md:space-y-[160px]"
            >
              {/* 1. Project 1: full-bleed 100vw, 70vh tall with left-aligned editorial text below */}
              {project1 && (() => {
                const localized = copy.stories[project1.id];
                const rowLabel =
                  copy.rowCategoryLabels[project1.category] ??
                  project1.category;
                const storyTitle = localized?.title ?? project1.title;
                const storySummary = localized?.summary ?? project1.summary;
                const venueLabel =
                  ATELIER_COPY[lang].venueOptions[project1.venue] ??
                  project1.venue;
                const seasonLabel = localized?.season ?? project1.season;
                const metaLine = `${venueLabel}${isRtl ? '، ' : ', '}${seasonLabel}`;

                return (
                  <article
                    key={project1.id}
                    className="block w-full overflow-visible text-start"
                  >
                    <Reveal
                      variant="image"
                      delay={0}
                      className="block h-[70vh] min-h-[420px] w-full"
                    >
                      <EditorialImage
                        src={project1.leadImage}
                        alt={localized?.leadAlt ?? project1.leadAlt}
                        hoverZoom={false}
                        style={{ objectPosition: '65% 50%' }}
                        className="absolute inset-0 block h-full w-full object-cover opacity-100"
                      />
                    </Reveal>

                    <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
                      <Reveal
                        variant="stagger"
                        delay={0}
                        className="mt-6 max-w-2xl space-y-3 overflow-visible text-start"
                      >
                        <p
                          className={
                            isRtl
                              ? 'font-arabic text-[15px] font-semibold leading-[1.6] tracking-normal text-[#8A6A3A]'
                              : 'font-serif text-[13px] font-semibold leading-[1.6] tracking-[0.18em] uppercase text-[#8A6A3A]'
                          }
                        >
                          {rowLabel}
                        </p>
                        <h2
                          className={
                            isRtl
                              ? 'whitespace-normal break-words font-arabic text-[30px] font-normal leading-[1.35] tracking-normal text-[#2B211B] md:text-[38px]'
                              : 'whitespace-normal break-words font-serif text-[34px] font-normal leading-[1.15] tracking-normal text-[#2B211B] sm:text-[40px] md:text-[44px]'
                          }
                          style={{ textWrap: 'balance' }}
                        >
                          {storyTitle}
                        </h2>
                        <p
                          className={
                            isRtl
                              ? 'font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                              : 'font-serif text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                          }
                          style={{ textWrap: 'pretty' }}
                        >
                          {storySummary}
                        </p>
                        <p
                          className={
                            isRtl
                              ? 'font-arabic text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/80'
                              : 'font-serif text-[16px] font-medium leading-[1.55] tracking-normal text-[#2B211B]/80'
                          }
                        >
                          {metaLine}
                        </p>
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              onSelectConcept(project1.eventNature, '')
                            }
                            aria-label={copy.planSimilarAria(storyTitle)}
                            className={`inline-flex min-h-[44px] cursor-pointer items-center border-0 bg-transparent px-0 py-1 not-italic font-semibold tracking-normal text-[#2B211B] transition-colors duration-300 hover:text-[#2B211B]/75 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B] ${
                              isRtl
                                ? 'font-arabic text-[17px] leading-[1.6]'
                                : 'font-serif text-[17px] leading-[1.5]'
                            }`}
                          >
                            {copy.planSimilar}
                          </button>
                        </div>
                      </Reveal>
                    </div>
                  </article>
                );
              })()}

              {/* 2. Remaining projects in alternating 7/5 and 5/7 column pairs with 120px offset */}
              {storyPairs.map((pair, idx) => (
                <div
                  key={pair.first?.id ?? `pair-${idx}`}
                  className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14"
                >
                  <div className="grid grid-cols-1 items-start gap-y-[72px] md:grid-cols-12 md:gap-x-[64px] md:gap-y-0">
                    {pair.first && (
                      <div
                        className={
                          pair.mirrorLayout
                            ? 'md:col-span-5 md:mt-[120px]'
                            : 'md:col-span-7'
                        }
                      >
                        {renderProjectCard(
                          pair.first,
                          'aspect-[4/5]',
                          false,
                          0
                        )}
                      </div>
                    )}
                    {pair.second && (
                      <div
                        className={
                          pair.mirrorLayout
                            ? 'md:col-span-7'
                            : 'md:col-span-5 md:mt-[120px]'
                        }
                      >
                        {renderProjectCard(
                          pair.second,
                          'aspect-[4/5]',
                          false,
                          0.1
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={activeCategory}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { duration: 0.3, ease: LUXURY_EASE },
              }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, transition: { duration: 0.25, ease: LUXURY_EASE } }
              }
              className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14"
            >
              <div className="grid grid-cols-1 gap-x-[48px] gap-y-[72px] md:grid-cols-2 md:gap-x-[64px] md:gap-y-[96px]">
                {filteredStories.map((story, idx) => (
                  <div key={story.id}>
                    {renderProjectCard(
                      story,
                      'aspect-[4/5]',
                      false,
                      (idx % 2) * 0.1
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Closing Call Band (#F1EADF sand) */}
      <section className="bg-[#F1EADF] py-[96px] text-[#2B211B] md:py-[144px]">
        <Reveal
          variant="stagger"
          className="mx-auto w-full max-w-7xl space-y-4 px-6 text-center sm:px-8 md:px-14"
        >
          <h2
            className={
              isRtl
                ? 'mx-auto max-w-3xl font-arabic text-[clamp(1.6rem,2.4vw,2.15rem)] font-normal leading-[1.48] tracking-normal text-[#2B211B]'
                : 'mx-auto max-w-3xl font-serif text-[clamp(1.85rem,2.8vw,2.5rem)] font-normal leading-[1.18] tracking-normal text-[#2B211B]'
            }
            style={{ textWrap: 'balance' }}
          >
            {copy.closingHeading}
          </h2>
          <div className="pt-4 flex justify-center">
            <EditorialButton
              tone="ink"
              onClick={() => onSelectConcept('Celebration', copy.closingHeading)}
              aria-label={copy.closingCtaAria}
            >
              {copy.closingCta}
            </EditorialButton>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
