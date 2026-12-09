// Figma "Expo / Networking card" (component 396:898): numbered session card with audience badge, meta row and RSVP link.
import Image from "next/image";
import Link from "next/link";
import type { NetworkingEvent } from "@/data/startupExpo";

export interface NetworkingCardProps {
  event: NetworkingEvent;
}

interface MetaItemProps {
  icon: string;
  label: string;
  children: string;
}

function MetaItem({ icon, label, children }: MetaItemProps) {
  return (
    <li className="flex shrink-0 items-center gap-[6px]">
      <Image src={icon} alt="" width={14} height={14} className="size-[14px]" />
      <span className="sr-only">{label}: </span>
      <span className="whitespace-nowrap font-rubik text-[13px] font-normal leading-[normal] text-[rgba(255,255,255,0.75)]">
        {children}
      </span>
    </li>
  );
}

export default function NetworkingCard({ event }: NetworkingCardProps) {
  return (
    <article className="group flex h-full min-[1440px]:h-[238px] flex-col items-start gap-[16px] rounded-[6px] border border-solid border-[rgba(255,255,255,0.12)] bg-[#090f26] px-[20px] pb-[24px] pt-[24px] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-[4px] hover:border-[rgba(178,199,255,0.35)] hover:shadow-[0px_12px_32px_0px_rgba(0,0,0,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-[28px] sm:pt-[28px]">
      <div className="flex w-full items-center justify-between gap-[12px]">
        <p className="whitespace-nowrap font-geist-mono text-[13px] font-medium leading-[normal] text-[rgba(179,199,255,0.8)]">
          {event.number}
        </p>
        <p className="shrink-0 overflow-clip whitespace-nowrap rounded-[3px] bg-[rgba(30,91,255,0.22)] px-[10px] py-[5px] font-geist-mono text-[10px] font-medium leading-[normal] text-[#b3c7ff]">
          {event.audience}
        </p>
      </div>
      <h3 className="font-rubik text-[24px] font-medium leading-[normal] text-white sm:whitespace-nowrap sm:text-[28px]">
        {event.title}
      </h3>
      <p className="w-full font-rubik text-[15px] font-normal leading-[1.55] text-[rgba(255,255,255,0.7)]">
        {event.description}
      </p>
      <div className="mt-auto flex w-full flex-wrap items-center gap-x-[16px] gap-y-[12px] border-t xl:gap-x-[20px] border-solid border-[rgba(255,255,255,0.1)] pt-[16px]">
        <ul className="flex flex-wrap items-center gap-x-[16px] gap-y-[8px] xl:gap-x-[20px]">
          <MetaItem icon="/icons/startup-expo/icon-calendar.svg" label="Day">
            {event.day}
          </MetaItem>
          <MetaItem icon="/icons/startup-expo/icon-clock.svg" label="Time">
            {event.time}
          </MetaItem>
          <MetaItem icon="/icons/startup-expo/icon-map-pin.svg" label="Venue">
            {event.venue}
          </MetaItem>
        </ul>
        <Link
          href={event.href}
          aria-label={`RSVP for ${event.title}`}
          className="ml-auto flex shrink-0 items-center gap-[6px] rounded-[2px] font-rubik text-[14px] font-medium leading-[normal] text-[#b3c7ff] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090f26]"
        >
          RSVP
          <Image
            src="/icons/startup-expo/icon-arrow-right.svg"
            alt=""
            width={14}
            height={14}
            className="size-[14px] transition-transform duration-200 group-hover:translate-x-[2px] motion-reduce:transition-none"
          />
        </Link>
      </div>
    </article>
  );
}
