// Site header (Figma 410:2154, 1440×104): logo, glass nav pill, Login + Get Tickets. Collapses to MobileMenu below xl (nav + actions need ~1080px).
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "@/components/ui/Button";
import CtaButton from "@/components/ui/CtaButton";
import MobileMenu from "@/components/layout/MobileMenu";
import { cn } from "@/lib/cn";
import { isNavActive, NAV_LINKS, ROUTES } from "@/lib/routes";

export default function Header() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const isSignup = pathname.startsWith("/signup");

  return (
    <header className="absolute inset-x-0 top-0 z-50 w-full">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-[20px] py-[16px] sm:px-[32px] xl:px-[40px] xl:py-[24px]">
        <Link href={ROUTES.home} aria-label="E-Summit'27 home" className="shrink-0 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]">
          <Image
            src="/images/shared/logo-esummit27-header.svg"
            alt="E-Summit'27"
            width={209}
            height={48}
            priority
            className="h-[38px] w-auto xl:h-[48px] xl:w-[209px]"
          />
        </Link>

        {/* Signup frames (424:1333) show no nav pill — header is 96px there. */}
        <nav
          aria-label="Primary"
          className={cn(isSignup ? "hidden" : "hidden xl:flex", "shrink-0 items-center gap-[4px] overflow-clip rounded-[6px] border border-solid border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.06)] px-[8px] py-[6px] backdrop-blur-[8px]")}
        >
          {NAV_LINKS.map((link) => {
            const active = isNavActive(link.href, pathname);
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "shrink-0 overflow-clip whitespace-nowrap rounded-[4px] px-[16px] py-[10px] font-satoshi text-[16px] font-medium leading-[normal] text-[rgba(255,255,255,0.85)] transition-colors duration-200 hover:bg-[rgba(255,255,255,0.1)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]",
                  active && "bg-[rgba(255,255,255,0.1)]",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-[12px] xl:flex">
          <Button variant="outline" size="md" href={ROUTES.login}>
            Login
          </Button>
          <CtaButton href={ROUTES.passes} />
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((o) => !o)}
          className="relative z-[60] flex size-[44px] items-center justify-center rounded-[6px] border border-solid border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.06)] backdrop-blur-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] xl:hidden"
        >
          <span className="relative block h-[14px] w-[20px]" aria-hidden="true">
            <span className={cn("absolute left-0 top-0 h-[2px] w-full rounded-full bg-white transition-transform duration-300", menuOpen && "translate-y-[6px] rotate-45")} />
            <span className={cn("absolute left-0 top-[6px] h-[2px] w-full rounded-full bg-white transition-opacity duration-200", menuOpen && "opacity-0")} />
            <span className={cn("absolute left-0 top-[12px] h-[2px] w-full rounded-full bg-white transition-transform duration-300", menuOpen && "-translate-y-[6px] -rotate-45")} />
          </span>
        </button>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
    </header>
  );
}
