// Dedicated Internship & Talent Fair section inside /startup-expo.
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { internshipFairStats, internshipTracks } from "@/data/startupExpo";
import { ROUTES } from "@/lib/routes";

export default function InternshipFairSection() {
  return (
    <section
      id="internship-fair"
      aria-labelledby="internship-fair-heading"
      className="scroll-mt-[110px] px-[24px] sm:px-[32px] lg:px-[48px] xl:px-[80px]"
    >
      <Reveal>
        <div className="rounded-[6px] border border-white/[0.14] bg-gradient-to-br from-[#001256]/75 via-[#060e28] to-[#040a1d] p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <SectionLabel>[ INTERNSHIP &amp; TALENT FAIR · IIT ROORKEE ]</SectionLabel>
              <h2
                id="internship-fair-heading"
                className="mt-3 font-satoshi text-[32px] font-bold leading-[1.12] text-white sm:text-[42px]"
              >
                Interview directly with startup founders on campus.
              </h2>
              <p className="mt-3 max-w-[580px] font-rubik text-[15.5px] leading-[1.68] text-white/75">
                Meet founders and engineering leads from 60+ startups interviewing on-spot for summer internships, founding engineer tracks, and full-time roles.
              </p>

              <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-white/[0.12] pt-6">
                {internshipFairStats.map((s) => (
                  <div key={s.label}>
                    <dd className="font-satoshi text-[28px] font-bold text-white sm:text-[32px]">{s.value}</dd>
                    <dt className="mt-1 font-geist-mono text-[10px] uppercase tracking-[0.14em] text-[#b3c7ff]">
                      {s.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col lg:col-span-5">
              <p className="font-geist-mono text-[11px] uppercase tracking-[0.16em] text-[#b3c7ff]">
                HIRING TRACKS ON FLOOR
              </p>
              <ul className="mt-4 divide-y divide-white/[0.1] border-y border-white/[0.1]">
                {internshipTracks.map((track) => (
                  <li key={track.role} className="flex items-baseline justify-between gap-4 py-3.5">
                    <span className="font-satoshi text-[16px] font-semibold text-white">{track.role}</span>
                    <span className="font-geist-mono text-[11px] text-white/55">{track.demand}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={ROUTES.passes}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-[4px] bg-[#1e74ff] px-5 py-3 font-satoshi text-[14px] font-semibold text-white transition-colors hover:bg-[#3a86ff]"
                >
                  Register as Candidate
                  <ArrowUpRight className="size-4" />
                </Link>
                <Link
                  href={`${ROUTES.signup}?pass=startup-expo`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-[4px] border border-white/25 bg-white/[0.04] px-5 py-3 font-satoshi text-[14px] font-semibold text-white transition-colors hover:border-[#b3c7ff]/60 hover:bg-white/[0.08]"
                >
                  Hire at E-Summit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
