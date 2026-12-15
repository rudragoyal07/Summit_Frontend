// Minimal On-Campus Accommodation highlight band for /passes (provided directly by E-Summit'27).
import { ACCOMMODATION_HIGHLIGHT } from "@/data/passes";

export default function AccommodationBand() {
  return (
    <section
      aria-label="On-Campus Accommodation"
      className="flex flex-col gap-6 rounded-[6px] border border-white/[0.12] bg-[#070e26] p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="max-w-[680px]">
        <p className="font-geist-mono text-[11px] uppercase tracking-[0.16em] text-[#b3c7ff]">
          ON-CAMPUS ACCOMMODATION · IIT ROORKEE
        </p>
        <h2 className="mt-2 font-satoshi text-[24px] font-bold text-white sm:text-[28px]">
          {ACCOMMODATION_HIGHLIGHT.title}
        </h2>
        <p className="mt-2 font-rubik text-[15px] leading-[1.65] text-white/65">
          {ACCOMMODATION_HIGHLIGHT.description}
        </p>
      </div>

      <p className="shrink-0 font-geist-mono text-[11px] uppercase tracking-[0.14em] text-white/55 lg:text-right">
        29 – 31 JANUARY 2027
        <span className="mt-1 block text-[#b3c7ff]">Managed by E-Summit&apos;27 Hospitality</span>
      </p>
    </section>
  );
}
