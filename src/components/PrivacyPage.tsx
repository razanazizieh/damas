import { useLanguage } from '../context/LanguageContext';
import type { PageId } from '../data/damasData';
import { LEGAL_COPY } from '../data/translations';
import { EditorialButton } from './EditorialButton';
import { PageHero } from './PageHero';
import { Reveal } from './Reveal';

interface PrivacyPageProps {
  onNavigate: (page: PageId) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  const { lang, isRtl } = useLanguage();
  const copy = LEGAL_COPY[lang];
  const accentClass = isRtl
    ? 'font-arabic-accent tracking-normal'
    : 'font-normal italic';

  return (
    <div>
      <PageHero
        eyebrow={copy.privacyEyebrow}
        title={
          <>
            {copy.privacyTitleBefore}
            <span
              className={`${accentClass} ${
                isRtl ? 'leading-[1.65]' : 'leading-[1.15]'
              } text-[#2B211B]`}
            >
              {copy.privacyTitleAccent}
            </span>
          </>
        }
        subtitle={copy.privacySubtitle}
        description={copy.privacyDescription}
      />

      <section className="bg-[#FBF8F3] py-[96px] md:py-[144px]">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
          <div className="max-w-2xl space-y-10 text-start">
            {copy.privacySections.map((section, idx) => (
              <Reveal
                key={section.eyebrow}
                variant="stagger"
                delay={idx * 0.1}
                className="space-y-[20px] pt-6 first:pt-0"
              >
                <p
                  className={
                    isRtl
                      ? 'font-arabic text-[15px] font-semibold leading-[1.68] tracking-normal text-[#2B211B]/80'
                      : 'font-serif text-[13px] font-semibold leading-[1.6] tracking-[0.18em] uppercase text-[#2B211B]/80'
                  }
                >
                  {section.eyebrow}
                </p>
                <h2
                  className={
                    isRtl
                      ? 'font-arabic text-[clamp(1.55rem,2.3vw,2.05rem)] font-normal leading-[1.48] tracking-normal text-[#2B211B]'
                      : 'font-serif text-[clamp(1.75rem,2.6vw,2.35rem)] font-normal leading-[1.18] tracking-normal text-[#2B211B]'
                  }
                >
                  {section.heading}
                </h2>
                <p
                  className={
                    isRtl
                      ? 'max-w-[52ch] font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                      : 'max-w-[52ch] font-serif text-[16px] font-medium leading-[1.7] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                  }
                >
                  {section.body}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <div>
                <EditorialButton
                  variant="primary"
                  onClick={() => onNavigate('atelier')}
                  aria-label={copy.privacyCtaAria}
                >
                  {copy.privacyCta}
                </EditorialButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
