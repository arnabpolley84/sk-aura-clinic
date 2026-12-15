import React from 'react';
import { CLINIC_IMAGES, CLINIC_INFO, WHY_CHOOSE_ITEMS } from '../data/clinicData';
import { ClinicalImage } from './ClinicVisuals';
import { TypewriterText } from './TypewriterText';

export const WhyChooseSection: React.FC = () => {
  return (
    <section id="why-choose-us" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAF9] border-b border-[#DCE5E4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#0D6E6E]">
                <TypewriterText text="PATIENT-CENTERED | COMFORTABLE | TRUSTWORTHY" variant="eyebrow" />
              </p>
              <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.4rem] leading-[1.16] font-semibold tracking-tight text-[#0F292E] text-balance">
                <TypewriterText text="Why Choose SK Aura Dental?" variant="heading" />
              </h2>
              <p className="mt-4 text-base leading-[1.65] text-[#42575B]">
                <TypewriterText
                  text="Choosing the right dental clinic is important for your oral health. SK Aura Dental aims to provide a welcoming and comfortable environment for patients seeking dental care."
                  variant="body"
                />
              </p>
            </div>

            <div className="flex-1 min-h-[280px] rounded-2xl overflow-hidden border border-[#DCE5E4] bg-white">
              <ClinicalImage
                src={CLINIC_IMAGES.clinicInterior}
                alt="Clean and welcoming dental treatment suite at SK Aura Dental"
                className="w-full h-full object-cover object-center"
                fallbackTitle={CLINIC_INFO.name}
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <article
                key={item.id}
                className="p-6 rounded-2xl bg-white border border-[#DCE5E4] flex flex-col justify-between hover:border-[#0D6E6E]/45 transition-colors duration-150"
              >
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#B8935A] tabular-nums">
                    <TypewriterText text={item.number} variant="label" inline />
                  </span>
                  <h3 className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#0F292E]">
                    <TypewriterText text={item.title} variant="heading" />
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#42575B]">
                    <TypewriterText text={item.description} variant="body" />
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
