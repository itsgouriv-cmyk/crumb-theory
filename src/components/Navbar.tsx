import { useState, type MouseEvent } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BAKERY_INFO, NAVIGATION_CONTENT } from '../data/siteContent';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMobile = false,
  ) => {
    if (closeMobile) {
      setMobileMenuOpen(false);
    }

    if (href.startsWith('#') && href.length > 1) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        e.preventDefault();
        const prefersReduced = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;
        target.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
        window.history.replaceState(null, '', href);
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#E3D8CA]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-mono text-[28px] leading-[35px] text-center text-[#591e1e] font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B56E2E]"
        >
          {BAKERY_INFO.name}
        </a>

        {/* Zone 2: Minimal Single-line Category & Editorial Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6D5547]"
        >
          {NAVIGATION_CONTENT.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative py-1 hover:text-[#2C1E16] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#B56E2E] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B56E2E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag with ${cartCount} items`}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] bg-[#2C1E16] text-[#FAF6F0] text-sm font-medium hover:bg-[#B56E2E] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B56E2E]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{NAVIGATION_CONTENT.bagLabel}</span>
            <span className="tabular-nums text-[#E9D7C2]">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#2C1E16] hover:bg-[#F2EAE0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B56E2E]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#E3D8CA] bg-[#FAF6F0] px-5 py-3 flex flex-col gap-1"
        >
          {NAVIGATION_CONTENT.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href, true)}
              className="px-2 py-2.5 min-h-[44px] flex items-center text-base font-medium text-[#2C1E16] hover:text-[#B56E2E] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={NAVIGATION_CONTENT.mobileExtraLink.href}
            onClick={(e) =>
              handleNavClick(e, NAVIGATION_CONTENT.mobileExtraLink.href, true)
            }
            className="px-2 py-2.5 min-h-[44px] flex items-center text-base font-medium text-[#6D5547] hover:text-[#2C1E16] transition-colors"
          >
            {NAVIGATION_CONTENT.mobileExtraLink.label}
          </a>
        </nav>
      )}
    </header>
  );
}
