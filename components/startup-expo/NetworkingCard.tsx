// Clean NetworkingCard: numbered lounge card displaying format, venue, and pass access (no fabricated clock times).
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { NetworkingEvent } from "@/data/startupExpo";

export interface NetworkingCardProps {
  event: NetworkingEvent;
}

export default function NetworkingCard({ event }: NetworkingCardProps) {
  return (
    <article className="group flex h-full flex-col items-start gap-4 rounded-[6px] border border-white/[0.12] bg-[#070e26] p-6 transition-colors hover:border-[#b3c7ff]/40 sm:p-7">
      <div className="flex w-full items-center justify-between gap-3">
        <p className="font-geist-mono text-[12px] font-medium text-[#b3c7ff]">{event.number}</p>
        <p className="rounded-[3px] border border-white/12 bg-white/[0.04] px-2.5 py-1 font-geist-mono text-[10px] uppercase tracking-[0.12em] text-white/80">
          {event.audience}
        </p>
      </div>

      <h3 className="font-satoshi text-[24px] font-bold leading-snug text-white">{event.title}</h3>
      <p className="w-full font-rubik text-[14.5px] leading-[1.6] text-white/70">{event.description}</p>

      <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-3 border-t border-white/[0.1] pt-4">
        <p className="font-geist-mono text-[11px] text-white/55">
          {event.format} · {event.venue} · <span className="text-[#b3c7ff]">{event.passAccess}</span>
        </p>

        <Link
          href={event.href}
          aria-label={`Explore ${event.title}`}
          className="inline-flex items-center gap-1 font-satoshi text-[14px] font-semibold text-[#b3c7ff] transition-colors hover:text-white"
        >
          Enter Lounge
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
