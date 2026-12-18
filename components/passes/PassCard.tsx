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

  return (
    <article
      aria-labelledby={`pass-${id}-name`}
      className={cn(
        "relative flex h-full w-full flex-col items-start gap-4 overflow-clip rounded-[6px] border border-solid p-[22px] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-[4px] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-[28px] lg:p-[20px] xl:p-[28px]",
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
      <p className="flex flex-wrap items-baseline gap-x-2 whitespace-nowrap sm:gap-x-3 lg:gap-x-2 xl:gap-x-3 leading-[normal]">
        <span className="font-rubik text-[38px] font-medium text-white sm:text-[44px] lg:text-[36px] xl:text-[44px]">{price}</span>
        <s className="font-rubik text-[20px] font-normal text-white/35 sm:text-[22px] lg:text-[18px] xl:text-[22px]">
          <span className="sr-only">was </span>
          {originalPrice}
        </s>
        <span className="font-rubik text-[14px] font-normal text-white/50">/ person</span>
      </p>

      {/* CTA */}
      {featured ? (
        <Button href={href} variant="primary" size="sm" className="h-12 w-full font-bold">
          {ctaLabel}
        </Button>
      ) : (
        <Link
          href={href}
          className="flex h-12 w-full items-center justify-center rounded-[4px] border border-solid border-white/35 bg-white/[0.05] py-[14px] font-satoshi text-[15px] font-bold leading-[normal] text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718]"
        >
          {ctaLabel}
        </Link>
      )}

      {/* Features */}
      <div className="relative z-[1] flex w-full flex-col items-start gap-[14px] border-t border-white/10 pt-[20px]">
        <h3 className="whitespace-nowrap font-geist-mono text-[11px] font-normal leading-[normal] text-[#b3c7ff]/80">
          WHAT&apos;S INCLUDED
        </h3>
        <ul className="flex w-full flex-col gap-3">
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
          className="pointer-events-none absolute -bottom-[14px] -right-[50px] size-[248px] object-cover opacity-20"
        />
      )}
    </article>
  );
}
