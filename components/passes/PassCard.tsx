// Figma-true PassCard: preserves midnight/indigo tier framing, original planet-star artwork on featured pass, expandable promo code input, and checkout gated behind a validated delegate login.
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import PassFeatureRow from "@/components/passes/PassFeatureRow";
import { createTicketOrder, type TicketOrderResult } from "@/lib/api";
import { passLoginHref, requireDelegateSession } from "@/lib/checkout";
import { cn } from "@/lib/cn";
import { buildSmartPayUrl, type Pass } from "@/data/passes";
import { ROUTES } from "@/lib/routes";

export interface PassCardProps {
  pass: Pass;
  className?: string;
}

export default function PassCard({ pass, className }: PassCardProps) {
  const router = useRouter();
  const { id, badge, name, backendPlanName, tagline, price, priceAmount, originalPrice, ctaLabel, featured, features, smartPayUrl } = pass;
  const [creatingOrder, setCreatingOrder] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [orderResult, setOrderResult] = useState<{
    order: TicketOrderResult;
    delegateName: string;
    delegateEmail: string;
    esummitId: string;
  } | null>(null);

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
          "relative flex h-full w-full flex-col items-start gap-4 overflow-clip rounded-[6px] border border-solid p-[22px] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-[4px] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-[28px] lg:p-[20px] xl:p-[28px]",
          featured
            ? "border-[rgba(178,199,255,0.52)] bg-gradient-to-b from-[#001256] to-[#080f2e] shadow-[0px_0px_48px_0px_rgba(0,42,155,0.45)] hover:shadow-[0px_0px_64px_0px_rgba(0,42,155,0.65)]"
            : "border-white/[0.12] bg-[#090f26] hover:border-[#b3c7ff]/35 hover:shadow-[0px_0px_32px_0px_rgba(0,42,155,0.3)]",
          className,
        )}
      >
        {/* Top: crown icon + badge */}
        <div className="flex w-full items-center justify-between gap-2">
          <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[4px] bg-[#1e5bff]">
            <Image src="/icons/passes/icon-crown.svg" alt="" width={18} height={18} className="size-[18px]" />
          </span>
          <span
            className={cn(
              "shrink-0 whitespace-nowrap rounded-[3px] px-[10px] py-[5px] font-geist-mono text-[10px] font-medium leading-[normal] uppercase tracking-[0.1em]",
              featured ? "bg-white text-[#0a1440]" : "bg-white/[0.06] text-[#b3c7ff]",
            )}
          >
            {badge}
          </span>
        </div>

        {/* Name */}
        <div className="flex flex-col items-start gap-[4px] leading-[normal]">
          <h2 id={`pass-${id}-name`} className="font-rubik text-[30px] font-medium text-white">
            {name}
          </h2>
          <p className="font-rubik text-[14px] font-normal text-white/60">{tagline}</p>
        </div>

        {/* Price */}
        <p className="flex flex-wrap items-baseline gap-x-2 whitespace-nowrap sm:gap-x-3 lg:gap-x-2 xl:gap-x-3 leading-[normal]">
          <span className="font-rubik text-[38px] font-medium text-white sm:text-[44px] lg:text-[36px] xl:text-[44px]">{price}</span>
          <s className="font-rubik text-[20px] font-normal text-white/35 sm:text-[22px] lg:text-[18px] xl:text-[22px]">
            <span className="sr-only">was </span>
            {originalPrice}
          </s>
          <span className="font-rubik text-[14px] font-normal text-white/50">/ person</span>
        </p>

        {/* CTA */}
        <button
          type="button"
          disabled={creatingOrder}
          onClick={() => void handleSelectPass()}
          className={cn(
            "flex h-12 w-full items-center justify-center rounded-[4px] py-[14px] font-satoshi text-[15px] font-bold leading-[normal] transition-[background-color,box-shadow,border-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718] disabled:opacity-65",
            featured
              ? "bg-white text-[#0a1440] hover:bg-[#e6ecff] hover:shadow-[0px_0px_18.1px_0px_rgba(179,199,255,0.45)]"
              : "border border-solid border-white/35 bg-white/[0.05] text-white hover:border-white/60 hover:bg-white/[0.1]",
          )}
        >
          {creatingOrder ? "Redirecting to Payment..." : ctaLabel}
        </button>

        {orderError && (
          <p role="alert" className="w-full rounded-[4px] border border-rose-400/35 bg-rose-500/10 px-3 py-2 font-rubik text-[12.5px] text-rose-200">
            {orderError}
          </p>
        )}

        {/* Features */}
        <div className="relative z-[1] flex w-full flex-col items-start gap-[14px] border-t border-white/10 pt-[20px]">
          <h3 className="whitespace-nowrap font-geist-mono text-[11px] font-normal leading-[normal] text-[#b3c7ff]/80">
            WHAT&apos;S INCLUDED
          </h3>
          <ul className="flex w-full flex-col gap-3">
            {features.map((f) => (
              <PassFeatureRow key={f.label} label={f.label} included={f.included} />
            ))}
          </ul>
        </div>

        {featured && (
          <Image
            src="/images/passes/professional-planet-star.webp"
            alt=""
            width={248}
            height={248}
            className="pointer-events-none absolute -bottom-[14px] -right-[50px] size-[248px] object-cover opacity-20"
          />
        )}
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
              className="w-full max-w-[460px] rounded-[6px] border border-white/20 bg-[#060d24] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:p-7"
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
                  className="flex size-8 items-center justify-center rounded-[4px] border border-white/15 text-white/70 hover:bg-white/10"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="mt-5 space-y-2.5 rounded-[4px] border border-white/12 bg-white/[0.03] p-4 font-rubik text-[13.5px]">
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
                Your pass order is registered against <strong className="text-white">{orderResult.delegateEmail}</strong>. Once payment is settled through our gateway, your verified QR Pass and confirmation email will update automatically in your Attendee Portal.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href={ROUTES.dashboard}
                  onClick={() => setOrderResult(null)}
                  className="inline-flex h-[44px] flex-1 items-center justify-center rounded-[4px] bg-[#1e74ff] px-4 font-satoshi text-[14px] font-semibold text-white hover:bg-[#3a86ff]"
                >
                  Open Attendee Portal
                </Link>
                <button
                  type="button"
                  onClick={() => setOrderResult(null)}
                  className="h-[44px] rounded-[4px] border border-white/20 px-4 font-satoshi text-[14px] font-medium text-white/80 hover:bg-white/[0.06]"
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
