"use client";

import { CheckCircle2, ChevronDown, ChevronUp, Mail } from "lucide-react";
import { type FormEvent, useState } from "react";
import { BECOME_SPONSOR_HREF } from "@/data/sponsors";
import { trackEvent } from "@/lib/analytics";
import { submitSponsorInquiry, type SponsorTierChoice } from "@/lib/api";

const TIER_OPTIONS: { value: SponsorTierChoice; label: string }[] = [
  { value: "title", label: "Title / Co-Title Partner" },
  { value: "track", label: "Associate / Track Sponsor" },
  { value: "expo", label: "Startup Expo / Showcase Partner" },
  { value: "ecosystem", label: "Ecosystem / Community Partner" },
  { value: "custom", label: "Custom Partnership" },
];

export default function BecomeSponsorBand() {
  const [open, setOpen] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [tier, setTier] = useState<SponsorTierChoice>("track");
  const [budgetRange, setBudgetRange] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState("");

  const handleToggle = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      trackEvent("cta_click", { category: "funnel", label: "open_sponsor_inquiry_form" });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!companyName.trim() || !contactName.trim() || !email.trim()) {
      setError("Please fill in your company name, contact name, and work email.");
      return;
    }

    setSubmitting(true);
    const res = await submitSponsorInquiry({
      company_name: companyName.trim(),
      contact_name: contactName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      website: website.trim(),
      tier,
      budget_range: budgetRange.trim(),
      message: message.trim(),
      company_fax: honeypot,
    });
    setSubmitting(false);

    if (!res.ok || !res.data?.success) {
      setError(res.error || "Could not submit your inquiry. Please try again or email esummit@iitr.ac.in.");
      return;
    }

    trackEvent("sponsor_inquiry_submitted", { category: "funnel", label: tier });
    setSubmittedRef(res.data.ref || "Received");
  };

  const resetForm = () => {
    setCompanyName("");
    setContactName("");
    setEmail("");
    setPhone("");
    setWebsite("");
    setTier("track");
    setBudgetRange("");
    setMessage("");
    setSubmittedRef("");
    setError("");
  };

  return (
    <section
      id="become-a-sponsor"
      aria-label="Become a sponsor"
      className="w-full overflow-clip rounded-[4px] border border-solid border-white/[0.15] bg-[#040a1d]"
    >
      <div className="flex flex-col items-start gap-[24px] px-[24px] py-[32px] sm:px-[44px] sm:py-[38px] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-[8px] leading-[normal]">
          <p className="font-geist-mono text-[11px] uppercase tracking-[0.18em] text-[#b3c7ff]">
            Partnerships · E-Summit&apos;27
          </p>
          <h2 className="font-satoshi text-[26px] font-bold text-white sm:text-[32px] xl:whitespace-nowrap">
            Want to partner with E-Summit&apos;27?
          </h2>
          <p className="font-rubik text-[15px] font-normal text-white/65 xl:whitespace-nowrap">
            Put your brand in front of 15,000+ students, founders, and active investors across three days at IIT Roorkee.
          </p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:flex-row">
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={open}
            className="inline-flex h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-white px-[24px] font-satoshi text-[14.5px] font-semibold leading-[normal] text-[#040c24] transition-colors duration-200 hover:bg-[#dfe8ff] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
          >
            <span>Become a Sponsor</span>
            {open ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          </button>
          <a
            href={BECOME_SPONSOR_HREF}
            className="inline-flex h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] border border-white/[0.18] bg-white/[0.03] px-[18px] font-satoshi text-[14px] font-medium text-white/85 transition-colors hover:border-[#b3c7ff]/50 hover:text-white"
          >
            <Mail className="size-4 text-[#b3c7ff]" />
            <span>Email Deck Request</span>
          </a>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/[0.12] bg-[#060f2b]/70 px-[24px] py-[28px] sm:px-[44px] sm:py-[34px]">
          {submittedRef ? (
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-400" />
                <div>
                  <p className="font-satoshi text-[17px] font-bold text-white">
                    Partnership inquiry received ({submittedRef})
                  </p>
                  <p className="mt-1 font-rubik text-[14px] text-white/68">
                    Thank you, {contactName}. Our E-Cell IIT Roorkee partnerships team has logged your inquiry for{" "}
                    <span className="text-white">{companyName}</span> and will reach out within 24 hours.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex h-9 shrink-0 items-center rounded-[3px] border border-white/20 px-4 font-satoshi text-[13px] font-medium text-white/80 transition-colors hover:border-white/40 hover:text-white"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot field hidden from real users */}
              <input
                type="text"
                name="company_fax"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                    Company / Brand Name *
                  </label>
                  <input
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Acme Corp"
                    className="w-full rounded-[3px] border border-white/15 bg-[#040a1d] px-3.5 py-2.5 font-satoshi text-[14px] text-white placeholder:text-white/30 outline-none focus:border-[#b3c7ff]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                    Your Name *
                  </label>
                  <input
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-[3px] border border-white/15 bg-[#040a1d] px-3.5 py-2.5 font-satoshi text-[14px] text-white placeholder:text-white/30 outline-none focus:border-[#b3c7ff]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                    Work Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="partnerships@company.com"
                    className="w-full rounded-[3px] border border-white/15 bg-[#040a1d] px-3.5 py-2.5 font-satoshi text-[14px] text-white placeholder:text-white/30 outline-none focus:border-[#b3c7ff]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full rounded-[3px] border border-white/15 bg-[#040a1d] px-3.5 py-2.5 font-satoshi text-[14px] text-white placeholder:text-white/30 outline-none focus:border-[#b3c7ff]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                    Partnership Tier
                  </label>
                  <select
                    value={tier}
                    onChange={(e) => setTier(e.target.value as SponsorTierChoice)}
                    className="w-full rounded-[3px] border border-white/15 bg-[#040a1d] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                  >
                    {TIER_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value} className="bg-[#040a1d] text-white">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                    Company Website (Optional)
                  </label>
                  <input
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://company.com"
                    className="w-full rounded-[3px] border border-white/15 bg-[#040a1d] px-3.5 py-2.5 font-satoshi text-[14px] text-white placeholder:text-white/30 outline-none focus:border-[#b3c7ff]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                    Indicative Budget (Optional)
                  </label>
                  <input
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    placeholder="e.g. ₹2L – ₹10L / In-kind"
                    className="w-full rounded-[3px] border border-white/15 bg-[#040a1d] px-3.5 py-2.5 font-satoshi text-[14px] text-white placeholder:text-white/30 outline-none focus:border-[#b3c7ff]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                    Partnership Goals / Notes
                  </label>
                  <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your brand goals, target audience, or deliverables..."
                    className="w-full rounded-[3px] border border-white/15 bg-[#040a1d] px-3.5 py-2.5 font-satoshi text-[14px] text-white placeholder:text-white/30 outline-none focus:border-[#b3c7ff]"
                  />
                </div>
              </div>

              {error && <p className="font-rubik text-[13px] text-rose-300">{error}</p>}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="font-rubik text-[12.5px] text-white/50">
                  Direct partnerships desk:{" "}
                  <a href={BECOME_SPONSOR_HREF} className="text-[#b3c7ff] underline-offset-4 hover:underline">
                    esummit@iitr.ac.in
                  </a>
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-[42px] items-center justify-center rounded-[3px] bg-white px-6 font-satoshi text-[14px] font-semibold text-[#040c24] transition-colors hover:bg-[#dfe8ff] disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit Partnership Inquiry"}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </section>
  );
}
