import { useLanguage } from '../context/LanguageContext';
import type {
  EventNature,
  PreferredVenueOption,
  ProjectItem,
} from '../data/types';
import { formatOrdinal } from '../lib/format';
import { buildPath } from '../lib/routing';
import { getEditorialLinkClass, getEyebrowClass } from '../lib/typography';
import { EditorialButton } from './EditorialButton';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface ProjectRowProps {
  story: ProjectItem;
  index: number;
  isActive: boolean;
  skipReveal?: boolean;
  delay?: number;
  rowRef?: (el: HTMLElement | null) => void;
  onHoverEnter: () => void;
  onHoverLeave: () => void;
  onFocusRow: () => void;
  onBlurRow: () => void;
  onInspectStory: (story: ProjectItem) => void;
  onPlanSimilar: (eventNature: EventNature, venue: PreferredVenueOption) => void;
}

export function ProjectRow({
  story,
  index,
  isActive,
  skipReveal = false,
  delay = 0,
  rowRef,
  onHoverEnter,
  onHoverLeave,
  onFocusRow,
  onBlurRow,
  onInspectStory,
  onPlanSimilar,
}: ProjectRowProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.portfolio;
  const atelierCopy = t.atelier;
  const briefHref = buildPath('atelier', lang);

  const localized = story.copy[lang];
  const rowLabel = copy.rowCategoryLabels[story.category] ?? story.category;
  const venueLabel = atelierCopy.venueOptions[story.venue] ?? story.venue;
  const numeral = formatOrdinal(index, lang);
  const titleId = `work-project-title-${story.id}`;

  const textBlock = (
    <div
      className={`flex items-start gap-4 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:gap-5 ${
        isActive ? 'opacity-100' : 'opacity-100 lg:opacity-60'
      }`}
    >
      <span
        className={
          isRtl
            ? 'block shrink-0 pt-[4px] font-arabic text-[15px] leading-none font-normal tabular-nums text-[#8A6A3A]'
            : 'block shrink-0 pt-[3px] font-serif text-[14px] leading-none font-normal tabular-nums tracking-[0.06em] text-[#8A6A3A]'
        }
      >
        {numeral}
      </span>

      <div className="min-w-0 flex-1 space-y-2.5">
        <p className={getEyebrowClass(isRtl)}>{rowLabel}</p>

        <h2 id={titleId}>
          <button
            type="button"
            onClick={() => onInspectStory(story)}
            aria-label={copy.viewStudyAria(localized.title)}
            className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center border-0 bg-transparent p-0 text-start text-[#2B211B] transition-colors duration-300 hover:text-[#8A6A3A] group-hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
              isRtl
                ? 'font-arabic text-[26px] font-normal leading-[1.48] tracking-normal'
                : 'font-serif text-[32px] font-normal leading-[1.2] tracking-normal'
            }`}
          >
            {localized.title}
          </button>
        </h2>

        <p
          className={
            isRtl
              ? 'font-arabic text-[16px] leading-[1.65] text-[#2B211B]/72'
              : 'font-serif text-[16px] leading-[1.55] text-[#2B211B]/72'
          }
        >
          {`${venueLabel}${copy.metaSeparator}${localized.season}`}
        </p>

        <div className="flex flex-nowrap items-center gap-x-5 pt-1 sm:gap-x-6">
          <button
            type="button"
            onClick={() => onInspectStory(story)}
            aria-label={copy.viewStudyAria(localized.title)}
            className={`${getEditorialLinkClass(isRtl)} shrink-0`}
          >
            {copy.viewStudy}
          </button>
          <EditorialButton
            href={briefHref}
            tone="ink"
            className="shrink-0"
            onNavigate={() => onPlanSimilar(story.eventNature, story.venue)}
            aria-label={copy.planSimilarAria(localized.title)}
          >
            {copy.planSimilar}
          </EditorialButton>
        </div>
      </div>
    </div>
  );

  return (
    <article
      ref={rowRef}
      aria-labelledby={titleId}
      onMouseEnter={onHoverEnter}
      onMouseLeave={onHoverLeave}
      onFocusCapture={onFocusRow}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          onBlurRow();
        }
      }}
      className="group scroll-mt-[120px] text-start"
    >
      <button
        type="button"
        onClick={() => onInspectStory(story)}
        aria-label={copy.viewStudyAria(localized.title)}
        className="mb-6 block w-full cursor-pointer border-0 bg-transparent p-0 text-start focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] lg:hidden"
      >
        {skipReveal ? (
          <div className="editorial-hover-frame relative aspect-[4/5] w-full overflow-hidden bg-[#E6DDD0]">
            <EditorialImage
              src={story.leadImage}
              alt={localized.leadAlt}
              hoverZoom={true}
              className="h-full w-full object-cover object-top"
            />
          </div>
        ) : (
          <Reveal
            variant="image"
            delay={delay}
            className="aspect-[4/5] w-full shrink-0 bg-[#E6DDD0]"
          >
            <EditorialImage
              src={story.leadImage}
              alt={localized.leadAlt}
              hoverZoom={true}
              className="h-full w-full object-cover object-top"
            />
          </Reveal>
        )}
      </button>

      {skipReveal ? textBlock : <Reveal delay={delay + 40}>{textBlock}</Reveal>}
    </article>
  );
}
