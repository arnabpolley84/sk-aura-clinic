import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { CLINIC_INFO, TESTIMONIALS } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeReview = TESTIMONIALS[activeIndex];

  return (
    <section id="patient-reviews" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAF9] border-b border-[#DCE5E4]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#0D6E6E]">
              <TypewriterText text="OUR TESTIMONIALS" variant="eyebrow" />
            </p>
            <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.45rem] leading-[1.16] font-semibold tracking-tight text-[#0F292E] text-balance">
              <TypewriterText text="What Our Patients Say About Us" variant="heading" />
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-[#42575B]">
              <TypewriterText
                text="Discover what patients have shared about their experiences at SK Aura Dental."
                variant="body"
              />
            </p>
          </div>

          <div className="flex items-center gap-4 border border-[#DCE5E4] bg-white rounded-xl px-5 py-3.5 shrink-0">
            <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-[#B8935A] text-[#B8935A]" aria-hidden="true" />
              ))}
            </div>
            <div className="text-sm text-[#0F292E] tabular-nums">
              <span className="font-semibold">{CLINIC_INFO.rating}</span>
              <span className="mx-2 text-[#9AB0AF]">·</span>
              <span className="text-[#526669]">{CLINIC_INFO.reviewCount} Google Reviews</span>
            </div>
          </div>
        </div>

        {/* Active Featured Carousel Card */}
        <div className="mt-10 rounded-2xl bg-white border border-[#DCE5E4] p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex-1">
              <Quote className="w-8 h-8 text-[#B8935A]/70 mb-4" aria-hidden="true" />
              <div className="flex items-center gap-1 mb-4" aria-label={`${activeReview.rating} out of 5 stars`}>
                {Array.from({ length: activeReview.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#B8935A] text-[#B8935A]" aria-hidden="true" />
                ))}
              </div>

              <blockquote className="font-display text-xl sm:text-2xl leading-[1.45] text-[#0F292E]">
                “{activeReview.quote}”
              </blockquote>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-semibold text-[#0F292E]">{activeReview.author}</span>
                <span aria-hidden="true" className="text-[#9AB0AF]">
                  ·
                </span>
                <span className="text-[#526669]">{activeReview.context}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous patient review"
                className="w-11 h-11 rounded-lg border border-[#C6D5D3] bg-white hover:bg-[#EEF3F2] text-[#0F292E] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next patient review"
                className="w-11 h-11 rounded-lg border border-[#C6D5D3] bg-white hover:bg-[#EEF3F2] text-[#0F292E] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#EEF3F2] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((review, idx) => (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show review by ${review.author}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? 'w-8 bg-[#0D6E6E]' : 'w-2.5 bg-[#C6D5D3] hover:bg-[#9AB0AF]'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-[#526669] tabular-nums">
              {activeIndex + 1} / {TESTIMONIALS.length}
            </span>
          </div>
        </div>

        {/* All 3 Verified Reviews Overview Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((review, idx) => (
            <button
              key={review.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer flex flex-col justify-between ${
                idx === activeIndex
                  ? 'bg-white border-[#0D6E6E]'
                  : 'bg-white/70 border-[#DCE5E4] hover:bg-white hover:border-[#0D6E6E]/45'
              }`}
            >
              <div>
                <div className="flex items-center gap-1 mb-3" aria-hidden="true">
                  {Array.from({ length: review.rating }).map((_, sIdx) => (
                    <Star key={sIdx} className="w-3.5 h-3.5 fill-[#B8935A] text-[#B8935A]" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[#354B4F]">
                  <TypewriterText text={`“${review.quote}”`} variant="body" />
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#EEF3F2] text-xs">
                <div className="font-semibold text-[#0F292E]">
                  <TypewriterText text={review.author} variant="label" />
                </div>
                <div className="text-[#526669] mt-0.5">
                  <TypewriterText text={review.context} variant="label" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
