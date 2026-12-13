// Full-screen editorial mobile drawer below xl breakpoint.
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import Button from "@/components/ui/Button";
import CtaButton from "@/components/ui/CtaButton";
import { cn } from "@/lib/cn";
import { isNavActive, NAV_LINKS, ROUTES } from "@/lib/routes";
import { SUMMIT_DATES_LABEL, SUMMIT_VENUE_LABEL } from "@/data/siteConfig";

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

export default function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#000718]/[0.98] px-6 pb-8 pt-24 backdrop-blur-2xl xl:hidden"
        >
          <div className="flex flex-col">
            <p className="mb-4 font-geist-mono text-[11px] uppercase tracking-[0.2em] text-[#b3c7ff]">
              {SUMMIT_DATES_LABEL} · {SUMMIT_VENUE_LABEL}
            </p>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {NAV_LINKS.map((link, i) => {
                const active = isNavActive(link.href, pathname);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.28 }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center justify-between py-4 font-satoshi text-[22px] font-medium transition-colors",
                        active ? "text-[#b3c7ff]" : "text-white/85 hover:text-white",
                      )}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="size-4 text-white/40" />
                    </Link>
                  </motion.div>
                );
              })}
              <Link
                href={ROUTES.dashboard}
                onClick={onClose}
                className="flex items-center justify-between py-4 font-satoshi text-[18px] font-medium text-[#b3c7ff]"
              >
                <span>Attendee Portal</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-6">
            <Button variant="outline" size="md" href={ROUTES.login} onClick={onClose} className="h-[48px] w-full">
              Login
            </Button>
            <div onClick={onClose} className="w-full">
              <CtaButton href={ROUTES.passes} className="h-[48px] w-full" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
