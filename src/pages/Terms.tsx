import { EditorialButton } from '../components/EditorialButton';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';
import type { PageId } from '../data/types';
import { buildPath } from '../lib/routing';
import {
  getAccentFontClass,
  getBodyCopyClass,
  getEyebrowClass,
  getSectionHeadingClass,
} from '../lib/typography';

interface TermsProps {
  onNavigate: (page: PageId) => void;
}

export function Terms({ onNavigate }: TermsProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.legal;
  const accentClass = getAccentFontClass(isRtl);

  return (
    <div>
      <PageHero
        eyebrow={copy.termsEyebrow}
        title={
          <>
            {copy.termsTitleBefore}
            <span
              className={`${accentClass} ${
                isRtl ? 'leading-[1.65]' : 'leading-[1.15]'
              } text-[#2B211B]`}
            >
              {copy.termsTitleAccent}
            </span>
          </>
        }
        subtitle={copy.termsSubtitle}
        description={copy.termsDescription}
      />

      <section className="bg-[#FBF8F3] py-[84px] md:py-[144px]">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
          <div className="max-w-2xl space-y-10 text-start">
            {copy.termsSections.map((section, idx) => {
              const baseDelay = idx * 140;
              return (
                <div
                  key={section.eyebrow}
                  className="space-y-[18px] pt-4 first:pt-0"
                >
                  <Reveal delay={Math.min(baseDelay, 420)}>
                    <p className={getEyebrowClass(isRtl)}>
                      {section.eyebrow}
                    </p>
                  </Reveal>
                  <Reveal delay={Math.min(baseDelay + 70, 460)}>
                    <h2 className={getSectionHeadingClass(isRtl)}>
                      {section.heading}
                    </h2>
                  </Reveal>
                  <Reveal delay={Math.min(baseDelay + 140, 500)}>
                    <p className={`max-w-[52ch] ${getBodyCopyClass(isRtl)}`}>
                      {section.body}
                    </p>
                  </Reveal>
                </div>
              );
            })}

            <Reveal
              delay={Math.min(copy.termsSections.length * 140 + 60, 500)}
            >
              <div>
                <EditorialButton
                  href={buildPath('home', lang)}
                  onNavigate={() => onNavigate('home')}
                  aria-label={copy.returnHomeAria}
                >
                  {copy.returnHome}
                </EditorialButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
