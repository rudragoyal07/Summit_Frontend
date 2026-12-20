"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";

export default function StickyMobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 540);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-white/[0.14] bg-[#040a1d]/95 px-4 py-2.5 backdrop-blur-md transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-[600px] items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-geist-mono text-[10px] uppercase tracking-[0.16em] text-[#b3c7ff]">
            29–31 Jan 2027
          </p>
          <p className="truncate font-satoshi text-[13.5px] font-semibold text-white">
            E-Summit&apos;27 · IIT Roorkee
          </p>
        </div>
        <Link
          href={ROUTES.passes}
          tabIndex={visible ? 0 : -1}
          onClick={() =>
            trackEvent("cta_click", {
              category: "funnel",
              label: "sticky_mobile_get_pass",
              meta: { href: ROUTES.passes },
            })
          }
          className="inline-flex h-[38px] shrink-0 items-center justify-center gap-1 rounded-[3px] bg-white px-4 font-satoshi text-[13.5px] font-bold text-[#040c24] transition-colors active:scale-[0.98]"
        >
          Get Pass
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
