import { BREEDING_STEPS } from "../lib/clinic-data";
import { CheckIcon } from "./Icons";

const BREED_TARGETS = [
  {
    name: "Adamawa Gudali",
    focus: "Beef & Dual-Purpose Frame",
    note: "Selected for heavy weaning weights, tick resilience, and calm temperament.",
  },
  {
    name: "White Fulani (Bunaji)",
    focus: "Pastoral Endurance & Milk",
    note: "Reliable fertility under savannah grazing paired with udder-health selection.",
  },
  {
    name: "F1 Dairy Crossbreeds",
    focus: "High-Yield Milk Production",
    note: "Bunaji or Gudali dams bred via Artificial Insemination to vetted dairy sires.",
  },
];

export default function BreedingProtocol() {
  return (
    <section id="breeding" className="border-b border-[#dfd8ca] bg-[#f7f5ef] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#c2882b] uppercase">
              Flagship Cow Breeding Program
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#143326] sm:text-4xl">
              From Estrus Synchronization to Verified Calf Delivery
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#435149] sm:text-base">
              Planned cow breeding eliminates guesswork, shortens unproductive dry periods, and upgrades herd genetics without risking sexually transmitted infections from unscreened bulls.
            </p>

            <div className="mt-7 rounded-2xl border border-[#dfd8ca] bg-white p-5 shadow-2xs">
              <h3 className="text-sm font-semibold text-[#143326]">
                Breeds &amp; Crosses Supported in Adamawa
              </h3>
              <div className="mt-4 space-y-3.5">
                {BREED_TARGETS.map((breed) => (
                  <div
                    key={breed.name}
                    className="rounded-xl border border-[#efeae0] bg-[#f7f5ef]/70 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#18231d]">{breed.name}</span>
                      <span className="rounded-full bg-[#143326]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#143326]">
                        {breed.focus}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#526058]">{breed.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-[#143326] px-5 py-3 text-sm font-semibold text-[#f7f5ef] transition-colors hover:bg-[#1f4d3a]"
              >
                Book Herd Breeding Assessment
              </a>
              <a
                href="#proof"
                className="inline-flex items-center justify-center rounded-full border border-[#cfc6b4] bg-white px-5 py-3 text-sm font-semibold text-[#143326] transition-colors hover:border-[#143326]"
              >
                Inspect Breeding Proof
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {BREEDING_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-2xl border border-[#dfd8ca] bg-white p-6 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-[#c2882b]">
                      {item.step}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#efeae0] px-3 py-1 font-mono text-[11px] font-medium text-[#143326]">
                      <CheckIcon className="h-3 w-3 text-[#143326]" />
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-lg font-semibold text-[#143326]">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-[#7b6742]">{item.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#435149]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
