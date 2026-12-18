import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { PageId } from '../data/types';
import { buildPath, shouldHandleClientNav } from '../lib/routing';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

interface NavItem {
  id: PageId;
  label: string;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { lang, dir, isRtl, t, toggleLang } = useLanguage();
  const labels = t.nav;

  const destinations: NavItem[] = [
    { id: 'venues', label: labels.venues },
    { id: 'portfolio', label: labels.portfolio },
    { id: 'services', label: labels.services },
    { id: 'studio', label: labels.studio },
  ];

  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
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
          if (
            menuRef.current &&
            document.activeElement &&
            menuRef.current.contains(document.activeElement)
          ) {
            toggleRef.current?.focus({ preventScroll: true });
          }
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
          if (
            !active ||
            active === first ||
            !headerRef.current.contains(active)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            !active ||
            active === last ||
            !headerRef.current.contains(active)
          ) {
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
    ? 'focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#DFC496]'
    : 'focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A]';

  const homeHref = buildPath('home', lang);
  const briefHref = buildPath('atelier', lang);

  return (
    <header
      ref={headerRef}
      dir={dir}
      className={`fixed inset-x-0 top-0 z-50 w-full transition-[background-color,color] duration-300 ease-out motion-reduce:transition-none ${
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

      <div className="relative z-10 mx-auto w-full max-w-7xl overflow-visible px-6 sm:px-8 md:px-14">
        <div className="relative flex min-h-[68px] items-center justify-between gap-2 overflow-visible md:grid md:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center justify-start gap-3 sm:gap-4">
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="editorial-nav-links"
              aria-label={menuOpen ? labels.closeMenuAria : labels.openMenuAria}
              className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center whitespace-nowrap bg-transparent transition-colors duration-500 motion-reduce:transition-none ${
                menuOpen ? '-ms-3 w-[44px] justify-center p-0' : '-ms-1 justify-start px-1 py-0'
              } ${focusOutlineClass} ${
                isRtl
                  ? 'font-arabic text-[15.5px] leading-[1.7] font-medium tracking-normal md:text-[16px]'
                  : 'font-serif text-[16px] leading-[1.5] font-medium tracking-normal'
              } ${
                isTransparentOverHero
                  ? 'text-[#FBF8F3]/95 hover:text-[#DFC496] [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]'
                  : 'text-[#2B211B] hover:text-[#8A6A3A]'
              }`}
            >
              {menuOpen ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  className="block h-[18px] w-[18px]"
                >
                  <line
                    x1="3.5"
                    y1="3.5"
                    x2="16.5"
                    y2="16.5"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <line
                    x1="16.5"
                    y1="3.5"
                    x2="3.5"
                    y2="16.5"
                    stroke="currentColor"
                    strokeWidth="1.25"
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
              className={`hidden md:inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-none border-0 bg-transparent px-1.5 py-0 not-italic transition-colors duration-500 motion-reduce:transition-none ${focusOutlineClass} ${
                isRtl
                  ? 'font-serif text-[16px] leading-[1.5] font-medium tracking-normal'
                  : 'font-arabic text-[16px] leading-[1.6] font-medium tracking-normal'
              } ${
                isTransparentOverHero
                  ? 'text-[#FBF8F3]/95 hover:text-[#DFC496] [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]'
                  : 'text-[#2B211B]/85 hover:text-[#8A6A3A]'
              }`}
            >
              {labels.langToggle}
            </button>
          </div>

          <div className="absolute left-1/2 flex -translate-x-1/2 items-center justify-center overflow-visible py-[6px] md:static md:translate-x-0">
            <a
              href={homeHref}
              onClick={(e) => {
                if (shouldHandleClientNav(e)) {
                  e.preventDefault();
                  handleNav('home');
                }
              }}
              aria-label={labels.homeAria}
              aria-current={currentPage === 'home' ? 'page' : undefined}
              className={`${
                isRtl
                  ? 'font-arabic-logo overflow-visible py-[6px] text-[22px] leading-[1.6] font-normal md:text-[26px]'
                  : 'font-script py-0.5 text-[28px] leading-none font-normal md:text-[36px]'
              } visible inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center whitespace-nowrap bg-transparent tracking-normal text-current no-underline opacity-100 transition-opacity duration-500 hover:opacity-80 ${
                isTransparentOverHero
                  ? '[text-shadow:0_1px_10px_rgba(30,22,15,0.4)]'
                  : ''
              } ${focusOutlineClass}`}
            >
              {t.brandMark}
            </a>
          </div>

          <div className="flex items-center justify-end">
            <a
              href={briefHref}
              onClick={(e) => {
                if (shouldHandleClientNav(e)) {
                  e.preventDefault();
                  handleNav('atelier');
                }
              }}
              aria-label={labels.startBriefAria}
              aria-current={currentPage === 'atelier' ? 'page' : undefined}
              className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-end whitespace-nowrap rounded-none border-0 bg-transparent p-0 not-italic no-underline tracking-normal transition-colors duration-500 motion-reduce:transition-none ${focusOutlineClass} ${
                isRtl
                  ? 'font-arabic text-[15.5px] leading-[1.7] md:text-[17px]'
                  : 'font-serif text-[15px] leading-[1.5] sm:text-[16px] md:text-[17px]'
              } ${
                isTransparentOverHero
                  ? 'font-medium text-[#FBF8F3]/95 hover:text-[#DFC496] [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]'
                  : currentPage === 'atelier'
                    ? 'font-semibold text-[#8A6A3A]'
                    : 'font-semibold text-[#2B211B] hover:text-[#8A6A3A]'
              }`}
            >
              {labels.atelierMobile ? (
                <>
                  <span className="sm:hidden">{labels.atelierMobile}</span>
                  <span className="hidden sm:inline">{labels.atelier}</span>
                </>
              ) : (
                labels.atelier
              )}
            </a>
          </div>
        </div>
      </div>

      <div
        ref={menuRef}
        id="editorial-nav-links"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`relative z-10 grid w-full bg-[#F1EADF] transition-[grid-template-rows] duration-[350ms] ease-out motion-reduce:transition-none ${
          menuOpen ? 'grid-rows-[1fr] border-t border-[#2B211B]/10' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label={labels.navPrimaryAria}
            className={`mx-auto flex w-full max-w-7xl flex-col items-stretch justify-center gap-1.5 px-6 py-5 transition-opacity duration-[350ms] ease-out motion-reduce:transition-none sm:px-8 md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-x-9 md:gap-y-2 md:px-14 md:py-5 ${
              menuOpen
                ? 'opacity-100 delay-[60ms]'
                : 'pointer-events-none opacity-0 delay-0'
            }`}
          >
            {destinations.map((item, idx) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={buildPath(item.id, lang)}
                  tabIndex={menuOpen ? 0 : -1}
                  style={{
                    transitionDelay: menuOpen ? `${80 + idx * 55}ms` : '0ms',
                  }}
                  onClick={(e) => {
                    if (shouldHandleClientNav(e)) {
                      e.preventDefault();
                      handleNav(item.id);
                    }
                  }}
                  aria-label={labels.navDestinationAria(item.label)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex min-h-[44px] w-full cursor-pointer items-center justify-center whitespace-nowrap bg-transparent px-2 text-center not-italic no-underline transition-[color,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] md:min-h-[36px] md:w-auto ${
                    menuOpen
                      ? 'translate-y-0 opacity-100'
                      : '-translate-y-1.5 opacity-0'
                  } ${
                    isRtl
                      ? 'font-arabic text-[16px] leading-[1.7] tracking-normal md:text-[17px]'
                      : 'font-serif text-[16px] leading-[1.45] tracking-[0.04em] md:text-[17px]'
                  } ${
                    isActive
                      ? 'font-semibold text-[#8A6A3A]'
                      : 'font-medium text-[#2B211B]/85 hover:text-[#8A6A3A]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
            <button
              type="button"
              onClick={toggleLang}
              lang={isRtl ? 'en' : 'ar'}
              dir={isRtl ? 'ltr' : 'rtl'}
              tabIndex={menuOpen ? 0 : -1}
              style={{
                transitionDelay: menuOpen
                  ? `${80 + destinations.length * 55}ms`
                  : '0ms',
              }}
              aria-label={labels.langToggleAria}
              className={`mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center whitespace-nowrap border-0 border-t border-[#2B211B]/10 bg-transparent pt-3 text-center not-italic text-[#2B211B]/80 transition-[color,opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#8A6A3A] motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] md:hidden ${
                menuOpen
                  ? 'translate-y-0 opacity-100'
                  : '-translate-y-1.5 opacity-0'
              } ${
                isRtl
                  ? 'font-serif text-[16px] leading-[1.5]'
                  : 'font-arabic text-[16px] leading-[1.65]'
              }`}
            >
              {labels.langToggle}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
