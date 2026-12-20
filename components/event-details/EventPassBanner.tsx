"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";

export default function EventPassBanner({ slug, title }: { slug: string; title: string }) {
  return (
    <section
      aria-label={`On-campus pass for ${title}`}
      className="flex w-full flex-col items-start justify-between gap-5 rounded-[4px] border border-white/[0.14] bg-[#040a1d] px-6 py-5 sm:flex-row sm:items-center"
    >
      <div className="min-w-0">
        <p className="font-geist-mono text-[10.5px] uppercase tracking-[0.18em] text-[#b3c7ff]">
          On-Campus Finals · 29–31 Jan 2027 · IIT Roorkee
        </p>
        <h3 className="mt-1.5 font-satoshi text-[18px] font-bold text-white">
          Competing on campus for {title}?
        </h3>
        <p className="mt-1 max-w-[560px] font-rubik text-[13.5px] leading-[1.55] text-white/62">
          Your E-Summit&apos;27 Pass unlocks campus entry, all flagship competitions, speaker keynotes,
          stand-up comedy nights, and optional 3-day accommodation + meals.
        </p>
      </div>
      <Link
        href={ROUTES.passes}
        onClick={() =>
          trackEvent("cta_click", {
            category: "funnel",
            label: `event_pass_banner:${slug}`,
            meta: { slug, href: ROUTES.passes },
          })
        }
        className="inline-flex h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-[3px] bg-white px-5 font-satoshi text-[14px] font-semibold text-[#040c24] transition-colors hover:bg-[#dfe8ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
      >
        Get Pass
        <ArrowUpRight className="size-4" />
      </Link>
    </section>
  );
}
