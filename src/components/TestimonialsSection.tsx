import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CONCEPT_PILLARS } from '../data/galleryAndFaqs';
import { CONCEPT_NOTES_CONTENT } from '../data/siteContent';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = CONCEPT_PILLARS[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + CONCEPT_PILLARS.length) % CONCEPT_PILLARS.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % CONCEPT_PILLARS.length);
  };

  if (!current) return null;

  return (
    <section className="py-20 sm:py-28 bg-[#FAF6F0] border-b border-[#E3D8CA]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B56E2E] mb-2.5">
                {CONCEPT_NOTES_CONTENT.eyebrow}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[#2C1E16] tracking-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                {CONCEPT_NOTES_CONTENT.heading}
              </h2>
              <p className="text-xs text-[#856B5C] leading-relaxed">
                {CONCEPT_NOTES_CONTENT.helperNote}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous concept pillar"
                className="w-11 h-11 border border-[#D4C5B4] flex items-center justify-center text-[#2C1E16] hover:bg-[#2C1E16] hover:text-[#FAF6F0] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next concept pillar"
                className="w-11 h-11 border border-[#D4C5B4] flex items-center justify-center text-[#2C1E16] hover:bg-[#2C1E16] hover:text-[#FAF6F0] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="ml-2 text-xs font-medium text-[#6D5547] tabular-nums">
                0{activeIndex + 1} / 0{CONCEPT_PILLARS.length}
              </span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-[#2C1E16] pt-8 pb-8 border-b border-[#E3D8CA]">
              <p
                className="font-display text-2xl sm:text-3xl lg:text-[34px] leading-[1.32] text-[#2C1E16] font-normal mb-8"
                style={{ textWrap: 'balance' }}
              >
                {current.quote}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
                <span className="font-semibold text-[#2C1E16]">{current.title}</span>
                <span className="text-xs font-medium text-[#B56E2E]">{current.tag}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              {CONCEPT_PILLARS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`text-left py-2 border-t-2 transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#B56E2E] text-[#2C1E16]'
                        : 'border-transparent text-[#856B5C] hover:text-[#2C1E16]'
                    }`}
                  >
                    <p className="text-xs font-semibold">{item.title}</p>
                    <p className="text-xs truncate mt-0.5 text-[#6D5547]">{item.tag}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
