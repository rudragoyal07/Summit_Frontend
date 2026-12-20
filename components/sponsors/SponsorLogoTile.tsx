// One sponsor tile: consistent hairline grid cell & disciplined logo framing.
import Image from "next/image";

export interface SponsorLogoTileProps {
  name: string;
  logoSrc?: string;
}

export default function SponsorLogoTile({ name, logoSrc }: SponsorLogoTileProps) {
  return (
    <li className="group relative flex h-[96px] w-full items-center justify-center border border-solid border-white/[0.08] bg-[#040a1d]/70 px-5 transition-colors duration-300 hover:border-[#b3c7ff]/40 hover:bg-[#060f2b] sm:h-[118px]">
      {logoSrc ? (
        <span className="relative h-[48px] w-[74%] sm:h-[54px]">
          <Image
            src={logoSrc}
            alt={name}
            fill
            sizes="160px"
            className="object-contain opacity-85 transition-[opacity,transform] duration-300 group-hover:opacity-100 motion-safe:group-hover:scale-[1.03]"
          />
        </span>
      ) : (
        <p className="whitespace-nowrap font-satoshi text-[15.5px] font-semibold leading-[normal] text-white/70 transition-colors duration-300 group-hover:text-white sm:text-[17px]">
          {name}
        </p>
      )}
    </li>
  );
}
