"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  captureAttribution,
  getVisitorIds,
  reportClientError,
  trackEvent,
} from "@/lib/analytics";

const API_BASE = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.esummit.in"
).replace(/\/+$/, "");

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const lastHitRef = useRef<{ path: string; ts: number }>({ path: "", ts: 0 });
  const initialRefSent = useRef(false);

  // 1. Pageview with persisted UTM attribution
  useEffect(() => {
    if (!pathname) return;

    const now = Date.now();
    if (lastHitRef.current.path === pathname && now - lastHitRef.current.ts < 2000) {
      return;
    }
    lastHitRef.current = { path: pathname, ts: now };

    const { vid, sid } = getVisitorIds();
    const attr = captureAttribution();
    const referrer =
      !initialRefSent.current && typeof document !== "undefined"
        ? document.referrer || ""
        : "";
    initialRefSent.current = true;

    const payload = JSON.stringify({
      path: pathname,
      vid,
      sid,
      ref: referrer,
      utm_source: attr.utm_source,
      utm_medium: attr.utm_medium,
      utm_campaign: attr.utm_campaign,
      sw: typeof window !== "undefined" ? window.innerWidth : undefined,
    });

    const endpoint = `${API_BASE}/analytics/track`;
    try {
      if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
        const blob = new Blob([payload], { type: "text/plain;charset=UTF-8" });
        if (navigator.sendBeacon(endpoint, blob)) return;
      }
      void fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: payload,
        keepalive: true,
        mode: "cors",
        credentials: "omit",
      }).catch(() => {});
    } catch {
      // Analytics must never interrupt UX.
    }
  }, [pathname]);

  // 2. Scroll depth tracking on key landing routes (/ and /passes)
  useEffect(() => {
    if (pathname !== "/" && pathname !== "/passes") return;
    const hit = new Set<number>();
    const thresholds = [25, 50, 75, 100];
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const doc = document.documentElement;
        const scrollable = doc.scrollHeight - window.innerHeight;
        if (scrollable <= 120) return;
        const pct = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
        for (const t of thresholds) {
          if (pct >= t && !hit.has(t)) {
            hit.add(t);
            trackEvent("scroll_depth", {
              category: "engagement",
              label: `${pathname}:${t}%`,
              value: t,
              path: pathname,
            });
          }
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // 3. Native Core Web Vitals (LCP, CLS, INP) + Global client error reporting (once per session load)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const onError = (e: ErrorEvent) => {
      if (!e.message) return;
      reportClientError("js_error", e.message, {
        file: e.filename ? e.filename.slice(-60) : "",
        line: e.lineno,
      });
    };
    const onRejection = (e: PromiseRejectionEvent) => {
      const msg =
        e.reason instanceof Error
          ? e.reason.message
          : typeof e.reason === "string"
            ? e.reason
            : "Unhandled promise rejection";
      reportClientError("unhandled_rejection", msg);
    };
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);

    let lcpVal: number | null = null;
    let clsVal = 0;
    let inpVal: number | null = null;
    let flushed = false;
    const observers: PerformanceObserver[] = [];

    const flushVitals = () => {
      if (flushed) return;
      flushed = true;
      if (lcpVal !== null && lcpVal > 0 && lcpVal < 60000) {
        trackEvent("web_vital", { category: "vitals", label: "LCP", value: Math.round(lcpVal) });
      }
      if (clsVal >= 0 && clsVal < 10) {
        trackEvent("web_vital", { category: "vitals", label: "CLS", value: Number(clsVal.toFixed(4)) });
      }
      if (inpVal !== null && inpVal > 0 && inpVal < 30000) {
        trackEvent("web_vital", { category: "vitals", label: "INP", value: Math.round(inpVal) });
      }
    };

    if (typeof PerformanceObserver !== "undefined") {
      try {
        const lcpObs = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const last = entries[entries.length - 1];
          if (last) lcpVal = last.startTime;
        });
        lcpObs.observe({ type: "largest-contentful-paint", buffered: true });
        observers.push(lcpObs);
      } catch {
        // unsupported
      }

      try {
        const clsObs = new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as Array<PerformanceEntry & { hadRecentInput?: boolean; value?: number }>) {
            if (!entry.hadRecentInput && typeof entry.value === "number") {
              clsVal += entry.value;
            }
          }
        });
        clsObs.observe({ type: "layout-shift", buffered: true });
        observers.push(clsObs);
      } catch {
        // unsupported
      }

      try {
        const inpObs = new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as Array<PerformanceEntry & { duration?: number }>) {
            if (typeof entry.duration === "number" && (inpVal === null || entry.duration > inpVal)) {
              inpVal = entry.duration;
            }
          }
        });
        inpObs.observe({ type: "event", buffered: true });
        observers.push(inpObs);
      } catch {
        // unsupported
      }
    }

    const onVis = () => {
      if (document.visibilityState === "hidden") flushVitals();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", flushVitals);

    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", flushVitals);
      observers.forEach((o) => {
        try {
          o.disconnect();
        } catch {
          // ignore
        }
      });
    };
  }, []);

  return null;
}
