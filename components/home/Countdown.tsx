// Live countdown to EVENT_START (Figma 410:2146). Client-only ticking; shows 00 until mounted, never negative.
"use client";

import { Fragment, useEffect, useState } from "react";
import CountdownUnit from "@/components/home/CountdownUnit";
import { EVENT_START } from "@/data/siteConfig";
import { cn } from "@/lib/cn";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const TARGET = new Date(EVENT_START).getTime();

function getTimeLeft(now: number): TimeLeft {
  const total = Math.max(0, Math.floor((TARGET - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

const pad = (n: number): string => String(n).padStart(2, "0");

export interface CountdownProps {
  className?: string;
}

export default function Countdown({ className }: CountdownProps) {
  const [left, setLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const tick = () => setLeft(getTimeLeft(Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: "DAYS", value: left?.days },
    { label: "HOURS", value: left?.hours },
    { label: "MINUTES", value: left?.minutes },
    { label: "SECONDS", value: left?.seconds },
  ];

  return (
    <div
      role="timer"
      aria-label="Countdown to E-Summit'27"
      className={cn("grid grid-cols-2 gap-[12px] sm:flex sm:items-center", className)}
    >
      {units.map((u, i) => (
        <Fragment key={u.label}>
          {i > 0 && (
            <span aria-hidden="true" className="hidden font-cinzel text-[36px] font-bold leading-[normal] text-[rgba(255,255,255,0.5)] sm:block">
              :
            </span>
          )}
          <CountdownUnit value={pad(u.value ?? 0)} label={u.label} />
        </Fragment>
      ))}
    </div>
  );
}
