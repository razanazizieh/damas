import type { MouseEvent } from 'react';
import type { Language, PageId, PortfolioCategory } from '../data/types';

const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

const PATH_TO_PAGE: Record<string, PageId> = {
  '/': 'home',
  '/index.html': 'home',
  '/places': 'venues',
  '/work': 'portfolio',
  '/what-we-do': 'services',
  '/about': 'studio',
  '/brief': 'atelier',
  '/privacy': 'privacy',
  '/terms': 'terms',
};

const PAGE_TO_PATH: Record<PageId, string> = {
  home: '/',
  venues: '/places',
  portfolio: '/work',
  services: '/what-we-do',
  studio: '/about',
  atelier: '/brief',
  privacy: '/privacy',
  terms: '/terms',
  'not-found': '/404',
};

const QUERY_TO_CATEGORY: Record<string, PortfolioCategory> = {
  launch: 'Launches',
  launches: 'Launches',
  official: 'Official',
  celebration: 'Celebrations',
  celebrations: 'Celebrations',
};

const CATEGORY_TO_QUERY: Record<Exclude<PortfolioCategory, 'All'>, string> = {
  Launches: 'launch',
  Official: 'official',
  Celebrations: 'celebration',
};

function stripBase(rawPath: string): string {
  const decoded = decodeURIComponent(rawPath || '/');
  const lower = decoded.toLowerCase();
  const baseLower = BASE_PATH.toLowerCase();

  if (baseLower && baseLower !== '/') {
    if (lower === baseLower || lower === `${baseLower}/`) {
      return '/';
    }
    if (lower.startsWith(`${baseLower}/`)) {
      return decoded.slice(BASE_PATH.length) || '/';
    }
  }
  return decoded;
}

function withBase(path: string): string {
  if (!BASE_PATH || BASE_PATH === '/') {
    return path;
  }
  if (path === '/') {
    return `${BASE_PATH}/`;
  }
  return `${BASE_PATH}${path}`;
}

function normalizePath(rawPath: string): string {
  const stripped = stripBase(rawPath);
  const trimmed = stripped.toLowerCase().replace(/\/+$/, '');
  return trimmed || '/';
}

export function resolveLangFromLocation(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const normalized = normalizePath(window.location.pathname);
    if (normalized === '/ar' || normalized.startsWith('/ar/')) {
      return 'ar';
    }
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'ar') return 'ar';
    if (paramLang === 'en') return 'en';
  } catch {
    return 'en';
  }
  return 'en';
}

export function resolvePortfolioCategoryFromSearch(
  search = typeof window !== 'undefined' ? window.location.search : ''
): PortfolioCategory {
  try {
    const params = new URLSearchParams(search);
    const type = params.get('type')?.toLowerCase().trim() ?? '';
    return QUERY_TO_CATEGORY[type] ?? 'All';
  } catch {
    return 'All';
  }
}

export function parseLocation(): {
  lang: Language;
  page: PageId;
  category: PortfolioCategory;
} {
  if (typeof window === 'undefined') {
    return { lang: 'en', page: 'home', category: 'All' };
  }
  try {
    const normalized = normalizePath(window.location.pathname);
    let lang: Language = 'en';
    let routePath = normalized;

    if (normalized === '/ar') {
      lang = 'ar';
      routePath = '/';
    } else if (normalized.startsWith('/ar/')) {
      lang = 'ar';
      routePath = normalized.slice(3) || '/';
    } else {
      const params = new URLSearchParams(window.location.search);
      const paramLang = params.get('lang');
      if (paramLang === 'ar') lang = 'ar';
    }

    const page = PATH_TO_PAGE[routePath] ?? 'not-found';
    const category =
      page === 'portfolio'
        ? resolvePortfolioCategoryFromSearch(window.location.search)
        : 'All';

    return { lang, page, category };
  } catch {
    return { lang: 'en', page: 'home', category: 'All' };
  }
}

export function buildPath(
  page: PageId,
  lang: Language,
  options?: {
    category?: PortfolioCategory;
    sectionId?: string;
  }
): string {
  const basePath = PAGE_TO_PATH[page] ?? '/';
  const localizedPath =
    lang === 'ar'
      ? basePath === '/'
        ? '/ar'
        : `/ar${basePath}`
      : basePath;

  let query = '';
  if (
    page === 'portfolio' &&
    options?.category &&
    options.category !== 'All'
  ) {
    query = `?type=${CATEGORY_TO_QUERY[options.category]}`;
  }

  const hash = options?.sectionId ? `#${options.sectionId}` : '';
  return `${withBase(localizedPath)}${query}${hash}`;
}

export function buildSwitchedLanguageUrl(nextLang: Language): string {
  if (typeof window === 'undefined') {
    return withBase(nextLang === 'ar' ? '/ar' : '/');
  }
  const normalized = normalizePath(window.location.pathname);
  const withoutAr =
    normalized === '/ar'
      ? '/'
      : normalized.startsWith('/ar/')
        ? normalized.slice(3) || '/'
        : normalized === '/index.html'
          ? '/'
          : normalized;

  const nextPath =
    nextLang === 'ar'
      ? withoutAr === '/'
        ? '/ar'
        : `/ar${withoutAr}`
      : withoutAr;

  const params = new URLSearchParams(window.location.search);
  params.delete('lang');
  const queryString = params.toString();
  const search = queryString ? `?${queryString}` : '';
  const hash = window.location.hash || '';
  return `${withBase(nextPath)}${search}${hash}`;
}

export function syncHistoryUrl(
  targetUrl: string,
  state: Record<string, unknown>,
  replaceIfSame = false
): void {
  if (typeof window === 'undefined') return;
  try {
    const currentUrl =
      window.location.pathname + window.location.search + window.location.hash;
    if (currentUrl !== targetUrl) {
      window.history.pushState(state, '', targetUrl);
    } else if (replaceIfSame) {
      window.history.replaceState(state, '', targetUrl);
    }
  } catch {
    return;
  }
}

export function shouldHandleClientNav(e: MouseEvent<HTMLAnchorElement>): boolean {
  return !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0);
}
