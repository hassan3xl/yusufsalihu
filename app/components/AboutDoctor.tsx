import Image from "next/image";
import { DOCTOR_PROFILE } from "../lib/clinic-data";
import { CheckIcon, MapPinIcon } from "./Icons";

export default function AboutDoctor() {
  return (
    <section id="about" className="border-b border-[#dfd8ca] bg-[#f7f5ef] py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-[#d6ceb9] bg-white p-2.5 shadow-md">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/dr-yusuf-portrait.jpg"
                alt="Portrait of Dr. Yusuf Salihu, DVM, livestock veterinarian in Adamawa State, Nigeria"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10241b]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/20 bg-[#143326]/90 p-4 text-[#f7f5ef] backdrop-blur-xs">
                <p className="font-display text-lg font-semibold">{DOCTOR_PROFILE.name}</p>
                <p className="text-xs font-medium text-[#e8be6b]">{DOCTOR_PROFILE.credentials}</p>
                <p className="mt-1 text-xs text-[#dce5df]">{DOCTOR_PROFILE.location}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#c2882b] uppercase">
            Meet Your Livestock Veterinarian
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#143326] sm:text-4xl">
            Clinical Discipline Meets Deep Knowledge of Adamawa Pastoral &amp; Ranch Systems
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#435149] sm:text-base">
            Dr. Yusuf Salihu is a specialist large-animal veterinarian dedicated exclusively to cattle and ruminant health across Adamawa State. Working directly alongside commercial ranch managers, dairy cooperatives, and pastoralist families, his practice bridges modern bovine reproductive science with practical on-farm herd management.
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#435149] sm:text-base">
            Whether performing timed Artificial Insemination for higher milk yields, certifying breeding bulls ahead of the rainy season, or responding to midnight calving emergencies, Dr. Yusuf emphasizes transparent documentation—giving herd owners ultrasound confirmation, ear-tagged breeding logs, and photo or video records for every key intervention.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#dfd8ca] bg-white p-4">
              <p className="font-mono text-[11px] font-semibold text-[#c2882b] uppercase">
                Practice Credentials &amp; Focus
              </p>
              <ul className="mt-3 space-y-2 text-xs font-medium text-[#18231d]">
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#143326]" />
                  <span>Doctor of Veterinary Medicine (DVM) &amp; MVSc Theriogenology</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#143326]" />
                  <span>Specialist in Bovine Reproduction, AI &amp; Herd Fertility</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#143326]" />
                  <span>Consultations in {DOCTOR_PROFILE.languages.join(", ")}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#dfd8ca] bg-white p-4">
              <p className="font-mono text-[11px] font-semibold text-[#c2882b] uppercase">
                Adamawa State Coverage
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {DOCTOR_PROFILE.lgasServed.map((lga) => (
                  <span
                    key={lga}
                    className="inline-flex items-center gap-1 rounded-full bg-[#efeae0] px-2.5 py-1 text-[11px] font-medium text-[#143326]"
                  >
                    <MapPinIcon className="h-3 w-3 text-[#c2882b]" />
                    {lga}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
