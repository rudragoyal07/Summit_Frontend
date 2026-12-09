// "Share with your team" action: native share sheet when available, otherwise copies the page link.
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ED_ICONS } from "@/data/eventDetails";

interface EventShareButtonProps {
  label: string;
  title: string;
}

export default function EventShareButton({ label, title }: EventShareButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function handleShare(): Promise<void> {
    const url = window.location.href;
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: `${title} | E-Summit'27`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // User dismissed the share sheet or clipboard is unavailable: nothing to do.
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="flex w-full items-center justify-center gap-[8px] rounded-[4px] font-rubik text-[14px] font-medium leading-[normal] text-[#b3c7ff] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
    >
      <Image src={`${ED_ICONS}/icon-share.svg`} alt="" width={16} height={16} className="size-[16px] shrink-0" />
      <span aria-live="polite">{copied ? "Link copied!" : label}</span>
    </button>
  );
}
