"use client";

import { useState } from "react";
import { BrandMark, PhoneIcon, CloseIcon } from "./Icons";
import { AGENCY_PROFILE } from "../lib/clinic-data";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#breeding", label: "Cow Breeding" },
  { href: "#proof", label: "Proof Gallery" },
  { href: "#professionals", label: "Professionals" },
  { href: "#contact", label: "Contact Agency" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#dfd8ca]/80 bg-[#f7f5ef]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3">
          <BrandMark className="h-10 w-10 shrink-0" />
          <div>
            <span className="font-display block text-base font-semibold tracking-tight text-[#143326] sm:text-lg">
              {AGENCY_PROFILE.shortName}
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#526058] uppercase">
              Livestock &amp; Bovine Care • Adamawa
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#2c3a32] transition-colors hover:text-[#143326]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${AGENCY_PROFILE.dispatchPhone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#cfc6b4] bg-white px-3.5 py-2 text-xs font-semibold text-[#143326] transition-colors hover:border-[#143326]"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-[#c2882b]" />
            {AGENCY_PROFILE.dispatchPhone}
          </a>
          <a
            href="#contact"
            className="rounded-full bg-[#143326] px-4 py-2 text-sm font-semibold text-[#f7f5ef] shadow-sm transition-colors hover:bg-[#1f4d3a]"
          >
            Book Agency Dispatch
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#d6cfc0] bg-white p-2 text-[#143326] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#dfd8ca] bg-[#f7f5ef] px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#18231d] hover:bg-[#efeae0]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#dfd8ca] pt-3">
              <a
                href={`tel:${AGENCY_PROFILE.dispatchPhone.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#cfc6b4] bg-white px-4 py-2.5 text-sm font-semibold text-[#143326]"
              >
                <PhoneIcon className="h-4 w-4 text-[#c2882b]" />
                Agency Desk: {AGENCY_PROFILE.dispatchPhone}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#143326] px-4 py-2.5 text-center text-sm font-semibold text-[#f7f5ef]"
              >
                Book Agency Dispatch
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
