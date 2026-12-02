import Image from "next/image";
import { DOCTOR_PROFILE } from "../lib/clinic-data";
import { MapPinIcon, CheckIcon, PlayIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-[#dfd8ca]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d6ceb9] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#143326] shadow-2xs">
            <MapPinIcon className="h-3.5 w-3.5 text-[#c2882b]" />
            <span>Yola, Adamawa State, Nigeria • Mobile Cattle Care</span>
          </div>

          <h1 className="font-display mt-5 text-4xl font-semibold leading-[1.12] tracking-tight text-[#143326] sm:text-5xl lg:text-[3.35rem]">
            Specialist Cattle Health &amp; Proven Cow Breeding Across Adamawa.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#435149] sm:text-lg">
            Led by <strong className="font-semibold text-[#18231d]">{DOCTOR_PROFILE.name} ({DOCTOR_PROFILE.credentials})</strong>, our livestock veterinary practice delivers precision cow breeding, artificial insemination, portable ultrasound scans, and preventive herd care for cattle owners across Adamawa State.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#143326] px-6 py-3.5 text-sm font-semibold text-[#f7f5ef] shadow-sm transition-all hover:bg-[#1f4d3a]"
            >
              Schedule Breeding Consultation
            </a>
            <a
              href="#proof"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#cfc6b4] bg-white px-5 py-3.5 text-sm font-semibold text-[#143326] transition-colors hover:border-[#143326]"
            >
              <PlayIcon className="h-4 w-4 text-[#c2882b]" />
              View Field Proof (Photos &amp; Videos)
            </a>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 border-t border-[#dfd8ca] pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#143326]/10 text-[#143326]">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#18231d]">Cow Breeding &amp; AI</p>
                <p className="text-xs text-[#526058]">Estrus sync &amp; timed insemination</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#143326]/10 text-[#143326]">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#18231d]">Ultrasound Proof</p>
                <p className="text-xs text-[#526058]">35-day pregnancy verification</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#143326]/10 text-[#143326]">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#18231d]">Adamawa Ranches</p>
                <p className="text-xs text-[#526058]">Yola, Mubi, Numan, Ganye &amp; beyond</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#d6ceb9] bg-white p-2.5 shadow-lg">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/hero-vet-cattle.jpg"
                alt="Dr. Yusuf Salihu examining a White Fulani Bunaji cow on green pasture in Adamawa State"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10241b]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
                <div className="rounded-xl border border-white/20 bg-[#143326]/85 px-4 py-2.5 text-[#f7f5ef] backdrop-blur-sm">
                  <p className="font-mono text-[11px] tracking-wider text-[#e8be6b] uppercase">
                    On-Farm Clinical Assessment
                  </p>
                  <p className="mt-0.5 text-sm font-medium">
                    White Fulani (Bunaji) Breeding Dam • Tag NG-210
                  </p>
                </div>
                <span className="rounded-full bg-[#c2882b] px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
                  Yola, Adamawa
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
