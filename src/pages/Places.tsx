import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EditorialButton } from '../components/EditorialButton';
import { PageHero } from '../components/PageHero';
import { PlaceCard } from '../components/PlaceCard';
import { PlaceDossierModal } from '../components/PlaceDossierModal';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';
import { CAPACITY_FILTERS, PLACES } from '../data/places';
import type {
  PlaceItem,
  PreferredVenueOption,
  VenueCapacityFilter,
} from '../data/types';
import { LUXURY_EASE } from '../lib/motion';
import { formatLocalizedNumber } from '../lib/date';
import { buildPath } from '../lib/routing';
import { getAccentFontClass, getSectionHeadingClass } from '../lib/typography';

interface PlacesProps {
  onSelectVenue: (venue: Exclude<PreferredVenueOption, 'Not sure yet'>) => void;
  onStartBrief: () => void;
}

export function Places({ onSelectVenue, onStartBrief }: PlacesProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.venues;
  const prefersReducedMotion = useReducedMotion();
  const accentClass = getAccentFontClass(isRtl);

  const [capacityFilter, setCapacityFilter] =
    useState<VenueCapacityFilter>('all');
  const [selectedVenueId, setSelectedVenueId] = useState<string | null>(null);

  const filteredVenues = useMemo(() => {
    if (capacityFilter === 'all') return PLACES;
    if (capacityFilter === '80') {
      return PLACES.filter((v) => v.maxGuests <= 80);
    }
    if (capacityFilter === '150') {
      return PLACES.filter((v) => v.maxGuests > 80 && v.maxGuests <= 150);
    }
    return PLACES.filter((v) => v.maxGuests > 150);
  }, [capacityFilter]);

  const activeModalIndex = useMemo(() => {
    if (!selectedVenueId) return -1;
    return filteredVenues.findIndex((v) => v.id === selectedVenueId);
  }, [filteredVenues, selectedVenueId]);

  const activeModalVenue =
    activeModalIndex >= 0 ? filteredVenues[activeModalIndex] : null;

  const handleInspectVenue = (venue: PlaceItem) => {
    setSelectedVenueId(venue.id);
  };

  const handleSelectVenueFromModal = (
    venueName: Exclude<PreferredVenueOption, 'Not sure yet'>
  ) => {
    setSelectedVenueId(null);
    onSelectVenue(venueName);
  };

  const handlePrevVenue = () => {
    if (filteredVenues.length <= 1 || activeModalIndex < 0) return;
    const prevIdx =
      (activeModalIndex - 1 + filteredVenues.length) % filteredVenues.length;
    setSelectedVenueId(filteredVenues[prevIdx].id);
  };

  const handleNextVenue = () => {
    if (filteredVenues.length <= 1 || activeModalIndex < 0) return;
    const nextIdx = (activeModalIndex + 1) % filteredVenues.length;
    setSelectedVenueId(filteredVenues[nextIdx].id);
  };

  const briefHref = buildPath('atelier', lang);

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
            {copy.titleAfter}
          </>
        }
        subtitle={copy.subtitle}
      >
        <Reveal delay={200} className="w-full">
          <div
            role="group"
            aria-label={copy.capacityFilterLabel}
            className="no-scrollbar -mx-1 flex w-full flex-nowrap items-center justify-start gap-[32px] overflow-x-auto px-1 py-1"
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
                    setSelectedVenueId(null);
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
                  <span>{filterLabel}</span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </PageHero>

      <section className="bg-[#FBF8F3] py-[96px] md:py-[144px]">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
          <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
            {`${copy.capacityFilters[capacityFilter]} — ${formatLocalizedNumber(filteredVenues.length, lang)}`}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={capacityFilter}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 10 }
              }
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.35, ease: LUXURY_EASE },
              }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      y: -6,
                      transition: { duration: 0.22, ease: LUXURY_EASE },
                    }
              }
              className="grid grid-cols-1 items-start gap-x-[32px] gap-y-[72px] md:grid-cols-2 md:gap-y-[80px] lg:grid-cols-3"
            >
              {filteredVenues.map((venue, idx) => (
                <PlaceCard
                  key={venue.id}
                  venue={venue}
                  index={idx}
                  totalCount={filteredVenues.length}
                  onInspectVenue={handleInspectVenue}
                  onSelectVenue={onSelectVenue}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="bg-[#F1EADF] py-[88px] md:py-[144px]">
        <div className="mx-auto w-full max-w-7xl px-6 text-start sm:px-8 md:px-14">
          <div className="flex flex-col items-start gap-[22px] text-start">
            <Reveal delay={0}>
              <h2
                className={`${getSectionHeadingClass(isRtl)} max-w-3xl overflow-visible bg-transparent py-1 selection:bg-transparent`}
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
                {copy.closingHeadingSuffix}
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <EditorialButton
                href={briefHref}
                onNavigate={onStartBrief}
                aria-label={copy.closingCtaAria}
                className="py-1 selection:bg-transparent"
              >
                {copy.closingCta}
              </EditorialButton>
            </Reveal>
          </div>
        </div>
      </section>

      <PlaceDossierModal
        venue={activeModalVenue}
        venueIndex={Math.max(activeModalIndex, 0)}
        totalCount={filteredVenues.length}
        onClose={() => setSelectedVenueId(null)}
        onPrev={handlePrevVenue}
        onNext={handleNextVenue}
        onSelectVenue={handleSelectVenueFromModal}
      />
    </div>
  );
}
