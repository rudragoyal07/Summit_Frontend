"use client";
// One "Workshop / Grid card" (Figma component 385:407): cover art, title, host, blurb, meta row, Register + More info.
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import type { Workshop } from "@/data/workshops";

export interface WorkshopGridCardProps {
  workshop: Workshop;
}

interface MetaItemProps {
  icon: string;
  label: string;
  srPrefix: string;
}

function MetaItem({ icon, label, srPrefix }: MetaItemProps) {
  return (
    <li className="flex shrink-0 items-center gap-[6px]">
      <Image src={icon} alt="" width={14} height={14} className="size-[14px] shrink-0" />
      <span className="whitespace-nowrap font-rubik text-[13px] font-normal leading-[normal] text-[rgba(255,255,255,0.75)]">
        <span className="sr-only">{srPrefix} </span>
        {label}
      </span>
    </li>
  );
}

export default function WorkshopGridCard({ workshop }: WorkshopGridCardProps) {
  const reduce = useReducedMotion();
  const titleId = `workshop-${workshop.id}-title`;

  return (
    <motion.article
      aria-labelledby={titleId}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group flex h-full w-full flex-col gap-[16px] rounded-[6px] border border-solid border-[rgba(255,255,255,0.12)] bg-[#090f26] px-[14px] pb-[20px] pt-[14px] transition-[border-color,box-shadow] duration-300 hover:border-[rgba(179,199,255,0.3)] hover:shadow-[0px_0px_18.1px_0px_rgba(31,92,255,0.25)] min-[1440px]:h-[441px]"
    >
      {/* Cover: gradient plate with the 408×470 artwork centred 20px low and clipped to 190px. */}
      <div className="relative h-[190px] w-full shrink-0 overflow-clip">
        <div
          className="absolute inset-0 rounded-[4px]"
          style={{ backgroundImage: "linear-gradient(159.4439543125954deg, rgb(107, 140, 255) 14.286%, rgb(15, 28, 92) 85.714%)" }}
        />
        <div className="absolute left-1/2 top-[calc(50%+20px)] h-[470px] w-[calc(100%+28px)] -translate-x-1/2 -translate-y-1/2 overflow-clip rounded-[8px]">
          <Image
            src={workshop.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      </div>

      <div className="flex w-full flex-col gap-[8px] overflow-clip px-[6px] [word-break:break-word]">
        <h3 id={titleId} className="font-rubik text-[22px] font-medium leading-[normal] text-white">
          {workshop.title}
        </h3>
        <p className="font-geist-mono text-[11px] font-medium leading-[normal] tracking-[0.66px] text-[rgba(178,199,255,0.85)]">
          {workshop.host}
        </p>
        <p className="line-clamp-2 font-rubik text-[14px] font-normal leading-[1.5] text-[rgba(255,255,255,0.7)]">
          {workshop.description}
        </p>
      </div>

      <ul className="mt-auto flex w-full flex-wrap items-center gap-x-[16px] gap-y-[8px] border-t border-solid border-[rgba(255,255,255,0.1)] px-[6px] pt-[14px]">
        <MetaItem icon="/icons/workshops/icon-calendar.svg" label={`Day ${workshop.day}`} srPrefix="When:" />
        <MetaItem icon="/icons/workshops/icon-clock.svg" label={workshop.duration} srPrefix="Duration:" />
        <MetaItem icon="/icons/workshops/icon-seats.svg" label={workshop.seats} srPrefix="Capacity:" />
      </ul>

      <div className="flex w-full items-start gap-[10px] px-[6px]">
        <Button variant="primary" size="sm" href={workshop.registerHref} className="min-w-px flex-1">
          Register
          <span className="sr-only"> for {workshop.title}</span>
        </Button>
        <Link
          href={workshop.detailsHref}
          className="flex min-w-px flex-1 items-center justify-center overflow-clip whitespace-nowrap rounded-[4px] border border-solid border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.04)] py-[10px] font-rubik text-[14px] font-medium leading-[normal] text-white transition-colors duration-200 hover:border-[rgba(255,255,255,0.5)] hover:bg-[rgba(255,255,255,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718]"
        >
          More info
          <span className="sr-only"> about {workshop.title}</span>
        </Link>
      </div>
    </motion.article>
  );
}
