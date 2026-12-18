import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import {
  VENUES_LIST,
  type PreferredVenueOption,
  type VenueCapacityFilter,
} from '../data/damasData';
import { VENUES_COPY } from '../data/translations';
import { LUXURY_EASE } from '../lib/motion';
import { EditorialButton } from './EditorialButton';
import { EditorialImage } from './EditorialImage';
import { PageHero } from './PageHero';
import { Reveal, useRevealRefresh } from './Reveal';

interface VenuesPageProps {
  onSelectVenue: (venue: Exclude<PreferredVenueOption, 'Not sure yet'>) => void;
  onStartBrief: () => void;
}

const CAPACITY_FILTERS: VenueCapacityFilter[] = ['all', '80', '150', '300'];

export function VenuesPage({ onSelectVenue, onStartBrief }: VenuesPageProps) {
  const { lang, isRtl } = useLanguage();
  const copy = VENUES_COPY[lang];
  const prefersReducedMotion = useReducedMotion();
  const accentClass = isRtl
    ? 'font-arabic-accent tracking-normal'
    : 'font-normal italic';

  const [capacityFilter, setCapacityFilter] =
    useState<VenueCapacityFilter>('all');
  const refreshReveals = useRevealRefresh();

  useEffect(() => {
    refreshReveals();
  }, [capacityFilter, refreshReveals]);

  const filteredVenues = useMemo(() => {
    if (capacityFilter === 'all') return VENUES_LIST;
    if (capacityFilter === '80') {
      return VENUES_LIST.filter((v) => v.maxGuests <= 80);
    }
    if (capacityFilter === '150') {
      return VENUES_LIST.filter((v) => v.maxGuests > 80 && v.maxGuests <= 150);
    }
    return VENUES_LIST.filter((v) => v.maxGuests > 150);
  }, [capacityFilter]);

  return (
    <div>
      {/* Unified Inner Page Hero (#F7F4EF, H1 + one line + interactive capacity filter) */}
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
            {copy.titleAfter}
          </>
        }
        subtitle={copy.subtitle}
      >
        <Reveal delay={0}>
          <div
            role="group"
            aria-label={copy.capacityFilterLabel}
            className="flex flex-wrap items-center gap-x-[32px] gap-y-2"
          >
            {CAPACITY_FILTERS.map((filterKey) => {
              const isActive = capacityFilter === filterKey;
              const filterLabel = copy.capacityFilters[filterKey];
              return (
                <button
                  key={filterKey}
                  type="button"
                  aria-pressed={isActive}
                  aria-label={copy.capacityFilterAria(filterLabel)}
                  onClick={() => {
                    setCapacityFilter(filterKey);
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
                  {filterLabel}
                </button>
              );
            })}
          </div>
        </Reveal>
      </PageHero>

      {/* Historic Venue Atmosphere Cards (#FBF8F3) */}
      <section className="bg-[#FBF8F3] py-[96px] md:py-[144px]">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
          <AnimatePresence mode="wait" onExitComplete={refreshReveals}>
            <motion.div
              key={capacityFilter}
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
              className="grid grid-cols-1 items-start gap-x-[32px] gap-y-[80px] md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredVenues.map((venue, idx) => {
                const localized = copy.venues[venue.name];
                return (
                  <article
                    key={venue.id}
                    className="group flex w-full flex-col items-stretch text-start"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectVenue(venue.name)}
                      aria-label={copy.requestVenueAria(
                        localized.name,
                        localized.capacity
                      )}
                      className="block w-full cursor-pointer border-0 bg-transparent p-0 text-start focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B]"
                    >
                      <Reveal
                        variant="image"
                        delay={(idx % 3) * 0.1}
                        className="aspect-[4/5] w-full shrink-0"
                      >
                        <EditorialImage
                          src={venue.image}
                          alt={localized.alt}
                          className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
                        />
                      </Reveal>
                    </button>

                    <Reveal
                      variant="stagger"
                      delay={(idx % 3) * 0.1}
                      className="mt-5 flex flex-col items-start space-y-[20px] text-start"
                    >
                      <p
                        className={
                          isRtl
                            ? 'font-arabic text-[16px] font-medium leading-[1.68] tracking-normal text-[#2B211B]/80'
                            : 'font-serif text-[16px] font-medium leading-[1.55] tracking-normal text-[#2B211B]/80'
                        }
                      >
                        {localized.capacity}
                      </p>
                      <h2>
                        <button
                          type="button"
                          onClick={() => onSelectVenue(venue.name)}
                          aria-label={copy.requestVenueAria(
                            localized.name,
                            localized.capacity
                          )}
                          className={
                            isRtl
                              ? 'cursor-pointer border-0 bg-transparent p-0 text-start font-arabic text-[22px] font-normal leading-[1.5] tracking-normal text-[#2B211B] transition-colors duration-500 hover:text-[#2B211B]/70 group-hover:text-[#2B211B]/70 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B]'
                              : 'cursor-pointer border-0 bg-transparent p-0 text-start font-serif text-[25px] font-normal leading-[1.25] tracking-normal text-[#2B211B] transition-colors duration-500 hover:text-[#2B211B]/70 group-hover:text-[#2B211B]/70 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B]'
                          }
                        >
                          {localized.name}
                        </button>
                      </h2>
                      <p
                        className={
                          isRtl
                            ? 'max-w-[52ch] font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                            : 'max-w-[52ch] font-serif text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                        }
                      >
                        {localized.atmosphere}
                      </p>
                      <div className="pt-1">
                        <EditorialButton
                          onClick={() => onSelectVenue(venue.name)}
                          aria-label={copy.requestVenueAria(
                            localized.name,
                            localized.capacity
                          )}
                        >
                          {copy.requestVenueCta}
                        </EditorialButton>
                      </div>
                    </Reveal>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Sand Closing Block (#F1EADF) */}
      <section className="bg-[#F1EADF] py-[96px] md:py-[144px]">
        <Reveal
          variant="stagger"
          className="mx-auto w-full max-w-7xl px-6 text-start sm:px-8 md:px-14"
        >
          <div className="flex flex-col items-start gap-[24px] text-start">
            <h2
              className={
                isRtl
                  ? 'max-w-3xl bg-transparent font-arabic text-[clamp(1.6rem,2.4vw,2.15rem)] font-normal leading-[1.48] tracking-normal text-[#2B211B] selection:bg-transparent'
                  : 'max-w-3xl bg-transparent font-serif text-[clamp(1.85rem,2.8vw,2.35rem)] font-normal leading-[1.2] tracking-normal text-[#2B211B] selection:bg-transparent'
              }
              style={{ textWrap: 'balance' }}
            >
              {copy.closingHeadingBefore}
              <span
                className={
                  isRtl
                    ? 'font-arabic-accent text-[#2B211B]'
                    : 'font-normal italic text-[#2B211B]'
                }
              >
                {copy.closingHeadingAccent}
              </span>
              {isRtl ? '؟' : '?'}
            </h2>
            <button
              type="button"
              onClick={onStartBrief}
              aria-label={copy.closingCtaAria}
              className={`inline-flex min-h-[44px] w-auto cursor-pointer items-center whitespace-nowrap rounded-none border-0 bg-transparent px-0 py-1 not-italic font-semibold tracking-normal text-[#2B211B] transition-colors duration-500 selection:bg-transparent hover:text-[#2B211B]/75 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B] ${
                isRtl
                  ? 'font-arabic text-[17px] leading-[1.75]'
                  : 'font-serif text-[17px] leading-[1.5]'
              }`}
            >
              {copy.closingCta}
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
