"use client";

const API_BASE = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.esummit.in"
).replace(/\/+$/, "");

const VID_KEY = "es27_vid";
const SID_KEY = "es27_sid";
const ATTR_KEY = "es27_attribution";

export interface Attribution {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  referrer_host: string;
}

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

export function getOrCreateStorageId(storage: Storage | null, key: string): string {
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

export function getVisitorIds(): { vid: string; sid: string } {
  if (typeof window === "undefined") return { vid: "", sid: "" };
  return {
    vid: getOrCreateStorageId(window.localStorage, VID_KEY),
    sid: getOrCreateStorageId(window.sessionStorage, SID_KEY),
  };
}

/** Persist first/latest UTM params and external referrer across SPA navigation. */
export function captureAttribution(): Attribution {
  const empty: Attribution = {
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    referrer_host: "",
  };
  if (typeof window === "undefined") return empty;

  let stored: Attribution = { ...empty };
  try {
    const raw = window.sessionStorage.getItem(ATTR_KEY) || window.localStorage.getItem(ATTR_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Attribution>;
      stored = {
        utm_source: parsed.utm_source || "",
        utm_medium: parsed.utm_medium || "",
        utm_campaign: parsed.utm_campaign || "",
        referrer_host: parsed.referrer_host || "",
      };
    }
  } catch {
    // ignore storage failures
  }

  const params = new URLSearchParams(window.location.search);
  const src = (params.get("utm_source") || "").trim();
  const med = (params.get("utm_medium") || "").trim();
  const cmp = (params.get("utm_campaign") || "").trim();

  if (src || med || cmp) {
    stored.utm_source = src || stored.utm_source;
    stored.utm_medium = med || stored.utm_medium;
    stored.utm_campaign = cmp || stored.utm_campaign;
  }

  if (!stored.referrer_host && typeof document !== "undefined" && document.referrer) {
    try {
      const host = new URL(document.referrer).hostname.replace(/^www\./, "").toLowerCase();
      if (host && host !== "esummit.in" && host !== "localhost" && host !== "127.0.0.1") {
        stored.referrer_host = host;
      }
    } catch {
      // ignore invalid referrer
    }
  }

  try {
    const serialized = JSON.stringify(stored);
    window.sessionStorage.setItem(ATTR_KEY, serialized);
    window.localStorage.setItem(ATTR_KEY, serialized);
  } catch {
    // ignore storage quota
  }

  return stored;
}

export function getAttribution(): Attribution {
  return captureAttribution();
}

function postBeacon(endpoint: string, payload: string) {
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
}

export function trackEvent(
  event: string,
  options?: {
    category?: "funnel" | "engagement" | "vitals" | "error";
    label?: string;
    value?: number;
    meta?: Record<string, unknown>;
    path?: string;
  },
) {
  if (typeof window === "undefined" || !event) return;
  const { vid, sid } = getVisitorIds();
  const attr = captureAttribution();
  const body = JSON.stringify({
    event,
    category: options?.category || "funnel",
    path: options?.path || window.location.pathname || "/",
    label: options?.label || "",
    value: typeof options?.value === "number" ? options.value : undefined,
    meta: options?.meta || {},
    vid,
    sid,
    utm_source: attr.utm_source,
    utm_medium: attr.utm_medium,
    utm_campaign: attr.utm_campaign,
    referrer_host: attr.referrer_host,
    sw: window.innerWidth,
  });
  postBeacon(`${API_BASE}/analytics/event`, body);
}

let errorCountSession = 0;
export function reportClientError(label: string, detail: string, meta?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  if (errorCountSession >= 12) return; // cap noise per session
  errorCountSession += 1;
  trackEvent("client_error", {
    category: "error",
    label: label.slice(0, 120),
    meta: { message: detail.slice(0, 240), ...(meta || {}) },
  });
}
