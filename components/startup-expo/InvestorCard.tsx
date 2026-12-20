import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Investor } from "@/data/startupExpo";

export default function InvestorCard({ investor }: { investor: Investor }) {
  return (
    <a
      href={investor.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-white/[0.13] bg-[#040a1d] transition-colors duration-200 hover:border-[#b3c7ff]/50 hover:bg-[#060f2b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b3c7ff]"
    >
      <div className="flex aspect-[16/9] items-center justify-center border-b border-white/[0.1] bg-[#f4f7ff] px-5">
        <Image
          src={`/images/startup-expo/2026/${investor.logo}.png`}
          alt={investor.name}
          width={190}
          height={74}
          unoptimized
          className="h-[54px] w-full max-w-[78%] object-contain mix-blend-multiply motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 sm:h-[64px]"
        />
      </div>
      <div className="relative flex-1 px-4 py-4 sm:px-5">
        <ArrowUpRight aria-hidden="true" className="absolute right-4 top-4 hidden size-4 text-[#b3c7ff] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block" />
        <h3 className="font-satoshi text-[15.5px] font-bold leading-tight text-white sm:pr-5 sm:text-[17px]">{investor.name}</h3>
        <p className="mt-1.5 font-rubik text-[12.5px] leading-relaxed text-white/60 sm:text-[13px]">{investor.focus}</p>
        <span className="sr-only"> (opens in a new tab)</span>
      </div>
    </a>
  );
}
