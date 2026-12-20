// Title sponsor editorial block: obsidian surface, hairline border, consistent logo framing.
import Image from "next/image";

export interface TitleSponsorBlockProps {
  name: string;
  description: string;
  logoSrc?: string;
  logoAlt?: string;
  descriptionWidth: number;
}

export default function TitleSponsorBlock({ name, description, logoSrc, logoAlt, descriptionWidth }: TitleSponsorBlockProps) {
  return (
    <article className="relative flex w-full flex-col overflow-clip rounded-[4px] border border-solid border-white/[0.15] bg-[#040a1d] p-[24px] transition-colors duration-300 hover:border-[#b3c7ff]/45 sm:p-[36px] min-[1440px]:min-h-[380px] min-[1440px]:w-[628px]">
      <p className="whitespace-nowrap font-geist-mono text-[11px] font-medium uppercase leading-[normal] tracking-[0.18em] text-[#b3c7ff]">
        Title Sponsor
      </p>
      <div className="relative mt-[22px] flex h-[120px] w-full shrink-0 items-center justify-center overflow-clip rounded-[3px] border border-white/[0.12] bg-[#f7f9ff] px-6 sm:h-[168px]">
        {logoSrc && (
          <span className="relative aspect-[524.711/89.784] w-full max-w-[440px]">
            <Image src={logoSrc} alt={logoAlt ?? name} fill sizes="(min-width: 640px) 440px, 85vw" className="object-contain" />
          </span>
        )}
      </div>
      <h3 className="mt-[26px] font-satoshi text-[22px] font-bold leading-[1.2] text-white sm:text-[26px]">{name}</h3>
      <p
        className="mt-[8px] max-w-full font-rubik text-[14.5px] font-normal leading-[1.6] text-white/65 sm:text-[15.5px] min-[1440px]:w-[var(--desc-w)]"
        style={{ ["--desc-w" as string]: `${descriptionWidth}px` }}
      >
        {description}
      </p>
    </article>
  );
}
