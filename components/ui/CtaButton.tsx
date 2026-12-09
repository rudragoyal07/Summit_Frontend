// Figma "CTA" (312:2755): blue gradient button with glow and a light sweep on hover; default label "Get Tickets".
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";

export interface CtaButtonProps {
  /** Destination; defaults to the passes page. */
  href?: string;
  className?: string;
  /** Label; defaults to "Get Tickets". */
  children?: ReactNode;
}

const CTA_GRADIENT =
  "linear-gradient(152.6244608866956deg, rgb(0, 66, 168) 14.222%, rgb(0, 97, 253) 53.384%, rgb(125, 173, 255) 85.774%), linear-gradient(201.83024754536584deg, rgb(0, 7, 255) 2.6253%, rgb(0, 85, 255) 97.395%)";

export default function CtaButton({ href = ROUTES.passes, className, children = "Get Tickets" }: CtaButtonProps) {
  const classes = cn(
    "relative isolate before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:-z-10 before:w-[45%] before:-translate-x-[160%] before:skew-x-[-20deg] before:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)] before:transition-transform before:duration-[900ms] before:ease-[cubic-bezier(0.16,1,0.3,1)] hover:before:translate-x-[330%] motion-reduce:before:hidden inline-flex shrink-0 items-center justify-center overflow-clip whitespace-nowrap rounded-[4px] px-[22px] py-[12px] font-satoshi text-[16px] font-bold leading-[normal] text-[rgba(255,255,255,0.85)] shadow-[0px_0px_18.1px_0px_rgba(31,92,255,0.46)] transition-[filter,box-shadow,transform] duration-200 hover:text-white hover:brightness-110 hover:shadow-[0px_0px_26px_0px_rgba(31,92,255,0.7)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718]",
    className,
  );
  const style = { backgroundImage: CTA_GRADIENT };

  if (/^(mailto:|tel:|https?:\/\/)/.test(href)) {
    return (
      <a href={href} className={classes} style={style}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} style={style}>
      {children}
    </Link>
  );
}
