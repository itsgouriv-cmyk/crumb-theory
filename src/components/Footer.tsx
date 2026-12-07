import { BAKERY_INFO, FOOTER_CONTENT } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="bg-[#2C1E16] text-[#FAF6F0] pt-16 sm:pt-24 pb-12">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-[#463327]">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5A96E] mb-3">
              {FOOTER_CONTENT.eyebrow}
            </p>
            <p className="text-base text-[#D6C5B5] leading-relaxed max-w-sm">
              {BAKERY_INFO.tagline}
            </p>
            <p className="text-xs text-[#A89281] mt-4 leading-relaxed max-w-sm">
              Freshly baked in small batches. Custom cake pre-orders recommended in advance.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#D6C5B5] mb-4">
              {FOOTER_CONTENT.menuColumnTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6F0]/90">
              {FOOTER_CONTENT.menuLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-[#E5A96E] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#D6C5B5] mb-4">
              Bakehouse
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6F0]/90">
              {FOOTER_CONTENT.bakehouseLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-[#E5A96E] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="py-10 sm:py-14 border-b border-[#463327]">
          <a
            href="#top"
            className="block font-[monospace] text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.95] tracking-[-0.03em] font-semibold text-[#FAF6F0]/95 hover:text-[#E5A96E] transition-colors"
          >
            {BAKERY_INFO.name}
          </a>
        </div>

        <div className="pt-8 text-xs text-[#A89281]">
          <p>© {new Date().getFullYear()} {BAKERY_INFO.name}.</p>
        </div>
      </div>
    </footer>
  );
}
