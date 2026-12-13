// Clean InvestorCard: architectural framing, investment stage tag, thesis, and focus sectors.
import Image from "next/image";
import type { Investor } from "@/data/startupExpo";

export interface InvestorCardProps {
  investor: Investor;
}

export default function InvestorCard({ investor }: InvestorCardProps) {
  const monogram = investor.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <article className="flex h-full w-full flex-col items-start gap-4 rounded-[6px] border border-white/[0.12] bg-[#070e26] p-4 transition-colors hover:border-[#b3c7ff]/40">
      <div className="relative flex h-[160px] w-full shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-white/[0.08] bg-[radial-gradient(circle_at_50%_20%,rgba(30,116,255,0.28),rgba(5,11,32,0.98)_76%)]">
        {investor.image ? (
          <Image
            src={investor.image}
            alt={`${investor.name}, ${investor.role}`}
            fill
            sizes="(min-width: 1024px) 22vw, 90vw"
            className="object-cover"
          />
        ) : (
          <span className="font-cinzel text-[26px] font-semibold tracking-[0.1em] text-white/85">{monogram}</span>
        )}
        <span className="absolute right-3 top-3 rounded-[3px] border border-white/15 bg-[#02081b]/80 px-2 py-0.5 font-geist-mono text-[10px] uppercase tracking-wider text-[#b3c7ff] backdrop-blur-md">
          {investor.stage}
        </span>
      </div>

      <div className="flex w-full flex-col items-start gap-1 px-1">
        <h3 className="font-satoshi text-[18px] font-bold text-white">{investor.name}</h3>
        <p className="font-rubik text-[13px] text-[#b3c7ff]">{investor.role}</p>
        <p className="mt-1.5 font-rubik text-[13px] leading-[1.55] text-white/65">{investor.thesis}</p>
      </div>

      <ul className="mt-auto flex w-full flex-wrap items-start gap-1.5 px-1 pt-2" aria-label="Focus areas">
        {investor.tags.map((tag) => (
          <li
            key={tag}
            className="whitespace-nowrap rounded-[3px] border border-white/10 bg-white/[0.04] px-2 py-0.5 font-geist-mono text-[10px] text-[#b3c7ff]"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
