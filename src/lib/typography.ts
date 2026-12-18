export function getEyebrowClass(
  isRtl: boolean,
  tone: 'gold' | 'gold-light' = 'gold'
): string {
  const color = tone === 'gold-light' ? 'text-[#DFC496]' : 'text-[#8A6A3A]';
  return isRtl
    ? `font-arabic text-[15px] font-semibold leading-[1.68] tracking-normal ${color}`
    : `font-serif text-[12.5px] font-semibold leading-[1.6] tracking-[0.22em] uppercase ${color}`;
}

export function getSectionHeadingClass(
  isRtl: boolean,
  tone: 'ink' | 'ivory' = 'ink'
): string {
  const color = tone === 'ivory' ? 'text-[#FBF8F3]' : 'text-[#2B211B]';
  return isRtl
    ? `text-balance font-arabic text-[clamp(1.55rem,2.3vw,2.05rem)] font-normal leading-[1.54] tracking-normal ${color}`
    : `text-balance font-serif text-[clamp(1.9rem,2.85vw,2.55rem)] font-normal leading-[1.18] tracking-[-0.005em] ${color}`;
}

export function getBodyCopyClass(
  isRtl: boolean,
  tone: 'ink' | 'ink-muted' | 'ivory' = 'ink'
): string {
  const color =
    tone === 'ivory'
      ? 'text-[#FBF8F3]/95'
      : tone === 'ink-muted'
        ? 'text-[#2B211B]/85'
        : 'text-[#2B211B]/90';
  return isRtl
    ? `text-pretty font-arabic text-[16px] font-medium leading-[1.78] tracking-normal ${color} md:text-[18px]`
    : `text-pretty font-serif text-[16.5px] font-medium leading-[1.7] tracking-normal ${color} md:text-[18px]`;
}

export function getAccentFontClass(
  isRtl: boolean,
  variant: 'italic' | 'script' = 'italic'
): string {
  if (isRtl) {
    return 'font-arabic-accent tracking-normal';
  }
  return variant === 'script' ? 'font-script text-[1.22em]' : 'font-normal italic';
}

export function getEditorialLinkClass(
  isRtl: boolean,
  tone: 'ink' | 'ivory' = 'ink'
): string {
  const colorClasses =
    tone === 'ivory'
      ? 'font-medium text-[#FBF8F3]/95 hover:text-[#DFC496] focus-visible:outline-[#DFC496]'
      : 'font-semibold text-[#2B211B] hover:text-[#8A6A3A] focus-visible:outline-[#8A6A3A]';

  return `inline-flex min-h-[44px] min-w-[44px] w-auto cursor-pointer items-center whitespace-nowrap rounded-none border-0 bg-transparent p-0 not-italic no-underline tracking-normal transition-[color,transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-[3px] ${colorClasses} ${
    isRtl
      ? 'font-arabic text-[17px] leading-[1.75]'
      : 'font-serif text-[17px] leading-[1.5]'
  }`;
}

export function getPrimaryCtaClass(isRtl: boolean): string {
  return `inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap bg-[#2B211B] px-7 py-3 text-[#FBF8F3] no-underline transition-all duration-300 hover:bg-[#3A2D24] hover:text-[#DFC496] active:scale-[0.985] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
    isRtl
      ? 'font-arabic text-[16px] leading-[1.6]'
      : 'font-serif text-[16px] font-medium leading-[1.4] tracking-[0.02em]'
  }`;
}
