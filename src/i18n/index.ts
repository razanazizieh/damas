import type { Language, TranslationDictionary } from '../data/types';
import { ar } from './ar';
import { en } from './en';

const dictionaries: Record<Language, TranslationDictionary> = {
  en,
  ar,
};

export function getDictionary(lang: Language): TranslationDictionary {
  return dictionaries[lang];
}
