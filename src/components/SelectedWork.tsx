import { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS } from '../data/projects';
import type {
  BriefOrigin,
  EventNature,
  PageId,
  PreferredVenueOption,
  ProjectItem,
} from '../data/types';
import { buildPath, shouldHandleClientNav } from '../lib/routing';
import { getEyebrowClass, getSectionHeadingClass } from '../lib/typography';
import { EditorialButton } from './EditorialButton';
import { EditorialImage } from './EditorialImage';
import { ProjectStudyModal } from './ProjectStudyModal';
import { Reveal } from './Reveal';

interface SelectedWorkProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  onSelectConcept?: (
    nature: EventNature,
    conceptTitle: string,
    origin?: BriefOrigin,
    venue?: PreferredVenueOption
  ) => void;
}

const SELECTED_PROJECT_IDS = [
  'launch-terrace-collection',
  'official-courtyard-symposium',
  'celebration-garden-soiree',
] as const;

export function SelectedWork({
  onNavigate,
  onSelectConcept,
}: SelectedWorkProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.home;
  const portfolioCopy = t.portfolio;
  const atelierCopy = t.atelier;
  const workHref = buildPath('portfolio', lang);

  const selectedProjects = useMemo(
    () =>
      SELECTED_PROJECT_IDS.map((id) =>
        PROJECTS.find((project) => project.id === id)
      ).filter((project): project is ProjectItem => Boolean(project)),
    []
  );

  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);

  const activeModalIndex = useMemo(() => {
    if (!selectedStoryId) return -1;
    return selectedProjects.findIndex((item) => item.id === selectedStoryId);
  }, [selectedProjects, selectedStoryId]);

  const activeModalStory =
    activeModalIndex >= 0 ? selectedProjects[activeModalIndex] : null;

  const handlePrevStudy = () => {
    if (selectedProjects.length <= 1 || activeModalIndex < 0) return;
    const prevIdx =
      (activeModalIndex - 1 + selectedProjects.length) %
      selectedProjects.length;
    setSelectedStoryId(selectedProjects[prevIdx].id);
  };

  const handleNextStudy = () => {
    if (selectedProjects.length <= 1 || activeModalIndex < 0) return;
    const nextIdx = (activeModalIndex + 1) % selectedProjects.length;
    setSelectedStoryId(selectedProjects[nextIdx].id);
  };

  const handlePlanSimilar = (
    eventNature: EventNature,
    venue: PreferredVenueOption
  ) => {
    setSelectedStoryId(null);
    if (onSelectConcept) {
      onSelectConcept(eventNature, '', undefined, venue);
    } else {
      onNavigate('atelier');
    }
  };

  const [leadStory, secondStory, thirdStory] = selectedProjects;

  const renderCard = (
    story: ProjectItem,
    aspectClass: string,
    delay: number,
    isLead: boolean
  ) => {
    const localized = story.copy[lang];
    const categoryLabel =
      portfolioCopy.rowCategoryLabels[story.category] ?? story.category;
    const venueLabel = atelierCopy.venueOptions[story.venue] ?? story.venue;

    return (
      <article key={story.id} className="text-start">
        <a
          href={workHref}
          onClick={(e) => {
            if (shouldHandleClientNav(e)) {
              e.preventDefault();
              setSelectedStoryId(story.id);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === ' ') {
              e.preventDefault();
              setSelectedStoryId(story.id);
            }
          }}
          aria-label={portfolioCopy.viewStudyAria(localized.title)}
          className="group block w-full cursor-pointer border-0 bg-transparent p-0 text-start no-underline focus-visible:outline-2 focus-visible:outline-offset-[4px] focus-visible:outline-[#8A6A3A]"
        >
          <Reveal
            variant="image"
            delay={delay}
            className={`editorial-hover-frame w-full shrink-0 bg-[#E6DDD0] ${aspectClass}`}
          >
            <EditorialImage
              src={story.leadImage}
              alt={localized.leadAlt}
              priority={isLead}
              hoverZoom={true}
              className="h-full w-full object-cover object-top"
            />
          </Reveal>

          <Reveal delay={delay + 50}>
            <div className="mt-5 space-y-2 text-start">
              <p className={getEyebrowClass(isRtl)}>{categoryLabel}</p>
              <h3
                className={`text-[#2B211B] transition-colors duration-300 group-hover:text-[#8A6A3A] ${
                  isRtl
                    ? 'font-arabic text-[24px] font-normal leading-[1.48] tracking-normal'
                    : 'font-serif text-[28px] font-normal leading-[1.22] tracking-normal'
                }`}
              >
                {localized.title}
              </h3>
              <p
                className={
                  isRtl
                    ? 'font-arabic text-[16px] leading-[1.65] text-[#2B211B]/72'
                    : 'font-serif text-[16px] leading-[1.55] text-[#2B211B]/72'
                }
              >
                {`${venueLabel}${portfolioCopy.metaSeparator}${localized.season}`}
              </p>
            </div>
          </Reveal>
        </a>
      </article>
    );
  };

  return (
    <section className="bg-[#FBF8F3] py-[84px] sm:py-[104px] md:py-[144px]">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
        <div className="max-w-2xl space-y-[20px] text-start">
          <Reveal delay={0}>
            <p className={getEyebrowClass(isRtl)}>
              {copy.selectedWorkEyebrow}
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h2 className={getSectionHeadingClass(isRtl)}>
              {copy.selectedWorkTitleBefore}
              <span
                className={
                  isRtl
                    ? 'font-arabic-accent text-[#2B211B]'
                    : 'font-normal italic text-[#2B211B]'
                }
              >
                {copy.selectedWorkTitleAccent}
              </span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-[48px] flex flex-col gap-[48px] sm:mt-[56px] md:mt-[64px] md:grid md:grid-cols-12 md:items-start md:gap-x-[32px] md:gap-y-0 lg:gap-x-[48px]">
          {leadStory && (
            <div className="md:sticky md:top-[104px] md:col-span-6">
              {renderCard(leadStory, 'aspect-[4/5] max-w-[min(100%,calc(68svh*0.8))]', 0, true)}
            </div>
          )}

          <div className="flex flex-col gap-[48px] md:col-span-6 md:gap-[48px] lg:gap-[56px]">
            {secondStory && renderCard(secondStory, 'aspect-[5/4]', 90, false)}
            {thirdStory && renderCard(thirdStory, 'aspect-[5/4]', 160, false)}
          </div>
        </div>

        <div className="mt-[48px] text-start sm:mt-[56px]">
          <Reveal delay={180}>
            <EditorialButton
              href={workHref}
              onNavigate={() => onNavigate('portfolio')}
              aria-label={copy.seeAllWorkAria}
              className="py-1"
            >
              {copy.seeAllWork}
            </EditorialButton>
          </Reveal>
        </div>
      </div>

      <ProjectStudyModal
        story={activeModalStory}
        storyIndex={Math.max(activeModalIndex, 0)}
        totalCount={selectedProjects.length}
        onClose={() => setSelectedStoryId(null)}
        onPrev={handlePrevStudy}
        onNext={handleNextStudy}
        onPlanSimilar={handlePlanSimilar}
      />
    </section>
  );
}
