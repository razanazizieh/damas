interface SectionDividerProps {
  bgClass?: string;
}

export function SectionDivider({
  bgClass = 'bg-[var(--ivory)]',
}: SectionDividerProps) {
  return (
    <div aria-hidden="true" className={bgClass}>
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-5 px-8">
        <span className="h-px flex-1 bg-[var(--gold-soft)] opacity-60" />
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-3 w-3 shrink-0 opacity-60"
        >
          <path
            d="M6 0.75L7.35 3.65L10.25 2.25L8.35 5.15L11.25 6L8.35 6.85L10.25 9.75L7.35 8.35L6 11.25L4.65 8.35L1.75 9.75L3.65 6.85L0.75 6L3.65 5.15L1.75 2.25L4.65 3.65L6 0.75Z"
            stroke="var(--gold-soft)"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        </svg>
        <span className="h-px flex-1 bg-[var(--gold-soft)] opacity-60" />
      </div>
    </div>
  );
}
