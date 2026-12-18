import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from 'motion/react';
import { EntryCurtain } from './components/EntryCurtain';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NotFound } from './components/NotFound';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { PLACES } from './data/places';
import type {
  BriefOrigin,
  EventNature,
  PageId,
  PortfolioCategory,
  PreferredVenueOption,
} from './data/types';
import { usePageMeta } from './hooks/usePageMeta';
import { DURATIONS, LUXURY_EASE } from './lib/motion';
import { buildPath, parseLocation, syncHistoryUrl } from './lib/routing';
import { About } from './pages/About';
import { Brief } from './pages/Brief';
import { Home } from './pages/Home';
import { Places } from './pages/Places';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { WhatWeDo } from './pages/WhatWeDo';
import { Work } from './pages/Work';

function AppContent() {
  const { lang, isRtl, t } = useLanguage();
  const [currentPage, setCurrentPage] = useState<PageId>(
    () => parseLocation().page
  );
  const [atelierNature, setAtelierNature] =
    useState<EventNature>('Brand launch');
  const [atelierContext, setAtelierContext] = useState<string>('');
  const [atelierVenue, setAtelierVenue] =
    useState<PreferredVenueOption>('Not sure yet');
  const [briefOrigin, setBriefOrigin] = useState<BriefOrigin | null>(null);
  const [portfolioCategory, setPortfolioCategory] =
    useState<PortfolioCategory>(() => parseLocation().category);
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [showCurtain, setShowCurtain] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      const seen = window.sessionStorage.getItem('damas_entry_seen') === '1';
      return !reduced && !seen && parseLocation().page === 'home';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (showCurtain) {
      try {
        window.sessionStorage.setItem('damas_entry_seen', '1');
      } catch {
        return;
      }
    }
  }, [showCurtain]);

  usePageMeta({ pageId: currentPage, lang });

  const mainRef = useRef<HTMLElement | null>(null);
  const didMountRouteRef = useRef(false);
  const [routeAnnouncement, setRouteAnnouncement] = useState('');

  useEffect(() => {
    if (!didMountRouteRef.current) {
      didMountRouteRef.current = true;
      return;
    }
    setRouteAnnouncement(t.pageMeta[currentPage].title);
  }, [currentPage, t]);

  useEffect(() => {
    const handlePopState = (e: PopStateEvent) => {
      const parsed = parseLocation();
      const stateOrigin =
        (e.state as { briefOrigin?: BriefOrigin | null } | null)
          ?.briefOrigin ?? null;
      setBriefOrigin(parsed.page === 'atelier' ? stateOrigin : null);
      setCurrentPage(parsed.page);
      setPortfolioCategory(parsed.category);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!pendingSectionId) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [currentPage, pendingSectionId]);

  const handleNavigate = (page: PageId, sectionId?: string) => {
    setBriefOrigin(null);
    const categoryForNav: PortfolioCategory =
      page === 'portfolio' ? 'All' : portfolioCategory;

    if (page === 'portfolio') {
      setPortfolioCategory('All');
    }

    const targetUrl = buildPath(page, lang, {
      category: page === 'portfolio' ? 'All' : undefined,
      sectionId,
    });

    if (page === currentPage) {
      syncHistoryUrl(targetUrl, {
        page,
        sectionId,
        category: categoryForNav,
      });
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      } else {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
      return;
    }

    setPendingSectionId(sectionId ?? null);
    setCurrentPage(page);
    syncHistoryUrl(targetUrl, {
      page,
      sectionId,
      category: categoryForNav,
    });
    if (!sectionId) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  };

  const handleOpenWorkCategory = (category: PortfolioCategory) => {
    setBriefOrigin(null);
    setPortfolioCategory(category);
    setPendingSectionId(null);
    setCurrentPage('portfolio');
    const targetUrl = buildPath('portfolio', lang, { category });
    syncHistoryUrl(targetUrl, { page: 'portfolio', category });
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  const handlePortfolioCategoryChange = (category: PortfolioCategory) => {
    setPortfolioCategory(category);
    const targetUrl = buildPath('portfolio', lang, { category });
    syncHistoryUrl(targetUrl, { page: 'portfolio', category });
  };

  const navigateToAtelier = (origin: BriefOrigin | null) => {
    setBriefOrigin(origin);
    setPendingSectionId(null);
    setCurrentPage('atelier');
    const targetUrl = buildPath('atelier', lang);
    syncHistoryUrl(targetUrl, { page: 'atelier', briefOrigin: origin }, true);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  const handleSelectVenue = (
    venue: Exclude<PreferredVenueOption, 'Not sure yet'>
  ) => {
    setAtelierNature('Brand launch');
    setAtelierContext('');
    setAtelierVenue(venue);
    navigateToAtelier('venues');
  };

  const handleSelectConcept = (
    nature: EventNature,
    conceptTitle: string,
    origin?: BriefOrigin,
    venue?: PreferredVenueOption
  ) => {
    const matchedVenue = venue
      ? PLACES.find((place) => place.name === venue)?.name
      : undefined;
    setAtelierNature(nature);
    setAtelierContext(conceptTitle);
    setAtelierVenue(matchedVenue ?? 'Not sure yet');
    navigateToAtelier(origin ?? null);
  };

  const handleBookFromServices = (
    nature: EventNature,
    serviceTitle: string
  ) => {
    setAtelierNature(nature);
    setAtelierContext(serviceTitle);
    navigateToAtelier(null);
  };

  const briefBackHref =
    briefOrigin === 'venues'
      ? buildPath('venues', lang)
      : briefOrigin === 'portfolio'
        ? buildPath('portfolio', lang, { category: portfolioCategory })
        : undefined;

  const handleBackFromBrief = () => {
    if (briefOrigin === 'venues') {
      handleNavigate('venues');
    } else if (briefOrigin === 'portfolio') {
      handleOpenWorkCategory(portfolioCategory);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FBF8F3] font-serif font-normal tracking-normal text-[var(--ink)]">
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="sr-only"
          >
            {routeAnnouncement}
          </div>

          <EntryCurtain
            active={showCurtain}
            onComplete={() => setShowCurtain(false)}
          />

          <a
            href="#main-content"
            onClick={(e) => {
              e.preventDefault();
              mainRef.current?.focus();
            }}
            className={`sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:start-4 focus-visible:z-[100] focus-visible:border focus-visible:border-[#2B211B] focus-visible:bg-[#FBF8F3] focus-visible:px-5 focus-visible:py-3 focus-visible:font-serif focus-visible:font-normal focus-visible:text-[#2B211B] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
              isRtl
                ? 'focus-visible:text-[15.5px] focus-visible:leading-[1.7]'
                : 'focus-visible:text-[15px]'
            }`}
          >
            {t.nav.skipToContent}
          </a>

          {currentPage !== 'not-found' && (
            <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
          )}

          <main
            ref={mainRef}
            id="main-content"
            tabIndex={-1}
            className={`flex-1 ${
              currentPage === 'home' || currentPage === 'not-found'
                ? ''
                : 'pt-[68px]'
            }`}
          >
            <AnimatePresence
              mode="wait"
              onExitComplete={() => {
                if (!pendingSectionId) {
                  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
                }
              }}
            >
              <motion.div
                key={currentPage}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 10 }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: DURATIONS.routeIn, ease: LUXURY_EASE },
                }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: -8,
                        transition: {
                          duration: DURATIONS.routeOut,
                          ease: LUXURY_EASE,
                        },
                      }
                }
                className="bg-[#FBF8F3]"
              >
                {currentPage === 'home' && (
                  <Home
                    onNavigate={handleNavigate}
                    onOpenWorkCategory={handleOpenWorkCategory}
                    onSelectConcept={handleSelectConcept}
                    curtainActive={showCurtain}
                  />
                )}
                {currentPage === 'venues' && (
                  <Places
                    onSelectVenue={handleSelectVenue}
                    onStartBrief={() => handleNavigate('atelier')}
                  />
                )}
                {currentPage === 'portfolio' && (
                  <Work
                    initialCategory={portfolioCategory}
                    onCategoryChange={handlePortfolioCategoryChange}
                    onSelectConcept={handleSelectConcept}
                  />
                )}
                {currentPage === 'services' && (
                  <WhatWeDo
                    onBookService={handleBookFromServices}
                    scrollToSectionId={pendingSectionId}
                    onClearScrollTarget={() => setPendingSectionId(null)}
                  />
                )}
                {currentPage === 'studio' && (
                  <About
                    onNavigate={handleNavigate}
                    scrollToSectionId={pendingSectionId}
                    onClearScrollTarget={() => setPendingSectionId(null)}
                  />
                )}
                {currentPage === 'atelier' && (
                  <Brief
                    initialEventNature={atelierNature}
                    initialConceptContext={atelierContext}
                    initialVenue={atelierVenue}
                    origin={briefOrigin}
                    backHref={briefBackHref}
                    onBack={handleBackFromBrief}
                    onReturnHome={() => handleNavigate('home')}
                  />
                )}
                {currentPage === 'privacy' && (
                  <Privacy onNavigate={handleNavigate} />
                )}
                {currentPage === 'terms' && (
                  <Terms onNavigate={handleNavigate} />
                )}
                {currentPage === 'not-found' && (
                  <NotFound onNavigate={handleNavigate} />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          {currentPage !== 'not-found' && (
            <Footer currentPage={currentPage} onNavigate={handleNavigate} />
          )}
        </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
