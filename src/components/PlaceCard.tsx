import { useLanguage } from '../context/LanguageContext';
import type { PlaceItem, PreferredVenueOption } from '../data/types';
import { buildPath } from '../lib/routing';
import { EditorialButton } from './EditorialButton';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface PlaceCardProps {
  venue: PlaceItem;
  index: number;
  totalCount?: number;
  onInspectVenue: (venue: PlaceItem) => void;
  onSelectVenue: (venue: Exclude<PreferredVenueOption, 'Not sure yet'>) => void;
}

const MOBILE_CARD_RHYTHM = [
  {
    articleClass: 'w-full',
    imageClass: 'aspect-[3/2] max-h-[68svh] w-full md:aspect-[4/5] md:max-h-none',
  },
  {
    articleClass: 'w-[80%] ms-auto md:w-full md:ms-0',
    imageClass: 'aspect-[4/5] max-h-[68svh] w-full md:max-h-none',
  },
  {
    articleClass: 'w-full',
    imageClass: 'aspect-square max-h-[68svh] w-full md:aspect-[4/5] md:max-h-none',
  },
  {
    articleClass: 'w-[80%] me-auto md:w-full md:me-0',
    imageClass: 'aspect-[4/5] max-h-[68svh] w-full md:max-h-none',
  },
] as const;

export function PlaceCard({
  venue,
  index,
  totalCount = 6,
  onInspectVenue,
  onSelectVenue,
}: PlaceCardProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.venues;
  const localized = venue.copy[lang];
  const briefHref = buildPath('atelier', lang);
  const rhythm =
    totalCount > 1
      ? MOBILE_CARD_RHYTHM[index % 4]
      : MOBILE_CARD_RHYTHM[0];
  const baseDelay = (index % 3) * 90;

  return (
    <article
      className={`group flex flex-col items-stretch text-start ${rhythm.articleClass}`}
    >
      <button
        type="button"
        onClick={() => onInspectVenue(venue)}
        aria-label={copy.inspectVenueAria(localized.name)}
        className="block w-full cursor-pointer border-0 bg-transparent p-0 text-start focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A]"
      >
        <Reveal
          variant="image"
          delay={baseDelay}
          className={`shrink-0 ${rhythm.imageClass}`}
        >
          <EditorialImage
            src={venue.image}
            alt={localized.alt}
            className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
          />
        </Reveal>
      </button>

      <div className="mt-5 flex flex-col items-start space-y-[14px] text-start">
        <Reveal delay={Math.min(baseDelay + 70, 440)}>
          <p
            className={
              isRtl
                ? 'font-arabic text-[15px] font-semibold leading-[1.68] tracking-normal text-[#8A6A3A]'
                : 'font-serif text-[12.5px] font-semibold leading-[1.6] tracking-[0.22em] uppercase text-[#8A6A3A]'
            }
          >
            {localized.capacity}
          </p>
        </Reveal>

        <Reveal delay={Math.min(baseDelay + 120, 460)}>
          <h2>
            <button
              type="button"
              onClick={() => onInspectVenue(venue)}
              aria-label={copy.inspectVenueAria(localized.name)}
              className={
                isRtl
                  ? 'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center border-0 bg-transparent p-0 text-start font-arabic text-[clamp(1.3rem,1.8vw,1.55rem)] font-normal leading-[1.5] tracking-normal text-[#2B211B] transition-colors duration-500 hover:text-[#8A6A3A] group-hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A]'
                  : 'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center border-0 bg-transparent p-0 text-start font-serif text-[clamp(1.5rem,2vw,1.85rem)] font-normal leading-[1.24] tracking-normal text-[#2B211B] transition-colors duration-500 hover:text-[#8A6A3A] group-hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A]'
              }
            >
              {localized.name}
            </button>
          </h2>
        </Reveal>

        <Reveal delay={Math.min(baseDelay + 170, 480)}>
          <p
            className={
              isRtl
                ? 'max-w-[52ch] font-arabic text-[16px] font-medium leading-[1.78] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                : 'max-w-[52ch] font-serif text-[16.5px] font-medium leading-[1.68] tracking-normal text-[#2B211B]/90 md:text-[18px]'
            }
          >
            {localized.atmosphere}
          </p>
        </Reveal>

        <Reveal delay={Math.min(baseDelay + 210, 500)}>
          <p
            className={
              isRtl
                ? 'font-arabic text-[15px] tabular-nums leading-[1.65] text-[#2B211B]/72'
                : 'font-serif text-[14.5px] tabular-nums leading-[1.55] text-[#2B211B]/72'
            }
          >
            {localized.specs.seatedVsStanding}
          </p>
        </Reveal>

        <Reveal delay={Math.min(baseDelay + 240, 500)}>
          <div className="pt-1">
            <EditorialButton
              href={briefHref}
              onNavigate={() => onSelectVenue(venue.name)}
              aria-label={copy.requestVenueAria(localized.name)}
            >
              {copy.requestVenueCta}
            </EditorialButton>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
