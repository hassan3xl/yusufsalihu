import { SERVICES } from "../lib/clinic-data";
import { ServiceIcon, CheckIcon } from "./Icons";

export default function ServicesSection() {
  return (
    <section id="services" className="border-b border-[#dfd8ca] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#c2882b] uppercase">
              Veterinary Specialties
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#143326] sm:text-4xl">
              Comprehensive Care Built for Nigerian Cattle Herds
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4f5d55]">
            From planned cow breeding and pregnancy ultrasonography to cold-chain vaccination and calving emergencies, every service is delivered directly at your ranch or kraal.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                service.featured
                  ? "border-[#143326] bg-[#143326] text-[#f7f5ef] shadow-md"
                  : "border-[#dfd8ca] bg-[#f7f5ef]/60 text-[#18231d] hover:border-[#b7ad98]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                      service.featured
                        ? "bg-[#c2882b] text-white"
                        : "bg-[#143326]/10 text-[#143326]"
                    }`}
                  >
                    <ServiceIcon name={service.icon} className="h-6 w-6" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                      service.featured
                        ? "bg-white/15 text-[#f2cb7e]"
                        : "bg-[#efeae0] text-[#4c5b52]"
                    }`}
                  >
                    {service.tag}
                  </span>
                </div>

                <h3
                  className={`font-display mt-5 text-xl font-semibold ${
                    service.featured ? "text-white" : "text-[#143326]"
                  }`}
                >
                  {service.title}
                </h3>

                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    service.featured ? "text-[#dce5df]" : "text-[#49574f]"
                  }`}
                >
                  {service.description}
                </p>
              </div>

              <ul
                className={`mt-5 space-y-2 border-t pt-4 text-xs ${
                  service.featured
                    ? "border-white/15 text-[#eef3ef]"
                    : "border-[#dfd8ca] text-[#35433b]"
                }`}
              >
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckIcon
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        service.featured ? "text-[#f2cb7e]" : "text-[#143326]"
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
