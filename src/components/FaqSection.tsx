import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#DCE5E4]">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#0D6E6E]">
            <TypewriterText text="PATIENT INFORMATION & ANSWERS" variant="eyebrow" />
          </p>
          <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.45rem] leading-[1.16] font-semibold tracking-tight text-[#0F292E] text-balance">
            <TypewriterText text="Frequently Asked Questions About Dental Care in Kolkata" variant="heading" />
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[#DCE5E4] border border-[#DCE5E4] rounded-2xl bg-[#F8FAF9] overflow-hidden">
          {FAQS.map((faq, idx) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            return (
              <div key={faq.id} className="bg-white">
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-5 sm:px-7 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F8FAF9] transition-colors cursor-pointer min-h-[60px]"
                >
                  <span className="flex items-baseline gap-3 pr-2">
                    <span className="text-xs font-semibold text-[#B8935A] tabular-nums shrink-0">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                    <span className="font-display text-base sm:text-lg font-semibold text-[#0F292E]">
                      <TypewriterText text={faq.question} variant="heading" />
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0D6E6E] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 sm:px-7 pb-6 pt-1 pl-11 sm:pl-14 text-sm sm:text-[15px] leading-[1.7] text-[#42575B] bg-[#F8FAF9]/60"
                  >
                    <TypewriterText text={faq.answer} variant="body" immediate />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
