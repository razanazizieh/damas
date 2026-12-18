import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import type { PlaceItem, PreferredVenueOption } from '../data/types';
import { LUXURY_EASE } from '../lib/motion';
import { buildPath } from '../lib/routing';
import { EditorialButton } from './EditorialButton';
import { EditorialImage } from './EditorialImage';

interface VenueSpecsModalProps {
  place: PlaceItem | null;
  onClose: () => void;
  onReservePlace: (venue: Exclude<PreferredVenueOption, 'Not sure yet'>) => void;
}

export function VenueSpecsModal({
  place,
  onClose,
  onReservePlace,
}: VenueSpecsModalProps) {
  const { lang, dir, isRtl, t } = useLanguage();
  const copy = t.venues;
  const prefersReducedMotion = useReducedMotion();
  const briefHref = buildPath('atelier', lang);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipRestoreFocusRef = useRef(false);

  useEffect(() => {
    if (!place) return;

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
  }, [place, onClose]);

  const localized = place?.copy[lang];

  const eyebrowClass = isRtl
    ? 'font-arabic text-[14px] font-semibold leading-[1.6] tracking-normal text-[#8A6A3A]'
    : 'font-serif text-[12px] font-semibold leading-[1.5] tracking-[0.18em] uppercase text-[#8A6A3A]';

  const valueClass = isRtl
    ? 'text-pretty font-arabic text-[16px] font-normal leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[17px]'
    : 'text-pretty font-serif text-[17px] font-medium leading-[1.6] tracking-normal text-[#2B211B]/90 md:text-[18px]';

  const specRows = localized
    ? [
        { label: copy.specSeatedLabel, value: localized.specs.seatedVsStanding },
        { label: copy.specLayoutLabel, value: localized.specs.layout },
        { label: copy.specTechnicalLabel, value: localized.specs.technical },
        { label: copy.specSuitedForLabel, value: localized.specs.suitedFor },
      ]
    : [];

  return (
    <AnimatePresence>
      {place && localized && (
        <motion.div
          key="venue-specs-backdrop"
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
            aria-labelledby="venue-specs-dialog-title"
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
              <p className={eyebrowClass}>{copy.specsEyebrow}</p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={copy.closeSpecsAria}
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

            <div className="px-6 pt-7 sm:px-9">
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden border border-[#2B211B]/20 bg-[#F1EADF] sm:w-44">
                  <EditorialImage
                    src={place.image}
                    alt={localized.alt}
                    hoverZoom={false}
                    priority
                    className="absolute inset-0 block h-full w-full object-cover object-center"
                  />
                </div>
                <div className="space-y-1.5">
                  <p className={eyebrowClass}>{localized.capacity}</p>
                  <h2
                    id="venue-specs-dialog-title"
                    className={
                      isRtl
                        ? 'font-arabic text-[26px] font-normal leading-[1.48] tracking-normal text-[#2B211B] sm:text-[32px]'
                        : 'font-serif text-[28px] font-normal leading-[1.2] tracking-normal text-[#2B211B] sm:text-[34px]'
                    }
                  >
                    {localized.name}
                  </h2>
                  <p className={valueClass}>{localized.atmosphere}</p>
                </div>
              </div>

              <dl className="mt-7 divide-y divide-[#2B211B]/15 border-y border-[#2B211B]/20">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className={`sm:col-span-4 ${eyebrowClass}`}>
                      {row.label}
                    </dt>
                    <dd className={`sm:col-span-8 ${valueClass}`}>{row.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="py-6">
                <EditorialButton
                  href={briefHref}
                  tone="ink"
                  onNavigate={() => {
                    skipRestoreFocusRef.current = true;
                    onClose();
                    onReservePlace(place.name);
                  }}
                  aria-label={copy.reservePlaceAria(localized.name)}
                >
                  {copy.reservePlaceCta}
                </EditorialButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
