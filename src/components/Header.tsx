import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { CLINIC_INFO, NAV_ITEMS } from '../data/clinicData';
import { ClinicLogoMark } from './ClinicVisuals';
import { TypewriterText } from './TypewriterText';

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#DCE5E4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        <div className="flex items-center justify-between gap-4 xl:gap-8 min-h-[48px]">
          <a
            href="#home"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D6E6E]"
          >
            <ClinicLogoMark className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#0F292E] whitespace-nowrap shrink-0">
              <TypewriterText text={CLINIC_INFO.name} variant="nav" immediate inline />
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-5 2xl:gap-6 text-[13.5px] font-medium text-[#354B4F]"
          >
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#0D6E6E] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#0D6E6E] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D6E6E]"
              >
                <TypewriterText text={item.label} variant="nav" immediate delayMs={idx * 25} inline />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#book-appointment"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold tracking-wide text-white bg-[#0D6E6E] hover:bg-[#0A5454] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
            >
              <TypewriterText text="Book Appointment" variant="nav" immediate delayMs={150} inline />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE5E4] text-[#0F292E] hover:bg-[#EEF3F2] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="xl:hidden mt-3 pt-3 pb-2 border-t border-[#DCE5E4]"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className="flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium text-[#1A2B2E] hover:bg-[#EEF3F2] hover:text-[#0D6E6E] whitespace-nowrap transition-colors"
                  >
                    <TypewriterText text={item.label} variant="nav" immediate inline />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 pt-3 border-t border-[#DCE5E4] flex flex-col sm:flex-row gap-2.5">
              <a
                href="#book-appointment"
                onClick={handleLinkClick}
                className="flex-1 inline-flex items-center justify-center px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold text-white bg-[#0D6E6E] hover:bg-[#0A5454] whitespace-nowrap transition-colors"
              >
                <TypewriterText text="Book Appointment" variant="nav" immediate inline />
              </a>
              <a
                href={CLINIC_INFO.phoneHref}
                onClick={handleLinkClick}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold text-[#0F292E] border border-[#DCE5E4] hover:bg-[#EEF3F2] whitespace-nowrap transition-colors"
              >
                <Phone className="w-4 h-4 text-[#0D6E6E] shrink-0" />
                <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
