import { AGENCY_PROFILE } from "../lib/clinic-data";
import { BrandMark, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-[#10241b] text-[#e5e9e6]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark className="h-10 w-10" />
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  {AGENCY_PROFILE.name}
                </p>
                <p className="text-xs text-[#e8be6b]">{AGENCY_PROFILE.tagline}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#bdd0c4]">
              Specialist livestock veterinary agency providing bovine artificial insemination, ultrasound pregnancy diagnostics, calving surgery, and herd immunization across Adamawa State, Nigeria.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#e8be6b] uppercase">
              Agency Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#cfe0d5]">
              <li>
                <a href="#services" className="hover:text-white">
                  Livestock Services
                </a>
              </li>
              <li>
                <a href="#breeding" className="hover:text-white">
                  Cow Breeding Protocol
                </a>
              </li>
              <li>
                <a href="#proof" className="hover:text-white">
                  Photo &amp; Video Proof
                </a>
              </li>
              <li>
                <a href="#professionals" className="hover:text-white">
                  Our Professionals
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Contact Agency Desk
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#e8be6b] uppercase">
              Agency Central Contacts
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#cfe0d5]">
              <li>
                <a
                  href={`tel:${AGENCY_PROFILE.dispatchPhone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <PhoneIcon className="h-4 w-4 text-[#e8be6b]" />
                  {AGENCY_PROFILE.dispatchPhone} (Dispatch)
                </a>
              </li>
              <li>
                <a
                  href={`tel:${AGENCY_PROFILE.emergencyPhone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <PhoneIcon className="h-4 w-4 text-[#e8be6b]" />
                  {AGENCY_PROFILE.emergencyPhone} (24/7 Emergency)
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${AGENCY_PROFILE.generalEmail}`}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <MailIcon className="h-4 w-4 text-[#e8be6b]" />
                  {AGENCY_PROFILE.generalEmail}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${AGENCY_PROFILE.breedingEmail}`}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <MailIcon className="h-4 w-4 text-[#e8be6b]" />
                  {AGENCY_PROFILE.breedingEmail}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#e8be6b]" />
                <span>{AGENCY_PROFILE.headquarters}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#9cb4a6] sm:flex-row sm:items-center">
          <p>
            © 2026 {AGENCY_PROFILE.name} • Adamawa State, Nigeria.
          </p>
          <p>Languages: {AGENCY_PROFILE.languages.join(" • ")}</p>
        </div>
      </div>
    </footer>
  );
}
