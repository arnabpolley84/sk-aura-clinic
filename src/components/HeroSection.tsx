import React from 'react';
import { Phone, Calendar, Star, MapPin, HeartHandshake } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';
import { ClinicalImage } from './ClinicVisuals';
import { TypewriterText } from './TypewriterText';

export const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative bg-[#F8FAF9] border-b border-[#DCE5E4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-[13px] font-medium text-[#354B4F] mb-5">
              <span className="inline-flex items-center gap-1.5 text-[#0F292E] font-semibold tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#B8935A] text-[#B8935A] shrink-0" aria-hidden="true" />
                <TypewriterText text="5.0 Google Rating" variant="label" immediate inline />
              </span>
              <span aria-hidden="true" className="text-[#9AB0AF]">
                ·
              </span>
              <span className="tabular-nums">
                <TypewriterText text="80 Patient Reviews" variant="label" immediate delayMs={60} inline />
              </span>
              <span aria-hidden="true" className="text-[#9AB0AF]">
                ·
              </span>
              <span>
                <TypewriterText text="LGBTQ+ Friendly Clinic" variant="label" immediate delayMs={120} inline />
              </span>
            </div>

            <h1 className="font-display text-[2rem] sm:text-[2.65rem] lg:text-[3.35rem] leading-[1.12] font-semibold tracking-tight text-[#0F292E] text-balance max-w-2xl">
              <TypewriterText
                text="Your Smile Deserves Expert Dental Care"
                variant="heading"
                immediate
                showCaret
              />
            </h1>

            <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-[#42575B] max-w-xl">
              <TypewriterText
                text="Discover personalized dental care at SK Aura Dental, Kolkata. Experience a welcoming environment, professional attention, and a patient-focused approach to maintaining healthy teeth and beautiful smiles."
                variant="body"
                immediate
                delayMs={120}
              />
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#book-appointment"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-white bg-[#0D6E6E] hover:bg-[#0A5454] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
              >
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <TypewriterText text="Book an Appointment" variant="label" immediate delayMs={180} inline />
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#0F292E] bg-white hover:bg-[#EEF3F2] border border-[#C6D5D3] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
              >
                <Phone className="w-4 h-4 text-[#0D6E6E] shrink-0" aria-hidden="true" />
                <TypewriterText text={`Call Now · ${CLINIC_INFO.phoneDisplay}`} variant="label" immediate delayMs={220} inline />
              </a>
            </div>

            <p className="mt-5 text-xs sm:text-[13px] text-[#526669]">
              <TypewriterText
                text={`${CLINIC_INFO.name} (${CLINIC_INFO.bengaliName}) · ${CLINIC_INFO.shortAddress}`}
                variant="label"
                immediate
                delayMs={260}
              />
            </p>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-[#DCE5E4] bg-[#EEF3F2] aspect-[16/10] lg:aspect-auto lg:min-h-[460px] lg:h-full">
              <ClinicalImage
                src={CLINIC_IMAGES.heroConsultation}
                alt="Dentist consulting warmly with a smiling patient at SK Aura Dental"
                className="w-full h-full object-cover object-center"
                fallbackTitle={CLINIC_INFO.name}
              />
            </div>
          </div>
        </div>

        <div className="mt-8 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#DCE5E4] rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#DCE5E4]">
          <div className="p-4 sm:p-5 flex items-start gap-3">
            <Star className="w-5 h-5 text-[#B8935A] fill-[#B8935A] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <div className="text-sm font-semibold text-[#0F292E] tabular-nums">
                <TypewriterText text="5.0 / 5 Google Rating" variant="label" immediate />
              </div>
              <div className="text-xs text-[#526669] mt-0.5 tabular-nums">
                <TypewriterText text="Based on 80 patient reviews" variant="label" immediate delayMs={50} />
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-start gap-3 sm:border-t lg:border-t-0 border-[#DCE5E4]">
            <HeartHandshake className="w-5 h-5 text-[#0D6E6E] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <div className="text-sm font-semibold text-[#0F292E]">
                <TypewriterText text="LGBTQ+ Friendly" variant="label" immediate />
              </div>
              <div className="text-xs text-[#526669] mt-0.5">
                <TypewriterText text="Inclusive, welcoming clinic space" variant="label" immediate delayMs={50} />
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-start gap-3 sm:border-t lg:border-t-0 border-[#DCE5E4]">
            <MapPin className="w-5 h-5 text-[#0D6E6E] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <div className="text-sm font-semibold text-[#0F292E]">
                <TypewriterText text="Kalikapur, Kolkata" variant="label" immediate />
              </div>
              <div className="text-xs text-[#526669] mt-0.5">
                <TypewriterText text="443, Kalikapur Rd, Haltu 700078" variant="label" immediate delayMs={50} />
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-start gap-3 sm:border-t lg:border-t-0 border-[#DCE5E4]">
            <Phone className="w-5 h-5 text-[#0D6E6E] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <div className="text-sm font-semibold text-[#0F292E] tabular-nums">
                <TypewriterText text={CLINIC_INFO.phoneDisplay} variant="label" immediate />
              </div>
              <div className="text-xs text-[#526669] mt-0.5">
                <TypewriterText text="Direct clinic enquiry line" variant="label" immediate delayMs={50} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
