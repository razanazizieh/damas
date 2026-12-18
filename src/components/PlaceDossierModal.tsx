import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import type { PlaceItem, PreferredVenueOption } from '../data/types';
import { LUXURY_EASE } from '../lib/motion';
import { buildPath, shouldHandleClientNav } from '../lib/routing';
import { getPrimaryCtaClass } from '../lib/typography';
import { EditorialDialog } from './EditorialDialog';
import { EditorialImage } from './EditorialImage';

interface PlaceDossierModalProps {
  venue: PlaceItem | null;
  venueIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectVenue: (venue: Exclude<PreferredVenueOption, 'Not sure yet'>) => void;
}

export function PlaceDossierModal({
  venue,
  venueIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
  onSelectVenue,
}: PlaceDossierModalProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.venues;
  const prefersReducedMotion = useReducedMotion();
  const briefHref = buildPath('atelier', lang);

  return (
    <EditorialDialog
      isOpen={Boolean(venue)}
      itemKey={venue?.id ?? 'empty'}
      itemIndex={venueIndex}
      totalCount={totalCount}
      eyebrowSuffix={venue ? venue.copy[lang].capacity : ''}
      titleId="place-dossier-title"
      liveTitle={venue ? venue.copy[lang].name : ''}
      closeLabel={copy.closeDossier}
      closeAriaLabel={copy.closeDossierAria}
      prevLabel={copy.prevPlaceLabel}
      nextLabel={copy.nextPlaceLabel}
      onClose={onClose}
      onPrev={onPrev}
      onNext={onNext}
    >
      {venue && (
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10 lg:gap-12">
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
            className="md:sticky md:top-[96px] md:col-span-5"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1EADF] md:aspect-[4/5]">
              <EditorialImage
                src={venue.image}
                alt={venue.copy[lang].alt}
                hoverZoom={false}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </motion.div>

          <div className="flex flex-col space-y-6 md:col-span-7">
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
                id="place-dossier-title"
                className={
                  isRtl
                    ? 'text-balance font-arabic text-[clamp(1.55rem,2.3vw,2.05rem)] font-normal leading-[1.52] tracking-normal text-[#2B211B]'
                    : 'text-balance font-serif text-[clamp(1.85rem,2.6vw,2.4rem)] font-normal leading-[1.18] tracking-[-0.005em] text-[#2B211B]'
                }
              >
                {venue.copy[lang].name}
              </h2>

              <p
                className={
                  isRtl
                    ? 'mt-2 font-arabic-accent text-[18px] leading-[1.7] text-[#2B211B]/85'
                    : 'mt-2 font-serif text-[19px] font-normal italic leading-[1.5] text-[#2B211B]/85'
                }
              >
                {venue.copy[lang].atmosphere}
              </p>
            </motion.div>

            <motion.dl
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.4,
                delay: prefersReducedMotion ? 0 : 0.12,
                ease: LUXURY_EASE,
              }}
              className="space-y-5 py-3"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <dt
                    className={
                      isRtl
                        ? 'font-arabic text-[14.5px] font-semibold text-[#8A6A3A]'
                        : 'font-serif text-[12px] font-semibold tracking-[0.18em] uppercase text-[#8A6A3A]'
                    }
                  >
                    {copy.specsCapacityLabel}
                  </dt>
                  <dd
                    className={
                      isRtl
                        ? 'mt-1 font-arabic text-[16px] leading-[1.75] tabular-nums text-[#2B211B]/90'
                        : 'mt-1 font-serif text-[16.5px] leading-[1.6] tabular-nums text-[#2B211B]/90'
                    }
                  >
                    {venue.copy[lang].specs.seatedVsStanding}
                  </dd>
                </div>

                <div>
                  <dt
                    className={
                      isRtl
                        ? 'font-arabic text-[14.5px] font-semibold text-[#8A6A3A]'
                        : 'font-serif text-[12px] font-semibold tracking-[0.18em] uppercase text-[#8A6A3A]'
                    }
                  >
                    {copy.specsLayoutLabel}
                  </dt>
                  <dd
                    className={
                      isRtl
                        ? 'mt-1 font-arabic text-[16px] leading-[1.75] text-[#2B211B]/90'
                        : 'mt-1 font-serif text-[16.5px] leading-[1.6] text-[#2B211B]/90'
                    }
                  >
                    {venue.copy[lang].specs.layout}
                  </dd>
                </div>
              </div>

              <div>
                <dt
                  className={
                    isRtl
                      ? 'font-arabic text-[14.5px] font-semibold text-[#8A6A3A]'
                      : 'font-serif text-[12px] font-semibold tracking-[0.18em] uppercase text-[#8A6A3A]'
                  }
                >
                  {copy.specsTechnicalLabel}
                </dt>
                <dd
                  className={
                    isRtl
                      ? 'mt-1 font-arabic text-[16px] leading-[1.8] text-[#2B211B]/90'
                      : 'mt-1 font-serif text-[16.5px] leading-[1.68] text-[#2B211B]/90'
                  }
                >
                  {venue.copy[lang].specs.technical}
                </dd>
              </div>

              <div>
                <dt
                  className={
                    isRtl
                      ? 'font-arabic text-[14.5px] font-semibold text-[#8A6A3A]'
                      : 'font-serif text-[12px] font-semibold tracking-[0.18em] uppercase text-[#8A6A3A]'
                  }
                >
                  {copy.specsSuitedForLabel}
                </dt>
                <dd
                  className={
                    isRtl
                      ? 'mt-1 font-arabic text-[16px] leading-[1.75] text-[#2B211B]/90'
                      : 'mt-1 font-serif text-[16.5px] leading-[1.65] text-[#2B211B]/90'
                  }
                >
                  {venue.copy[lang].specs.suitedFor}
                </dd>
              </div>
            </motion.dl>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.4,
                delay: prefersReducedMotion ? 0 : 0.18,
                ease: LUXURY_EASE,
              }}
              className="pt-1"
            >
              <a
                href={briefHref}
                onClick={(e) => {
                  if (shouldHandleClientNav(e)) {
                    e.preventDefault();
                    onSelectVenue(venue.name);
                  }
                }}
                className={getPrimaryCtaClass(isRtl)}
              >
                {copy.requestVenueCta}
              </a>
            </motion.div>
          </div>
        </div>
      )}
    </EditorialDialog>
  );
}
