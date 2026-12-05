import Image from "next/image";
import { AGENCY_PROFILE } from "../lib/clinic-data";
import { MapPinIcon, CheckIcon, PlayIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-[#dfd8ca]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d6ceb9] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#143326] shadow-2xs">
            <MapPinIcon className="h-3.5 w-3.5 text-[#c2882b]" />
            <span>Adamawa State, Nigeria • Specialist Cattle Veterinary Agency</span>
          </div>

          <h1 className="font-display mt-5 text-4xl font-semibold leading-[1.12] tracking-tight text-[#143326] sm:text-5xl lg:text-[3.25rem]">
            Specialist Cattle Health &amp; Proven Cow Breeding Across Adamawa.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#435149] sm:text-lg">
            <strong className="font-semibold text-[#18231d]">{AGENCY_PROFILE.name}</strong> unites licensed bovine veterinarians, theriogenologists, surgeons, and AI technicians—led by <strong className="font-semibold text-[#18231d]">Dr. Yusuf Salihu</strong>—to deliver precision cow breeding, ultrasound scans, and herd health across Adamawa State.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#143326] px-6 py-3.5 text-sm font-semibold text-[#f7f5ef] shadow-sm transition-all hover:bg-[#1f4d3a]"
            >
              Contact Agency Dispatch
            </a>
            <a
              href="#professionals"
              className="inline-flex items-center justify-center rounded-full border border-[#cfc6b4] bg-white px-5 py-3.5 text-sm font-semibold text-[#143326] transition-colors hover:border-[#143326]"
            >
              Meet Our Professionals
            </a>
            <a
              href="#proof"
              className="inline-flex items-center justify-center gap-2 rounded-full px-3 py-3 text-sm font-semibold text-[#143326] underline-offset-4 hover:underline"
            >
              <PlayIcon className="h-4 w-4 text-[#c2882b]" />
              Field Proof
            </a>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 border-t border-[#dfd8ca] pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#143326]/10 text-[#143326]">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#18231d]">Multi-Vet Team</p>
                <p className="text-xs text-[#526058]">Breeding, surgery &amp; herd care</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#143326]/10 text-[#143326]">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#18231d]">Cow Breeding &amp; AI</p>
                <p className="text-xs text-[#526058]">35-day ultrasound proof</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#143326]/10 text-[#143326]">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#18231d]">21-LGA Dispatch</p>
                <p className="text-xs text-[#526058]">Yola, Mubi, Numan &amp; Ganye</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#d6ceb9] bg-white p-2.5 shadow-lg">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/hero-vet-cattle.jpg"
                alt="Lead veterinarian Dr. Yusuf Salihu examining a White Fulani Bunaji cow on green pasture in Adamawa State"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10241b]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
                <div className="rounded-xl border border-white/20 bg-[#143326]/85 px-4 py-2.5 text-[#f7f5ef] backdrop-blur-sm">
                  <p className="font-mono text-[11px] tracking-wider text-[#e8be6b] uppercase">
                    Agency Field Operations
                  </p>
                  <p className="mt-0.5 text-sm font-medium">
                    Lead Specialist Dr. Yusuf Salihu • Bunaji Dam NG-210
                  </p>
                </div>
                <span className="rounded-full bg-[#c2882b] px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
                  Adamawa State
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
