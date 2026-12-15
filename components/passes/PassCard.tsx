// Figma-true PassCard: clean midnight/indigo tier framing, original planet-star artwork on featured pass, expandable promo code input.
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import PassFeatureRow from "@/components/passes/PassFeatureRow";
import { cn } from "@/lib/cn";
import { passSignupHref, type Pass } from "@/data/passes";

export interface PassCardProps {
  pass: Pass;
  className?: string;
}

export default function PassCard({ pass, className }: PassCardProps) {
  const { id, badge, name, tagline, price, originalPrice, ctaLabel, featured, features } = pass;
  const [hasCoupon, setHasCoupon] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const href = couponCode.trim()
    ? `${passSignupHref(id)}&coupon=${encodeURIComponent(couponCode.trim().toUpperCase())}`
    : passSignupHref(id);

  return (
    <article
      aria-labelledby={`pass-${id}-name`}
      className={cn(
        "relative flex h-full w-full flex-col items-start gap-[20px] overflow-clip rounded-[6px] border border-solid p-[22px] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-[4px] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-[28px]",
        featured
          ? "border-[rgba(178,199,255,0.52)] bg-gradient-to-b from-[#001256] to-[#080f2e] shadow-[0px_0px_48px_0px_rgba(0,42,155,0.45)] hover:shadow-[0px_0px_64px_0px_rgba(0,42,155,0.65)]"
          : "border-white/[0.12] bg-[#090f26] hover:border-[#b3c7ff]/35 hover:shadow-[0px_0px_32px_0px_rgba(0,42,155,0.3)]",
        className,
      )}
    >
      {/* Top: crown icon + badge */}
      <div className="flex w-full items-center justify-between gap-2">
        <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[4px] bg-[#1e5bff]">
          <Image src="/icons/passes/icon-crown.svg" alt="" width={18} height={18} className="size-[18px]" />
        </span>
        <span
          className={cn(
            "shrink-0 whitespace-nowrap rounded-[3px] px-[10px] py-[5px] font-geist-mono text-[10px] font-medium leading-[normal] uppercase tracking-[0.1em]",
            featured ? "bg-white text-[#0a1440]" : "bg-white/[0.06] text-[#b3c7ff]",
          )}
        >
          {badge}
        </span>
      </div>

      {/* Name */}
      <div className="flex flex-col items-start gap-[4px] leading-[normal]">
        <h2 id={`pass-${id}-name`} className="font-rubik text-[30px] font-medium text-white">
          {name}
        </h2>
        <p className="font-rubik text-[14px] font-normal text-white/60">{tagline}</p>
      </div>

      {/* Price */}
      <p className="flex flex-wrap items-baseline gap-x-[12px] whitespace-nowrap leading-[normal]">
        <span className="font-rubik text-[38px] font-medium text-white sm:text-[44px]">{price}</span>
        <s className="font-rubik text-[20px] font-normal text-white/35 sm:text-[22px]">
          <span className="sr-only">was </span>
          {originalPrice}
        </s>
        <span className="font-rubik text-[14px] font-normal text-white/50">/ person</span>
      </p>

      {/* Expandable Promo Code */}
      <div className="w-full">
        <button
          type="button"
          onClick={() => setHasCoupon((v) => !v)}
          className="group inline-flex items-center gap-[10px] text-left"
        >
          <span
            className={cn(
              "flex size-[16px] items-center justify-center rounded-[2px] border transition-colors",
              hasCoupon ? "border-[#1e74ff] bg-[#1e74ff] text-white" : "border-white/35 bg-white/[0.04]",
            )}
          >
            {hasCoupon && <Check className="size-3 stroke-[3]" />}
          </span>
          <span className="font-rubik text-[14px] text-white/75 transition-colors group-hover:text-white">
            Have a coupon / referral code?
          </span>
        </button>

        <AnimatePresence initial={false}>
          {hasCoupon && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Enter code (applied at registration)"
                className="mt-2.5 w-full rounded-[4px] border border-white/15 bg-[#03081c]/80 px-3 py-2 font-geist-mono text-[12px] uppercase tracking-wider text-white outline-none placeholder:normal-case placeholder:tracking-normal placeholder:text-white/40 focus:border-[#b3c7ff]"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CTA */}
      {featured ? (
        <Button href={href} variant="primary" size="sm" className="w-full font-bold">
          {ctaLabel}
        </Button>
      ) : (
        <Link
          href={href}
          className="flex w-full items-center justify-center rounded-[4px] border border-solid border-white/35 bg-white/[0.05] py-[14px] font-satoshi text-[15px] font-bold leading-[normal] text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718]"
        >
          {ctaLabel}
        </Link>
      )}

      {/* Features */}
      <div className="relative z-[1] flex w-full flex-col items-start gap-[14px] border-t border-white/10 pt-[20px]">
        <h3 className="whitespace-nowrap font-geist-mono text-[11px] font-normal leading-[normal] text-[#b3c7ff]/80">
          WHAT&apos;S INCLUDED
        </h3>
        <ul className="flex w-full flex-col gap-[14px]">
          {features.map((f) => (
            <PassFeatureRow key={f.label} label={f.label} included={f.included} />
          ))}
        </ul>
      </div>

      {featured && (
        <Image
          src="/images/passes/professional-planet-star.webp"
          alt=""
          width={248}
          height={248}
          className="pointer-events-none absolute -bottom-[14px] -right-[50px] z-[2] size-[248px] object-cover opacity-85"
        />
      )}
    </article>
  );
}
