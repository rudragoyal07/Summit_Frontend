// Sponsors & Partners page: hairline reach figures, Previous Partners logo grid, and interactive Partner Inquiry modal.
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { type FormEvent, useState } from "react";
import SponsorsHero from "@/components/sponsors/SponsorsHero";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { SPONSOR_IMPACT_STATS } from "@/data/sponsors";
import { submitPartnerInquiry } from "@/lib/api";

export interface SponsorsContentProps {
  /** Previous Partners logo URLs (PP_1, PP_2, …), discovered server-side. */
  partnerLogos: string[];
}

export default function SponsorsContent({ partnerLogos }: SponsorsContentProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [tier, setTier] = useState("Platinum Sponsor");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !organization.trim() || !email.trim()) return;
    setSubmitError("");
    setSubmitting(true);
    const res = await submitPartnerInquiry({
      name: name.trim(),
      organization: organization.trim(),
      email: email.trim(),
      phone: phone.trim(),
      tier,
      message: message.trim(),
    });
    setSubmitting(false);
    if (!res.ok) {
      setSubmitError(res.error ?? "Unable to submit inquiry right now. Please try again.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[1440px] flex-col px-[20px] pb-[48px] pt-[36px] sm:px-[40px] md:pt-[64px] lg:px-[80px] lg:pt-[88px]">
      <SponsorsHero />

      {/* Reach Figures Hairline Strip */}
      <Reveal className="mt-12">
        <div className="grid grid-cols-2 border-y border-white/[0.12] lg:grid-cols-4 lg:divide-x lg:divide-white/[0.12]">
          {SPONSOR_IMPACT_STATS.map((stat, i) => (
            <div key={stat.label} className="px-4 py-7 first:pl-0 sm:px-7">
              <p className="font-satoshi text-[clamp(25px,8.4vw,36px)] font-bold leading-none text-white sm:text-[44px]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} delay={i * .12} />
              </p>
              <p className="mt-2 font-geist-mono text-[11px] uppercase tracking-[0.14em] text-[#b3c7ff]">{stat.label}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Previous Partners — logo-only grid: rows of 5 on desktop, last row centred */}
      {partnerLogos.length > 0 && (
        <section aria-labelledby="previous-partners-heading" className="mt-14">
          <h2
            id="previous-partners-heading"
            className="text-center font-satoshi text-[28px] font-bold text-white sm:text-[36px]"
          >
            Previous Partners
          </h2>

          <ul className="mx-auto mt-8 flex flex-wrap justify-center gap-4 lg:w-[calc((100%-80px)*5/6+64px)]">
            {partnerLogos.map((src, idx) => (
              <Reveal
                as="li"
                key={src}
                delay={(idx % 5) * 0.03}
                className="flex h-[108px] w-[calc((100%-16px)/2)] items-center justify-center p-4 sm:w-[calc((100%-32px)/3)] lg:w-[calc((100%-64px)/5)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- logos discovered from public/ at build time */}
                <img src={src} alt="" decoding="async" className="max-h-[44px] max-w-[85%] object-contain" />
              </Reveal>
            ))}
          </ul>
        </section>
      )}

      {/* Become a Sponsor CTA Band */}
      <Reveal className="mt-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[6px] border border-white/[0.14] bg-gradient-to-r from-[#001256]/70 via-[#070f2b] to-[#050b20] p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-[660px]">
            <p className="font-geist-mono text-[11px] uppercase tracking-[0.16em] text-[#b3c7ff]">
              PARTNER WITH E-SUMMIT IIT ROORKEE
            </p>
            <h2 className="mt-2 font-satoshi text-[28px] font-bold text-white sm:text-[36px]">
              Build tomorrow&apos;s citadels with us.
            </h2>
            <p className="mt-2 font-rubik text-[15px] leading-[1.65] text-white/70">
              Put your brand at the heart of North India&apos;s flagship entrepreneurship summit. Power flagship competitions and hackathons, spark workshops and developer activations, discover standout IIT talent, and connect with 15,000+ students, founders, and investors across three electrifying days.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#1e74ff] px-6 py-3.5 font-satoshi text-[15px] font-semibold text-white transition-colors hover:bg-[#3a86ff]"
            >
              Become a Sponsor
              <ArrowUpRight className="size-4" />
            </button>
            <a
              href="mailto:esummit@iitr.ac.in?subject=Sponsorship%20Deck%20Request%20-%20E-Summit'27"
              className="inline-flex items-center gap-2 rounded-[4px] border border-white/25 bg-white/[0.04] px-5 py-3.5 font-satoshi text-[14px] font-semibold text-white transition-colors hover:border-[#b3c7ff]/60 hover:bg-white/[0.08]"
            >
              Get the Sponsorship Deck
            </a>
          </div>
        </div>
      </Reveal>

      {/* Partner Inquiry Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Partner with E-Summit'27"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#000512]/80 px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[520px] rounded-[6px] border border-white/20 bg-[#060d24] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-geist-mono text-[10.5px] uppercase tracking-[0.16em] text-[#b3c7ff]">
                    E-SUMMIT IIT ROORKEE · PARTNERSHIPS DESK
                  </p>
                  <h3 className="mt-1.5 font-satoshi text-[24px] font-bold text-white">Let&apos;s Reify Future Citadels</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex size-8 items-center justify-center rounded-[4px] border border-white/15 text-white/70 hover:bg-white/10"
                >
                  <X className="size-4" />
                </button>
              </div>

              {submitted ? (
                <div className="mt-6 flex flex-col items-center py-6 text-center">
                  <CheckCircle2 className="size-11 text-[#b3c7ff]" />
                  <h4 className="mt-3 font-satoshi text-[22px] font-bold text-white">You&apos;re on Our Radar!</h4>
                  <p className="mt-2 font-rubik text-[14px] text-white/70">
                    Thank you, <strong className="text-white">{name}</strong>. Our partnerships team at E-Summit IIT Roorkee will reach out shortly with a customised E-Summit&apos;27 sponsorship deck.
                  </p>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="mt-6 rounded-[4px] bg-[#1e74ff] px-6 py-2.5 font-satoshi text-[14px] font-semibold text-white"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3.5">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name *"
                      className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                    />
                    <input
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Company / Brand *"
                      className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Work email *"
                      className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                    />
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone number"
                      className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                    />
                  </div>
                  <select
                    value={tier}
                    onChange={(e) => setTier(e.target.value)}
                    className="w-full rounded-[4px] border border-white/15 bg-[#081232] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                  >
                    <option>Platinum Sponsor</option>
                    <option>Gold Sponsor</option>
                    <option>Associate Sponsor</option>
                    <option>Title / Co-Title Sponsor</option>
                    <option>Powered By Partner</option>
                    <option>Competition / Hackathon Partner</option>
                    <option>Workshop / Knowledge Partner</option>
                    <option>Startup Expo / Ecosystem Partner</option>
                  </select>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you'd love to achieve with E-Summit'27 (optional)"
                    className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                  />
                  {submitError && (
                    <p role="alert" className="rounded-[4px] border border-rose-400/35 bg-rose-500/10 px-3.5 py-2 font-rubik text-[13px] text-rose-200">
                      {submitError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-1 inline-flex h-[46px] w-full items-center justify-center rounded-[4px] bg-[#1e74ff] font-satoshi text-[15px] font-semibold text-white hover:bg-[#3a86ff] disabled:opacity-60"
                  >
                    {submitting ? "Sending..." : "Start the Partnership"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
