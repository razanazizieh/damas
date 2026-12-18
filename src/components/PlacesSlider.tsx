import { useCallback, useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import type { Swiper as SwiperType } from 'swiper';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { useLanguage } from '../context/LanguageContext';
import { PLACES } from '../data/places';
import type { PageId } from '../data/types';
import { buildPath, shouldHandleClientNav } from '../lib/routing';
import { getEyebrowClass, getSectionHeadingClass } from '../lib/typography';
import { EditorialButton } from './EditorialButton';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface PlacesSliderProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

const DRIFT_PX_PER_SEC = 28;
const SLIDE_SPACE_BETWEEN_PX = 32;

const MIN_LOOP_SLIDES = 18;
const SLIDE_REPEAT_COUNT = Math.max(
  2,
  Math.ceil(MIN_LOOP_SLIDES / PLACES.length)
);
const SLIDE_ITEMS = Array.from({ length: SLIDE_REPEAT_COUNT }, (_, copyIndex) =>
  PLACES.map((venue, placeIndex) => ({
    venue,
    placeIndex,
    isClone: copyIndex > 0,
    slideKey: `${venue.id}-${copyIndex}`,
  }))
).flat();

function computeSlideWidth(swiper: SwiperType): number {
  const firstSlide = swiper.slides?.[0] as HTMLElement | undefined;
  const measured = firstSlide ? firstSlide.getBoundingClientRect().width : 0;
  if (measured > 0) return measured;
  const gridWidth = swiper.slidesSizesGrid?.[0] ?? 0;
  return gridWidth > 0 ? gridWidth : 360;
}

function updateDriftSpeed(swiper: SwiperType): number {
  const slideWidth = computeSlideWidth(swiper);
  const spaceBetween =
    typeof swiper.params.spaceBetween === 'number'
      ? swiper.params.spaceBetween
      : SLIDE_SPACE_BETWEEN_PX;
  const speed = Math.max(
    1000,
    Math.round(((slideWidth + spaceBetween) / DRIFT_PX_PER_SEC) * 1000)
  );
  swiper.params.speed = speed;
  return speed;
}

export function PlacesSlider({ onNavigate }: PlacesSliderProps) {
  const { lang, dir, isRtl, t } = useLanguage();
  const copy = t.home;
  const reduceMotion = Boolean(useReducedMotion());

  const swiperRef = useRef<SwiperType | null>(null);
  const isCarouselHoveredRef = useRef(false);
  const isCarouselFocusedRef = useRef(false);
  const resumeRafRef = useRef<number | null>(null);
  const placesHref = buildPath('venues', lang);

  const freezeSwiper = useCallback((swiper: SwiperType) => {
    if (swiper.autoplay?.running) {
      swiper.autoplay.stop();
    }
    if (swiper.animating && swiper.wrapperEl) {
      const currentTranslate = swiper.getTranslate();
      swiper.setTransition(0);
      swiper.setTranslate(currentTranslate);
      swiper.wrapperEl.dispatchEvent(
        new window.CustomEvent('transitionend', {
          bubbles: true,
          cancelable: true,
          detail: { bySwiperTouchMove: true },
        })
      );
    }
  }, []);

  const resumeDrift = useCallback((swiper: SwiperType) => {
    if (swiper.destroyed || !swiper.autoplay) return;
    const fullSpeed = updateDriftSpeed(swiper);
    const currentTranslate = swiper.getTranslate();
    const currentProgress = swiper.rtlTranslate
      ? currentTranslate
      : -currentTranslate;

    const nextSnapIndex = swiper.snapGrid.findIndex(
      (snap) => snap > currentProgress + 2
    );

    if (nextSnapIndex !== -1) {
      const remainingPx = swiper.snapGrid[nextSnapIndex] - currentProgress;
      const partialSpeed = Math.max(
        16,
        Math.round((remainingPx / DRIFT_PX_PER_SEC) * 1000)
      );
      swiper.autoplay.running = true;
      swiper.autoplay.paused = false;
      swiper.slideTo(nextSnapIndex, partialSpeed, true, true);
      swiper.params.speed = fullSpeed;
      return;
    }

    if (!swiper.autoplay.running) {
      swiper.autoplay.start();
    } else if (swiper.autoplay.paused) {
      swiper.autoplay.resume();
    }
  }, []);

  const syncCarouselAutoplay = useCallback(() => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed || !swiper.autoplay) return;

    updateDriftSpeed(swiper);

    if (
      reduceMotion ||
      isCarouselHoveredRef.current ||
      isCarouselFocusedRef.current
    ) {
      freezeSwiper(swiper);
      return;
    }

    resumeDrift(swiper);
  }, [freezeSwiper, reduceMotion, resumeDrift]);

  const scheduleResumeCheck = useCallback(
    (swiper: SwiperType) => {
      if (resumeRafRef.current !== null) {
        window.cancelAnimationFrame(resumeRafRef.current);
      }
      resumeRafRef.current = window.requestAnimationFrame(() => {
        resumeRafRef.current = null;
        if (
          swiper.destroyed ||
          reduceMotion ||
          isCarouselHoveredRef.current ||
          isCarouselFocusedRef.current ||
          swiper.animating
        ) {
          return;
        }
        if (!swiper.autoplay?.running || swiper.autoplay.paused) {
          resumeDrift(swiper);
        }
      });
    },
    [reduceMotion, resumeDrift]
  );

  useEffect(() => {
    syncCarouselAutoplay();
  }, [syncCarouselAutoplay]);

  useEffect(() => {
    const handleResize = () => {
      const swiper = swiperRef.current;
      if (!swiper || swiper.destroyed) return;
      updateDriftSpeed(swiper);
      if (
        !reduceMotion &&
        !isCarouselHoveredRef.current &&
        !isCarouselFocusedRef.current
      ) {
        freezeSwiper(swiper);
        resumeDrift(swiper);
      }
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      if (resumeRafRef.current !== null) {
        window.cancelAnimationFrame(resumeRafRef.current);
      }
    };
  }, [freezeSwiper, reduceMotion, resumeDrift]);

  return (
    <section className="overflow-hidden bg-[#F1EADF] py-[84px] sm:py-[96px]">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
        <div className="max-w-2xl space-y-[20px] text-start">
          <Reveal delay={0}>
            <p className={getEyebrowClass(isRtl)}>{copy.courtyardsEyebrow}</p>
          </Reveal>
          <Reveal delay={90}>
            <h2 className={getSectionHeadingClass(isRtl)}>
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
      </div>

      <Reveal variant="fade" delay={140}>
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={copy.carouselAriaLabel}
          onPointerEnter={(e) => {
            if (e.pointerType !== 'mouse') return;
            isCarouselHoveredRef.current = true;
            syncCarouselAutoplay();
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== 'mouse') return;
            isCarouselHoveredRef.current = false;
            window.requestAnimationFrame(() => {
              syncCarouselAutoplay();
            });
          }}
          onFocusCapture={() => {
            isCarouselFocusedRef.current = true;
            syncCarouselAutoplay();
          }}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              isCarouselFocusedRef.current = false;
              syncCarouselAutoplay();
            }
          }}
          className="mt-[48px] w-full ps-6 sm:mt-[56px] sm:ps-8 md:mt-[64px] md:ps-[max(3.5rem,calc((100vw-80rem)/2+3.5rem))]"
        >
          <Swiper
            key={lang}
            dir={dir}
            modules={[Autoplay]}
            loop={true}
            slidesPerView="auto"
            spaceBetween={SLIDE_SPACE_BETWEEN_PX}
            grabCursor={true}
            observer={true}
            observeParents={true}
            speed={15000}
            autoplay={
              reduceMotion
                ? false
                : {
                    delay: 0,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false,
                  }
            }
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              updateDriftSpeed(swiper);
              syncCarouselAutoplay();
            }}
            onResize={(swiper) => {
              updateDriftSpeed(swiper);
            }}
            onTouchEnd={(swiper) => {
              scheduleResumeCheck(swiper);
            }}
            onTransitionEnd={(swiper) => {
              scheduleResumeCheck(swiper);
            }}
            className="places-swiper w-full"
          >
            {SLIDE_ITEMS.map(({ venue, placeIndex, isClone, slideKey }) => {
              const localized = venue.copy[lang];
              const cardContent = (
                <div className="editorial-hover-frame relative block aspect-[4/5] w-full shrink-0 overflow-hidden md:h-[min(72vh,640px)] md:w-[calc(min(72vh,640px)*0.8)]">
                  <EditorialImage
                    src={venue.image}
                    alt={isClone ? '' : localized.name}
                    width={960}
                    height={1200}
                    hoverZoom={true}
                    className="absolute inset-0 block h-full w-full object-cover object-center opacity-100"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-28 bg-gradient-to-t from-[rgba(26,19,14,0.72)] via-[rgba(26,19,14,0.3)] to-transparent transition-opacity duration-500 md:block md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 hidden px-5 pb-4 pt-6 text-start transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:block md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100"
                  >
                    <p
                      className={
                        isRtl
                          ? 'font-arabic text-[18px] leading-[1.4] text-[#FBF8F3]'
                          : 'font-serif text-[20px] font-normal leading-[1.2] text-[#FBF8F3]'
                      }
                    >
                      {localized.name}
                    </p>
                    <p
                      className={
                        isRtl
                          ? 'mt-0.5 font-arabic text-[13.5px] leading-[1.5] text-[#DFC496]'
                          : 'mt-0.5 font-serif text-[12px] tracking-[0.14em] uppercase text-[#DFC496]'
                      }
                    >
                      {localized.capacity}
                    </p>
                  </div>
                </div>
              );

              return (
                <SwiperSlide
                  key={slideKey}
                  aria-hidden={isClone || undefined}
                  role={isClone ? undefined : 'group'}
                  aria-roledescription={isClone ? undefined : 'slide'}
                  aria-label={
                    isClone
                      ? undefined
                      : copy.carouselSlideAria(placeIndex + 1, PLACES.length)
                  }
                  className="h-auto w-[74vw] sm:w-[54vw] md:w-auto"
                >
                  {isClone ? (
                    <div
                      onClick={() => onNavigate('venues')}
                      className="group block w-full cursor-pointer rounded-none border-0 bg-transparent p-0 text-start md:w-auto"
                    >
                      {cardContent}
                    </div>
                  ) : (
                    <a
                      href={placesHref}
                      onClick={(e) => {
                        if (shouldHandleClientNav(e)) {
                          e.preventDefault();
                          onNavigate('venues');
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === ' ') {
                          e.preventDefault();
                          onNavigate('venues');
                        }
                      }}
                      aria-label={copy.houseCardAria(
                        localized.name,
                        localized.atmosphere
                      )}
                      className="group block w-full cursor-pointer rounded-none border-0 bg-transparent p-0 text-start no-underline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] md:w-auto"
                    >
                      {cardContent}
                    </a>
                  )}
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </Reveal>

      <div className="mx-auto mt-[40px] flex w-full max-w-7xl items-center justify-start px-6 text-start sm:px-8 md:px-14">
        <Reveal delay={180}>
          <EditorialButton
            href={placesHref}
            onNavigate={() => onNavigate('venues')}
            aria-label={copy.seeAllPlacesAria}
            className="py-1"
          >
            {copy.seeAllPlaces}
          </EditorialButton>
        </Reveal>
      </div>
    </section>
  );
}
