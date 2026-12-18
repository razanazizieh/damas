import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import type {
  BriefOrigin,
  EventNature,
  PreferredVenueOption,
  ProjectItem,
} from '../data/types';
import { LUXURY_EASE } from '../lib/motion';
import { buildPath } from '../lib/routing';
import { EditorialButton } from './EditorialButton';
import { EditorialImage } from './EditorialImage';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPlanSimilar: (
    eventNature: EventNature,
    conceptTitle: string,
    origin?: BriefOrigin,
    venue?: PreferredVenueOption
  ) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onPlanSimilar,
}: CaseStudyModalProps) {
  const { lang, dir, isRtl, t } = useLanguage();
  const copy = t.portfolio;
  const atelierCopy = t.atelier;
  const prefersReducedMotion = useReducedMotion();
  const briefHref = buildPath('atelier', lang);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipRestoreFocusRef = useRef(false);

  useEffect(() => {
    if (!project) return;

    skipRestoreFocusRef.current = false;
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (
            !active ||
            active === first ||
            !dialogRef.current.contains(active)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          !active ||
          active === last ||
          !dialogRef.current.contains(active)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      if (!skipRestoreFocusRef.current) {
        previousFocusRef.current?.focus({ preventScroll: true });
      }
    };
  }, [project, onClose]);

  const localized = project?.copy[lang];
  const rowLabel = project
    ? (copy.rowCategoryLabels[project.category] ?? project.category)
    : '';
  const venueLabel = project
    ? (atelierCopy.venueOptions[project.venue] ?? project.venue)
    : '';

  const eyebrowClass = isRtl
    ? 'font-arabic text-[14px] font-semibold leading-[1.6] tracking-normal text-[#8A6A3A]'
    : 'font-serif text-[12px] font-semibold leading-[1.5] tracking-[0.18em] uppercase text-[#8A6A3A]';

  const bodyClass = isRtl
    ? 'text-pretty font-arabic text-[16px] font-normal leading-[1.8] tracking-normal text-[#2B211B]/90 md:text-[17px]'
    : 'text-pretty font-serif text-[17px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/90 md:text-[18px]';

  return (
    <AnimatePresence>
      {project && localized && (
        <motion.div
          key="case-study-backdrop"
          dir={dir}
          lang={lang}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { duration: 0.25, ease: LUXURY_EASE },
          }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, transition: { duration: 0.22, ease: LUXURY_EASE } }
          }
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2B211B]/45 p-4 backdrop-blur-[2px] sm:p-6 md:p-10"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-dialog-title"
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16 }
            }
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.35, ease: LUXURY_EASE },
            }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, y: 0 }
                : {
                    opacity: 0,
                    y: 12,
                    transition: { duration: 0.22, ease: LUXURY_EASE },
                  }
            }
            className="relative max-h-[88svh] w-full max-w-3xl overflow-y-auto rounded-none border border-[#2B211B]/20 bg-[#FBF8F3] text-start text-[#2B211B] shadow-[0_24px_64px_rgba(43,33,27,0.16)]"
          >
            <div className="flex items-center justify-between border-b border-[#2B211B]/20 px-6 py-3.5 sm:px-9">
              <p className={eyebrowClass}>{rowLabel}</p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={copy.closeCaseStudyAria}
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-none border-0 bg-transparent p-0 text-[#2B211B] transition-colors duration-300 hover:text-[#2B211B]/65 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#B8935A]"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  className="block h-5 w-5"
                >
                  <line
                    x1="3"
                    y1="3"
                    x2="17"
                    y2="17"
                    stroke="currentColor"
                    strokeWidth="1.15"
                  />
                  <line
                    x1="17"
                    y1="3"
                    x2="3"
                    y2="17"
                    stroke="currentColor"
                    strokeWidth="1.15"
                  />
                </svg>
              </button>
            </div>

            <div className="relative aspect-[16/9] max-h-[280px] w-full overflow-hidden border-b border-[#2B211B]/20 bg-[#F1EADF]">
              <EditorialImage
                src={project.leadImage}
                alt={localized.leadAlt}
                hoverZoom={false}
                priority
                style={
                  project.leadObjectPosition
                    ? { objectPosition: project.leadObjectPosition }
                    : undefined
                }
                className={`absolute inset-0 block h-full w-full object-cover ${
                  project.leadObjectPosition ? '' : 'object-center'
                }`}
              />
            </div>

            <div className="px-6 py-7 sm:px-9 sm:py-9">
              <h2
                id="case-study-dialog-title"
                className={
                  isRtl
                    ? 'text-balance font-arabic text-[26px] font-normal leading-[1.48] tracking-normal text-[#2B211B] sm:text-[32px]'
                    : 'text-balance font-serif text-[30px] font-normal leading-[1.2] tracking-normal text-[#2B211B] sm:text-[36px]'
                }
              >
                {localized.title}
              </h2>

              <dl className="mt-5 grid grid-cols-1 gap-4 border-y border-[#2B211B]/20 py-4 sm:grid-cols-3">
                <div>
                  <dt className={eyebrowClass}>{copy.venueLabel}</dt>
                  <dd
                    className={
                      isRtl
                        ? 'mt-1 font-arabic text-[16px] leading-[1.6] text-[#2B211B]'
                        : 'mt-1 font-serif text-[17px] font-medium leading-[1.4] text-[#2B211B]'
                    }
                  >
                    {venueLabel}
                  </dd>
                </div>
                <div>
                  <dt className={eyebrowClass}>{copy.seasonLabel}</dt>
                  <dd
                    className={
                      isRtl
                        ? 'mt-1 font-arabic text-[16px] leading-[1.6] text-[#2B211B]'
                        : 'mt-1 font-serif text-[17px] font-medium leading-[1.4] text-[#2B211B]'
                    }
                  >
                    {localized.season}
                  </dd>
                </div>
                <div>
                  <dt className={eyebrowClass}>{copy.guestsLabel}</dt>
                  <dd
                    className={
                      isRtl
                        ? 'mt-1 font-arabic text-[16px] leading-[1.6] text-[#2B211B]'
                        : 'mt-1 font-serif text-[17px] font-medium leading-[1.4] text-[#2B211B]'
                    }
                  >
                    {localized.guestCount}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 space-y-6">
                <div>
                  <h3 className={eyebrowClass}>{copy.briefHeading}</h3>
                  <p className={`mt-2 ${bodyClass}`}>{localized.brief}</p>
                </div>

                <div className="border-t border-[#2B211B]/15 pt-5">
                  <h3 className={eyebrowClass}>{copy.directionHeading}</h3>
                  <p className={`mt-2 ${bodyClass}`}>{localized.direction}</p>
                </div>

                <div className="border-t border-[#2B211B]/15 pt-5">
                  <h3 className={eyebrowClass}>{copy.scopeHeading}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2.5">
                    {localized.scope.map((item) => (
                      <li
                        key={item}
                        className={`rounded-none border border-[#2B211B]/20 bg-transparent px-3.5 py-1.5 text-[#2B211B] ${
                          isRtl
                            ? 'font-arabic text-[14px] leading-[1.6]'
                            : 'font-serif text-[15px] font-medium leading-[1.4]'
                        }`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 border-t border-[#2B211B]/20 pt-5">
                <EditorialButton
                  href={briefHref}
                  tone="ink"
                  onNavigate={() => {
                    skipRestoreFocusRef.current = true;
                    onClose();
                    onPlanSimilar(
                      project.eventNature,
                      localized.title,
                      'portfolio',
                      project.venue
                    );
                  }}
                  aria-label={copy.planSimilarModalAria(localized.title)}
                >
                  {copy.planSimilarModalCta}
                </EditorialButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
