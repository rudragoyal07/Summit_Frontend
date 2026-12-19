"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import PassFeatureRow from "@/components/passes/PassFeatureRow";
import { buildSmartPayUrl, type Pass } from "@/data/passes";
import { createTicketOrder, type TicketOrderResult } from "@/lib/api";
import { passLoginHref, requireDelegateSession } from "@/lib/checkout";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";

export interface PassCardProps {
  pass: Pass;
  className?: string;
}

export default function PassCard({ pass, className }: PassCardProps) {
  const router = useRouter();
  const {
    id,
    name,
    backendPlanName,
    price,
    priceAmount,
    originalPrice,
    ctaLabel,
    featured,
    features,
    smartPayUrl,
  } = pass;
  const [creatingOrder, setCreatingOrder] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [orderResult, setOrderResult] = useState<{
    order: TicketOrderResult;
    delegateName: string;
    delegateEmail: string;
    esummitId: string;
  } | null>(null);

  const includedCount = features.filter((f) => f.included).length;

  const handleSelectPass = async () => {
    setOrderError("");
    setCreatingOrder(true);

    // Passes are sold only to signed-in delegates: anyone else logs in first and returns straight to this pass.
    const session = await requireDelegateSession();
    if (!session) {
      setCreatingOrder(false);
      router.push(passLoginHref(id));
      return;
    }

    if (smartPayUrl) {
      window.location.href = buildSmartPayUrl(smartPayUrl, session.user);
      return;
    }

    const res = await createTicketOrder({
      name: session.user.fullName,
      email: session.user.email,
      phone: session.user.phone || "",
      amount: priceAmount,
      plan_type: backendPlanName,
      has_workshop: id !== "standard",
    });
    setCreatingOrder(false);

    if (!res.ok || !res.data) {
      setOrderError(res.error ?? "Unable to initialize pass order. Please try again.");
      return;
    }

    setOrderResult({
      order: res.data,
      delegateName: session.user.fullName,
      delegateEmail: session.user.email,
      esummitId: session.user.esummitId,
    });
  };

  return (
    <>
      <article
        aria-labelledby={`pass-${id}-name`}
        className={cn(
          "group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
          featured
            ? "border-[#7aa7ff]/55 bg-gradient-to-b from-[#0b1c54] via-[#081338] to-[#060c23] shadow-[0_20px_70px_-15px_rgba(30,116,255,0.42)] lg:-translate-y-2 lg:hover:-translate-y-3"
            : "border-white/[0.11] bg-[#070e25] shadow-[0_14px_40px_-20px_rgba(0,0,0,0.75)] hover:border-[#b3c7ff]/30",
          className,
        )}
      >
        {/* Top luminous hairline accent */}
        <div
          aria-hidden="true"
          className={cn(
            "h-[2px] w-full",
            featured
              ? "bg-gradient-to-r from-[#1e74ff]/40 via-[#b3c7ff] to-[#1e74ff]/40"
              : "bg-gradient-to-r from-transparent via-white/20 to-transparent",
          )}
        />

        {/* Subtle radial glow for center featured card */}
        {featured && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 h-[180px] w-[280px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.28)_0%,rgba(8,19,56,0)_75%)]"
          />
        )}

        <div className="relative flex flex-1 flex-col p-6 sm:p-7 xl:p-8">
          {/* Tier Title */}
          <h2
            id={`pass-${id}-name`}
            className="font-satoshi text-[26px] font-bold tracking-[-0.015em] text-white sm:text-[28px]"
          >
            {name}
          </h2>

          {/* Price Block */}
          <div className="mt-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums">
            <span className="font-satoshi text-[40px] font-bold leading-none tracking-[-0.02em] text-white sm:text-[46px] lg:text-[40px] xl:text-[46px]">
              {price}
            </span>
            <s className="font-rubik text-[19px] font-normal text-white/35 sm:text-[21px]">
              <span className="sr-only">was </span>
              {originalPrice}
            </s>
            <span className="font-rubik text-[13.5px] font-normal text-white/50">/ person</span>
          </div>

          {/* Primary CTA */}
          <button
            type="button"
            disabled={creatingOrder}
            onClick={() => void handleSelectPass()}
            className={cn(
              "mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl px-5 font-satoshi text-[15px] font-bold transition-[background-color,box-shadow,border-color,color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070e25] disabled:opacity-65",
              featured
                ? "bg-white text-[#071133] shadow-[0_8px_24px_rgba(179,199,255,0.22)] hover:bg-[#e8efff] hover:shadow-[0_10px_30px_rgba(179,199,255,0.38)]"
                : "border border-white/20 bg-white/[0.06] text-white hover:border-[#b3c7ff]/50 hover:bg-[#1e74ff]/20",
            )}
          >
            <span>{creatingOrder ? "Redirecting to Payment..." : ctaLabel}</span>
            {!creatingOrder && (
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            )}
          </button>

          {orderError && (
            <p
              role="alert"
              className="mt-3 w-full rounded-lg border border-rose-400/35 bg-rose-500/10 px-3.5 py-2.5 font-rubik text-[12.5px] text-rose-200"
            >
              {orderError}
            </p>
          )}

          {/* Features Divider & List */}
          <div className="mt-7 flex flex-1 flex-col border-t border-white/[0.1] pt-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-geist-mono text-[10.5px] uppercase tracking-[0.16em] text-[#b3c7ff]/80">
                What&apos;s Included
              </h3>
              <span className="font-geist-mono text-[10.5px] text-white/45 tabular-nums">
                {includedCount}/{features.length} perks
              </span>
            </div>

            <ul className="mt-4 flex w-full flex-col gap-3">
              {features.map((f) => (
                <PassFeatureRow key={f.label} label={f.label} included={f.included} />
              ))}
            </ul>
          </div>

          <p className="mt-6 flex items-center gap-1.5 border-t border-white/[0.07] pt-4 font-rubik text-[12px] text-white/45">
            <ShieldCheck className="size-3.5 shrink-0 text-[#6ea4ff]/80" />
            Instant QR pass via Easebuzz SmartPay
          </p>
        </div>
      </article>

      {/* Live Pass Order Confirmation Modal */}
      <AnimatePresence>
        {orderResult && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Pass order created"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOrderResult(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#000512]/80 px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[460px] rounded-2xl border border-white/20 bg-[#060d24] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-6 shrink-0 text-[#b3c7ff]" />
                  <div>
                    <p className="font-geist-mono text-[10px] uppercase tracking-[0.16em] text-[#b3c7ff]">
                      ORDER INITIALIZED
                    </p>
                    <h3 className="font-satoshi text-[21px] font-bold text-white">
                      {orderResult.order.plan_type}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOrderResult(null)}
                  aria-label="Close modal"
                  className="flex size-8 items-center justify-center rounded-lg border border-white/15 text-white/70 hover:bg-white/10"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="mt-5 space-y-2.5 rounded-xl border border-white/12 bg-white/[0.03] p-4 font-rubik text-[13.5px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-white/55">Delegate</span>
                  <span className="font-medium text-white">{orderResult.delegateName}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-white/55">E-Summit ID</span>
                  <span className="font-geist-mono text-[12.5px] text-[#b3c7ff]">{orderResult.esummitId}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-white/55">Order Reference</span>
                  <span className="font-geist-mono text-[12px] text-white">{orderResult.order.txnid}</span>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-2.5">
                  <span className="text-white/55">Pass Total</span>
                  <span className="font-satoshi text-[18px] font-bold text-white">₹{orderResult.order.amount}</span>
                </div>
              </div>

              <p className="mt-4 font-rubik text-[13px] leading-[1.6] text-white/65">
                Your pass order is registered against <strong className="text-white">{orderResult.delegateEmail}</strong>. Once payment is settled through our gateway, your verified QR Pass and confirmation email will update automatically in your Dashboard.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href={ROUTES.dashboard}
                  onClick={() => setOrderResult(null)}
                  className="inline-flex h-[44px] flex-1 items-center justify-center rounded-xl bg-[#1e74ff] px-4 font-satoshi text-[14px] font-semibold text-white hover:bg-[#3a86ff]"
                >
                  Open Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => setOrderResult(null)}
                  className="h-[44px] rounded-xl border border-white/20 px-4 font-satoshi text-[14px] font-medium text-white/80 hover:bg-white/[0.06]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
