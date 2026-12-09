// One sponsor tile (Figma "Sponsor / Logo tile" 373:412): real logo if given, otherwise the name placeholder.
import Image from "next/image";

export interface SponsorLogoTileProps {
  name: string;
  logoSrc?: string;
}

export default function SponsorLogoTile({ name, logoSrc }: SponsorLogoTileProps) {
  return (
    <li className="group relative flex h-[96px] w-full items-center justify-center border sm:h-[120px] border-solid border-[rgba(255,255,255,0.05)] bg-[#000718] transition-colors duration-300 hover:border-[rgba(178,199,255,0.35)] hover:bg-[#020b22]">
      {logoSrc ? (
        <span className="relative h-[60px] w-[70%]">
          <Image src={logoSrc} alt={name} fill sizes="160px" className="object-contain" />
        </span>
      ) : (
        <p className="whitespace-nowrap font-rubik text-[16px] font-medium leading-[normal] text-[rgba(255,255,255,0.75)] transition-colors duration-300 group-hover:text-[rgba(255,255,255,0.9)] sm:text-[18px]">
          {name}
        </p>
      )}
    </li>
  );
}
