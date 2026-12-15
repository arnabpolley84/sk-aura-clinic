import React from 'react';
import { MapPin, Phone, Star, Clock, HeartHandshake, Navigation } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';
import { ClinicalImage } from './ClinicVisuals';
import { TypewriterText } from './TypewriterText';

export const ClinicLocationSection: React.FC = () => {
  return (
    <section id="clinic-location" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#DCE5E4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#0D6E6E]">
            <TypewriterText text="CLINIC LOCATION & INFORMATION" variant="eyebrow" />
          </p>
          <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.45rem] leading-[1.16] font-semibold tracking-tight text-[#0F292E] text-balance">
            <TypewriterText text="Visit SK Aura Dental" variant="heading" />
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-[#42575B]">
            <TypewriterText
              text="Conveniently located on Kalikapur Road in Haltu, Kolkata. Reach out before visiting to confirm consultation timings."
              variant="body"
            />
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <article className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#DCE5E4] bg-[#F8FAF9] flex flex-col">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#EEF3F2]">
              <ClinicalImage
                src={CLINIC_IMAGES.clinicInterior}
                alt="SK Aura Dental clinic interior in Kalikapur, Kolkata"
                className="w-full h-full object-cover object-center"
                fallbackTitle={CLINIC_INFO.name}
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-[#0F292E]">
                    <TypewriterText text={CLINIC_INFO.name} variant="heading" inline />
                  </h3>
                  <span className="text-sm font-medium text-[#526669]">
                    <TypewriterText text={CLINIC_INFO.bengaliName} variant="label" inline />
                  </span>
                </div>

                <dl className="mt-5 space-y-4 text-sm text-[#354B4F]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#0D6E6E] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F292E]">Address</dt>
                      <dd className="mt-0.5 leading-relaxed">
                        <TypewriterText text={CLINIC_INFO.address} variant="body" />
                      </dd>
                      <dd className="mt-0.5 text-xs text-[#526669]">
                        <TypewriterText text={`Google Plus Code: ${CLINIC_INFO.plusCode}`} variant="label" />
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#0D6E6E] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F292E]">Phone</dt>
                      <dd className="mt-0.5 tabular-nums">
                        <a href={CLINIC_INFO.phoneHref} className="hover:text-[#0D6E6E] font-medium">
                          <TypewriterText text={CLINIC_INFO.phoneDisplay} variant="label" inline />
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Star className="w-4 h-4 text-[#B8935A] fill-[#B8935A] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F292E]">Google Rating</dt>
                      <dd className="mt-0.5 tabular-nums">
                        <TypewriterText text="5.0/5 from 80 reviews" variant="label" />
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#0D6E6E] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F292E]">Opening Information</dt>
                      <dd className="mt-0.5 leading-relaxed">
                        <TypewriterText
                          text="Listed as opening at 10:00 AM on Wednesday. Please call the clinic to confirm full weekly consultation hours."
                          variant="body"
                        />
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <HeartHandshake className="w-4 h-4 text-[#0D6E6E] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F292E]">Additional Information</dt>
                      <dd className="mt-0.5">
                        <TypewriterText text={CLINIC_INFO.inclusivity} variant="label" />
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="pt-4 border-t border-[#DCE5E4] flex flex-col sm:flex-row gap-3">
                <a
                  href={CLINIC_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg text-sm font-semibold text-white bg-[#0D6E6E] hover:bg-[#0A5454] transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <TypewriterText text="Get Directions" variant="label" inline />
                </a>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg text-sm font-semibold text-[#0F292E] bg-white hover:bg-[#EEF3F2] border border-[#C6D5D3] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#0D6E6E] shrink-0" aria-hidden="true" />
                  <TypewriterText text="Call Clinic" variant="label" inline />
                </a>
              </div>
            </div>
          </article>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#DCE5E4] bg-[#F8FAF9] flex flex-col min-h-[380px]">
            <iframe
              title="SK Aura Dental location map on Kalikapur Road, Haltu, Kolkata"
              src={CLINIC_INFO.mapsEmbedUrl}
              className="w-full flex-1 min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="px-5 py-3.5 bg-white border-t border-[#DCE5E4] flex flex-wrap items-center justify-between gap-2 text-xs text-[#526669]">
              <span>Plus Code: {CLINIC_INFO.plusCode}</span>
              <a
                href={CLINIC_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0D6E6E] hover:underline whitespace-nowrap"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
