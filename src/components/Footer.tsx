import React from 'react';
import { Phone, MapPin, Star, HeartHandshake, Navigation, Calendar } from 'lucide-react';
import { CLINIC_INFO, NAV_ITEMS, TREATMENT_CATEGORIES } from '../data/clinicData';
import { ClinicLogoMark } from './ClinicVisuals';
import { TypewriterText } from './TypewriterText';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B2024] text-[#D2DFE1]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <ClinicLogoMark className="w-10 h-10 shrink-0" />
              <div>
                <div className="font-display text-xl font-semibold text-white">
                  <TypewriterText text={CLINIC_INFO.name} variant="heading" inline />
                </div>
                <div className="text-sm text-[#D7B98A]">
                  <TypewriterText text={CLINIC_INFO.bengaliName} variant="label" inline />
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-[1.7] text-[#B4C7CA] max-w-sm">
              <TypewriterText
                text="Patient-focused dental clinic in Kalikapur, Kolkata providing comfortable, gentle, and reassuring dental consultations and care."
                variant="body"
              />
            </p>

            <div className="mt-5 space-y-2 text-xs text-[#D2DFE1]">
              <div className="flex items-center gap-2 tabular-nums">
                <Star className="w-4 h-4 fill-[#B8935A] text-[#B8935A] shrink-0" aria-hidden="true" />
                <span>5.0/5 Google Rating · 80 Reviews</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-[#D7B98A] shrink-0" aria-hidden="true" />
                <span>{CLINIC_INFO.inclusivity}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-semibold text-white mb-4">
              <TypewriterText text="Quick Links" variant="heading" />
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-[#D7B98A] transition-colors">
                    <TypewriterText text={item.label} variant="label" inline />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-white mb-4">
              <TypewriterText text="Dental Care Categories" variant="heading" />
            </h3>
            <ul className="space-y-2.5 text-sm">
              {TREATMENT_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <a href="#dental-options" className="hover:text-[#D7B98A] transition-colors">
                    <TypewriterText text={cat.title} variant="label" inline />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-base font-semibold text-white">
              <TypewriterText text="Clinic Contact" variant="heading" />
            </h3>

            <div className="space-y-3 text-sm">
              <a
                href={CLINIC_INFO.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#D7B98A] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D7B98A] shrink-0" aria-hidden="true" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D7B98A] mt-1 shrink-0" aria-hidden="true" />
                <span className="leading-relaxed text-[#B4C7CA]">
                  <TypewriterText text={CLINIC_INFO.address} variant="body" />
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-2.5">
              <a
                href="#book-appointment"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg text-xs font-semibold text-[#0F292E] bg-[#D7B98A] hover:bg-[#E4C99F] transition-colors whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Book Appointment</span>
              </a>
              <a
                href={CLINIC_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg text-xs font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9AB0AF]">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.name} ({CLINIC_INFO.bengaliName}). All rights reserved.
          </p>
          <p>443, Kalikapur Rd, Sukhpally, Haltu, Kolkata 700078</p>
        </div>
      </div>
    </footer>
  );
};
