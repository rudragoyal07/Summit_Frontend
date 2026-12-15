// Site footer: cohesive midnight-cobalt architectural card true to E-Summit'27 brand system.
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { FOOTER_LINKS, ROUTES } from "@/lib/routes";
import {
  FOOTER_ABOUT,
  FOOTER_ADDRESS,
  FOOTER_CONTACTS,
  FOOTER_COPYRIGHT,
  FOOTER_CREDIT,
  FOOTER_POCS,
  FOOTER_SOCIALS,
} from "@/data/footer";
import { SUMMIT_DATES_LABEL, SUMMIT_VENUE_LABEL } from "@/data/siteConfig";

export interface FooterProps {
  className?: string;
}

const FOOTER_GRADIENT =
  "linear-gradient(125deg, rgba(0, 22, 108, 0.52) 0%, rgba(5, 11, 32, 0.9) 62%, rgba(0, 7, 24, 0.96) 100%)";
const linkCls =
  "rounded-[2px] leading-[24px] text-white/75 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]";

export default function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn(
        "relative z-10 overflow-hidden rounded-[6px] border border-white/[0.12] p-[24px] text-white sm:p-[40px] lg:p-[56px]",
        className,
      )}
      style={{ backgroundImage: FOOTER_GRADIENT }}
    >
      <div className="flex w-full flex-col gap-[44px] border-b border-white/[0.12] pb-[40px] lg:flex-row lg:items-start lg:justify-between lg:gap-[80px] lg:pb-[48px]">
        {/* Brand & Address */}
        <div className="flex max-w-[500px] flex-col items-start gap-[32px]">
          <div className="flex flex-col items-start gap-[20px]">
            <div className="flex items-center gap-[16px] sm:gap-[24px]">
              <Image
                src="/images/shared/logo-esummit27-footer.svg"
                alt="E-Summit'27 — Reifying Future Citadels"
                width={173}
                height={41}
                className="h-auto w-[140px] sm:w-[173px]"
              />
              <span className="h-[40px] w-px shrink-0 bg-white/25" aria-hidden="true" />
              <Image
                src="/images/shared/logo-ecell-iitr.svg"
                alt="E-Cell IIT Roorkee"
                width={112}
                height={44}
                className="h-auto w-[92px] sm:w-[112px]"
              />
            </div>
            <p className="font-rubik text-[15px] font-normal leading-[1.65] text-white/70">{FOOTER_ABOUT}</p>
            <p className="font-satoshi text-[12px] font-semibold uppercase tracking-[0.14em] text-[#b3c7ff]/85">
              {SUMMIT_DATES_LABEL} · {SUMMIT_VENUE_LABEL}
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
            <address className="flex flex-col items-start gap-[8px] not-italic">
              <p className="font-satoshi text-[12px] font-semibold uppercase tracking-[0.14em] text-[#b3c7ff]/85">ADDRESS</p>
              <p className="font-rubik text-[14px] leading-[1.6] text-white/65">
                {FOOTER_ADDRESS.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </address>
            <div className="flex flex-col items-start gap-[8px]">
              <p className="font-satoshi text-[12px] font-semibold uppercase tracking-[0.14em] text-[#b3c7ff]/85">DIRECT POCS</p>
              <ul className="flex flex-col items-start gap-[4px] font-rubik text-[13.5px] leading-[1.6] text-white/65">
                {FOOTER_POCS.map((poc) => (
                  <li key={poc.phone}>
                    <span className="text-white/80">{poc.name}</span>
                    {" – "}
                    <a href={`tel:${poc.phone.replace(/\s/g, "")}`} className="whitespace-nowrap rounded-[2px] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]">
                      {poc.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation, Contacts & Socials */}
        <div className="flex flex-1 flex-col items-start justify-between gap-[36px] lg:items-end">
          <div className="grid w-full max-w-[520px] grid-cols-2 gap-[32px] font-rubik text-[15px]">
            <nav aria-label="Footer" className="flex flex-col items-start gap-[16px]">
              <p className="font-satoshi text-[12px] font-semibold uppercase tracking-[0.14em] text-[#b3c7ff]/85">NAVIGATION</p>
              <ul className="grid grid-cols-1 gap-y-[10px]">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkCls}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col items-start gap-[16px]">
              <p className="font-satoshi text-[12px] font-semibold uppercase tracking-[0.14em] text-[#b3c7ff]/85">CONTACT</p>
              <ul className="flex flex-col items-start gap-[10px]">
                <li>
                  <a href={`mailto:${FOOTER_CONTACTS.email}`} className={linkCls}>
                    {FOOTER_CONTACTS.email}
                  </a>
                </li>
                <li className="pt-2">
                  <Link href={ROUTES.dashboard} className="font-satoshi text-[14px] font-medium text-[#b3c7ff] hover:text-white">
                    Attendee Portal →
                  </Link>
                </li>
                <li>
                  <Link href={ROUTES.passes} className="font-satoshi text-[14px] font-medium text-white/80 hover:text-white">
                    Summit Passes →
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <ul className="flex items-center gap-[16px]">
            {FOOTER_SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex size-10 items-center justify-center rounded-[4px] border border-white/15 bg-white/[0.03] transition-colors duration-200 hover:border-[#b3c7ff]/50 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
                >
                  <Image src={s.icon} alt="" width={18} height={18} className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-[24px] flex w-full flex-col gap-[8px] font-rubik text-[13px] text-white/55 md:flex-row md:items-center md:justify-between">
        <p>{FOOTER_CREDIT}</p>
        <Link href={ROUTES.terms} className={linkCls}>
          Terms &amp; Conditions
        </Link>
        <p>{FOOTER_COPYRIGHT}</p>
      </div>
    </footer>
  );
}
