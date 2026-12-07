import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/galleryAndFaqs';
import { FAQ_SECTION_CONTENT } from '../data/siteContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#FAF6F0] border-b border-[#E3D8CA]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#6D5547] mb-2">
              {FAQ_SECTION_CONTENT.eyebrow}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#2C1E16] tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              {FAQ_SECTION_CONTENT.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#6D5547] leading-relaxed">
              {FAQ_SECTION_CONTENT.subtitle}
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E3D8CA] border-t border-b border-[#E3D8CA]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B56E2E]"
                  >
                    <span className="font-display text-lg font-medium text-[#2C1E16]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#6D5547] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-base text-[#6D5547] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
