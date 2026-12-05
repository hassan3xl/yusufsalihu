"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PROOF_ITEMS, ProofCategory, ProofItem } from "../lib/clinic-data";
import { CloseIcon, ExpandIcon, MapPinIcon, PlayIcon } from "./Icons";

const FILTERS: { id: ProofCategory; label: string }[] = [
  { id: "all", label: "All Proof (Photos & Videos)" },
  { id: "video", label: "Field Videos" },
  { id: "breeding", label: "Cow Breeding & AI" },
  { id: "calving", label: "Calving Outcomes" },
  { id: "herd", label: "Herd Health" },
];

export default function ProofGallery() {
  const [activeFilter, setActiveFilter] = useState<ProofCategory>("all");
  const [selectedItem, setSelectedItem] = useState<ProofItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  const filtered = PROOF_ITEMS.filter((item) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "video") return item.type === "video";
    return item.category === activeFilter;
  });

  const videoItems = filtered.filter((item) => item.type === "video");
  const imageItems = filtered.filter((item) => item.type === "image");

  return (
    <section id="proof" className="border-b border-[#dfd8ca] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#c2882b] uppercase">
              Verified Agency Field Evidence
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#143326] sm:text-4xl">
              Cow Breeding &amp; Herd Proof — Photos &amp; Field Videos
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#49574f] sm:text-base">
              Documented field interventions carried out by our agency&apos;s veterinary specialists across Adamawa State—covering ultrasound pregnancy scans, cleared breeding bulls, synchronized calving results, and herd vaccination drives.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter field proof">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#143326] text-[#f7f5ef]"
                      : "border border-[#dfd8ca] bg-[#f7f5ef] text-[#2c3a32] hover:border-[#143326]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Video Proof Section */}
        {videoItems.length > 0 && (
          <div className="mt-10">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#c2882b]" />
                <h3 className="text-sm font-semibold tracking-wide text-[#143326] uppercase">
                  Field Video Documentation
                </h3>
              </div>
              <span className="font-mono text-xs text-[#5b6961]">
                {videoItems.length} Playable Reel{videoItems.length > 1 ? "s" : ""}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {videoItems.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-[#dfd8ca] bg-[#f7f5ef]/70 shadow-2xs"
                >
                  <div className="relative bg-[#10241b]">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={item.imageSrc}
                      className="aspect-video w-full object-cover"
                    >
                      <source src={item.videoSrc} type="video/webm" />
                      Your browser does not support HTML5 video playback.
                    </video>
                    <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#143326]/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#f7f5ef] backdrop-blur-xs">
                        <PlayIcon className="h-3 w-3 text-[#f2cb7e]" />
                        VIDEO • {item.duration}
                      </span>
                      <span className="rounded-full bg-black/65 px-2.5 py-1 font-mono text-[11px] text-white/90">
                        {item.caseCode}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#7b6742]">
                        <MapPinIcon className="h-3.5 w-3.5 text-[#c2882b]" />
                        {item.location}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#cfc6b4] bg-white px-3 py-1 text-xs font-semibold text-[#143326] transition-colors hover:border-[#143326]"
                      >
                        <ExpandIcon className="h-3.5 w-3.5" />
                        Case Details
                      </button>
                    </div>
                    <h4 className="font-display mt-2 text-lg font-semibold text-[#143326]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#435149]">{item.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[#dfd8ca] pt-3 text-xs">
                      <span className="rounded-md bg-white px-2.5 py-1 font-medium text-[#18231d]">
                        Lead: {item.leadSpecialist}
                      </span>
                      <span className="rounded-md bg-white px-2.5 py-1 font-medium text-[#18231d]">
                        Breed: {item.breed}
                      </span>
                      <span className="rounded-md bg-[#143326]/10 px-2.5 py-1 font-semibold text-[#143326]">
                        Result: {item.outcome}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Photographic Proof Section */}
        {imageItems.length > 0 && (
          <div className="mt-10">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#143326]" />
                <h3 className="text-sm font-semibold tracking-wide text-[#143326] uppercase">
                  Photographic Proof Archive
                </h3>
              </div>
              <span className="font-mono text-xs text-[#5b6961]">
                Click any photo to inspect full case notes
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {imageItems.map((item) => (
                <article
                  key={item.id}
                  className="group overflow-hidden rounded-2xl border border-[#dfd8ca] bg-[#f7f5ef]/55 transition-all hover:border-[#143326]/50 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#10241b] text-left"
                    aria-label={`Open full view for ${item.title}`}
                  >
                    <Image
                      src={item.imageSrc}
                      alt={`${item.title} — ${item.location}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#10241b]/70 via-transparent to-transparent" />
                    <div className="absolute left-3 top-3 flex items-center gap-2">
                      <span className="rounded-full bg-[#143326]/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#f7f5ef]">
                        {item.caseCode}
                      </span>
                      <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#143326]">
                        {item.dateLabel}
                      </span>
                    </div>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#143326] shadow-sm">
                      <ExpandIcon className="h-3.5 w-3.5" />
                      Inspect Photo
                    </span>
                  </button>

                  <div className="p-5">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#7b6742]">
                      <MapPinIcon className="h-3.5 w-3.5 text-[#c2882b]" />
                      {item.location}
                    </span>
                    <h4 className="font-display mt-1.5 text-lg font-semibold text-[#143326]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#435149]">{item.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[#dfd8ca] pt-3 text-xs">
                      <span className="rounded-md bg-white px-2.5 py-1 font-medium text-[#18231d]">
                        {item.leadSpecialist}
                      </span>
                      <span className="rounded-md bg-white px-2.5 py-1 font-medium text-[#18231d]">
                        {item.breed}
                      </span>
                      <span className="rounded-md bg-[#143326]/10 px-2.5 py-1 font-semibold text-[#143326]">
                        {item.outcome}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="proof-modal-title"
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#dfd8ca] bg-[#f7f5ef] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#dfd8ca] bg-white px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-[#143326] px-3 py-1 font-mono text-xs font-semibold text-[#f7f5ef]">
                  {selectedItem.caseCode}
                </span>
                <span className="text-xs font-medium text-[#526058]">
                  {selectedItem.dateLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-full border border-[#dfd8ca] p-1.5 text-[#18231d] hover:bg-[#efeae0]"
                aria-label="Close proof modal"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-[#10241b]">
              {selectedItem.type === "video" && selectedItem.videoSrc ? (
                <video
                  controls
                  autoPlay
                  playsInline
                  poster={selectedItem.imageSrc}
                  className="aspect-video max-h-[60vh] w-full object-contain"
                >
                  <source src={selectedItem.videoSrc} type="video/webm" />
                </video>
              ) : (
                <div className="relative aspect-[16/10] max-h-[60vh] w-full">
                  <Image
                    src={selectedItem.imageSrc}
                    alt={selectedItem.title}
                    fill
                    sizes="90vw"
                    className="object-contain"
                  />
                </div>
              )}
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#7b6742]">
                <MapPinIcon className="h-4 w-4 text-[#c2882b]" />
                <span>{selectedItem.location}</span>
              </div>
              <h3 id="proof-modal-title" className="font-display mt-2 text-2xl font-semibold text-[#143326]">
                {selectedItem.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#35433b]">{selectedItem.summary}</p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#dfd8ca] bg-white p-3.5">
                  <p className="font-mono text-[11px] text-[#6d7a72] uppercase">Lead Specialist</p>
                  <p className="mt-1 text-sm font-semibold text-[#18231d]">
                    {selectedItem.leadSpecialist}
                  </p>
                </div>
                <div className="rounded-xl border border-[#dfd8ca] bg-white p-3.5">
                  <p className="font-mono text-[11px] text-[#6d7a72] uppercase">Cattle Breed</p>
                  <p className="mt-1 text-sm font-semibold text-[#18231d]">{selectedItem.breed}</p>
                </div>
                <div className="rounded-xl border border-[#dfd8ca] bg-white p-3.5">
                  <p className="font-mono text-[11px] text-[#6d7a72] uppercase">Verified Outcome</p>
                  <p className="mt-1 text-sm font-semibold text-[#143326]">{selectedItem.outcome}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
