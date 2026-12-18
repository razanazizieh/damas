import { useLanguage } from '../context/LanguageContext';
import type { PageId } from '../data/damasData';
import { FOOTER_COPY } from '../data/translations';
import { Reveal } from './Reveal';

interface FooterSiteMapProps {
  currentPage: PageId;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function FooterSiteMap({ currentPage, onNavigate }: FooterSiteMapProps) {
  const { lang, isRtl } = useLanguage();
  const copy = FOOTER_COPY[lang];
  const { siteMap } = copy;

  const eyebrowClass = isRtl
    ? 'font-arabic text-[15px] leading-[1.68] font-normal tracking-normal text-[#2B211B]/65'
    : 'font-serif text-[12px] leading-[1.6] font-normal tracking-[0.18em] uppercase text-[#2B211B]/65';

  const groupHeadingClass = isRtl
    ? 'font-arabic text-[19px] leading-[1.55] font-normal tracking-normal text-[#2B211B]'
    : 'font-serif text-[21px] leading-[1.3] font-normal tracking-normal text-[#2B211B]';

  return (
    <Reveal delay={0.12} className="w-full min-w-0">
      <div className="mt-12 border-t border-[rgba(43,33,27,0.1)] pt-10 md:mt-14">
        <p className={eyebrowClass}>{siteMap.eyebrow}</p>

        <nav aria-label={siteMap.ariaLabel} className="mt-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:gap-12">
            {siteMap.groups.map((group) => (
              <div
                key={group.id}
                className="min-w-0 border-t border-[rgba(43,33,27,0.12)] pt-4"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-[12px] font-normal tabular-nums tracking-[0.14em] text-[#B8935A]">
                    {group.index}
                  </span>
                  <h3 className={groupHeadingClass}>{group.title}</h3>
                </div>

                <ul className="mt-3 flex flex-col gap-0.5">
                  {group.links.map((item) => {
                    const isPrimaryRouteActive =
                      !item.sectionId && currentPage === item.page;

                    return (
                      <li key={`${group.id}-${item.label}`}>
                        <button
                          type="button"
                          onClick={() => onNavigate(item.page, item.sectionId)}
                          aria-current={isPrimaryRouteActive ? 'page' : undefined}
                          className={`group inline-flex min-h-[40px] cursor-pointer items-center gap-2.5 border-0 bg-transparent px-0 py-1 text-start not-italic tracking-normal whitespace-normal transition-colors duration-300 hover:text-[#2F4538] focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2F4538] ${
                            isRtl
                              ? 'font-arabic text-[15.5px] leading-[1.7] font-normal'
                              : 'font-serif text-[16px] leading-[1.55] font-normal'
                          } ${
                            isPrimaryRouteActive
                              ? 'text-[#2F4538]'
                              : 'text-[#2B211B]/80'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-px transition-all duration-300 ${
                              isPrimaryRouteActive
                                ? 'w-3 bg-[#2F4538]'
                                : 'w-2 bg-[#2B211B]/25 group-hover:w-3 group-hover:bg-[#2F4538]'
                            }`}
                          />
                          <span>{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      </div>
    </Reveal>
  );
}
