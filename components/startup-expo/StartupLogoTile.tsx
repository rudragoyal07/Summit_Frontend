import Image from "next/image";
import type { FeaturedStartup } from "@/data/startupExpo";

export default function StartupLogoTile({ startup }: { startup: FeaturedStartup }) {
  return (
    <li className="group snap-start overflow-hidden rounded-[4px] border border-white/[0.13] bg-[#040a1d] transition-colors duration-200 hover:border-[#b3c7ff]/50">
      <div className="flex aspect-[16/10] items-center justify-center border-b border-white/[0.1] bg-[#f7f9ff] px-4">
        <Image
          src={`/images/startup-expo/2026/${startup.logo}.png`}
          alt={startup.name}
          width={160}
          height={80}
          unoptimized
          className="h-[62%] w-[72%] max-w-[152px] object-contain mix-blend-multiply motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
        />
      </div>
      <h3 className="px-3 py-3 text-center font-satoshi text-[15px] font-semibold text-white sm:text-[16px]">{startup.name}</h3>
    </li>
  );
}
