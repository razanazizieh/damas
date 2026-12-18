import { useLanguage } from '../context/LanguageContext';
import { SERVICES_COPY } from '../data/translations';

export type FloralMoodId = 'desert-rose' | 'olive-limestone' | 'cypress-dusk';

export interface FloralMoodTheme {
  cardBgClass: string;
  cardBorderClass: string;
  swatchHex: string;
  isDark: boolean;
}

export const FLORAL_MOOD_THEMES: Record<FloralMoodId, FloralMoodTheme> = {
  'desert-rose': {
    cardBgClass: 'bg-[#F4EAE6]',
    cardBorderClass: 'border-[#A67265]/25',
    swatchHex: '#C48D82',
    isDark: false,
  },
  'olive-limestone': {
    cardBgClass: 'bg-[#EAECE2]',
    cardBorderClass: 'border-[#2F4538]/18',
    swatchHex: '#8E9B7E',
    isDark: false,
  },
  'cypress-dusk': {
    cardBgClass: 'bg-[#2F4538]',
    cardBorderClass: 'border-[#FAF7F2]/18',
    swatchHex: '#2F4538',
    isDark: true,
  },
};

interface FloralMoodSelectorProps {
  selectedMood: FloralMoodId;
  onSelectMood: (mood: FloralMoodId) => void;
  isDarkSurface: boolean;
}

export function FloralMoodSelector({
  selectedMood,
  onSelectMood,
  isDarkSurface,
}: FloralMoodSelectorProps) {
  const { lang, isRtl } = useLanguage();
  const copy = SERVICES_COPY[lang].floralMood;
  const activeOption =
    copy.options.find((opt) => opt.id === selectedMood) ?? copy.options[0];

  return (
    <div
      className={`mt-6 border-t pt-6 transition-colors duration-500 motion-reduce:transition-none ${
        isDarkSurface ? 'border-[#FAF7F2]/20' : 'border-[#2B211B]/12'
      }`}
    >
      <p
        className={`transition-colors duration-500 motion-reduce:transition-none ${
          isRtl
            ? 'font-arabic text-[15px] font-normal leading-[1.68] tracking-normal'
            : 'font-serif text-[12px] font-normal leading-[1.52] tracking-[0.18em] uppercase'
        } ${isDarkSurface ? 'text-[#FAF7F2]/75' : 'text-[#2B211B]/65'}`}
      >
        {copy.eyebrow}
      </p>

      <div
        role="group"
        aria-label={copy.ariaLabel}
        className="mt-3 flex flex-wrap items-center gap-2.5"
      >
        {copy.options.map((option) => {
          const isSelected = option.id === selectedMood;
          const swatchColor = FLORAL_MOOD_THEMES[option.id].swatchHex;

          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectMood(option.id)}
              className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-none border px-3.5 py-2 transition-colors duration-300 focus-visible:outline-1 focus-visible:outline-offset-4 ${
                isRtl
                  ? 'font-arabic text-[14.5px] leading-[1.6] font-normal'
                  : 'font-serif text-[15px] leading-[1.4] font-normal'
              } ${
                isDarkSurface
                  ? isSelected
                    ? 'border-[#FAF7F2] bg-[#FAF7F2]/12 text-[#FAF7F2] focus-visible:outline-[#FAF7F2]'
                    : 'border-[#FAF7F2]/25 bg-transparent text-[#FAF7F2]/75 hover:border-[#FAF7F2]/60 hover:text-[#FAF7F2] focus-visible:outline-[#FAF7F2]'
                  : isSelected
                    ? 'border-[#2F4538] bg-[#2F4538]/[0.07] text-[#2F4538] focus-visible:outline-[#2F4538]'
                    : 'border-[#2B211B]/20 bg-transparent text-[#2B211B]/75 hover:border-[#2B211B]/50 hover:text-[#2B211B] focus-visible:outline-[#2F4538]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-3 w-3 shrink-0 border ${
                  isDarkSurface
                    ? 'border-[#FAF7F2]/40'
                    : 'border-[#2B211B]/25'
                }`}
                style={{ backgroundColor: swatchColor }}
              />
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>

      <p
        className={`mt-3 max-w-[46ch] transition-colors duration-500 motion-reduce:transition-none ${
          isRtl
            ? 'font-arabic text-[14.5px] font-normal leading-[1.7] tracking-normal'
            : 'font-serif text-[15px] font-normal italic leading-[1.55] tracking-normal'
        } ${isDarkSurface ? 'text-[#FAF7F2]/85' : 'text-[#2B211B]/75'}`}
      >
        {activeOption.note}
      </p>
    </div>
  );
}
