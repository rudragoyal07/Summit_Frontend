// Figma "Help strip" (389:905): group-discount note with a "Contact the team" mail link.
import Image from "next/image";
import { PASSES_HELP } from "@/data/passes";

export default function PassesHelpStrip() {
  const { title, text, linkLabel, href } = PASSES_HELP;
  return (
    <div className="flex w-full flex-col items-start gap-[16px] border-y border-solid border-[rgba(255,255,255,0.12)] py-[24px] sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col items-start gap-[4px] leading-[normal]">
        <h2 className="font-rubik text-[18px] font-medium text-white sm:text-[20px]">{title}</h2>
        <p className="font-rubik text-[15px] font-normal text-[rgba(255,255,255,0.65)]">{text}</p>
      </div>
      <a
        href={href}
        className="group flex shrink-0 items-center gap-[6px] rounded-[4px] font-rubik text-[15px] font-medium leading-[normal] text-[#b3c7ff] whitespace-nowrap transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-4 focus-visible:ring-offset-[#000718]"
      >
        {linkLabel}
        <Image
          src="/icons/passes/icon-arrow-right.svg"
          alt=""
          width={16}
          height={16}
          className="size-[16px] transition-transform duration-200 group-hover:translate-x-[3px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
        />
      </a>
    </div>
  );
}
