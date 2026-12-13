// Clean, uncluttered competition card: subtle artwork header, title, concise brief, quiet prize + details footer.
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import type { Event } from "@/data/events";

export interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <Link
      href={ROUTES.event(event.slug)}
      className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-white/[0.1] bg-[#070e26] transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#b3c7ff]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
    >
      {/* Clean unobstructed artwork */}
      <div className="relative h-[176px] w-full shrink-0 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ backgroundImage: `linear-gradient(145deg, ${event.accentFrom} 12%, ${event.accentTo} 92%)` }}
        />
        <Image
          src={event.image}
          alt=""
          width={408}
          height={470}
          sizes="(min-width: 1280px) 410px, (min-width: 640px) 50vw, 100vw"
          className="pointer-events-none absolute left-0 top-[-96px] h-[420px] w-full max-w-none object-cover opacity-75 mix-blend-luminosity transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070e26] via-[#070e26]/20 to-transparent"
        />
      </div>

      {/* Calm, readable body */}
      <div className="flex flex-1 flex-col justify-between gap-6 p-6">
        <div>
          <h3 className="font-satoshi text-[22px] font-bold leading-snug text-white transition-colors duration-300 group-hover:text-[#b3c7ff]">
            {event.title}
          </h3>
          <p className="mt-2 line-clamp-2 font-rubik text-[14.5px] leading-[1.6] text-white/60">{event.tagline}</p>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-4 text-[13.5px]">
          <span className="font-satoshi font-medium text-[#b3c7ff]/85">{event.prizePool}</span>
          <span className="inline-flex items-center gap-1 font-satoshi font-semibold text-white/80 transition-colors group-hover:text-white">
            Details
            <ArrowUpRight className="size-4 text-[#b3c7ff] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
