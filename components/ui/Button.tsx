// Shared button/link: primary = Figma "Register button" (with hover light sweep), outline = Figma "Button / Login", ghost = text button.
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface ButtonProps {
  /** Visual style. primary = solid #1e74ff, outline = glass + white/40 border, ghost = transparent. Default "primary". */
  variant?: "primary" | "outline" | "ghost";
  /** sm = px20 py10 r6 14px (Register), md = px22 py12 r4 16px (Login). Default "md". */
  size?: "sm" | "md";
  /** Renders a link when set (next/link for internal paths, <a> for mailto:/tel:/http). */
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

const base =
  "inline-flex shrink-0 items-center justify-center overflow-clip whitespace-nowrap font-satoshi font-medium leading-[normal] transition-[background-color,border-color,box-shadow,transform,opacity] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718] active:scale-[0.98]";

const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-[20px] py-[10px] rounded-[6px] text-[14px]",
  md: "px-[22px] py-[12px] rounded-[4px] text-[16px]",
};

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "relative isolate before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:-z-10 before:w-[45%] before:-translate-x-[160%] before:skew-x-[-20deg] before:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)] before:transition-transform before:duration-[900ms] before:ease-[cubic-bezier(0.16,1,0.3,1)] hover:before:translate-x-[330%] motion-reduce:before:hidden bg-[#1e74ff] text-white hover:bg-[#3a86ff] hover:shadow-[0px_0px_18.1px_0px_rgba(31,92,255,0.46)]",
  outline:
    "bg-[rgba(255,255,255,0.04)] border border-solid border-[rgba(255,255,255,0.4)] text-[rgba(255,255,255,0.85)] hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.6)]",
  ghost: "bg-transparent text-[rgba(255,255,255,0.85)] hover:bg-[rgba(255,255,255,0.1)]",
};

const disabledCls = "pointer-events-none opacity-50";

function isExternal(href: string): boolean {
  return /^(mailto:|tel:|https?:\/\/)/.test(href);
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  disabled = false,
  className,
  children,
}: ButtonProps) {
  const classes = cn(base, sizes[size], variants[variant], disabled && disabledCls, className);

  if (href && !disabled) {
    if (isExternal(href)) {
      const newTab = href.startsWith("http");
      return (
        <a href={href} onClick={onClick} className={classes} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
