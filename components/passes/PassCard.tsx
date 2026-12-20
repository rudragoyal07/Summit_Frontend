"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import PassFeatureRow from "@/components/passes/PassFeatureRow";
import { buildSmartPayUrl, type Pass } from "@/data/passes";
import { createTicketOrder, type TicketOrderResult } from "@/lib/api";
import { passLoginHref, requireDelegateSession } from "@/lib/checkout";
import { cn } from "@/lib/cn";
import { trackEvent } from "@/lib/analytics";
import { ROUTES } from "@/lib/routes";

export interface PassCardProps {
  pass: Pass;
  index?: number;
  className?: string;
}

export default function PassCard({ pass, index = 0, className }: PassCardProps) {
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

  const ordinal = String(index + 1).padStart(2, "0");

  const handleSelectPass = async () => {
    setOrderError("");
    setCreatingOrder(true);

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
          "relative flex h-full w-full flex-col justify-between p-6 transition-colors duration-200 sm:p-8 xl:p-9",
          featured ? "bg-[#08153b]" : "bg-[#040a1d]",
          className,
        )}
      >
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h2
              id={`pass-${id}-name`}
              className="font-satoshi text-[26px] font-bold tracking-[-0.015em] text-white sm:text-[28px]"
            >
              {name}
            </h2>
            <span className="font-geist-mono text-[11px] tracking-[0.14em] text-white/35">
              {ordinal}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums">
            <span className="font-satoshi text-[38px] font-bold leading-none tracking-[-0.02em] text-white sm:text-[42px]">
              {price}
            </span>
            <s className="font-rubik text-[17px] text-white/35">
              <span className="sr-only">was </span>
              {originalPrice}
            </s>
            <span className="font-rubik text-[13px] text-white/48">/ person</span>
          </div>

          <button
            type="button"
            disabled={creatingOrder}
            onClick={() => void handleSelectPass()}
            className={cn(
              "mt-6 flex h-11 w-full items-center justify-center rounded-[3px] px-4 font-satoshi text-[14.5px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040a1d] disabled:opacity-60",
              featured
                ? "bg-white text-[#040c24] hover:bg-[#dfe8ff]"
                : "border border-white/25 bg-transparent text-white hover:border-white/55 hover:bg-white/[0.06]",
            )}
          >
            {creatingOrder ? "Redirecting to Payment..." : ctaLabel}
          </button>

          {orderError && (
            <p
              role="alert"
              className="mt-3 rounded-[3px] border border-rose-400/35 bg-rose-500/10 px-3 py-2 font-rubik text-[12.5px] text-rose-200"
            >
              {orderError}
            </p>
          )}

          <div className="mt-7 border-t border-white/[0.1] pt-6">
            <h3 className="font-geist-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
              Included
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {features.map((f) => (
                <PassFeatureRow key={f.label} label={f.label} included={f.included} />
              ))}
            </ul>
          </div>
        </div>
      </article>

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
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#000512]/80 px-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[440px] rounded-[4px] border border-white/20 bg-[#050c22] p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-geist-mono text-[10px] uppercase tracking-[0.16em] text-[#b3c7ff]">
                    Order Initialized
                  </p>
                  <h3 className="mt-1 font-satoshi text-[20px] font-bold text-white">
                    {orderResult.order.plan_type}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOrderResult(null)}
                  aria-label="Close modal"
                  className="flex size-8 items-center justify-center rounded-[3px] border border-white/15 text-white/70 hover:bg-white/10"
                >
                  <X className="size-4" />
                </button>
              </div>

              <dl className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.1] font-rubik text-[13.5px]">
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-white/50">Delegate</dt>
                  <dd className="text-white">{orderResult.delegateName}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-white/50">E-Summit ID</dt>
                  <dd className="font-geist-mono text-[12px] text-[#b3c7ff]">{orderResult.esummitId}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-white/50">Reference</dt>
                  <dd className="font-geist-mono text-[12px] text-white">{orderResult.order.txnid}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-white/50">Total</dt>
                  <dd className="font-satoshi text-[16px] font-bold text-white">₹{orderResult.order.amount}</dd>
                </div>
              </dl>

              <p className="mt-4 font-rubik text-[13px] leading-[1.6] text-white/62">
                Registered against <strong className="text-white">{orderResult.delegateEmail}</strong>. Once payment settles, your verified QR Pass updates automatically in your Dashboard.
              </p>

              <div className="mt-5 flex gap-2.5">
                <Link
                  href={ROUTES.dashboard}
                  onClick={() => setOrderResult(null)}
                  className="inline-flex h-10 flex-1 items-center justify-center rounded-[3px] bg-white px-4 font-satoshi text-[13.5px] font-semibold text-[#040c24] hover:bg-[#dfe8ff]"
                >
                  Open Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => setOrderResult(null)}
                  className="h-10 rounded-[3px] border border-white/20 px-4 font-satoshi text-[13.5px] font-medium text-white/80 hover:bg-white/[0.06]"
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
