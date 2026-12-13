// Clean architectural header: seamless over hero, refines into a matte-glass bar on scroll with spring active underline & subtle scroll progress hairline.
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import CtaButton from "@/components/ui/CtaButton";
import MobileMenu from "@/components/layout/MobileMenu";
import { cn } from "@/lib/cn";
import { getStoredSession } from "@/lib/api";
import { isNavActive, NAV_LINKS, ROUTES } from "@/lib/routes";

export default function Header() {
  const pathname = usePathname() ?? "/";
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const isAuthPage = pathname.startsWith("/signup") || pathname.startsWith("/login");

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setLoggedIn(Boolean(getStoredSession()));
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-[background-color,border-color,padding] duration-300",
        scrolled
          ? "border-b border-white/[0.08] bg-[#000718]/86 py-3 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-5 xl:py-6",
      )}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-[20px] sm:px-[32px] xl:px-[48px]">
        <Link
          href={ROUTES.home}
          aria-label="E-Summit'27 home"
          className="shrink-0 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
        >
          <Image
            src="/images/shared/logo-esummit27-header.svg"
            alt="E-Summit'27"
            width={209}
            height={48}
            priority
            className={cn(
              "w-auto transition-[height] duration-300",
              scrolled ? "h-[34px] xl:h-[38px]" : "h-[36px] xl:h-[44px]",
            )}
          />
        </Link>

        {!isAuthPage && (
          <nav aria-label="Primary" className="hidden shrink-0 items-center gap-[4px] xl:flex">
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.href, pathname);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative shrink-0 whitespace-nowrap px-[15px] py-[8px] font-satoshi text-[15px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]",
                    active ? "text-white" : "text-white/70 hover:text-white",
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-[15px] bottom-0 h-[1.5px] bg-[#b3c7ff]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        )}

        <div className="hidden shrink-0 items-center gap-[12px] xl:flex">
          <Button variant="outline" size="sm" href={loggedIn ? ROUTES.dashboard : ROUTES.login} className="h-[42px] px-5 text-[14px]">
            {loggedIn ? "Portal" : "Login"}
          </Button>
          <CtaButton href={ROUTES.passes} className="h-[42px] px-5 py-0 text-[14px]" />
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((o) => !o)}
          className="relative z-[60] flex size-[42px] items-center justify-center rounded-[4px] border border-white/15 bg-white/[0.04] backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] xl:hidden"
        >
          <span className="relative block h-[14px] w-[20px]" aria-hidden="true">
            <span
              className={cn(
                "absolute left-0 top-0 h-[1.5px] w-full bg-white transition-transform duration-300",
                menuOpen && "translate-y-[6px] rotate-45",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-[6px] h-[1.5px] w-full bg-white transition-opacity duration-200",
                menuOpen && "opacity-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-[12px] h-[1.5px] w-full bg-white transition-transform duration-300",
                menuOpen && "-translate-y-[6px] -rotate-45",
              )}
            />
          </span>
        </button>
      </div>

      {/* Subtle spring-smoothed reading progress hairline when scrolled */}
      {!reduce && scrolled && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScale }}
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1.5px] origin-left bg-gradient-to-r from-[#1e74ff]/80 via-[#b3c7ff] to-[#1e74ff]/80"
        />
      )}

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
    </header>
  );
}
