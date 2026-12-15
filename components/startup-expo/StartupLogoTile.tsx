import Image from "next/image";
import type { FeaturedStartup } from "@/data/startupExpo";

export default function StartupLogoTile({ startup }: { startup: FeaturedStartup }) {
  return (
    <li className="group snap-start overflow-hidden rounded-lg border border-white/15 bg-[#08132d] transition-colors hover:border-[#a6c2ff]">
      <div className="flex h-28 items-center justify-center bg-[#f7f9ff] sm:h-36">
        <Image
          src={`/images/startup-expo/2026/${startup.logo}.png`}
          alt=""
          width={160}
          height={80}
          unoptimized
          className="h-[62%] w-[72%] max-w-[160px] object-contain mix-blend-multiply motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
        />
      </div>
      <h3 className="px-2 py-3 text-center font-semibold text-white sm:text-lg">{startup.name}</h3>
    </li>
  );
}
