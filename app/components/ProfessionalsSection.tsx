"use client";

import { useState } from "react";
import Image from "next/image";
import { AGENCY_PROFILE, PROFESSIONALS } from "../lib/clinic-data";
import { CheckIcon, CopyIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

export default function ProfessionalsSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Ignore clipboard errors in restricted environments.
    }
  };

  return (
    <section id="professionals" className="border-b border-[#dfd8ca] bg-[#f7f5ef] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#c2882b] uppercase">
              Agency Veterinary Roster
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#143326] sm:text-4xl">
              Meet Our Livestock Professionals
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#435149] sm:text-base">
              Book through our central agency dispatch desk or reach out directly to any specialist below. Every doctor and senior technician retains direct contact lines for follow-up herd care across Adamawa State.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#143326] bg-white px-5 py-2.5 text-sm font-semibold text-[#143326] transition-colors hover:bg-[#143326] hover:text-[#f7f5ef]"
          >
            Contact Whole Agency Desk
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROFESSIONALS.map((person) => {
            const phoneKey = `${person.id}-phone`;
            const emailKey = `${person.id}-email`;

            return (
              <article
                key={person.id}
                className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-2xs transition-all ${
                  person.isLead
                    ? "border-[#143326] ring-1 ring-[#143326]/15"
                    : "border-[#dfd8ca]"
                }`}
              >
                <div className="grid flex-1 grid-cols-1 sm:grid-cols-12">
                  {/* Portrait Column */}
                  <div className="relative aspect-[4/4] bg-[#10241b] sm:col-span-5 sm:aspect-auto sm:min-h-[280px]">
                    <Image
                      src={person.photoSrc}
                      alt={`${person.name} — ${person.role}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#10241b]/75 via-transparent to-transparent sm:hidden" />
                    {person.isLead && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#c2882b] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-white uppercase shadow-xs">
                        Agency Founder
                      </span>
                    )}
                  </div>

                  {/* Info & Individual Contact Column */}
                  <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-6">
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-[#c2882b] uppercase">
                        {person.specialtySummary}
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-semibold text-[#143326]">
                        {person.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#49574f]">
                        {person.credentials} • {person.role}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[#435149]">{person.bio}</p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {person.focusAreas.map((area) => (
                          <span
                            key={area}
                            className="rounded-md bg-[#f7f5ef] px-2.5 py-1 text-[11px] font-medium text-[#143326]"
                          >
                            {area}
                          </span>
                        ))}
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#526058]">
                        <span className="inline-flex items-center gap-1">
                          <MapPinIcon className="h-3.5 w-3.5 text-[#c2882b]" />
                          {person.zones.join(", ")}
                        </span>
                        <span>• Languages: {person.languages.join(", ")}</span>
                      </div>
                    </div>

                    {/* Retained Individual Direct Contact Info */}
                    <div className="mt-5 space-y-2 border-t border-[#dfd8ca] pt-4">
                      <p className="font-mono text-[10px] font-semibold tracking-wider text-[#6d7a72] uppercase">
                        Direct Specialist Contact
                      </p>

                      <div className="flex items-center justify-between gap-2 rounded-xl border border-[#efeae0] bg-[#f7f5ef]/75 px-3 py-2">
                        <a
                          href={`tel:${person.phone.replace(/\s+/g, "")}`}
                          className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#143326] hover:underline"
                        >
                          <PhoneIcon className="h-3.5 w-3.5 text-[#c2882b]" />
                          {person.phone}
                        </a>
                        <div className="flex items-center gap-1.5">
                          <a
                            href={`https://wa.me/${person.phoneRaw}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md bg-[#143326] px-2 py-1 text-[11px] font-semibold text-white hover:bg-[#1f4d3a]"
                          >
                            WhatsApp
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(phoneKey, person.phone)}
                            className="inline-flex items-center gap-1 rounded-md border border-[#d6cfc0] bg-white px-2 py-1 text-[11px] font-medium text-[#18231d] hover:border-[#143326]"
                            aria-label={`Copy phone number for ${person.name}`}
                          >
                            {copiedKey === phoneKey ? (
                              <CheckIcon className="h-3 w-3 text-[#143326]" />
                            ) : (
                              <CopyIcon className="h-3 w-3" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-xl border border-[#efeae0] bg-[#f7f5ef]/75 px-3 py-2">
                        <a
                          href={`mailto:${person.email}`}
                          className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[#143326] hover:underline"
                        >
                          <MailIcon className="h-3.5 w-3.5 shrink-0 text-[#c2882b]" />
                          <span className="truncate">{person.email}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(emailKey, person.email)}
                          className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#d6cfc0] bg-white px-2 py-1 text-[11px] font-medium text-[#18231d] hover:border-[#143326]"
                          aria-label={`Copy email address for ${person.name}`}
                        >
                          {copiedKey === emailKey ? (
                            <>
                              <CheckIcon className="h-3 w-3 text-[#143326]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <CopyIcon className="h-3 w-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Agency Coverage Strip */}
        <div className="mt-8 rounded-2xl border border-[#dfd8ca] bg-white p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-xs font-semibold text-[#c2882b] uppercase">
                Unified Adamawa State Coverage
              </p>
              <p className="mt-1 text-sm text-[#435149]">
                Our mobile teams deploy from Jimeta–Yola across all major cattle corridors and ranches:
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {AGENCY_PROFILE.lgasServed.map((lga) => (
                <span
                  key={lga}
                  className="inline-flex items-center gap-1 rounded-full bg-[#efeae0] px-3 py-1 text-xs font-medium text-[#143326]"
                >
                  <MapPinIcon className="h-3 w-3 text-[#c2882b]" />
                  {lga}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
