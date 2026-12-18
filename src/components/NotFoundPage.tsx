import { useLanguage } from '../context/LanguageContext';
import { DAMAS_IMAGERY, type PageId } from '../data/damasData';
import { HOME_COPY, LEGAL_COPY } from '../data/translations';
import { EditorialImage } from './EditorialImage';

interface NotFoundPageProps {
  onNavigate: (page: PageId) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const { lang, isRtl } = useLanguage();
  const copy = LEGAL_COPY[lang];
  const homeCopy = HOME_COPY[lang];
  const accentFontClass = isRtl
    ? 'font-arabic-accent tracking-normal'
    : 'font-script text-[1.22em]';

  return (
    <section
      data-no-reveal="true"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#FBF8F3]"
    >
      <div className="hero-living-fade absolute inset-0 overflow-hidden">
        <div className="hero-living-scale relative h-full w-full">
          <EditorialImage
            src={DAMAS_IMAGERY.hero}
            alt={homeCopy.heroAlt}
            hoverZoom={false}
            className="h-full w-full object-cover object-[50%_20%]"
            priority
          />
        </div>

        <div
          aria-hidden="true"
          className="hero-film-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-soft-light"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(26,19,14,0.58)] via-[rgba(26,19,14,0.50)] to-[rgba(26,19,14,0.44)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_40%,rgba(24,17,12,0.42)_0%,rgba(24,17,12,0.18)_55%,transparent_100%)]"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-2xl -translate-y-[4vh] flex-col items-center px-6 pt-28 pb-20 text-center sm:px-8 md:px-14 md:pt-32 md:pb-24">
        <p
          className={
            isRtl
              ? 'relative mb-6 font-arabic text-[15px] font-medium leading-none tracking-normal text-[#FBF8F3]/95 [text-shadow:0_2px_18px_rgba(28,20,14,0.6)]'
              : 'relative mb-6 font-serif text-[15px] font-medium leading-none tabular-nums tracking-[0.3em] text-[#FBF8F3]/95 [text-shadow:0_2px_18px_rgba(28,20,14,0.6)]'
          }
        >
          {copy.notFoundEyebrow}
        </p>

        <h1
          className={
            isRtl
              ? 'relative font-arabic text-[clamp(1.75rem,3.6vw,2.85rem)] font-normal leading-[1.48] tracking-normal text-[#FBF8F3] [text-shadow:0_2px_18px_rgba(28,20,14,0.6)]'
              : 'relative font-serif text-[clamp(2.35rem,5vw,4rem)] font-normal leading-[1.15] tracking-normal text-[#FBF8F3] [text-shadow:0_2px_18px_rgba(28,20,14,0.6)]'
          }
          style={{ textWrap: 'balance' }}
        >
          {copy.notFoundTitleBefore}
          <span
            className={`${accentFontClass} ${
              isRtl ? 'leading-[1.6]' : 'leading-none'
            } tracking-normal text-[#FBF8F3] [text-shadow:0_2px_18px_rgba(28,20,14,0.6)]`}
          >
            {copy.notFoundTitleAccent}
          </span>
        </h1>

        <p
          className={`relative mx-auto mt-6 max-w-[52ch] tracking-normal text-[#FBF8F3]/95 [text-shadow:0_2px_18px_rgba(28,20,14,0.6)] ${
            isRtl
              ? 'font-arabic text-[16px] font-medium leading-[1.75] md:text-[18px]'
              : 'font-serif text-[16px] font-medium leading-[1.7] md:text-[18px]'
          }`}
          style={{ textWrap: 'pretty' }}
        >
          {copy.notFoundBody}
        </p>

        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          aria-label={copy.returnHomeAria}
          className={`relative mt-[40px] inline-flex cursor-pointer items-center border-0 bg-transparent px-0 py-0 not-italic font-medium tracking-normal text-[#FBF8F3]/95 visited:text-[#FBF8F3]/95 no-underline [text-shadow:0_2px_18px_rgba(28,20,14,0.6)] transition-colors duration-300 hover:text-[#FBF8F3] focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#FBF8F3] ${
            isRtl
              ? 'font-arabic text-[17px] leading-[1.7]'
              : 'font-serif text-[17px] leading-[1.4]'
          }`}
        >
          {copy.returnHome}
        </a>
      </div>
    </section>
  );
}
