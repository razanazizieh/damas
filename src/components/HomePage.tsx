import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { useLanguage } from '../context/LanguageContext';
import {
  DAMAS_IMAGERY,
  PORTFOLIO_STORIES,
  VENUES_LIST,
  type PageId,
  type PortfolioCategory,
} from '../data/damasData';
import {
  BRAND_MARK,
  HOME_COPY,
  PORTFOLIO_COPY,
  VENUES_COPY,
} from '../data/translations';
import { EditorialButton } from './EditorialButton';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface HomePageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenWorkCategory?: (category: PortfolioCategory) => void;
  curtainActive?: boolean;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function HomePage({
  onNavigate,
  onOpenWorkCategory,
  curtainActive = false,
}: HomePageProps) {
  const { lang, isRtl } = useLanguage();
  const copy = HOME_COPY[lang];
  const venuesCopy = VENUES_COPY[lang];
  const portfolioCopy = PORTFOLIO_COPY[lang];
  const reduceMotion = useReducedMotion();

  const threeKindsStoryIds: Record<
    'Launches' | 'Official' | 'Celebrations',
    string
  > = {
    Launches: 'launch-design-salon',
    Official: 'official-atrium-forum',
    Celebrations: 'celebration-garden-soiree',
  };
  const accentFontClass = isRtl
    ? 'font-arabic-accent tracking-normal'
    : 'font-script text-[1.22em]';
  const brandSignatureClass = isRtl
    ? 'font-arabic-logo overflow-visible py-[6px] text-[38px] leading-[1.6] font-normal sm:text-[47px]'
    : 'font-script text-5xl leading-none font-normal sm:text-6xl';

  const [heroWordsVisible, setHeroWordsVisible] = useState(prefersReducedMotion);
  const [scrollCueHidden, setScrollCueHidden] = useState(false);
  const placesSliderRef = useRef<HTMLDivElement | null>(null);
  const [placesRevealed, setPlacesRevealed] = useState(prefersReducedMotion);

  useEffect(() => {
    const handleScroll = () => {
      setScrollCueHidden(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const el = placesSliderRef.current;
    if (!el || placesRevealed) return;
    if (
      prefersReducedMotion() ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setPlacesRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setPlacesRevealed(true);
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -8% 0px',
      }
    );

    const rafId = window.requestAnimationFrame(() => {
      observer.observe(el);
    });

    const safetyTimer = window.setTimeout(() => {
      setPlacesRevealed(true);
      observer.disconnect();
    }, 2000);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [placesRevealed]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setHeroWordsVisible(true);
      return;
    }

    const startDelay = curtainActive ? 1150 : 40;
    const triggerTimer = window.setTimeout(() => {
      setHeroWordsVisible(true);
    }, startDelay);

    const safetyTimer = window.setTimeout(() => {
      setHeroWordsVisible(true);
    }, 2500);

    return () => {
      window.clearTimeout(triggerTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [curtainActive]);

  const heroLineOneWords = copy.heroLineOneBefore
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const heroLineTwoWords = copy.heroLineTwo.trim().split(/\s+/).filter(Boolean);
  const heroTwoHasAccent = Boolean(copy.heroLineTwoAccent);
  const scriptDelayMs =
    (heroLineOneWords.length + heroLineTwoWords.length) * 80;

  return (
    <div>
      {/* 1. SUNLIT FULL-BLEED LIVING DAMASCENE COURTYARD HERO (scale-only drift inside overflow-hidden, zero vertical seam) */}
      <section
        data-no-reveal="true"
        className="relative flex min-h-[85svh] w-full items-center justify-center overflow-hidden bg-[#FBF8F3] md:min-h-screen"
      >
        <div className="hero-living-fade absolute inset-0 overflow-hidden">
          <div className="hero-living-scale relative h-full w-full">
            <EditorialImage
              src={DAMAS_IMAGERY.hero}
              alt={copy.heroAlt}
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

        <div className="relative z-10 mx-auto w-full max-w-2xl -translate-y-[4vh] px-6 pt-28 pb-20 text-center sm:px-8 md:px-14 md:pt-32 md:pb-24">
          <p
            data-visible={heroWordsVisible ? 'true' : 'false'}
            className={`hero-word-reveal relative mb-6 text-[#FBF8F3]/95 [text-shadow:0_2px_18px_rgba(28,20,14,0.6)] ${
              isRtl
                ? 'font-arabic text-[15px] font-medium leading-[1.7] tracking-normal'
                : 'font-serif text-[13px] font-medium leading-[1.6] tracking-[0.18em] uppercase'
            }`}
          >
            {copy.heroEyebrow}
          </p>

          <h1
            className={
              isRtl
                ? 'relative font-arabic text-[clamp(1.75rem,3.6vw,2.85rem)] font-normal leading-[1.48] tracking-normal text-[#FBF8F3] [text-shadow:0_2px_18px_rgba(28,20,14,0.6)]'
                : 'relative font-serif text-[clamp(2.35rem,5vw,4rem)] font-normal leading-[1.15] tracking-normal text-[#FBF8F3] [text-shadow:0_2px_18px_rgba(28,20,14,0.6)]'
            }
            style={{ textWrap: 'balance' }}
          >
            <span className="sm:block">
              {heroLineOneWords.map((word, idx) => (
                <span key={`${word}-${idx}`}>
                  <span
                    data-visible={heroWordsVisible ? 'true' : 'false'}
                    style={{ transitionDelay: `${idx * 80}ms` }}
                    className="hero-word-reveal"
                  >
                    {word}
                  </span>
                  {idx < heroLineOneWords.length - 1 || copy.heroLineOneAccent
                    ? ' '
                    : ''}
                </span>
              ))}
              {copy.heroLineOneAccent && (
                <span
                  data-visible={heroWordsVisible ? 'true' : 'false'}
                  style={{ transitionDelay: `${scriptDelayMs}ms` }}
                  className={`hero-word-reveal ${accentFontClass} ${
                    isRtl ? 'leading-[1.6]' : 'leading-none'
                  } tracking-normal text-[#FBF8F3] [text-shadow:0_2px_18px_rgba(28,20,14,0.6)]`}
                >
                  {copy.heroLineOneAccent}
                </span>
              )}
            </span>{' '}
            <span className="sm:block">
              {heroLineTwoWords.map((word, idx) => (
                <span key={`${word}-${idx}`}>
                  <span
                    data-visible={heroWordsVisible ? 'true' : 'false'}
                    style={{
                      transitionDelay: `${(heroLineOneWords.length + idx) * 80}ms`,
                    }}
                    className="hero-word-reveal"
                  >
                    {word}
                  </span>
                  {idx < heroLineTwoWords.length - 1 || heroTwoHasAccent
                    ? ' '
                    : ''}
                </span>
              ))}
              {copy.heroLineTwoAccent && (
                <span
                  data-visible={heroWordsVisible ? 'true' : 'false'}
                  style={{ transitionDelay: `${scriptDelayMs}ms` }}
                  className={`hero-word-reveal ${accentFontClass} ${
                    isRtl ? 'leading-[1.6]' : 'leading-none'
                  } tracking-normal text-[#FBF8F3] [text-shadow:0_2px_18px_rgba(28,20,14,0.6)]`}
                >
                  {copy.heroLineTwoAccent}
                </span>
              )}
            </span>
          </h1>

          <p
            data-visible={heroWordsVisible ? 'true' : 'false'}
            style={{
              textWrap: 'pretty',
              transitionDelay: `${scriptDelayMs + 120}ms`,
            }}
            className={`hero-word-reveal relative mx-auto mt-7 max-w-[52ch] tracking-normal text-[#FBF8F3]/95 [text-shadow:0_2px_18px_rgba(28,20,14,0.6)] sm:mt-8 ${
              isRtl
                ? 'font-arabic text-[16px] font-medium leading-[1.75] md:text-[18px]'
                : 'font-serif text-[16px] font-medium leading-[1.7] md:text-[18px]'
            }`}
          >
            {copy.heroSubtext}
          </p>

          <div
            data-visible={heroWordsVisible ? 'true' : 'false'}
            style={{ transitionDelay: `${scriptDelayMs + 200}ms` }}
            className="hero-word-reveal relative mt-8 flex w-full justify-center"
          >
            <button
              type="button"
              onClick={() => onNavigate('venues')}
              aria-label={copy.heroCtaAria}
              className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-none border-0 bg-transparent px-2 py-1 not-italic tracking-normal text-[#FBF8F3]/95 [text-shadow:0_2px_18px_rgba(28,20,14,0.6)] transition-colors duration-300 hover:text-[#FBF8F3] focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#FBF8F3] ${
                isRtl
                  ? 'font-arabic text-[17px] font-medium leading-[1.75]'
                  : 'font-serif text-[17px] font-medium leading-[1.5]'
              }`}
            >
              {copy.heroCta}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            document.getElementById('home-three-kinds')?.scrollIntoView({
              behavior: prefersReducedMotion() ? 'auto' : 'smooth',
              block: 'start',
            });
          }}
          aria-label={copy.heroScrollCueAria}
          aria-hidden={scrollCueHidden}
          tabIndex={scrollCueHidden ? -1 : undefined}
          className={`group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-3 border-0 bg-transparent px-3 py-1 transition-opacity duration-500 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#FBF8F3] ${
            scrollCueHidden
              ? 'pointer-events-none opacity-0'
              : 'opacity-100'
          }`}
        >
          <span
            aria-hidden="true"
            className="relative block h-[48px] w-px overflow-hidden bg-[#FBF8F3]/35"
          >
            <span className="hero-scroll-line-runner block h-[14px] w-full bg-[#FBF8F3]/90" />
          </span>
        </button>
      </section>

      {/* 2. THREE KINDS OF GATHERING (#F1EADF) */}
      <section
        id="home-three-kinds"
        className="scroll-mt-[68px] bg-[#F1EADF] py-[120px]"
      >
        <div className="mx-auto w-full max-w-7xl px-6 text-center sm:px-8 md:px-14">
          <Reveal variant="text">
            <p
              className={
                isRtl
                  ? 'font-arabic text-[15px] font-semibold leading-[1.7] tracking-normal text-[#2B211B]/80'
                  : 'font-serif text-[13px] font-semibold leading-[1.6] tracking-[0.18em] uppercase text-[#2B211B]/80'
              }
            >
              {copy.threeKindsEyebrow}
            </p>
          </Reveal>

          <div className="mt-[64px] grid grid-cols-1 gap-[48px] text-center md:grid-cols-3">
            {copy.threeKinds.map((kind, idx) => {
              const story = PORTFOLIO_STORIES.find(
                (item) => item.id === threeKindsStoryIds[kind.category]
              );
              const storyAlt =
                (story
                  ? portfolioCopy.stories[story.id]?.leadAlt ?? story.leadAlt
                  : undefined) ?? kind.alt;

              return (
                <div
                  key={kind.category}
                  className="flex flex-col items-center text-center"
                >
                  {story && (
                    <Reveal
                      variant="image"
                      delay={idx * 0.1}
                      className="mx-auto mb-8 aspect-[4/5] w-full max-w-[320px] shrink-0 bg-[#E6DDD0]"
                    >
                      <EditorialImage
                        src={story.leadImage}
                        alt={storyAlt}
                        className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
                      />
                    </Reveal>
                  )}

                  <Reveal
                    variant="stagger"
                    delay={idx * 0.1}
                    staggerMs={100}
                    className="flex flex-col items-center text-center"
                  >
                    <h2
                      className={
                        isRtl
                          ? 'font-arabic text-[24px] font-normal leading-[1.5] tracking-normal text-[#2B211B]'
                          : 'font-serif text-[28px] font-normal leading-[1.25] tracking-normal text-[#2B211B]'
                      }
                    >
                      {kind.title}
                    </h2>
                    <p
                      className={
                        isRtl
                          ? 'mx-auto mt-[20px] max-w-[260px] font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                          : 'mx-auto mt-[20px] max-w-[260px] font-serif text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                      }
                      style={{ textWrap: 'pretty' }}
                    >
                      {kind.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        if (onOpenWorkCategory) {
                          onOpenWorkCategory(kind.category);
                        } else {
                          onNavigate('portfolio');
                        }
                      }}
                      aria-label={copy.seeOurWorkAria(kind.title)}
                      className={`mt-[20px] inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-none border-0 bg-transparent px-0 py-1 not-italic font-semibold tracking-normal text-[#2B211B] transition-colors duration-300 hover:text-[#2B211B]/75 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B] ${
                        isRtl
                          ? 'font-arabic text-[17px] leading-[1.75]'
                          : 'font-serif text-[17px] leading-[1.5]'
                      }`}
                    >
                      {copy.seeOurWork}
                    </button>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL PHILOSOPHY SPREAD (#FBF8F3) */}
      <section
        id="home-philosophy"
        className="scroll-mt-[68px] bg-[#FBF8F3] py-[96px] md:py-[144px]"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 md:px-14 lg:grid-cols-12 lg:gap-16">
          <Reveal
            variant="image"
            delay={0}
            className="aspect-[4/5] w-full shrink-0 lg:col-span-6"
          >
            <EditorialImage
              src={DAMAS_IMAGERY.philosophyEditorial}
              alt={copy.philosophyImageAlt}
              className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
            />
          </Reveal>

          <Reveal
            variant="stagger"
            className="flex flex-col justify-center space-y-[20px] text-start lg:col-span-6"
          >
            <p
              className={
                isRtl
                  ? 'font-arabic text-[15px] font-semibold leading-[1.7] tracking-normal text-[#2B211B]/80'
                  : 'font-serif text-[13px] font-semibold leading-[1.6] tracking-[0.18em] uppercase text-[#2B211B]/80'
              }
            >
              {copy.philosophyEyebrow}
            </p>

            <h2
              className={
                isRtl
                  ? 'font-arabic text-[clamp(1.6rem,2.4vw,2.15rem)] font-normal leading-[1.48] tracking-normal text-[#2B211B]'
                  : 'font-serif text-[clamp(1.85rem,2.8vw,2.5rem)] font-normal leading-[1.18] tracking-normal text-[#2B211B]'
              }
              style={{ textWrap: 'balance' }}
            >
              {copy.philosophyTitleBefore}
              <span
                className={
                  isRtl
                    ? 'font-arabic-accent text-[#2B211B]'
                    : 'font-normal italic text-[#2B211B]'
                }
              >
                {copy.philosophyTitleAccent}
              </span>
            </h2>

            <p
              className={
                isRtl
                  ? 'max-w-[52ch] font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                  : 'max-w-[52ch] font-serif text-[16px] font-medium leading-[1.7] tracking-normal text-[#2B211B]/90 md:text-[18px]'
              }
              style={{ textWrap: 'pretty' }}
            >
              {copy.philosophyBody}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. INFINITE-LOOP VENUES SLIDER: SELECTED PLACES (#F1EADF sand, full-bleed trailing edge) */}
      <section className="overflow-hidden bg-[#F1EADF] py-[96px]">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
          <Reveal variant="stagger" className="max-w-2xl space-y-[20px] text-start">
            <p
              className={
                isRtl
                  ? 'font-arabic text-[15px] font-semibold leading-[1.7] tracking-normal text-[#2B211B]/80'
                  : 'font-serif text-[13px] font-semibold leading-[1.6] tracking-[0.18em] uppercase text-[#2B211B]/80'
              }
            >
              {copy.courtyardsEyebrow}
            </p>
            <h2
              className={
                isRtl
                  ? 'font-arabic text-[clamp(1.6rem,2.4vw,2.15rem)] font-normal leading-[1.48] tracking-normal text-[#2B211B]'
                  : 'font-serif text-[clamp(1.85rem,2.8vw,2.5rem)] font-normal leading-[1.18] tracking-normal text-[#2B211B]'
              }
              style={{ textWrap: 'balance' }}
            >
              {copy.courtyardsTitleBefore}
              <span
                className={
                  isRtl
                    ? 'font-arabic-accent text-[#2B211B]'
                    : 'font-normal italic text-[#2B211B]'
                }
              >
                {copy.courtyardsTitleAccent}
              </span>
            </h2>
          </Reveal>
        </div>

        <div
          ref={placesSliderRef}
          className="mt-[64px] w-full ps-6 sm:ps-8 md:ps-[max(3.5rem,calc((100vw-80rem)/2+3.5rem))]"
        >
          <Swiper
            key={lang}
            dir={isRtl ? 'rtl' : 'ltr'}
            modules={[Autoplay]}
            loop={true}
            centeredSlides={true}
            slidesPerView="auto"
            spaceBetween={32}
            grabCursor={true}
            speed={450}
            autoplay={
              reduceMotion
                ? false
                : {
                    delay: 1400,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            className="places-swiper w-full"
          >
            {VENUES_LIST.map((venue, idx) => {
              const localized = venuesCopy.venues[venue.name];
              const staggerDelay = idx < 4 ? idx * 0.1 : 0;
              return (
                <SwiperSlide
                  key={venue.id}
                  className="h-auto w-[72vw] md:w-auto"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate('venues')}
                    aria-label={copy.houseCardAria(
                      localized.name,
                      localized.capacity
                    )}
                    className="group flex w-full cursor-pointer flex-col items-stretch justify-start border-0 bg-transparent p-0 text-start focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B] md:w-auto md:items-start"
                  >
                    <Reveal
                      variant="image"
                      delay={staggerDelay}
                      immediate={placesRevealed}
                      controlled={true}
                      className="aspect-[4/5] w-full shrink-0 md:h-[min(72vh,640px)] md:w-auto"
                    >
                      <EditorialImage
                        src={venue.image}
                        alt={localized.alt}
                        hoverZoom={false}
                        className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
                      />
                    </Reveal>
                    <div className="places-slide-caption mt-[16px] text-start">
                      <Reveal
                        variant="text"
                        delay={staggerDelay}
                        immediate={placesRevealed}
                        controlled={true}
                      >
                        <p
                          className={
                            isRtl
                              ? 'font-arabic text-[15px] font-semibold leading-[1.68] tracking-normal text-[#2B211B]/80'
                              : 'font-serif text-[13px] font-semibold leading-[1.6] tracking-[0.18em] uppercase text-[#2B211B]/80'
                          }
                        >
                          {localized.capacity}
                        </p>
                        <h3
                          className={
                            isRtl
                              ? 'mt-[6px] font-arabic text-[21px] font-normal leading-[1.48] tracking-normal text-[#2B211B] transition-colors duration-300 group-hover:text-[#2B211B]/70'
                              : 'mt-[6px] font-serif text-[22px] font-normal leading-[1.3] tracking-normal text-[#2B211B] transition-colors duration-300 group-hover:text-[#2B211B]/70'
                          }
                        >
                          {localized.name}
                        </h3>
                      </Reveal>
                    </div>
                  </button>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </section>

      {/* 5. CANDLELIT QUOTE & MERGED CLOSING CTA BANNER (#4A3B30) */}
      <section className="relative overflow-hidden bg-[#4A3B30] py-[96px] text-[#FBF8F3] md:py-[144px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.22]"
        >
          <EditorialImage
            src={DAMAS_IMAGERY.cinematicBanner}
            alt={copy.quoteAlt}
            hoverZoom={false}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="hero-film-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-soft-light"
          />
        </div>

        <Reveal
          variant="stagger"
          className="relative z-10 mx-auto w-full max-w-7xl px-6 text-center sm:px-8 md:px-14"
        >
          <blockquote
            className={
              isRtl
                ? 'mx-auto max-w-[44ch] font-arabic text-[clamp(1.32rem,2.3vw,1.9rem)] font-normal leading-[1.75] tracking-normal text-[#FBF8F3]'
                : 'mx-auto max-w-[44ch] font-serif text-[clamp(1.5rem,2.6vw,2.25rem)] font-normal italic leading-[1.58] tracking-normal text-[#FBF8F3]'
            }
            style={{ textWrap: 'balance' }}
          >
            {copy.quoteText}
          </blockquote>

          <div className="mt-8 flex justify-center overflow-visible py-[6px]">
            <p
              className={`${brandSignatureClass} visible tracking-normal text-[#FBF8F3] opacity-100`}
            >
              {BRAND_MARK[lang]}
            </p>
          </div>

          <div className="mt-8 flex justify-center">
            <EditorialButton
              tone="ivory"
              className="!text-[#FBF8F3]/95 hover:!text-[#FBF8F3]"
              onClick={() => onNavigate('atelier')}
              aria-label={copy.closingCtaAria}
            >
              {copy.closingCta}
            </EditorialButton>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
