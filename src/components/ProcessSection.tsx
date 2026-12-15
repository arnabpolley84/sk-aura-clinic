import React from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/clinicData';
import { ClinicalImage } from './ClinicVisuals';
import { TypewriterText } from './TypewriterText';

export const ProcessSection: React.FC = () => {
  return (
    <section id="care-process" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAF9] border-b border-[#DCE5E4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#0D6E6E]">
            <TypewriterText text="PERSONALIZED | PATIENT-FOCUSED | PROFESSIONAL" variant="eyebrow" />
          </p>
          <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.45rem] leading-[1.16] font-semibold tracking-tight text-[#0F292E] text-balance">
            <TypewriterText text="Our Step-by-Step Dental Care Process" variant="heading" />
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-[#42575B]">
            <TypewriterText
              text="Your dental care journey begins with understanding your concerns and discussing appropriate treatment options."
              variant="body"
            />
          </p>
        </div>

        <div className="relative mt-14 space-y-10 lg:space-y-14">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-px -translate-x-1/2 bg-[#C8D7D5]"
          />

          {PROCESS_STEPS.map((step, index) => {
            const isReversed = index % 2 === 1;
            const numDisplay = `0${index + 1}`;
            return (
              <motion.div
                key={step.stepNumber}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center"
              >
                <div
                  aria-hidden="true"
                  className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0F292E] text-white font-display text-sm font-semibold items-center justify-center border-4 border-[#F8FAF9] z-10 tabular-nums"
                >
                  {numDisplay}
                </div>

                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:col-start-8 lg:order-2' : 'lg:col-start-1 lg:order-1'
                  }`}
                >
                  <div className="rounded-2xl overflow-hidden border border-[#DCE5E4] bg-white aspect-[4/3]">
                    <ClinicalImage
                      src={step.image}
                      alt={step.imageAlt}
                      className={`w-full h-full object-cover ${step.imageFocus ?? 'object-center'}`}
                      fallbackTitle={step.title}
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:col-start-1 lg:order-1' : 'lg:col-start-8 lg:order-2'
                  }`}
                >
                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#DCE5E4]">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-xs font-semibold tracking-[0.14em] text-[#0D6E6E]">
                        <TypewriterText text={step.stepNumber} variant="label" inline />
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-display text-4xl sm:text-5xl font-semibold text-[#DCE5E4] leading-none tabular-nums select-none"
                      >
                        {numDisplay}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-[#0F292E] leading-snug">
                      <TypewriterText text={step.title} variant="heading" />
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-[1.68] text-[#42575B]">
                      <TypewriterText text={step.description} variant="body" />
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
