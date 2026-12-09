// Figma "Sponsor / Logo tile" used in the Startup grid (396:1112): bordered tile with a logo or the startup name.
import Image from "next/image";
import type { FeaturedStartup } from "@/data/startupExpo";

export interface StartupLogoTileProps {
  startup: FeaturedStartup;
}

export default function StartupLogoTile({ startup }: StartupLogoTileProps) {
  return (
    <div className="relative flex h-[96px] items-center justify-center border border-solid border-[rgba(255,255,255,0.1)] bg-[#000718] px-[12px] transition-[background-color,border-color] duration-300 hover:z-[1] hover:border-[rgba(178,199,255,0.35)] hover:bg-[#090f26] motion-reduce:transition-none sm:h-[120px]">
      {startup.logo ? (
        <Image src={startup.logo} alt={startup.name} width={140} height={56} className="h-auto max-h-[56px] w-auto max-w-[70%] object-contain" />
      ) : (
        <p className="whitespace-nowrap font-rubik text-[16px] font-medium leading-[normal] text-[rgba(255,255,255,0.75)] sm:text-[18px]">
          {startup.name}
        </p>
      )}
    </div>
  );
}
