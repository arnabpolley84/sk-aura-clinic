import React, { useState } from 'react';
import { MoveHorizontal, Check } from 'lucide-react';
import { CLINIC_IMAGES, SMILE_BENEFITS } from '../data/clinicData';
import { ClinicalImage } from './ClinicVisuals';
import { TypewriterText } from './TypewriterText';

export const BeforeAfterSection: React.FC = () => {
  const [sliderPos, setSliderPos] = useState<number>(52);

  return (
    <section id="smile-transformation" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#DCE5E4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#0D6E6E]">
            <TypewriterText text="SMILE TRANSFORMATION" variant="eyebrow" />
          </p>
          <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.45rem] leading-[1.16] font-semibold tracking-tight text-[#0F292E] text-balance">
            <TypewriterText text="Discover the Possibilities of Dental Smile Transformations" variant="heading" />
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-[#DCE5E4] bg-[#F8FAF9] aspect-[4/3] select-none">
              {/* After layer (full right/base) */}
              <div className="absolute inset-0">
                <ClinicalImage
                  src={CLINIC_IMAGES.healthySmile}
                  alt="Illustrative healthy natural smile comparison (After visual)"
                  className="w-full h-full object-cover object-top"
                  fallbackTitle="Illustrative After Smile"
                />
              </div>

              {/* Before layer (clipped on left, illustrative unwhitened warm-tone visual) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <ClinicalImage
                  src={CLINIC_IMAGES.healthySmile}
                  alt="Illustrative dental tone comparison (Before visual)"
                  className="w-full h-full object-cover object-top sepia-[0.34] saturate-[0.82] brightness-[0.9] contrast-[0.95]"
                  fallbackTitle="Illustrative Before Smile"
                />
              </div>

              {/* Divider Line & Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.35)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#0F292E] border border-[#DCE5E4] shadow-md flex items-center justify-center">
                  <MoveHorizontal className="w-4 h-4" />
                </div>
              </div>

              {/* Labels */}
              <div className="pointer-events-none absolute top-3.5 left-3.5 px-3 py-1 rounded-md bg-[#0F292E]/85 text-white text-xs font-semibold tracking-wide">
                Before (Illustrative)
              </div>
              <div className="pointer-events-none absolute top-3.5 right-3.5 px-3 py-1 rounded-md bg-[#0D6E6E]/90 text-white text-xs font-semibold tracking-wide">
                After (Illustrative)
              </div>

              {/* Accessible Range Control */}
              <input
                type="range"
                min={8}
                max={92}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Compare illustrative before and after smile visual"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-4 text-xs text-[#526669]">
              <span>Drag or slide to compare illustrative views</span>
              <span className="tabular-nums font-medium">{sliderPos}% / {100 - sliderPos}%</span>
            </div>

            <p className="mt-3 p-3.5 rounded-xl bg-[#F8FAF9] border border-[#DCE5E4] text-xs leading-relaxed text-[#526669]">
              <TypewriterText
                text="Note: Illustrative dental photography shown for educational comparison only — not an actual SK Aura Dental patient result. Individual dental outcomes depend on clinical assessment and cannot be guaranteed."
                variant="label"
              />
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {SMILE_BENEFITS.map((benefit, idx) => (
              <article
                key={benefit.title}
                className="p-5 sm:p-6 rounded-2xl bg-[#F8FAF9] border border-[#DCE5E4] flex items-start gap-4"
              >
                <div className="w-9 h-9 rounded-lg bg-[#0D6E6E] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#B8935A] font-semibold tabular-nums mb-1">
                    <span>0{idx + 1}</span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#0F292E]">
                    <TypewriterText text={benefit.title} variant="heading" />
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-[15px] leading-[1.65] text-[#42575B]">
                    <TypewriterText text={benefit.description} variant="body" />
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
