import React from 'react';
import { DOCTORS } from '../data/clinicData';
import { ClinicalImage } from './ClinicVisuals';
import { TypewriterText } from './TypewriterText';

export const DoctorsSection: React.FC = () => {
  return (
    <section id="our-doctors" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAF9] border-b border-[#DCE5E4]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#0D6E6E]">
            <TypewriterText text="OUR DENTAL PROFESSIONALS" variant="eyebrow" />
          </p>
          <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.45rem] leading-[1.16] font-semibold tracking-tight text-[#0F292E] text-balance">
            <TypewriterText text="Meet Our Dental Experts" variant="heading" />
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-[#42575B]">
            <TypewriterText
              text="Get to know the dental professionals appreciated in patient reviews for gentle care and clear communication."
              variant="body"
            />
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {DOCTORS.map((doctor) => (
            <article
              key={doctor.id}
              className="rounded-2xl overflow-hidden bg-white border border-[#DCE5E4] flex flex-col"
            >
              <div className="relative aspect-[4/4] sm:aspect-[4/4] w-full overflow-hidden bg-[#EEF3F2]">
                <ClinicalImage
                  src={doctor.image}
                  alt={doctor.imageAlt}
                  className="w-full h-full object-cover object-top"
                  fallbackTitle={doctor.name}
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0F292E]">
                    <TypewriterText text={doctor.name} variant="heading" />
                  </h3>

                  <p className="mt-1 text-xs font-medium text-[#0D6E6E]">
                    <TypewriterText text={doctor.qualificationPlaceholder} variant="label" />
                  </p>

                  <p className="mt-4 text-sm sm:text-[15px] leading-[1.68] text-[#42575B]">
                    <TypewriterText text={doctor.description} variant="body" />
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EEF3F2] text-xs leading-relaxed text-[#526669]">
                  <TypewriterText text={doctor.focusPlaceholder} variant="label" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
