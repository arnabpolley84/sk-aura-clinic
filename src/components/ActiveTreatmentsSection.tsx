import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ACTIVE_TREATMENTS } from '../data/clinicData';
import { ClinicalImage, PreventiveCareIllustration } from './ClinicVisuals';
import { TypewriterText } from './TypewriterText';

export const ActiveTreatmentsSection: React.FC = () => {
  return (
    <section id="treatments" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#DCE5E4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#0D6E6E]">
            <TypewriterText text="COMPREHENSIVE DENTAL CARE" variant="eyebrow" />
          </p>
          <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.45rem] leading-[1.16] font-semibold tracking-tight text-[#0F292E] text-balance">
            <TypewriterText text="Advanced Dental Care Solutions for a Healthier Smile" variant="heading" />
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-[#526669]">
            <TypewriterText
              text="Explore dental care options designed to address different oral health concerns and support your journey towards a healthier smile."
              variant="body"
            />
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {ACTIVE_TREATMENTS.map((item, idx) => {
            const colSpanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <article
                key={item.id}
                className={`${colSpanClass} group flex flex-col rounded-2xl overflow-hidden border border-[#DCE5E4] bg-[#F8FAF9] hover:border-[#0D6E6E]/50 transition-colors duration-200`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF3F2]">
                  {item.image ? (
                    <ClinicalImage
                      src={item.image}
                      alt={item.imageAlt}
                      className={`w-full h-full object-cover ${item.imageFocus ?? 'object-center'} group-hover:scale-[1.03] transition-transform duration-300`}
                      fallbackTitle={item.title}
                    />
                  ) : (
                    <PreventiveCareIllustration className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300" />
                  )}
                </div>

                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#526669] mb-2">
                      <span className="tabular-nums font-medium text-[#0D6E6E]">0{idx + 1}</span>
                      <span className="text-[11px] text-[#526669]">
                        <TypewriterText
                          text={
                            item.patientFeedbackSupported
                              ? 'Highlighted in patient reviews'
                              : 'Availability subject to clinic confirmation'
                          }
                          variant="label"
                          inline
                        />
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-[1.35rem] font-semibold text-[#0F292E] leading-snug">
                      <TypewriterText text={item.title} variant="heading" />
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.65] text-[#42575B]">
                      <TypewriterText text={item.description} variant="body" />
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#DCE5E4]">
                    <a
                      href="#book-appointment"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D6E6E] hover:text-[#0A5454] transition-colors whitespace-nowrap"
                    >
                      <TypewriterText text="Enquire About Care" variant="label" inline />
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
