"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { requestPassUpgrade } from "@/lib/api";
import { buildSmartPayUrl } from "@/data/passes";
import { trackEvent } from "@/lib/analytics";

interface PassUpgradeCardProps {
  currentPlan: string;
  user: { fullName?: string; email?: string; phone?: string };
}

interface UpgradeOption {
  targetPlan: "Premium Student Pass" | "Professional Pass";
  title: string;
  deltaLabel: string;
  unlocks: string;
}

function getUpgradeOptions(currentPlan: string): UpgradeOption[] {
  const norm = currentPlan.toLowerCase();
  if (norm.includes("standard")) {
    return [
      {
        targetPlan: "Premium Student Pass",
        title: "Upgrade to Premium",
        deltaLabel: "+₹1,200 difference",
        unlocks: "Adds 3-day campus accommodation, curated workshops, 3 meals/day & hospitality kit.",
      },
      {
        targetPlan: "Professional Pass",
        title: "Upgrade to Professional",
        deltaLabel: "+₹2,200 difference",
        unlocks: "Full All-Access: accommodation, meals, workshops, exclusive T-shirt, Networking Lounge & Pitch on Wheels.",
      },
    ];
  }
  if (norm.includes("premium")) {
    return [
      {
        targetPlan: "Professional Pass",
        title: "Upgrade to Professional",
        deltaLabel: "+₹1,000 difference",
        unlocks: "Adds professional kit, exclusive E-Summit'27 T-shirt, Networking Lounge access & Pitch on Wheels priority.",
      },
    ];
  }
  return [];
}

export default function PassUpgradeCard({ currentPlan, user }: PassUpgradeCardProps) {
  const options = getUpgradeOptions(currentPlan);
  const [busyPlan, setBusyPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (options.length === 0) return null;

  const handleUpgrade = async (targetPlan: "Premium Student Pass" | "Professional Pass") => {
    setBusyPlan(targetPlan);
    setError(null);
    trackEvent("dashboard_action", {
      category: "funnel",
      label: `upgrade_click:${targetPlan}`,
      meta: { from: currentPlan, to: targetPlan },
    });

    const res = await requestPassUpgrade(targetPlan, user.phone);
    setBusyPlan(null);

    if (!res.ok || !res.data) {
      setError(res.error || "Could not initiate pass upgrade. Please try again.");
      return;
    }

    const dest = res.data.smartpay_url
      ? buildSmartPayUrl(res.data.smartpay_url, user)
      : res.data.whatsapp_url;
    window.open(dest, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="rounded-[4px] border border-white/[0.13] bg-[#040a1d]">
      <div className="flex items-center justify-between border-b border-white/[0.1] px-6 py-4">
        <h2 className="font-satoshi text-[18px] font-bold text-white">Upgrade Your Pass</h2>
        <span className="font-geist-mono text-[10.5px] uppercase tracking-[0.14em] text-[#b3c7ff]">
          Pay Only Difference
        </span>
      </div>

      <div className="divide-y divide-white/[0.08] px-6">
        {options.map((opt) => (
          <div key={opt.targetPlan} className="flex flex-col items-start justify-between gap-4 py-5 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h3 className="font-satoshi text-[15.5px] font-semibold text-white">{opt.title}</h3>
                <span className="font-geist-mono text-[12px] text-emerald-300 tabular-nums">
                  {opt.deltaLabel}
                </span>
              </div>
              <p className="mt-1 max-w-[460px] font-rubik text-[13px] leading-[1.55] text-white/58">
                {opt.unlocks}
              </p>
            </div>
            <button
              type="button"
              disabled={busyPlan !== null}
              onClick={() => handleUpgrade(opt.targetPlan)}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-[3px] bg-white px-4 font-satoshi text-[13.5px] font-semibold text-[#040c24] transition-colors hover:bg-[#dfe8ff] disabled:opacity-55"
            >
              {busyPlan === opt.targetPlan ? "Preparing..." : "Upgrade Now"}
              <ArrowUpRight className="size-3.5" />
            </button>
          </div>
        ))}
      </div>

      {error && (
        <p className="border-t border-white/[0.08] px-6 py-3 font-rubik text-[13px] text-rose-300">
          {error}
        </p>
      )}
    </section>
  );
}
