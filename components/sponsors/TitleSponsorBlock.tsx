// Title sponsor card (Figma "Sponsor / Title block" 375:424): label, white logo area, name and one-liner.
import Image from "next/image";
import type { TitleSponsor } from "@/data/sponsors";

export type TitleSponsorBlockProps = TitleSponsor;

const CARD_GRADIENT = "linear-gradient(154.68913072825285deg, rgb(23, 43, 122) 14.286%, rgb(8, 13, 41) 85.714%)";

export default function TitleSponsorBlock({ name, description, logoSrc, logoAlt, descriptionWidth }: TitleSponsorBlockProps) {
  return (
    <article
      className="relative flex w-full flex-col overflow-clip rounded-[6px] border border-solid border-[rgba(178,199,255,0.35)] p-[23px] transition-[border-color,box-shadow,transform] duration-300 hover:border-[rgba(178,199,255,0.6)] hover:shadow-[0px_0px_18.1px_0px_rgba(31,92,255,0.46)] motion-safe:hover:-translate-y-[2px] sm:p-[39px] sm:pb-[21px] min-[1440px]:h-[396px] min-[1440px]:w-[628px]"
      style={{ backgroundImage: CARD_GRADIENT }}
    >
      <p className="whitespace-nowrap font-geist-mono text-[12px] font-medium leading-[normal] tracking-[1.2px] text-[rgba(178,199,255,0.85)]">
        TITLE SPONSOR
      </p>
      <div className="relative mt-[24px] flex h-[120px] shrink-0 w-full items-center justify-center overflow-clip rounded-[4px] border border-dashed border-[rgba(255,255,255,0.2)] bg-white sm:h-[180px] min-[1440px]:w-[548px]">
        {logoSrc && (
          <span className="relative aspect-[524.711/89.784] w-[calc(100%-20px)] max-w-[524.711px]">
            <Image src={logoSrc} alt={logoAlt ?? name} fill sizes="(min-width: 640px) 525px, 90vw" className="object-contain" />
          </span>
        )}
      </div>
      <h3 className="mt-[30px] font-satoshi text-[22px] font-bold leading-[normal] text-white sm:text-[26px]">{name}</h3>
      <p
        className="mt-[5px] max-w-full font-satoshi text-[15px] font-normal leading-[normal] text-[rgba(255,255,255,0.7)] sm:text-[16px] min-[1440px]:w-[var(--desc-w)]"
        style={{ ["--desc-w" as string]: `${descriptionWidth}px` }}
      >
        {description}
      </p>
    </article>
  );
}
