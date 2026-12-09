// Figma "Expo / Investor card" (component 433:1394): photo (gradient placeholder by default), name, role and focus tags.
import Image from "next/image";
import type { Investor } from "@/data/startupExpo";

export interface InvestorCardProps {
  investor: Investor;
}

export default function InvestorCard({ investor }: InvestorCardProps) {
  return (
    <article className="flex h-full w-full flex-col items-start gap-[16px] rounded-[6px] border border-solid border-[rgba(255,255,255,0.12)] bg-[#090f26] px-[12px] pb-[20px] pt-[12px] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-[4px] hover:border-[rgba(178,199,255,0.35)] hover:shadow-[0px_12px_32px_0px_rgba(0,0,0,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative h-[240px] w-full shrink-0 overflow-hidden rounded-[4px] bg-gradient-to-b from-[#597af2] to-[#0d1747]">
        {investor.image && (
          <Image
            src={investor.image}
            alt={`${investor.name}, ${investor.role}`}
            fill
            sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover"
          />
        )}
      </div>
      <div className="flex w-full flex-col items-start gap-[4px] px-[8px] leading-[normal]">
        <h3 className="font-rubik text-[20px] font-medium text-white">{investor.name}</h3>
        <p className="font-rubik text-[14px] font-normal text-[rgba(255,255,255,0.7)]">{investor.role}</p>
      </div>
      <ul className="flex w-full flex-wrap items-start gap-[6px] px-[8px]" aria-label="Focus areas">
        {investor.tags.map((tag) => (
          <li
            key={tag}
            className="whitespace-nowrap rounded-[3px] bg-[rgba(255,255,255,0.06)] px-[8px] py-[4px] font-geist-mono text-[11px] font-normal leading-[normal] text-[#b3c7ff]"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
