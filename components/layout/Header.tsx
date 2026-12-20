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

function DesktopReadingProgress() {
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: progressScale }}
      className="pointer-events-none absolute inset-x-0 bottom-[-1px] hidden h-[1.5px] origin-left bg-gradient-to-r from-[#1e74ff]/80 via-[#b3c7ff] to-[#1e74ff]/80 lg:block"
    />
  );
}

export default function Header() {
  const pathname = usePathname() ?? "/";
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState<string>(ROUTES.events);
  const [loggedIn, setLoggedIn] = useState(false);
  const [userInitials, setUserInitials] = useState("");
  const [hasActivePass, setHasActivePass] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const isAuthPage = pathname.startsWith("/signup") || pathname.startsWith("/login");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const sections = pathname === "/" ? [ROUTES.workshops, ROUTES.speakers].map(href => ({
      href,
      element: document.getElementById(href.slice(2)),
    })) : [];
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const nextScrolled = window.scrollY > 24;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      if (pathname === "/" && window.innerWidth >= 1120) {
        const marker = window.innerHeight * 0.35;
        let active: string = ROUTES.events;
        for (const { element, href } of sections) {
          if (!element) continue;
          const { top, bottom } = element.getBoundingClientRect();
          if (top > marker) continue;
          active = bottom > marker ? href : "";
          break;
        }
        setSection((prev) => (prev === active ? prev : active));
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const syncSession = () => {
      const sess = getStoredSession();
      setLoggedIn(Boolean(sess));
      if (sess?.user) {
        const parts = (sess.user.fullName || sess.user.email || "").trim().split(/\s+/);
        setUserInitials(((parts[0]?.[0] || "") + (parts[1]?.[0] || "")).toUpperCase() || "ES");
        const paid =
          (sess.user.paymentStatus || "").toLowerCase() === "success" ||
          (sess.user.passTier && sess.user.passTier !== "none");
        setHasActivePass(Boolean(paid));
      } else {
        setUserInitials("");
        setHasActivePass(false);
      }
    };
    syncSession();
    window.addEventListener("storage", syncSession);
    window.addEventListener("focus", syncSession);
    return () => {
      window.removeEventListener("storage", syncSession);
      window.removeEventListener("focus", syncSession);
    };
  }, [pathname, menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-[border-color,padding] duration-300 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[#000718]/[0.96] before:transition-opacity before:duration-300 lg:before:bg-[#000718]/[.86] lg:before:backdrop-blur-xl",
        scrolled
          ? "border-b border-white/[0.08] py-3 before:opacity-100"
          : "border-b border-transparent py-5 before:opacity-0 xl:py-6",
      )}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-[20px] sm:px-[32px] xl:px-[48px]">
        <Link
          href={ROUTES.home}
          aria-label="E-Summit'27 home"
          className="shrink-0 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
        >
          <Image
            src="/images/shared/logo-esummit27-footer.svg"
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
          <nav aria-label="Primary" className="hidden shrink-0 items-center gap-1 rounded-[6px] border border-white/[0.12] bg-[#171f4b]/85 px-2 py-1.5 backdrop-blur-md min-[1120px]:flex">
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.href, pathname, section);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={active ? (pathname === "/" ? "location" : "page") : undefined}
                  className={cn(
                    "relative isolate shrink-0 whitespace-nowrap rounded-[4px] px-4 py-2.5 font-satoshi text-[16px] font-medium leading-[1.25] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]",
                    active ? "text-white" : "text-white/85 hover:bg-white/[0.07] hover:text-white",
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-tab"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-[#b3c7ff]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        )}

        <div className="hidden shrink-0 items-center gap-[12px] min-[1120px]:flex">
          {loggedIn ? (
            <Link
              href={ROUTES.dashboard}
              title={hasActivePass ? "Dashboard · Active Pass" : "Dashboard · Pass Pending"}
              className="inline-flex h-[40px] items-center gap-2 rounded-[3px] border border-white/20 bg-white/[0.04] px-3.5 font-satoshi text-[13.5px] font-medium text-white transition-colors hover:border-[#b3c7ff]/60 hover:bg-white/[0.08]"
            >
              <span className="inline-flex size-[22px] items-center justify-center rounded-full bg-white/[0.12] font-geist-mono text-[10px] font-semibold text-[#dfe8ff]">
                {userInitials || "ES"}
              </span>
              <span>Dashboard</span>
              <span
                aria-label={hasActivePass ? "Active Pass" : "No Pass Yet"}
                className={cn(
                  "size-1.5 rounded-full",
                  hasActivePass ? "bg-emerald-400" : "bg-amber-300",
                )}
              />
            </Link>
          ) : (
            <Button variant="outline" size="sm" href={ROUTES.login} className="h-[40px] px-4 text-[13.5px]">
              Login
            </Button>
          )}
          <CtaButton href={ROUTES.passes} trackLabel="header_get_pass" className="h-[40px] px-5 py-0 text-[13.5px]" />
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((o) => !o)}
          className="relative z-[60] flex size-[42px] items-center justify-center rounded-[4px] border border-white/15 bg-[#0a132c]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] min-[1120px]:hidden"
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
      {!reduce && scrolled && isDesktop && <DesktopReadingProgress />}

      <MobileMenu section={section} open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} loggedIn={loggedIn} />
    </header>
  );
}
