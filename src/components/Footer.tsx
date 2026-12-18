import { useLanguage } from '../context/LanguageContext';
import type { PageId } from '../data/types';
import { buildPath, shouldHandleClientNav } from '../lib/routing';
import { getEyebrowClass } from '../lib/typography';
import { Reveal } from './Reveal';

interface FooterProps {
  currentPage: PageId;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function Footer({ currentPage, onNavigate }: FooterProps) {
  const { lang, dir, isRtl, t } = useLanguage();
  const copy = t.footer;
  const nav = t.nav;
  const brand = t.brandMark;
  const site = t.site;
  const bgClass =
    currentPage === 'venues' ? 'bg-[#FBF8F3]' : 'bg-[#F1EADF]';
  const brandClass = isRtl
    ? 'font-arabic-logo overflow-visible py-[6px] text-[24px] leading-[1.6] font-normal md:text-[28px]'
    : 'font-script text-4xl leading-none font-normal';

  const labelClass = getEyebrowClass(isRtl);

  return (
    <footer dir={dir} className={`${bgClass} text-start text-[#2B211B]`}>
      <div className="mx-auto w-full max-w-7xl px-6 pt-[72px] pb-[56px] sm:px-8 md:px-14 md:pt-[104px] md:pb-[88px]">
        <div className="grid w-full grid-cols-1 gap-[36px] md:grid-cols-2 md:items-start md:gap-x-[48px] md:gap-y-[48px] lg:grid-cols-[1.4fr_1.2fr_1fr] lg:gap-[64px]">
          <Reveal
            delay={40}
            className="flex min-w-0 flex-col items-start overflow-visible text-start whitespace-normal md:col-span-2 lg:col-span-1"
          >
            <div className="overflow-visible">
              <a
                href={buildPath('home', lang)}
                onClick={(e) => {
                  if (shouldHandleClientNav(e)) {
                    e.preventDefault();
                    onNavigate('home');
                  }
                }}
                className={`${brandClass} visible inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center whitespace-nowrap tracking-normal text-[#2B211B] no-underline opacity-100 transition-colors duration-300 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A]`}
                aria-label={nav.homeAria}
              >
                {brand}
              </a>
            </div>
            <p
              className={
                isRtl
                  ? 'mt-5 font-arabic text-[16px] leading-[1.75] font-medium tracking-normal whitespace-normal text-[#2B211B]/85'
                  : 'mt-5 font-serif text-[16px] leading-[1.6] font-medium tracking-normal whitespace-normal text-[#2B211B]/85'
              }
            >
              {copy.tagline}
            </p>
          </Reveal>

          <Reveal
            delay={120}
            className="flex min-w-0 flex-col items-start text-start whitespace-normal"
          >
            <p className={labelClass}>{copy.locationsTitle}</p>
            <div className="mt-5 flex w-full flex-col items-start gap-2.5 text-start font-serif text-[16px] leading-[1.6] font-medium tracking-normal text-[#2B211B]/85">
              <p
                className={
                  isRtl
                    ? 'font-arabic text-[16px] leading-[1.75] font-medium text-[#2B211B]/85'
                    : 'font-serif text-[16px] leading-[1.6] font-medium text-[#2B211B]/85'
                }
              >
                {copy.address}
              </p>
              <p
                className={
                  isRtl
                    ? 'font-arabic text-[16px] leading-[1.75] font-medium text-[#2B211B]/85'
                    : 'font-serif text-[16px] leading-[1.6] font-medium text-[#2B211B]/85'
                }
              >
                {copy.reach}
              </p>
              <a
                href={`mailto:${site.email}`}
                dir="ltr"
                aria-label={copy.emailAria}
                className={`inline-flex min-h-[44px] min-w-[44px] w-fit items-center font-serif not-italic font-medium text-[#2B211B]/85 no-underline transition-colors duration-300 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
                  isRtl
                    ? 'text-[16px] leading-[1.75]'
                    : 'text-[16px] leading-[1.6]'
                }`}
              >
                {site.email}
              </a>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span
                  dir="ltr"
                  className={
                    isRtl
                      ? 'font-serif text-[16px] leading-[1.75] font-medium text-[#2B211B]/85'
                      : 'font-serif text-[16px] leading-[1.6] font-medium text-[#2B211B]/85'
                  }
                >
                  {site.phone}
                </span>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={copy.whatsappAria}
                  className={`inline-flex min-h-[44px] min-w-[44px] items-center not-italic font-medium text-[#2B211B]/85 no-underline transition-colors duration-300 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
                    isRtl
                      ? 'font-arabic text-[16px] leading-[1.75]'
                      : 'font-serif text-[16px] leading-[1.6]'
                  }`}
                >
                  {copy.whatsappLabel}
                </a>
              </div>
              <p
                className={
                  isRtl
                    ? 'font-arabic text-[16px] leading-[1.75] font-medium text-[#2B211B]/85'
                    : 'font-serif text-[16px] leading-[1.6] font-medium text-[#2B211B]/85'
                }
              >
                {copy.hours}
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={200}
            className="flex min-w-0 flex-col items-start text-start whitespace-normal"
          >
            <p className={labelClass}>{copy.socialTitle}</p>
            <ul className="mt-[10px] flex w-full flex-col items-start gap-0.5 text-start">
              {copy.socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={copy.socialLinkAria(social.label)}
                    className={`inline-flex min-h-[44px] min-w-[44px] w-fit items-center not-italic font-medium tracking-normal whitespace-normal text-[#2B211B]/85 no-underline transition-colors duration-300 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
                      isRtl
                        ? 'font-arabic text-[16px] leading-[1.75]'
                        : 'font-serif text-[16px] leading-[1.6]'
                    }`}
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={260} className="w-full min-w-0 text-start">
          <div className="mt-[48px] space-y-3 md:mt-[56px]">
            <div
              className={
                isRtl
                  ? 'flex flex-wrap items-center gap-x-8 gap-y-2 font-arabic text-[16px] leading-[1.75] font-medium tracking-normal text-[#2B211B]/85'
                  : 'flex flex-wrap items-center gap-x-8 gap-y-2 font-serif text-[16px] leading-[1.6] font-medium tracking-normal text-[#2B211B]/85'
              }
            >
              <span>{copy.copyright}</span>
            </div>
            <p
              className={
                isRtl
                  ? 'max-w-[52ch] font-arabic text-[16px] leading-[1.75] font-medium tracking-normal text-[#2B211B]/85'
                  : 'max-w-[52ch] font-serif text-[16px] leading-[1.6] font-medium tracking-normal text-[#2B211B]/85'
              }
            >
              {copy.studyNote}
            </p>
            <div
              className={
                isRtl
                  ? 'flex flex-wrap items-center gap-x-2 font-arabic text-[16px] leading-[1.75] font-medium tracking-normal text-[#2B211B]/85'
                  : 'flex flex-wrap items-center gap-x-2 font-serif text-[16px] leading-[1.6] font-medium tracking-normal text-[#2B211B]/85'
              }
            >
              <a
                href={buildPath('privacy', lang)}
                onClick={(e) => {
                  if (shouldHandleClientNav(e)) {
                    e.preventDefault();
                    onNavigate('privacy');
                  }
                }}
                aria-current={currentPage === 'privacy' ? 'page' : undefined}
                className="inline-flex min-h-[44px] items-center text-[#2B211B]/80 no-underline transition-colors duration-300 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A]"
              >
                {copy.privacyLabel}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={buildPath('terms', lang)}
                onClick={(e) => {
                  if (shouldHandleClientNav(e)) {
                    e.preventDefault();
                    onNavigate('terms');
                  }
                }}
                aria-current={currentPage === 'terms' ? 'page' : undefined}
                className="inline-flex min-h-[44px] items-center text-[#2B211B]/80 no-underline transition-colors duration-300 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A]"
              >
                {copy.termsLabel}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
