// Sponsors & Partners page: hairline reach figures, Title Partners, tiered directory, and interactive Partner Inquiry modal.
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import Image from "next/image";
import { type FormEvent, useState } from "react";
import SponsorsHero from "@/components/sponsors/SponsorsHero";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { SPONSOR_IMPACT_STATS, SPONSOR_TIERS, TITLE_SPONSORS } from "@/data/sponsors";
import { submitPartnerInquiry } from "@/lib/api";

export default function SponsorsContent() {
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [tier, setTier] = useState("Title / Co-Title Sponsor");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !organization.trim() || !email.trim()) return;
    setSubmitting(true);
    await submitPartnerInquiry({
      name: name.trim(),
      organization: organization.trim(),
      email: email.trim(),
      phone: phone.trim(),
      tier,
      message: message.trim(),
    });
    setSubmitting(false);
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

      {/* Title Sponsors */}
      <section className="mt-14">
        <div className="flex items-center gap-4">
          <SectionLabel>[ TITLE &amp; CO-TITLE PARTNERS ]</SectionLabel>
          <span aria-hidden="true" className="h-px flex-1 bg-white/[0.12]" />
        </div>

        <div className="mt-6 grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
          {TITLE_SPONSORS.map((sponsor, i) => (
            <Reveal key={sponsor.name} delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col justify-between gap-6 rounded-[6px] border border-white/[0.12] bg-[#070e26] p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-geist-mono text-[11px] uppercase tracking-[0.16em] text-[#b3c7ff]">
                      {sponsor.tierTag}
                    </span>
                    {!sponsor.logoSrc && (
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setModalOpen(true);
                        }}
                        className="font-satoshi text-[13px] font-semibold text-[#b3c7ff] hover:text-white"
                      >
                        Inquire →
                      </button>
                    )}
                  </div>

                  <div className="relative mt-5 flex h-[144px] w-full items-center justify-center overflow-hidden rounded-[4px] border border-white/15 bg-white/95 p-6">
                    {sponsor.logoSrc ? (
                      <Image
                        src={sponsor.logoSrc}
                        alt={sponsor.logoAlt ?? sponsor.name}
                        width={340}
                        height={72}
                        className="max-h-[76px] w-auto object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1 text-center text-[#091336]">
                        <span className="font-satoshi text-[17px] font-bold">Title Partnership Open</span>
                        <span className="font-geist-mono text-[10px] uppercase tracking-widest text-[#091336]/60">
                          E-SUMMIT &apos;27 · IIT ROORKEE
                        </span>
                      </div>
                    )}
                  </div>

                  <h3 className="mt-6 font-satoshi text-[24px] font-bold text-white sm:text-[26px]">{sponsor.name}</h3>
                  <p className="mt-2 font-rubik text-[15px] leading-[1.6] text-white/70">{sponsor.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Tier Sections */}
      {SPONSOR_TIERS.map((tierSec) => (
        <section key={tierSec.id} className="mt-14">
          <div className="flex items-center gap-4">
            <SectionLabel>{tierSec.label}</SectionLabel>
            <span aria-hidden="true" className="h-px flex-1 bg-white/[0.12]" />
          </div>
          <p className="mt-2 font-rubik text-[14.5px] text-white/60">{tierSec.subtitle}</p>

          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {tierSec.sponsors.map((s, idx) => (
              <Reveal as="li" key={s.name} delay={(idx % 6) * 0.03}>
                <div className="flex h-[108px] flex-col items-center justify-center rounded-[4px] border border-white/[0.1] bg-[#060d24] p-4 text-center transition-colors hover:border-[#b3c7ff]/40">
                  <p className="font-satoshi text-[15px] font-semibold text-white/90">{s.name}</p>
                  {s.category && (
                    <span className="mt-1.5 font-geist-mono text-[9.5px] uppercase tracking-[0.14em] text-[#b3c7ff]/70">
                      {s.category}
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        </section>
      ))}

      {/* Become a Sponsor CTA Band */}
      <Reveal className="mt-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[6px] border border-white/[0.14] bg-gradient-to-r from-[#001256]/70 via-[#070f2b] to-[#050b20] p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-[660px]">
            <p className="font-geist-mono text-[11px] uppercase tracking-[0.16em] text-[#b3c7ff]">
              PARTNER WITH E-CELL IIT ROORKEE
            </p>
            <h2 className="mt-2 font-satoshi text-[28px] font-bold text-white sm:text-[36px]">
              Partner with North India&apos;s flagship campus summit.
            </h2>
            <p className="mt-2 font-rubik text-[15px] leading-[1.65] text-white/70">
              Co-host flagship hackathons and workshops, run developer activations, recruit IIT talent, and reach 15,000+ students and founders across three days.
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
              Request Brochure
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
                    CORPORATE PARTNERSHIPS DESK
                  </p>
                  <h3 className="mt-1.5 font-satoshi text-[24px] font-bold text-white">Sponsor E-Summit&apos;27</h3>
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
                  <h4 className="mt-3 font-satoshi text-[22px] font-bold text-white">Inquiry Sent</h4>
                  <p className="mt-2 font-rubik text-[14px] text-white/70">
                    Thank you, <strong className="text-white">{name}</strong>. Our Sponsorship Heads at E-Cell IIT Roorkee will share the customized E-Summit&apos;27 deck shortly.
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
                    placeholder="Objectives or deliverables you're looking for (optional)"
                    className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-1 inline-flex h-[46px] w-full items-center justify-center rounded-[4px] bg-[#1e74ff] font-satoshi text-[15px] font-semibold text-white hover:bg-[#3a86ff] disabled:opacity-60"
                  >
                    {submitting ? "Sending..." : "Submit Partnership Inquiry"}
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
