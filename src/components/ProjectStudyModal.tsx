import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import type {
  EventNature,
  PreferredVenueOption,
  ProjectItem,
} from '../data/types';
import { LUXURY_EASE } from '../lib/motion';
import { buildPath, shouldHandleClientNav } from '../lib/routing';
import { getEditorialLinkClass } from '../lib/typography';
import { EditorialDialog } from './EditorialDialog';
import { EditorialImage } from './EditorialImage';

interface ProjectStudyModalProps {
  story: ProjectItem | null;
  storyIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onPlanSimilar: (eventNature: EventNature, venue: PreferredVenueOption) => void;
}

export function ProjectStudyModal({
  story,
  storyIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
  onPlanSimilar,
}: ProjectStudyModalProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.portfolio;
  const atelierCopy = t.atelier;
  const prefersReducedMotion = useReducedMotion();
  const briefHref = buildPath('atelier', lang);

  return (
    <EditorialDialog
      isOpen={Boolean(story)}
      itemKey={story?.id ?? 'empty'}
      itemIndex={storyIndex}
      totalCount={totalCount}
      eyebrowSuffix={
        story ? (copy.rowCategoryLabels[story.category] ?? story.category) : ''
      }
      titleId="project-study-title"
      liveTitle={story ? story.copy[lang].title : ''}
      closeLabel={copy.closeStudy}
      closeAriaLabel={copy.closeStudyAria}
      prevLabel={copy.prevStudyLabel}
      nextLabel={copy.nextStudyLabel}
      onClose={onClose}
      onPrev={onPrev}
      onNext={onNext}
    >
      {story && (
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-9 lg:gap-10">
          <motion.div
            initial={
              prefersReducedMotion
                ? undefined
                : {
                    opacity: 0,
                    clipPath: 'inset(0% 0% 6% 0%)',
                    scale: 1.03,
                  }
            }
            animate={{
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
            }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.55,
              ease: LUXURY_EASE,
            }}
            className="md:sticky md:top-[76px] md:col-span-5"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1EADF] md:aspect-[4/5]">
              <EditorialImage
                src={story.leadImage}
                alt={story.copy[lang].leadAlt}
                hoverZoom={false}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>

          <div className="flex flex-col space-y-4 md:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.4,
                delay: prefersReducedMotion ? 0 : 0.05,
                ease: LUXURY_EASE,
              }}
            >
              <h2
                id="project-study-title"
                className={
                  isRtl
                    ? 'text-balance font-arabic text-[clamp(1.55rem,2.3vw,2.05rem)] font-normal leading-[1.52] tracking-normal text-[#2B211B]'
                    : 'text-balance font-serif text-[clamp(1.85rem,2.6vw,2.4rem)] font-normal leading-[1.18] tracking-[-0.005em] text-[#2B211B]'
                }
              >
                {story.copy[lang].title}
              </h2>

              <p
                className={
                  isRtl
                    ? 'mt-2 font-arabic-accent text-[18px] leading-[1.7] text-[#2B211B]/85'
                    : 'mt-2 font-serif text-[19px] font-normal italic leading-[1.5] text-[#2B211B]/85'
                }
              >
                {story.copy[lang].summary}
              </p>
            </motion.div>

            <motion.dl
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.4,
                delay: prefersReducedMotion ? 0 : 0.1,
                ease: LUXURY_EASE,
              }}
              className="grid grid-cols-1 gap-4 py-1.5 sm:grid-cols-3"
            >
              <div>
                <dt
                  className={
                    isRtl
                      ? 'font-arabic text-[14px] font-semibold text-[#8A6A3A]'
                      : 'font-serif text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#8A6A3A]'
                  }
                >
                  {copy.venueLabel}
                </dt>
                <dd
                  className={
                    isRtl
                      ? 'mt-1 font-arabic text-[16px] text-[#2B211B]'
                      : 'mt-1 font-serif text-[16px] text-[#2B211B]'
                  }
                >
                  {atelierCopy.venueOptions[story.venue] ?? story.venue}
                </dd>
              </div>
              <div>
                <dt
                  className={
                    isRtl
                      ? 'font-arabic text-[14px] font-semibold text-[#8A6A3A]'
                      : 'font-serif text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#8A6A3A]'
                  }
                >
                  {copy.seasonLabel}
                </dt>
                <dd
                  className={
                    isRtl
                      ? 'mt-1 font-arabic text-[16px] text-[#2B211B]'
                      : 'mt-1 font-serif text-[16px] text-[#2B211B]'
                  }
                >
                  {story.copy[lang].season}
                </dd>
              </div>
              <div>
                <dt
                  className={
                    isRtl
                      ? 'font-arabic text-[14px] font-semibold text-[#8A6A3A]'
                      : 'font-serif text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#8A6A3A]'
                  }
                >
                  {copy.guestsLabel}
                </dt>
                <dd
                  className={
                    isRtl
                      ? 'mt-1 font-arabic text-[16px] tabular-nums text-[#2B211B]'
                      : 'mt-1 font-serif text-[16px] tabular-nums text-[#2B211B]'
                  }
                >
                  {story.copy[lang].guestCount}
                </dd>
              </div>
            </motion.dl>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.4,
                delay: prefersReducedMotion ? 0 : 0.16,
                ease: LUXURY_EASE,
              }}
              className="space-y-3.5"
            >
              <div>
                <h3
                  className={
                    isRtl
                      ? 'font-arabic text-[15px] font-semibold text-[#8A6A3A]'
                      : 'font-serif text-[12px] font-semibold tracking-[0.2em] uppercase text-[#8A6A3A]'
                  }
                >
                  {copy.briefLabel}
                </h3>
                <p
                  className={
                    isRtl
                      ? 'mt-1.5 font-arabic text-[16px] leading-[1.8] text-[#2B211B]/90'
                      : 'mt-1.5 font-serif text-[16.5px] leading-[1.7] text-[#2B211B]/90'
                  }
                >
                  {story.copy[lang].brief}
                </p>
              </div>

              <div>
                <h3
                  className={
                    isRtl
                      ? 'font-arabic text-[15px] font-semibold text-[#8A6A3A]'
                      : 'font-serif text-[12px] font-semibold tracking-[0.2em] uppercase text-[#8A6A3A]'
                  }
                >
                  {copy.directionLabel}
                </h3>
                <p
                  className={
                    isRtl
                      ? 'mt-1.5 font-arabic text-[16px] leading-[1.8] text-[#2B211B]/90'
                      : 'mt-1.5 font-serif text-[16.5px] leading-[1.7] text-[#2B211B]/90'
                  }
                >
                  {story.copy[lang].direction}
                </p>
              </div>

              <div>
                <h3
                  className={
                    isRtl
                      ? 'font-arabic text-[15px] font-semibold text-[#8A6A3A]'
                      : 'font-serif text-[12px] font-semibold tracking-[0.2em] uppercase text-[#8A6A3A]'
                  }
                >
                  {copy.scopeLabel}
                </h3>
                <p
                  className={
                    isRtl
                      ? 'mt-1.5 font-arabic text-[16px] leading-[1.75] text-[#2B211B]/80'
                      : 'mt-1.5 font-serif text-[15.5px] leading-[1.65] text-[#2B211B]/80'
                  }
                >
                  {story.copy[lang].scope.map((item, idx) => (
                    <span key={item}>
                      {idx > 0 && (
                        <span
                          aria-hidden="true"
                          className="mx-2 text-[#8A6A3A]"
                        >
                          ·
                        </span>
                      )}
                      <span>{item}</span>
                    </span>
                  ))}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.4,
                delay: prefersReducedMotion ? 0 : 0.22,
                ease: LUXURY_EASE,
              }}
              className="pt-1"
            >
              <a
                href={briefHref}
                onClick={(e) => {
                  if (shouldHandleClientNav(e)) {
                    e.preventDefault();
                    onPlanSimilar(story.eventNature, story.venue);
                  }
                }}
                aria-label={copy.planSimilarAria(story.copy[lang].title)}
                className={getEditorialLinkClass(isRtl)}
              >
                {copy.planSimilar}
              </a>
            </motion.div>
          </div>
        </div>
      )}
    </EditorialDialog>
  );
}
