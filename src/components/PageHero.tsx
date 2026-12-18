import type { ReactNode } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './Reveal';

interface PageHeroProps {
  backLink?: ReactNode;
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  description?: string;
  footnote?: string;
  children?: ReactNode;
}

export function PageHero({
  backLink,
  eyebrow,
  title,
  subtitle,
  description,
  footnote,
  children,
}: PageHeroProps) {
  const { isRtl } = useLanguage();

  const headerItems: Array<{ key: string; node: ReactNode }> = [];

  if (backLink) {
    headerItems.push({ key: 'backLink', node: backLink });
  }

  if (eyebrow) {
    headerItems.push({
      key: 'eyebrow',
      node: (
        <p
          className={
            isRtl
              ? 'font-arabic text-[15px] font-semibold leading-[1.68] tracking-normal text-[#8A6A3A]'
              : 'font-serif text-[12.5px] font-semibold leading-[1.6] tracking-[0.22em] uppercase text-[#8A6A3A]'
          }
        >
          {eyebrow}
        </p>
      ),
    });
  }

  headerItems.push({
    key: 'title',
    node: (
      <h1
        className={
          isRtl
            ? 'text-balance font-arabic text-[clamp(1.7rem,2.7vw,2.3rem)] font-normal leading-[1.54] tracking-normal text-[#2B211B]'
            : 'text-balance font-serif text-[clamp(2.25rem,3.8vw,3.15rem)] font-normal leading-[1.14] tracking-[-0.01em] text-[#2B211B]'
        }
      >
        {title}
      </h1>
    ),
  });

  if (subtitle) {
    headerItems.push({
      key: 'subtitle',
      node: (
        <p
          className={
            isRtl
              ? 'text-balance font-arabic text-[16.5px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/85 md:text-[18.5px]'
              : 'text-balance font-serif text-[18px] font-medium leading-[1.62] tracking-normal text-[#2B211B]/85 md:text-[20px]'
          }
        >
          {subtitle}
        </p>
      ),
    });
  }

  if (description) {
    headerItems.push({
      key: 'description',
      node: (
        <p
          className={
            isRtl
              ? 'text-pretty max-w-[52ch] font-arabic text-[16px] font-medium leading-[1.78] tracking-normal text-[#2B211B]/90 md:text-[18px]'
              : 'text-pretty max-w-[52ch] font-serif text-[16.5px] font-medium leading-[1.7] tracking-normal text-[#2B211B]/90 md:text-[18px]'
          }
        >
          {description}
        </p>
      ),
    });
  }

  if (footnote) {
    headerItems.push({
      key: 'footnote',
      node: (
        <p
          className={
            isRtl
              ? 'max-w-[52ch] font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/75'
              : 'max-w-[52ch] font-serif text-[16px] font-medium italic leading-[1.65] tracking-normal text-[#2B211B]/75'
          }
        >
          {footnote}
        </p>
      ),
    });
  }

  return (
    <section className="bg-[#F1EADF] pt-[44px] pb-[64px] sm:pt-[52px] sm:pb-[80px] md:pt-[56px] md:pb-[96px]">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
        <div className="max-w-3xl space-y-[18px] text-start md:space-y-[20px]">
          {headerItems.map((item, idx) => (
            <Reveal key={item.key} delay={Math.min(idx * 90, 450)}>
              {item.node}
            </Reveal>
          ))}
        </div>
        {children && (
          <Reveal
            delay={Math.min(headerItems.length * 90, 450)}
            className="mt-8"
          >
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}
