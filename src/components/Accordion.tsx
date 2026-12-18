import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { FaqItem } from '../data/types';
import { getBodyCopyClass, getEyebrowClass } from '../lib/typography';
import { Reveal } from './Reveal';

interface AccordionProps {
  eyebrow: string;
  items: FaqItem[];
  expandSymbol: string;
  collapseSymbol: string;
}

export function Accordion({
  eyebrow,
  items,
  expandSymbol,
  collapseSymbol,
}: AccordionProps) {
  const { lang, isRtl } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="brief-faq-eyebrow"
      className="mt-[56px] w-full text-start md:mt-[64px]"
    >
      <Reveal delay={0}>
        <h2
          id="brief-faq-eyebrow"
          className={`${getEyebrowClass(isRtl)} mb-7`}
        >
          {eyebrow}
        </h2>
      </Reveal>

      <div className="space-y-[24px]">
        {items.map((faq, idx) => {
          const item = faq.copy[lang];
          const isOpen = openIndex === idx;
          return (
            <div key={faq.id}>
              <Reveal delay={Math.min(idx * 80, 440)}>
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${idx}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    onClick={() =>
                      setOpenIndex((prev) => (prev === idx ? null : idx))
                    }
                    className={`flex min-h-[44px] min-w-[44px] w-full cursor-pointer items-baseline justify-between gap-6 border-0 bg-transparent px-0 py-1 text-start font-normal not-italic tracking-normal transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
                      isRtl
                        ? 'font-arabic text-[20px] leading-[1.6]'
                        : 'font-serif text-[24px] leading-[1.35]'
                    } ${
                      isOpen
                        ? 'text-[#2B211B]'
                        : 'text-[#2B211B]/90 hover:text-[#8A6A3A]'
                    }`}
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-serif text-[24px] font-normal leading-none text-[#8A6A3A] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                    >
                      {isOpen ? collapseSymbol : expandSymbol}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-answer-${idx}`}
                  role="region"
                  aria-labelledby={`faq-question-${idx}`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`max-w-[640px] pt-3 pb-2 transition-[opacity,transform] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isOpen
                          ? 'translate-y-0 opacity-100'
                          : '-translate-y-1.5 opacity-0'
                      } ${getBodyCopyClass(isRtl)}`}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          );
        })}
      </div>
    </section>
  );
}
