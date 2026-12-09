// Full-screen glass navigation sheet for < xl screens (nav links, Login, Get Tickets).
"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import Button from "@/components/ui/Button";
import CtaButton from "@/components/ui/CtaButton";
import { cn } from "@/lib/cn";
import { isNavActive, NAV_LINKS, ROUTES } from "@/lib/routes";

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

export default function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClickCapture={(e) => {
            // Any link tap (incl. same-page hash links) closes the sheet.
            if ((e.target as HTMLElement).closest("a")) onClose();
          }}
          className="fixed inset-0 z-[55] flex flex-col bg-[rgba(0,7,24,0.82)] px-[20px] pb-[32px] pt-[96px] backdrop-blur-[16px] sm:px-[32px] xl:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-[4px]">
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.label}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduce ? 0 : 0.05 * i + 0.05, duration: 0.3, ease: "easeOut" }}
              >
                <Link
                  href={link.href}
                  aria-current={isNavActive(link.href, pathname) ? "page" : undefined}
                  className={cn(
                    "block rounded-[6px] border border-solid border-transparent px-[16px] py-[14px] font-satoshi text-[24px] font-medium leading-[normal] text-[rgba(255,255,255,0.85)] transition-colors hover:bg-[rgba(255,255,255,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]",
                    isNavActive(link.href, pathname) && "border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.1)] text-white",
                  )}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-[12px] border-t border-solid border-[rgba(255,255,255,0.12)] pt-[24px] sm:flex-row">
            <Button variant="outline" size="md" href={ROUTES.login} className="w-full sm:flex-1">
              Login
            </Button>
            <CtaButton href={ROUTES.passes} className="w-full sm:flex-1" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
