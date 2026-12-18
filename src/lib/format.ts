import type { Language } from '../data/types';

const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

export function toArabicDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => ARABIC_DIGITS[Number(d)]);
}

export function normalizeDigits(input: string): string {
  return input
    .replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, '')
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)));
}

export function formatOrdinal(index: number, lang: Language): string {
  const num = index + 1;
  const padded = num < 10 ? `0${num}` : String(num);
  return lang === 'ar' ? toArabicDigits(padded) : padded;
}
