import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Investor } from "@/data/startupExpo";

export default function InvestorCard({ investor }: { investor: Investor }) {
  return (
    <a
      href={investor.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/15 bg-[#070f26] transition-colors hover:border-[#9bbbff] hover:bg-[#10214c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b3c7ff]"
    >
      <div className="flex h-[94px] items-center justify-center bg-[#f4f7ff] px-3 sm:h-[118px]">
        <Image
          src={`/images/startup-expo/2026/${investor.logo}.png`}
          alt=""
          width={190}
          height={74}
          unoptimized
          className="h-[62px] w-full max-w-[80%] object-contain mix-blend-multiply motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 sm:h-[74px] sm:max-w-[178px]"
        />
      </div>
      <div className="relative px-3 py-4 sm:px-5">
        <ArrowUpRight aria-hidden="true" className="absolute right-4 top-5 hidden size-4 text-[#b3c7ff] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block" />
        <h3 className="text-[15px] font-bold leading-tight sm:pr-5 sm:text-[18px]">{investor.name}</h3>
        <p className="mt-1.5 font-rubik text-xs leading-relaxed text-[#b1c2e7] sm:text-[13px]">{investor.focus}</p>
        <span className="sr-only"> (opens in a new tab)</span>
      </div>
    </a>
  );
}
