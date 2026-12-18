import { Accordion } from '../components/Accordion';
import { BriefForm } from '../components/BriefForm';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';
import { FAQ_ITEMS } from '../data/faq';
import type {
  BriefOrigin,
  EventNature,
  PreferredVenueOption,
} from '../data/types';
import { shouldHandleClientNav } from '../lib/routing';
import {
  getAccentFontClass,
  getBodyCopyClass,
  getEyebrowClass,
} from '../lib/typography';

interface BriefProps {
  initialEventNature?: EventNature;
  initialConceptContext?: string;
  initialVenue?: PreferredVenueOption;
  origin?: BriefOrigin | null;
  backHref?: string;
  onBack?: () => void;
  onReturnHome?: () => void;
}

export function Brief({
  initialEventNature = 'Brand launch',
  initialConceptContext = '',
  initialVenue = 'Not sure yet',
  origin = null,
  backHref,
  onBack,
  onReturnHome,
}: BriefProps) {
  const { isRtl, t } = useLanguage();
  const copy = t.atelier;
  const site = t.site;

  const accentClass = getAccentFontClass(isRtl);
  const eyebrowLabelClass = getEyebrowClass(isRtl);
  const detailValueClass = `mt-1.5 ${getBodyCopyClass(isRtl)}`;

  const backLinkNode =
    origin && backHref && onBack ? (
      <div>
        <a
          href={backHref}
          onClick={(e) => {
            if (shouldHandleClientNav(e)) {
              e.preventDefault();
              onBack();
            }
          }}
          onKeyDown={(e) => {
            if (e.key === ' ') {
              e.preventDefault();
              onBack();
            }
          }}
          className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center border-0 bg-transparent px-0 py-1 not-italic font-semibold tracking-normal text-[#2B211B] no-underline transition-colors duration-300 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
            isRtl
              ? 'font-arabic text-[16px] leading-[1.7]'
              : 'font-serif text-[16px] leading-[1.5]'
          }`}
        >
          {origin === 'venues' ? copy.backToPlaces : copy.backToWork}
        </a>
      </div>
    ) : undefined;

  return (
    <div>
      <PageHero
        backLink={backLinkNode}
        eyebrow={copy.eyebrow}
        title={
          <>
            {copy.titleBefore}
            <span
              className={`${accentClass} ${
                isRtl ? 'leading-[1.6]' : 'leading-[1.15]'
              } text-[#2B211B]`}
            >
              {copy.titleAccent}
            </span>
          </>
        }
        description={copy.introParagraph}
        footnote={copy.replyNote}
      />

      <section className="bg-[#FBF8F3] py-[84px] md:py-[144px]">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-12 lg:gap-16">
            <aside className="order-2 space-y-8 text-start md:order-1 md:col-span-5">
              <div className="space-y-8">
                <Reveal delay={0}>
                  <div>
                    <p className={eyebrowLabelClass}>{copy.addressLabel}</p>
                    <p className={detailValueClass}>{copy.addressValue}</p>
                  </div>
                </Reveal>

                <Reveal delay={80}>
                  <div>
                    <p className={eyebrowLabelClass}>{copy.reachLabel}</p>
                    <p className={detailValueClass}>{copy.reachValue}</p>
                  </div>
                </Reveal>

                <Reveal delay={160}>
                  <div>
                    <p className={eyebrowLabelClass}>{copy.directDeskLabel}</p>
                    <div className="mt-1.5 flex flex-col items-start gap-1">
                      <a
                        href={`mailto:${site.email}`}
                        dir="ltr"
                        aria-label={copy.emailDeskAria}
                        className={`inline-flex min-h-[44px] min-w-[44px] items-center font-serif not-italic font-semibold text-[#2B211B] no-underline transition-colors duration-300 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
                          isRtl
                            ? 'text-[17px] leading-[1.75]'
                            : 'text-[17px] leading-[1.6]'
                        }`}
                      >
                        {site.email}
                      </a>
                      <a
                        href={`${site.whatsappHref}?text=${encodeURIComponent(
                          copy.whatsappPrefill
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={copy.whatsappAria}
                        className={`inline-flex min-h-[44px] min-w-[44px] flex-wrap items-center gap-x-2.5 not-italic font-semibold text-[#2B211B] no-underline transition-colors duration-300 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
                          isRtl
                            ? 'font-arabic text-[16px] leading-[1.75]'
                            : 'font-serif text-[16px] leading-[1.6]'
                        }`}
                      >
                        <span>{copy.whatsappDeskLabel}</span>
                        <span
                          dir="ltr"
                          className="font-serif font-medium text-[#2B211B]/80"
                        >
                          · {site.phone}
                        </span>
                      </a>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={240}>
                  <div>
                    <p className={eyebrowLabelClass}>{copy.hoursLabel}</p>
                    <p className={detailValueClass}>{copy.hoursValue}</p>
                  </div>
                </Reveal>

                <Reveal delay={300}>
                  <div>
                    <p
                      className={
                        isRtl
                          ? 'max-w-[38ch] font-arabic text-[16px] font-medium leading-[1.78] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                          : 'max-w-[38ch] font-serif text-[16.5px] font-medium italic leading-[1.68] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                      }
                    >
                      {copy.afterNoteBody}
                    </p>
                  </div>
                </Reveal>
              </div>
            </aside>

            <div className="order-1 text-start md:order-2 md:col-span-7">
              <BriefForm
                initialEventNature={initialEventNature}
                initialConceptContext={initialConceptContext}
                initialVenue={initialVenue}
                onReturnHome={onReturnHome}
              />
            </div>
          </div>

          <div className="mt-[48px] md:mt-[64px]">
            <Accordion
              eyebrow={copy.faqEyebrow}
              items={FAQ_ITEMS}
              expandSymbol={copy.faqExpandSymbol}
              collapseSymbol={copy.faqCollapseSymbol}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
