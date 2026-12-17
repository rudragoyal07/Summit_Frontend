"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const API_BASE = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.esummit.in"
).replace(/\/+$/, "");

const VID_KEY = "es27_vid";
const SID_KEY = "es27_sid";

function randomId(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID().replace(/-/g, "");
    }
  } catch {
    // fallback below
  }
  return (
    Math.random().toString(36).slice(2, 12) +
    Date.now().toString(36) +
    Math.random().toString(36).slice(2, 8)
  );
}

function getOrCreateStorageId(storage: Storage | null, key: string): string {
  if (!storage) return "";
  try {
    let val = storage.getItem(key);
    if (!val || val.length < 8) {
      val = randomId();
      storage.setItem(key, val);
    }
    return val;
  } catch {
    return "";
  }
}

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const lastHitRef = useRef<{ path: string; ts: number }>({ path: "", ts: 0 });
  const initialRefSent = useRef(false);

  useEffect(() => {
    if (!pathname) return;

    const now = Date.now();
    // Dedupe React StrictMode double effects or instant duplicate navigations.
    if (lastHitRef.current.path === pathname && now - lastHitRef.current.ts < 2000) {
      return;
    }
    lastHitRef.current = { path: pathname, ts: now };

    const vid = getOrCreateStorageId(
      typeof window !== "undefined" ? window.localStorage : null,
      VID_KEY
    );
    const sid = getOrCreateStorageId(
      typeof window !== "undefined" ? window.sessionStorage : null,
      SID_KEY
    );

    const params = new URLSearchParams(
      typeof window !== "undefined" ? window.location.search : ""
    );
    const referrer = !initialRefSent.current && typeof document !== "undefined"
      ? document.referrer || ""
      : "";
    initialRefSent.current = true;

    const payload = JSON.stringify({
      path: pathname,
      vid,
      sid,
      ref: referrer,
      utm_source: params.get("utm_source") || "",
      utm_medium: params.get("utm_medium") || "",
      utm_campaign: params.get("utm_campaign") || "",
      sw: typeof window !== "undefined" ? window.innerWidth : undefined,
    });

    const endpoint = `${API_BASE}/analytics/track`;

    try {
      if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
        const blob = new Blob([payload], { type: "text/plain;charset=UTF-8" });
        if (navigator.sendBeacon(endpoint, blob)) {
          return;
        }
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

  return null;
}
