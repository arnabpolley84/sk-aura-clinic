import React from 'react';
import { Phone, MapPin, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';

export const SecondaryCtaSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#14363D] text-white border-b border-[#0B2024]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#D7B98A]">
              <TypewriterText text="KALIKAPUR · HALTU · KOLKATA 700078" variant="eyebrow" />
            </p>
            <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.45rem] leading-[1.16] font-semibold tracking-tight text-white text-balance">
              <TypewriterText text="Your Journey Towards a Healthier Smile Starts Here" variant="heading" />
            </h2>
            <p className="mt-3.5 text-base leading-[1.68] text-[#D2DFE1] max-w-2xl">
              <TypewriterText
                text="Experience a welcoming dental care environment at SK Aura Dental, Kalikapur, Kolkata."
                variant="body"
              />
            </p>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm text-[#D2DFE1]">
              <span className="inline-flex items-center gap-2 tabular-nums">
                <Phone className="w-4 h-4 text-[#D7B98A] shrink-0" aria-hidden="true" />
                <TypewriterText text={CLINIC_INFO.phoneDisplay} variant="label" inline />
              </span>
              <span className="inline-flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D7B98A] shrink-0 mt-0.5" aria-hidden="true" />
                <TypewriterText text={CLINIC_INFO.shortAddress} variant="label" inline />
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row flex-wrap gap-3 lg:justify-end">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-[#0F292E] bg-[#D7B98A] hover:bg-[#E4C99F] rounded-lg transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <TypewriterText text="Call Us" variant="label" inline />
            </a>

            <a
              href="#clinic-location"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <TypewriterText text="Visit Our Clinic" variant="label" inline />
            </a>

            <a
              href="#book-appointment"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-white bg-[#0D6E6E] hover:bg-[#0A5454] rounded-lg transition-colors whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <TypewriterText text="Book Appointment" variant="label" inline />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
