import React from 'react';
import { TREATMENT_CATEGORIES } from '../data/clinicData';
import { ClinicalImage, TreatmentCardVisual } from './ClinicVisuals';
import { TypewriterText } from './TypewriterText';

export const TreatmentOptionsSection: React.FC = () => {
  return (
    <section id="dental-options" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAF9] border-b border-[#DCE5E4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#0D6E6E]">
            <TypewriterText text="TREATMENT CATEGORIES" variant="eyebrow" />
          </p>
          <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.45rem] leading-[1.16] font-semibold tracking-tight text-[#0F292E] text-balance">
            <TypewriterText text="Different Dental Care Options" variant="heading" />
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-[#42575B]">
            <TypewriterText
              text="Explore areas of dental care to discuss with our clinic. Please confirm specific procedure availability directly with SK Aura Dental."
              variant="body"
            />
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {TREATMENT_CATEGORIES.map((category) => (
            <a
              key={category.id}
              href="#book-appointment"
              className="group rounded-2xl overflow-hidden bg-white border border-[#DCE5E4] hover:border-[#0D6E6E]/55 transition-colors duration-200 flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF3F2]">
                {category.image ? (
                  <ClinicalImage
                    src={category.image}
                    alt={`${category.title} at SK Aura Dental`}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-300"
                    fallbackTitle={category.title}
                  />
                ) : (
                  <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300">
                    <TreatmentCardVisual kind={category.visualKind} />
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#0F292E] group-hover:text-[#0D6E6E] transition-colors">
                    <TypewriterText text={category.title} variant="heading" />
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#526669]">
                    <TypewriterText text={category.subtitle} variant="body" />
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t border-[#EEF3F2] text-[11px] font-medium text-[#526669]">
                  <TypewriterText
                    text={
                      category.verifiedByReviews
                        ? 'Supported by patient feedback'
                        : 'Confirm availability with clinic'
                    }
                    variant="label"
                    inline
                  />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
