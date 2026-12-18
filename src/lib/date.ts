import type { Language } from '../data/types';
import { ar } from '../i18n/ar';
import { en } from '../i18n/en';
import { normalizeDigits } from './format';

export type ParsedDateValue =
  | { kind: 'flexible' }
  | { kind: 'month'; year: number; month: number }
  | { kind: 'day'; year: number; month: number; day: number }
  | null;

const EN_MONTHS = en.atelier.datePicker.months;
const AR_MONTHS = ar.atelier.datePicker.months;

const DATE_LOCALES: Record<Language, string> = {
  en: 'en-GB',
  ar: 'ar-SY-u-ca-gregory-nu-arab',
};

const YEAR_FORMATTERS: Record<Language, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat(DATE_LOCALES.en, { year: 'numeric' }),
  ar: new Intl.DateTimeFormat(DATE_LOCALES.ar, { year: 'numeric' }),
};

const MONTH_YEAR_FORMATTERS: Record<Language, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat(DATE_LOCALES.en, {
    month: 'long',
    year: 'numeric',
  }),
  ar: new Intl.DateTimeFormat(DATE_LOCALES.ar, {
    month: 'long',
    year: 'numeric',
  }),
};

const FULL_DATE_FORMATTERS: Record<Language, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat(DATE_LOCALES.en, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
  ar: new Intl.DateTimeFormat(DATE_LOCALES.ar, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
};

const MONTH_NAME_FORMATTERS: Record<Language, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat(DATE_LOCALES.en, { month: 'long' }),
  ar: new Intl.DateTimeFormat(DATE_LOCALES.ar, { month: 'long' }),
};

const NUMBER_FORMATTERS: Record<Language, Intl.NumberFormat> = {
  en: new Intl.NumberFormat(DATE_LOCALES.en, { useGrouping: false }),
  ar: new Intl.NumberFormat(DATE_LOCALES.ar, { useGrouping: false }),
};

const INTL_AR_MONTHS = Array.from({ length: 12 }, (_, idx) =>
  MONTH_NAME_FORMATTERS.ar.format(new Date(2027, idx, 1))
);

export function formatLocalizedYear(year: number, lang: Language): string {
  return YEAR_FORMATTERS[lang].format(new Date(year, 0, 1));
}

export function formatLocalizedNumber(num: number, lang: Language): string {
  return NUMBER_FORMATTERS[lang].format(num);
}

export function formatLocalizedDate(
  selection: Exclude<ParsedDateValue, null>,
  lang: Language
): string {
  if (selection.kind === 'flexible') {
    return lang === 'ar'
      ? ar.atelier.datePicker.flexibleLabel
      : en.atelier.datePicker.flexibleLabel;
  }
  if (selection.kind === 'month') {
    return MONTH_YEAR_FORMATTERS[lang].format(
      new Date(selection.year, selection.month, 1)
    );
  }
  return FULL_DATE_FORMATTERS[lang].format(
    new Date(selection.year, selection.month, selection.day)
  );
}

function findMonthIndex(monthName: string): number {
  const trimmed = monthName.trim();
  const enIdx = EN_MONTHS.findIndex(
    (m) => m.toLowerCase() === trimmed.toLowerCase()
  );
  if (enIdx !== -1) return enIdx;
  const arIdx = AR_MONTHS.findIndex((m) => m === trimmed);
  if (arIdx !== -1) return arIdx;
  return INTL_AR_MONTHS.findIndex((m) => m === trimmed);
}

export function parseDateValue(raw: string): ParsedDateValue {
  const trimmed = raw
    .replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, '')
    .trim();
  if (!trimmed) return null;

  if (
    trimmed.toLowerCase() === en.atelier.datePicker.flexibleLabel.toLowerCase() ||
    trimmed === ar.atelier.datePicker.flexibleLabel
  ) {
    return { kind: 'flexible' };
  }

  const normalized = normalizeDigits(trimmed);

  const dayMatch = normalized.match(/^(\d{1,2})\s+(.+?)\s+(\d{4})$/);
  if (dayMatch) {
    const day = Number(dayMatch[1]);
    const month = findMonthIndex(dayMatch[2]);
    const year = Number(dayMatch[3]);
    if (month !== -1 && day >= 1 && day <= 31) {
      return { kind: 'day', year, month, day };
    }
  }

  const monthMatch = normalized.match(/^(.+?)\s+(\d{4})$/);
  if (monthMatch) {
    const month = findMonthIndex(monthMatch[1]);
    const year = Number(monthMatch[2]);
    if (month !== -1) {
      return { kind: 'month', year, month };
    }
  }

  return null;
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function buildDayMatrix(
  year: number,
  month: number,
  isRtl: boolean
): Array<Array<number | null>> {
  const firstJsDay = new Date(year, month, 1).getDay();
  const weekStartJsDay = isRtl ? 6 : 1;
  const leadingEmpty = (firstJsDay - weekStartJsDay + 7) % 7;
  const totalDays = getDaysInMonth(year, month);

  const cells: Array<number | null> = [];
  for (let i = 0; i < leadingEmpty; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= totalDays; d++) {
    cells.push(d);
  }
  while (cells.length < 42) {
    cells.push(null);
  }

  const rows: Array<Array<number | null>> = [];
  for (let r = 0; r < 6; r++) {
    rows.push(cells.slice(r * 7, r * 7 + 7));
  }
  return rows;
}

export const MONTH_GRID_ROWS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [9, 10, 11],
] as const;
