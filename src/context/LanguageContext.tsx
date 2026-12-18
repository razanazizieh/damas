import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Language, TranslationDictionary } from '../data/types';
import { getDictionary } from '../i18n';
import {
  buildSwitchedLanguageUrl,
  resolveLangFromLocation,
  syncHistoryUrl,
} from '../lib/routing';

type TextDirection = 'ltr' | 'rtl';

interface LanguageContextValue {
  lang: Language;
  dir: TextDirection;
  isRtl: boolean;
  t: TranslationDictionary;
  setLang: (next: Language) => void;
  toggleLang: () => void;
}

const STORAGE_KEY = 'damas_lang';

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

function applyDocumentLanguage(next: Language) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const expectedDir: TextDirection = next === 'ar' ? 'rtl' : 'ltr';
  if (root.dir !== expectedDir) {
    root.dir = expectedDir;
  }
  if (root.lang !== next) {
    root.lang = next;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    return;
  }
}

function pushLanguageUrl(next: Language) {
  if (typeof window === 'undefined') return;
  const targetUrl = buildSwitchedLanguageUrl(next);
  const currentState =
    window.history.state && typeof window.history.state === 'object'
      ? (window.history.state as Record<string, unknown>)
      : {};
  syncHistoryUrl(targetUrl, { ...currentState, lang: next });
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const initial = resolveLangFromLocation();
    applyDocumentLanguage(initial);
    return initial;
  });

  useEffect(() => {
    applyDocumentLanguage(lang);
  }, [lang]);

  useEffect(() => {
    const handlePopState = () => {
      const next = resolveLangFromLocation();
      applyDocumentLanguage(next);
      setLangState(next);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      const attrLang = root.getAttribute('lang')?.toLowerCase();
      if (attrLang?.startsWith('ar') && lang !== 'ar') {
        root.dir = 'rtl';
        setLangState('ar');
      } else if (attrLang?.startsWith('en') && lang !== 'en') {
        root.dir = 'ltr';
        setLangState('en');
      }
    });

    observer.observe(root, { attributes: true, attributeFilter: ['lang'] });
    return () => observer.disconnect();
  }, [lang]);

  const langRef = useRef<Language>(lang);
  langRef.current = lang;

  const setLang = useCallback((next: Language) => {
    applyDocumentLanguage(next);
    pushLanguageUrl(next);
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    const next = langRef.current === 'en' ? 'ar' : 'en';
    applyDocumentLanguage(next);
    pushLanguageUrl(next);
    setLangState(next);
  }, []);

  const value = useMemo<LanguageContextValue>(() => {
    const dir: TextDirection = lang === 'ar' ? 'rtl' : 'ltr';
    return {
      lang,
      dir,
      isRtl: dir === 'rtl',
      t: getDictionary(lang),
      setLang,
      toggleLang,
    };
  }, [lang, setLang, toggleLang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
