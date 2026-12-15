import React from 'react';
import { Phone, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';

export const ProminentCtaSection: React.FC = () => {
  return (
    <section className="relative py-16 sm:py-20 bg-[#0F292E] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(13,110,110,0.35),transparent_55%),radial-gradient(circle_at_85%_80%,rgba(184,147,90,0.16),transparent_50%)]"
      />
      <div className="relative max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] text-[#D7B98A]">
          <TypewriterText text="SK AURA DENTAL · KALIKAPUR, KOLKATA" variant="eyebrow" />
        </p>

        <h2 className="mt-3 font-display text-[2rem] sm:text-[2.75rem] leading-[1.14] font-semibold tracking-tight text-white text-balance max-w-2xl mx-auto">
          <TypewriterText text="Give Your Smile the Care It Deserves" variant="heading" />
        </h2>

        <p className="mt-4 text-base sm:text-[17px] leading-[1.68] text-[#D2DFE1] max-w-2xl mx-auto">
          <TypewriterText
            text="Take the next step towards better oral health. Connect with SK Aura Dental to discuss your dental concerns and appointment availability."
            variant="body"
          />
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[50px] text-sm font-semibold tracking-wide text-[#0F292E] bg-[#D7B98A] hover:bg-[#E4C99F] rounded-lg transition-colors duration-150 whitespace-nowrap tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <TypewriterText text="CALL +917002149454" variant="label" inline />
          </a>

          <a
            href="#book-appointment"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[50px] text-sm font-semibold tracking-wide text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <TypewriterText text="Request Consultation" variant="label" inline />
          </a>
        </div>
      </div>
    </section>
  );
};
