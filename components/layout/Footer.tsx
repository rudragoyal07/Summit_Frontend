// Site footer (Figma "Wrapper" 410:2362): 1344px glass gradient card, logos, about, address, explore, contacts, socials.
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { FOOTER_LINKS } from "@/lib/routes";
import {
  FOOTER_ABOUT,
  FOOTER_ADDRESS,
  FOOTER_CONTACTS,
  FOOTER_COPYRIGHT,
  FOOTER_CREDIT,
  FOOTER_SOCIALS,
} from "@/data/footer";

export interface FooterProps {
  className?: string;
}

const FOOTER_GRADIENT = "linear-gradient(100.87630667616884deg, rgba(0, 20, 102, 0.58) 4.04%, rgba(0, 12, 29, 0.58) 94.525%)";
const linkCls =
  "rounded-[2px] leading-[24px] transition-colors duration-200 hover:text-[#b3c7ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]";

export default function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn(
        "relative z-10 flex w-full flex-col items-start gap-[40px] rounded-[16px] border border-solid border-[rgba(255,255,255,0.07)] p-[24px] text-white sm:p-[40px] lg:gap-[48px] lg:p-[60px] min-[1440px]:min-h-[619px]",
        className,
      )}
      style={{ backgroundImage: FOOTER_GRADIENT }}
    >
      <div className="flex w-full flex-col gap-[48px] border-b border-solid border-[rgba(255,255,255,0.22)] pb-[40px] lg:flex-row lg:items-center lg:gap-[224px] lg:pb-[48px]">
        {/* About Content */}
        <div className="flex min-w-px flex-1 flex-col items-start gap-[48px] lg:gap-[96px]">
          <div className="flex w-full flex-col items-start gap-[32px] lg:gap-[48px]">
            <div className="flex w-full items-center gap-[16px] sm:gap-[24px]">
              <Image src="/images/shared/logo-esummit27-footer.svg" alt="E-Summit'27 — Reifying Future Citadels" width={173} height={41} className="h-auto w-[140px] sm:w-[173px]" />
              <span className="h-[48px] w-px shrink-0 bg-white" aria-hidden="true" />
              <Image src="/images/shared/logo-ecell-iitr.svg" alt="E-Cell IIT Roorkee" width={112} height={44} className="h-auto w-[92px] sm:w-[112px]" />
            </div>
            <p className="w-full font-product-sans text-[15px] font-normal leading-[24px] sm:text-[16px]">{FOOTER_ABOUT}</p>
          </div>
          <address className="flex w-full flex-col items-start gap-[15px] not-italic">
            <p className="font-public-sans text-[16px] font-medium leading-[24px]">ADDRESS</p>
            <p className="font-product-sans text-[15px] font-normal leading-[1.6]">
              {FOOTER_ADDRESS.map((line, i) => (
                <span key={line} className="block">
                  {line}
                  {i < FOOTER_ADDRESS.length - 1 && <span className="sr-only">, </span>}
                </span>
              ))}
            </p>
          </address>
        </div>

        {/* Links, contacts, socials */}
        <div className="flex min-w-px flex-1 flex-col items-start justify-center gap-[40px] lg:items-end lg:gap-[113px]">
          <div className="flex w-full flex-wrap items-start justify-between gap-[32px] font-product-sans text-[16px] font-normal">
            <nav aria-label="Footer" className="flex w-[105.178px] shrink-0 flex-col items-start gap-[24px] lg:gap-[32px]">
              <p className="leading-[24px]">EXPLORE</p>
              <ul className="flex w-full flex-col items-start gap-[12px]">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkCls}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex shrink-0 flex-col items-start gap-[24px] lg:gap-[32px]">
              <p className="leading-[24px]">CONTACTS</p>
              <ul className="flex flex-col items-start gap-[12px] whitespace-nowrap">
                <li>
                  <a href={`mailto:${FOOTER_CONTACTS.email}`} className={linkCls}>
                    {FOOTER_CONTACTS.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${FOOTER_CONTACTS.phone.replace(/\s/g, "")}`} className={linkCls}>
                    {FOOTER_CONTACTS.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <ul className="flex items-start gap-[16px]">
            {FOOTER_SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  className="block rounded-full transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
                >
                  <Image src={s.icon} alt="" width={32} height={32} className="h-[32.429px] w-[32px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex w-full max-w-[1144.998px] flex-col gap-[8px] font-product-sans text-[14px] font-normal leading-[24px] sm:flex-row sm:items-center sm:justify-between sm:text-[16px] lg:whitespace-nowrap">
        <p>{FOOTER_CREDIT}</p>
        <p>{FOOTER_COPYRIGHT}</p>
      </div>
    </footer>
  );
}
