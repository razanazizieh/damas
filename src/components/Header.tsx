import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { PageId } from '../data/damasData';
import { BRAND_MARK, NAV_LABELS } from '../data/translations';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

interface NavItem {
  id: PageId;
  label: string;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const { lang, isRtl, toggleLang } = useLanguage();
  const labels = NAV_LABELS[lang];

  const DESTINATIONS: NavItem[] = [
    { id: 'venues', label: labels.venues },
    { id: 'portfolio', label: labels.portfolio },
    { id: 'services', label: labels.services },
    { id: 'studio', label: labels.studio },
  ];

  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const openScrollYRef = useRef<number>(0);
  const lastScrollYRef = useRef<number>(0);
  const navTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPage]);

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 60);

      if (menuOpen) {
        const isScrollingDown = y > lastScrollYRef.current;
        if (isScrollingDown && y - openScrollYRef.current > 80) {
          setMenuOpen(false);
        }
      }

      lastScrollYRef.current = y;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    openScrollYRef.current = window.scrollY;
    lastScrollYRef.current = window.scrollY;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (e.key === 'Tab' && headerRef.current) {
        const focusable = Array.from(
          headerRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.getAttribute('tabindex') !== '-1');

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !headerRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (!active || active === last || !headerRef.current.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleNav = (page: PageId) => {
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }

    if (!menuOpen) {
      onNavigate(page);
      return;
    }

    setMenuOpen(false);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      onNavigate(page);
      return;
    }

    navTimerRef.current = window.setTimeout(() => {
      navTimerRef.current = null;
      onNavigate(page);
    }, 240);
  };

  const isOverHero = currentPage === 'home' || currentPage === 'not-found';
  const isTransparentOverHero = isOverHero && !isScrolled && !menuOpen;

  const focusOutlineClass = isTransparentOverHero
    ? 'focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#FAF7F2]'
    : 'focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B]';

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 w-full transition-colors duration-300 ease-out motion-reduce:transition-none ${
        isTransparentOverHero
          ? 'bg-transparent text-[#FAF7F2]'
          : 'bg-[#FBF8F3] text-[#2B211B]'
      }`}
    >
      {isTransparentOverHero && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[120px] bg-gradient-to-b from-[rgba(30,22,15,0.35)] to-transparent"
        />
      )}

      {/* Top bar (overflow-visible so tall Gulzar Arabic letterforms are never clipped) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl overflow-visible px-6 sm:px-8 md:px-14">
        <div className="relative flex min-h-[68px] items-center justify-between gap-2 overflow-visible md:grid md:grid-cols-[1fr_auto_1fr]">
          {/* Start slot: Menu / القائمة morphing into 1px 20px X + Language toggle */}
          <div className="flex items-center justify-start gap-4 sm:gap-6">
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="editorial-nav-links"
              aria-label={menuOpen ? labels.closeMenuAria : labels.openMenuAria}
              className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-start whitespace-nowrap bg-transparent p-0 transition-colors duration-500 motion-reduce:transition-none ${focusOutlineClass} ${
                isRtl
                  ? 'font-arabic text-[16px] leading-[1.7] font-medium tracking-normal'
                  : 'font-serif text-[16px] leading-[1.5] font-medium tracking-normal'
              } ${
                isTransparentOverHero
                  ? 'text-[#FBF8F3]/95 [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]'
                  : 'text-[#2B211B] hover:text-[#2B211B]/75'
              }`}
            >
              {menuOpen ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  className="block h-5 w-5"
                >
                  <line
                    x1="3"
                    y1="3"
                    x2="17"
                    y2="17"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <line
                    x1="17"
                    y1="3"
                    x2="3"
                    y2="17"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </svg>
              ) : (
                labels.menu
              )}
            </button>

            <button
              type="button"
              onClick={toggleLang}
              lang={isRtl ? 'en' : 'ar'}
              dir={isRtl ? 'ltr' : 'rtl'}
              aria-label={labels.langToggleAria}
              className={`inline-flex min-h-[44px] min-w-[32px] cursor-pointer items-center justify-center whitespace-nowrap rounded-none border-0 bg-transparent p-0 not-italic transition-colors duration-500 motion-reduce:transition-none ${focusOutlineClass} ${
                isRtl
                  ? 'font-serif text-[16px] leading-[1.5] font-medium tracking-normal'
                  : 'font-arabic text-[16px] leading-[1.6] font-medium tracking-normal'
              } ${
                isTransparentOverHero
                  ? 'text-[#FBF8F3]/95 hover:text-[#FBF8F3] [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]'
                  : 'text-[#2B211B]/85 hover:text-[#2B211B]'
              }`}
            >
              {labels.langToggle}
            </button>
          </div>

          {/* Center slot: Dāmas / داماس logo strictly dead-center on mobile and centered column on md+ */}
          <div className="absolute left-1/2 flex -translate-x-1/2 items-center justify-center overflow-visible py-[6px] md:static md:translate-x-0">
            <button
              type="button"
              onClick={() => handleNav('home')}
              aria-label={labels.homeAria}
              aria-current={currentPage === 'home' ? 'page' : undefined}
              className={`${
                isRtl
                  ? 'font-arabic-logo overflow-visible py-[6px] text-[24px] leading-[1.6] font-normal md:text-[28px]'
                  : 'font-script py-0.5 text-[30px] leading-none font-normal md:text-[36px]'
              } visible inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap bg-transparent tracking-normal text-current opacity-100 transition-opacity duration-500 hover:opacity-80 ${
                isTransparentOverHero
                  ? '[text-shadow:0_1px_10px_rgba(30,22,15,0.4)]'
                  : ''
              } ${focusOutlineClass}`}
            >
              {BRAND_MARK[lang]}
            </button>
          </div>

          {/* End slot: Plan a Gathering */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => handleNav('atelier')}
              aria-label={labels.startBriefAria}
              aria-current={currentPage === 'atelier' ? 'page' : undefined}
              className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-end whitespace-nowrap rounded-none border-0 bg-transparent p-0 not-italic tracking-normal transition-colors duration-500 motion-reduce:transition-none ${focusOutlineClass} ${
                isRtl
                  ? 'font-arabic text-[17px] leading-[1.7]'
                  : 'font-serif text-[17px] leading-[1.5]'
              } ${
                isTransparentOverHero
                  ? 'font-medium text-[#FBF8F3]/95 [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]'
                  : 'font-semibold text-[#2B211B] hover:text-[#2B211B]/75'
              }`}
            >
              {labels.atelier}
            </button>
          </div>
        </div>
      </div>

      {/* Serene full-width sand (#F1EADF) editorial navigation drawer */}
      <div
        id="editorial-nav-links"
        aria-hidden={!menuOpen}
        className={`relative z-10 grid w-full bg-[#F1EADF] transition-[grid-template-rows] duration-[350ms] ease-out motion-reduce:transition-none ${
          menuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label={labels.navPrimaryAria}
            className={`mx-auto flex w-full max-w-7xl flex-col items-stretch justify-center gap-1 px-6 py-[20px] transition-opacity duration-[350ms] ease-out motion-reduce:transition-none sm:px-8 md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-x-[36px] md:gap-y-2 md:px-14 md:py-[20px] ${
              menuOpen
                ? 'opacity-100 delay-[100ms]'
                : 'pointer-events-none opacity-0 delay-0'
            }`}
          >
            {DESTINATIONS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => handleNav(item.id)}
                  aria-label={labels.navDestinationAria(item.label)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] w-full cursor-pointer items-center justify-center whitespace-nowrap bg-transparent px-1 text-center not-italic transition-colors duration-500 motion-reduce:transition-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B] md:min-h-[36px] md:w-auto ${
                    isRtl
                      ? 'font-arabic text-[16px] leading-[1.7] tracking-normal md:text-[17px]'
                      : 'font-serif text-[16px] leading-[1.45] tracking-[0.04em] md:text-[17px]'
                  } ${
                    isActive
                      ? 'font-semibold text-[#2B211B]'
                      : 'font-medium text-[#2B211B]/80 hover:text-[#2B211B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
