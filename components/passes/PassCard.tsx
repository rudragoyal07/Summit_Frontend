// Figma "Pass / Standard | Professional | Premium" (386:1549 / 386:1617): pass tier card; `featured` switches to the highlighted variant.
import Image from "next/image";
import Link from "next/link";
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
  const href = passSignupHref(id);
  const couponId = `coupon-${id}`;

  return (
    <article
      aria-labelledby={`pass-${id}-name`}
      className={cn(
        "relative flex w-full flex-col items-start gap-[20px] overflow-clip rounded-[6px] border border-solid p-[20px] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-[4px] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-[28px]",
        featured
          ? "border-[rgba(178,199,255,0.55)] bg-gradient-to-b from-[#001256] to-[#080f2e] shadow-[0px_0px_48px_0px_rgba(0,42,155,0.52)] hover:shadow-[0px_0px_64px_0px_rgba(0,42,155,0.7)]"
          : "border-[rgba(255,255,255,0.12)] bg-[#090f26] hover:shadow-[0px_0px_32px_0px_rgba(0,42,155,0.35)]",
        className,
      )}
    >
      {/* Top: crown icon + badge */}
      <div className="flex w-full items-center justify-between">
        <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[4px] bg-[#1e5bff]">
          <Image src="/icons/passes/icon-crown.svg" alt="" width={18} height={18} className="size-[18px]" />
        </span>
        <span
          className={cn(
            "shrink-0 rounded-[3px] px-[10px] py-[5px] font-geist-mono text-[10px] font-medium leading-[normal] whitespace-nowrap",
            featured ? "bg-white text-[#0a1440]" : "bg-[rgba(255,255,255,0.06)] text-[#b3c7ff]",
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
        <p className="font-rubik text-[14px] font-normal text-[rgba(255,255,255,0.6)]">{tagline}</p>
      </div>

      {/* Price */}
      <p className="flex flex-wrap items-baseline gap-x-[12px] leading-[normal] whitespace-nowrap">
        <span className="font-rubik text-[38px] font-medium text-white sm:text-[44px]">{price}</span>
        <s className="font-rubik text-[20px] font-normal text-[rgba(255,255,255,0.35)] sm:text-[22px]">
          <span className="sr-only">was </span>
          {originalPrice}
        </s>
        <span className="font-rubik text-[14px] font-normal text-[rgba(255,255,255,0.5)]">/ person</span>
      </p>

      {/* Coupon toggle */}
      <label htmlFor={couponId} className="group flex cursor-pointer items-center gap-[10px]">
        <input id={couponId} type="checkbox" className="peer sr-only" />
        <span className="relative size-[16px] shrink-0 rounded-[2px] peer-focus-visible:ring-2 peer-focus-visible:ring-[#b3c7ff]">
          <Image src="/icons/passes/icon-checkbox.svg" alt="" width={16} height={16} className="absolute inset-0 size-[16px]" />
        </span>
        <span className="hidden peer-checked:block -ml-[26px] size-[16px] shrink-0">
          <Image src="/icons/passes/icon-check.svg" alt="" width={16} height={16} className="size-[16px]" />
        </span>
        <span className="font-rubik text-[14px] font-normal leading-[normal] text-[rgba(255,255,255,0.75)] whitespace-nowrap transition-colors group-hover:text-white">
          Have a coupon code?
        </span>
      </label>

      {/* CTA */}
      {featured ? (
        <Button href={href} variant="primary" size="sm" className="w-full font-bold">
          {ctaLabel}
        </Button>
      ) : (
        <Link
          href={href}
          className="flex w-full items-center justify-center rounded-[4px] border border-solid border-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.05)] py-[14px] font-satoshi text-[15px] font-bold leading-[normal] text-white transition-colors duration-200 hover:border-[rgba(255,255,255,0.6)] hover:bg-[rgba(255,255,255,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718]"
        >
          {ctaLabel}
        </Link>
      )}

      {/* Features */}
      <div className="relative z-[1] flex w-full flex-col items-start gap-[14px] border-t border-solid border-[rgba(255,255,255,0.1)] pt-[20px]">
        <h3 className="font-geist-mono text-[11px] font-normal leading-[normal] text-[rgba(179,199,255,0.8)] whitespace-nowrap">WHAT&apos;S INCLUDED</h3>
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
          className="pointer-events-none absolute -bottom-[14px] -right-[50px] z-[2] size-[248px] object-cover"
        />
      )}
    </article>
  );
}
