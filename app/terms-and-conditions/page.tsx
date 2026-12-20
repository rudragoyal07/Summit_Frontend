import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "@/components/layout/PageShell";
import { FOOTER_CONTACTS } from "@/data/footer";
import { TERMS_SECTIONS } from "@/data/terms";

export const metadata: Metadata = {
  alternates: { canonical: "/terms-and-conditions" },
  title: "Terms & Conditions",
  description:
    "Registration, passes, cancellations, campus guidelines and privacy for E-Summit'27 at IIT Roorkee.",
};

function SectionLinks() {
  return (
    <ol>
      {TERMS_SECTIONS.map(({ id, title }, index) => (
        <li key={id}>
          <a
            href={`#${id}`}
            className="group flex items-baseline gap-3 rounded py-2.5 text-[15px] font-medium text-white/75 transition-colors hover:text-white focus-visible:outline-[#b3c7ff]"
          >
            <span aria-hidden="true" className="font-mono text-xs text-[#92afff] group-hover:text-white">
              {String(index + 1).padStart(2, "0")}
            </span>
            {title}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function TermsPage() {
  return (
    <PageShell withHeaderOffset showSparkles={false}>
      <header id="terms-top" className="relative isolate scroll-mt-28">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-24 bottom-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_35%,#000_66%,transparent)]"
        >
          <Image
            src="/images/home/citadel-side.webp"
            alt=""
            fill
            sizes="100vw"
            priority
            className="object-cover object-[75%_46%] opacity-50 md:opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000718] via-[#000718]/75 to-transparent" />
        </div>
        <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 lg:py-20">
          <p className="font-rubik text-xs font-medium uppercase tracking-[0.18em] text-[#b3c7ff] sm:text-sm">
            E-Summit&apos;27 &middot; IIT Roorkee
          </p>
          <h1 className="mt-4 text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[1.1] tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="mt-5 max-w-[35rem] text-base font-medium leading-relaxed text-white/85 sm:text-lg">
            These terms apply when you register for or attend E-Summit&apos;27,
            organised by E-Cell IIT Roorkee from 29&ndash;31 January 2027.
          </p>
          <p className="mt-5 font-rubik text-sm text-[#a6b6d9]">
            Last updated <time dateTime="2026-12-15">15 December 2026</time>
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1200px] items-start gap-9 px-5 pt-3 sm:px-8 lg:grid-cols-[18rem_1fr] lg:gap-16 lg:pt-8 xl:gap-24">
        <nav aria-label="Terms and conditions sections" className="lg:sticky lg:top-28">
          <details className="rounded-lg border border-white/15 bg-white/[0.04] px-4 lg:hidden">
            <summary className="cursor-pointer py-3.5 font-bold text-[#c6d6ff]">On this page</summary>
            <div className="border-t border-white/10 py-2">
              <SectionLinks />
            </div>
          </details>
          <div className="hidden lg:block">
            <h2 className="mb-4 font-rubik text-xs font-medium uppercase tracking-[0.16em] text-[#b3c7ff]">
              On this page
            </h2>
            <SectionLinks />
          </div>
        </nav>

        <article aria-label="Summit terms and privacy policy" className="min-w-0">
          <div className="divide-y divide-white/[0.12]">
            {TERMS_SECTIONS.map(({ id, title, paragraphs }) => (
              <section key={id} className="py-9 first:pt-0">
                <h2
                  id={id}
                  className="scroll-mt-28 text-2xl font-bold leading-tight tracking-tight target:text-[#b3c7ff] sm:text-[30px]"
                >
                  {title}
                </h2>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 font-rubik text-base leading-[1.8] text-[#c4cee4]">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-8">
            <div>
              <h2 className="mb-2 text-xl font-bold">Questions about these terms?</h2>
              <a className="font-medium text-[#b3c7ff] underline underline-offset-4 hover:text-white" href={`mailto:${FOOTER_CONTACTS.email}`}>
                {FOOTER_CONTACTS.email}
              </a>
            </div>
            <a href="#terms-top" className="py-2 text-sm font-bold text-[#b3c7ff] hover:text-white">
              Back to top <span aria-hidden="true">&uarr;</span>
            </a>
          </div>
        </article>
      </div>
    </PageShell>
  );
}
