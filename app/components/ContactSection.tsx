"use client";

import { FormEvent, useState } from "react";
import { AGENCY_PROFILE, PROFESSIONALS } from "../lib/clinic-data";
import { CheckIcon, CopyIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

interface FormState {
  ownerName: string;
  phone: string;
  email: string;
  lga: string;
  service: string;
  herdSize: string;
  preferredSpecialist: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  ownerName: "",
  phone: "",
  email: "",
  lga: "Yola North / Jimeta",
  service: "Cow Breeding & Artificial Insemination",
  herdSize: "10 – 30 Cattle",
  preferredSpecialist: "Agency Dispatch — Next Available Specialist",
  notes: "",
};

const ADAMAWA_LGAS = [
  "Yola North / Jimeta",
  "Yola South",
  "Girei",
  "Fufore",
  "Mayo-Belwa",
  "Numan / Demsa",
  "Ganye / Jada",
  "Song / Gombi",
  "Mubi North / Mubi South",
  "Other Adamawa LGA",
];

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; fail gracefully.
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.ownerName.trim() || !form.phone.trim()) return;
    setSubmitted({ ...form });
  };

  const buildBookingMessage = (data: FormState) =>
    [
      `Hello ${AGENCY_PROFILE.name},`,
      `I would like to book an agency livestock veterinary dispatch:`,
      `- Name / Ranch: ${data.ownerName}`,
      `- Phone / WhatsApp: ${data.phone}`,
      data.email ? `- Email: ${data.email}` : null,
      `- Location (Adamawa): ${data.lga}`,
      `- Service Needed: ${data.service}`,
      `- Herd Size: ${data.herdSize}`,
      `- Routing: ${data.preferredSpecialist}`,
      data.notes ? `- Notes: ${data.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

  const whatsappHref = submitted
    ? `https://wa.me/${AGENCY_PROFILE.dispatchPhoneRaw}?text=${encodeURIComponent(
        buildBookingMessage(submitted)
      )}`
    : `https://wa.me/${AGENCY_PROFILE.dispatchPhoneRaw}`;

  const mailtoHref = submitted
    ? `mailto:${AGENCY_PROFILE.generalEmail}?subject=${encodeURIComponent(
        `Agency Dispatch Request: ${submitted.service} (${submitted.lga})`
      )}&body=${encodeURIComponent(buildBookingMessage(submitted))}`
    : `mailto:${AGENCY_PROFILE.generalEmail}`;

  return (
    <section id="contact" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#c2882b] uppercase">
            Agency Central Dispatch &amp; Contacts
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#143326] sm:text-4xl">
            Contact {AGENCY_PROFILE.name}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#49574f] sm:text-base">
            Reach our central agency desk for coordinated cow breeding campaigns, multi-vet herd visits, or 24/7 emergency calving dispatch anywhere in Adamawa State. Looking for a specific doctor? Direct individual contacts are also listed in our{" "}
            <a href="#professionals" className="font-semibold text-[#143326] underline underline-offset-4">
              Professionals roster
            </a>
            .
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Agency-Wide Contact Details Column */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#143326] bg-[#143326] p-6 text-[#f7f5ef] shadow-md">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#f2cb7e] uppercase">
                Agency Phone &amp; WhatsApp Desk
              </p>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl bg-white/10 p-3.5">
                  <div>
                    <p className="text-xs text-[#cfe0d5]">Central Agency Dispatch &amp; WhatsApp</p>
                    <a
                      href={`tel:${AGENCY_PROFILE.dispatchPhone.replace(/\s+/g, "")}`}
                      className="mt-0.5 inline-flex items-center gap-2 font-mono text-base font-semibold text-white hover:underline"
                    >
                      <PhoneIcon className="h-4 w-4 text-[#f2cb7e]" />
                      {AGENCY_PROFILE.dispatchPhone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("agency-phone1", AGENCY_PROFILE.dispatchPhone)}
                    className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/25"
                  >
                    {copiedKey === "agency-phone1" ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-[#f2cb7e]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-xl bg-white/10 p-3.5">
                  <div>
                    <p className="text-xs text-[#cfe0d5]">24/7 Emergency Calving &amp; Field Line</p>
                    <a
                      href={`tel:${AGENCY_PROFILE.emergencyPhone.replace(/\s+/g, "")}`}
                      className="mt-0.5 inline-flex items-center gap-2 font-mono text-base font-semibold text-white hover:underline"
                    >
                      <PhoneIcon className="h-4 w-4 text-[#f2cb7e]" />
                      {AGENCY_PROFILE.emergencyPhone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("agency-phone2", AGENCY_PROFILE.emergencyPhone)}
                    className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/25"
                  >
                    {copiedKey === "agency-phone2" ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-[#f2cb7e]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-5 border-t border-white/15 pt-5">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#f2cb7e] uppercase">
                  Agency Email Desks
                </p>
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-white/10 p-3.5">
                    <div className="min-w-0">
                      <p className="text-xs text-[#cfe0d5]">General Agency Inquiries</p>
                      <a
                        href={`mailto:${AGENCY_PROFILE.generalEmail}`}
                        className="mt-0.5 flex items-center gap-2 truncate text-sm font-semibold text-white hover:underline"
                      >
                        <MailIcon className="h-4 w-4 shrink-0 text-[#f2cb7e]" />
                        <span className="truncate">{AGENCY_PROFILE.generalEmail}</span>
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy("agency-email1", AGENCY_PROFILE.generalEmail)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/25"
                    >
                      {copiedKey === "agency-email1" ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5 text-[#f2cb7e]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <CopyIcon className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-xl bg-white/10 p-3.5">
                    <div className="min-w-0">
                      <p className="text-xs text-[#cfe0d5]">Cow Breeding &amp; AI Bookings</p>
                      <a
                        href={`mailto:${AGENCY_PROFILE.breedingEmail}`}
                        className="mt-0.5 flex items-center gap-2 truncate text-sm font-semibold text-white hover:underline"
                      >
                        <MailIcon className="h-4 w-4 shrink-0 text-[#f2cb7e]" />
                        <span className="truncate">{AGENCY_PROFILE.breedingEmail}</span>
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy("agency-email2", AGENCY_PROFILE.breedingEmail)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/25"
                    >
                      {copiedKey === "agency-email2" ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5 text-[#f2cb7e]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <CopyIcon className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#dfd8ca] bg-[#f7f5ef] p-5">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#143326]/10 text-[#143326]">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#143326]">
                    Agency Headquarters &amp; Dispatch Hours
                  </h3>
                  <p className="mt-1 text-sm text-[#35433b]">{AGENCY_PROFILE.headquarters}</p>
                  <p className="mt-2 font-mono text-xs text-[#5b6961]">{AGENCY_PROFILE.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Agency Farm Visit Booking Form */}
          <div className="rounded-2xl border border-[#dfd8ca] bg-[#f7f5ef]/70 p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-2xl font-semibold text-[#143326]">
              Book an Agency Farm Visit or Breeding Campaign
            </h3>
            <p className="mt-1 text-sm text-[#49574f]">
              Submit your ranch details to dispatch the right veterinary team—or optionally select a preferred specialist.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#143326]/30 bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2.5 text-[#143326]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#143326] text-white">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <h4 className="font-display text-lg font-semibold">
                    Agency Dispatch Summary Ready
                  </h4>
                </div>
                <p className="mt-2 text-sm text-[#435149]">
                  Send your prepared request directly to our central agency WhatsApp or Email desk:
                </p>

                <pre className="mt-4 overflow-x-auto rounded-xl border border-[#dfd8ca] bg-[#f7f5ef] p-4 font-mono text-xs leading-relaxed text-[#18231d] whitespace-pre-wrap">
                  {buildBookingMessage(submitted)}
                </pre>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[#143326] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1f4d3a]"
                  >
                    Send to Agency WhatsApp
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center rounded-full border border-[#143326] bg-white px-5 py-2.5 text-sm font-semibold text-[#143326] hover:bg-[#efeae0]"
                  >
                    Send to Agency Email
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-medium text-[#526058] hover:text-[#18231d]"
                  >
                    New Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ownerName" className="block text-xs font-semibold text-[#18231d]">
                    Your Name / Ranch Name *
                  </label>
                  <input
                    id="ownerName"
                    type="text"
                    required
                    value={form.ownerName}
                    onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                    placeholder="e.g. Alhaji Bello / Sebore Ranch"
                    className="mt-1.5 w-full rounded-xl border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#18231d] focus:border-[#143326] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-[#18231d]">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. +234 803 ..."
                    className="mt-1.5 w-full rounded-xl border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#18231d] focus:border-[#143326] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-[#18231d]">
                    Email Address (Optional)
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#18231d] focus:border-[#143326] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="lga" className="block text-xs font-semibold text-[#18231d]">
                    Location in Adamawa State
                  </label>
                  <select
                    id="lga"
                    value={form.lga}
                    onChange={(e) => setForm({ ...form, lga: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#18231d] focus:border-[#143326] focus:outline-none"
                  >
                    {ADAMAWA_LGAS.map((lga) => (
                      <option key={lga} value={lga}>
                        {lga}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="service" className="block text-xs font-semibold text-[#18231d]">
                    Primary Veterinary Service
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#18231d] focus:border-[#143326] focus:outline-none"
                  >
                    <option value="Cow Breeding & Artificial Insemination">
                      Cow Breeding &amp; Artificial Insemination
                    </option>
                    <option value="Ultrasound Pregnancy Diagnosis">
                      Ultrasound Pregnancy Diagnosis
                    </option>
                    <option value="Bull Soundness Examination">
                      Bull Soundness Examination
                    </option>
                    <option value="Calving Assistance / Emergency">
                      Calving Assistance / Emergency
                    </option>
                    <option value="Herd Health & Vaccination Drive">
                      Herd Health &amp; Vaccination Drive
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="herdSize" className="block text-xs font-semibold text-[#18231d]">
                    Estimated Herd Size
                  </label>
                  <select
                    id="herdSize"
                    value={form.herdSize}
                    onChange={(e) => setForm({ ...form, herdSize: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#18231d] focus:border-[#143326] focus:outline-none"
                  >
                    <option value="1 – 9 Cattle">1 – 9 Cattle</option>
                    <option value="10 – 30 Cattle">10 – 30 Cattle</option>
                    <option value="31 – 100 Cattle">31 – 100 Cattle</option>
                    <option value="100+ Commercial / Pastoral Herd">
                      100+ Commercial / Pastoral Herd
                    </option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="preferredSpecialist" className="block text-xs font-semibold text-[#18231d]">
                    Dispatch Routing (Agency-Wide by Default)
                  </label>
                  <select
                    id="preferredSpecialist"
                    value={form.preferredSpecialist}
                    onChange={(e) => setForm({ ...form, preferredSpecialist: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#18231d] focus:border-[#143326] focus:outline-none"
                  >
                    <option value="Agency Dispatch — Next Available Specialist">
                      Agency Dispatch — Assign Next Available Specialist (Recommended)
                    </option>
                    {PROFESSIONALS.map((prof) => (
                      <option key={prof.id} value={`${prof.name} (${prof.specialtySummary})`}>
                        Request {prof.name} — {prof.specialtySummary}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="notes" className="block text-xs font-semibold text-[#18231d]">
                    Cattle Breed &amp; Clinical Notes
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share cattle breeds (e.g., White Fulani, Adamawa Gudali), number of cows for AI breeding, or urgent symptoms..."
                    className="mt-1.5 w-full rounded-xl border border-[#d6cfc0] bg-white px-3.5 py-2.5 text-sm text-[#18231d] focus:border-[#143326] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#143326] px-6 py-3.5 text-sm font-semibold text-[#f7f5ef] shadow-sm transition-colors hover:bg-[#1f4d3a] sm:w-auto"
                  >
                    Prepare Agency Dispatch Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
