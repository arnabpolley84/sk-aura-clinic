import React from 'react';
import { CLINIC_IMAGES, COMMON_DENTAL_PROBLEMS } from '../data/clinicData';
import { ClinicalImage, DentalProblemIcon } from './ClinicVisuals';
import { TypewriterText } from './TypewriterText';

export const CommonProblemsSection: React.FC = () => {
  return (
    <section id="common-problems" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#DCE5E4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#0D6E6E]">
              <TypewriterText text="UNDERSTAND YOUR DENTAL HEALTH" variant="eyebrow" />
            </p>
            <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.4rem] leading-[1.16] font-semibold tracking-tight text-[#0F292E] text-balance">
              <TypewriterText text="Common Dental Problems You Should Not Ignore" variant="heading" />
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#42575B]">
              <TypewriterText
                text="Dental problems can affect daily comfort, eating habits, and overall oral health. Understanding common symptoms can help you seek appropriate professional advice."
                variant="body"
              />
            </p>

            <div className="mt-7 rounded-2xl overflow-hidden border border-[#DCE5E4] bg-[#F8FAF9] aspect-[4/3]">
              <ClinicalImage
                src={CLINIC_IMAGES.dentalExamination}
                alt="Dentist examining teeth gently with a dental mirror"
                className="w-full h-full object-cover object-center"
                fallbackTitle="Dental Examination"
              />
            </div>

            <div className="mt-5 p-5 rounded-xl bg-[#F8FAF9] border border-[#DCE5E4]">
              <p className="text-sm leading-relaxed text-[#42575B]">
                <TypewriterText
                  text="Experiencing persistent discomfort, sensitivity, or swelling? Early consultation helps clarify what is happening and what care options fit best."
                  variant="body"
                />
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {COMMON_DENTAL_PROBLEMS.map((problem) => (
              <article
                key={problem.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#F8FAF9] border border-[#DCE5E4] hover:bg-white hover:border-[#0D6E6E]/45 transition-colors duration-150"
              >
                <div className="flex items-start gap-4">
                  <DentalProblemIcon iconKey={problem.iconKey} />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-[#0F292E]">
                      <TypewriterText text={problem.title} variant="heading" />
                    </h3>
                    <p className="mt-2 text-sm leading-[1.65] text-[#42575B]">
                      <TypewriterText text={problem.description} variant="body" />
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
