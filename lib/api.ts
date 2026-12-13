// Unified backend API adapter for E-Summit'27 (ready for ecell AWS backend integration).
// Configure NEXT_PUBLIC_API_BASE_URL in .env.local when the AWS backend endpoint is reachable.

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "";

export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
  offlineFallback?: boolean;
}

export interface AuthSession {
  token: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    phone?: string;
    college?: string;
    city?: string;
    passTier?: "standard" | "professional" | "premium" | "startup-expo" | "none";
    accommodationBooked?: boolean;
    esummitId: string;
    registeredEvents: string[];
    registeredWorkshops: string[];
    networkingInterests: string[];
  };
}

const SESSION_STORAGE_KEY = "esummit27_session";

async function apiFetch<T>(path: string, init?: RequestInit): Promise<ApiResult<T>> {
  if (!API_BASE_URL) {
    return { ok: false, offlineFallback: true, error: "Backend URL not configured yet." };
  }
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
    });
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (!res.ok) {
      return { ok: false, error: (body.message as string) || (body.detail as string) || `Request failed (${res.status})` };
    }
    return { ok: true, data: body as T };
  } catch (err) {
    return { ok: false, offlineFallback: true, error: err instanceof Error ? err.message : "Network error" };
  }
}

export function getStoredSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  } catch {
    return null;
  }
}

export function saveStoredSession(session: AuthSession): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}

export function clearStoredSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_STORAGE_KEY);
}

export async function sendEmailOtp(email: string): Promise<ApiResult<{ sent: boolean }>> {
  const res = await apiFetch<{ sent: boolean }>("/api/auth/send-otp", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
  if (res.offlineFallback) {
    return { ok: true, data: { sent: true }, offlineFallback: true };
  }
  return res;
}

export async function verifyEmailOtp(email: string, otp: string): Promise<ApiResult<{ verified: boolean }>> {
  const res = await apiFetch<{ verified: boolean }>("/api/auth/verify-otp", {
    method: "POST",
    body: JSON.stringify({ email, otp }),
  });
  if (res.offlineFallback) {
    return { ok: true, data: { verified: true }, offlineFallback: true };
  }
  return res;
}

export async function registerUser(payload: Record<string, unknown>): Promise<ApiResult<AuthSession>> {
  const res = await apiFetch<AuthSession>("/api/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (res.ok && res.data) {
    saveStoredSession(res.data);
    return res;
  }
  if (res.offlineFallback) {
    const fullName = String(payload.fullName || "Builder");
    const email = String(payload.email || "attendee@iitr.ac.in");
    const passTier = (payload.passTier as AuthSession["user"]["passTier"]) || "professional";
    const demoSession: AuthSession = {
      token: `es27-local-${Date.now()}`,
      user: {
        id: `usr_${Math.floor(100000 + Math.random() * 900000)}`,
        fullName,
        email,
        phone: String(payload.phone || ""),
        college: String(payload.college || "IIT Roorkee"),
        city: String(payload.city || "Roorkee"),
        passTier,
        accommodationBooked: true,
        esummitId: `ES27-${Math.floor(10000 + Math.random() * 90000)}`,
        registeredEvents: ["ideastorm", "startup-pitch-arena"],
        registeredWorkshops: ["building-with-llm-agents"],
        networkingInterests: ["Investor Speed-Dating"],
      },
    };
    saveStoredSession(demoSession);
    return { ok: true, data: demoSession, offlineFallback: true };
  }
  return res;
}

export async function loginUser(email: string, password: string): Promise<ApiResult<AuthSession>> {
  const res = await apiFetch<AuthSession>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  if (res.ok && res.data) {
    saveStoredSession(res.data);
    return res;
  }
  if (res.offlineFallback) {
    const existing = getStoredSession();
    if (existing && existing.user.email.toLowerCase() === email.toLowerCase()) {
      return { ok: true, data: existing, offlineFallback: true };
    }
    const namePart = email.split("@")[0]?.replace(/[._-]/g, " ") || "Summit Delegate";
    const formattedName = namePart.replace(/\b\w/g, (c) => c.toUpperCase());
    const demoSession: AuthSession = {
      token: `es27-local-${Date.now()}`,
      user: {
        id: "usr_es27_demo",
        fullName: formattedName,
        email,
        college: "IIT Roorkee",
        city: "Roorkee",
        passTier: "professional",
        accommodationBooked: true,
        esummitId: "ES27-27042",
        registeredEvents: ["ideastorm", "productathon"],
        registeredWorkshops: ["building-with-llm-agents", "fundraising-101"],
        networkingInterests: ["Investor Speed-Dating", "Founders' Mixer"],
      },
    };
    saveStoredSession(demoSession);
    return { ok: true, data: demoSession, offlineFallback: true };
  }
  return res;
}

export async function submitPartnerInquiry(payload: {
  name: string;
  organization: string;
  email: string;
  phone: string;
  tier: string;
  message: string;
}): Promise<ApiResult<{ submitted: boolean }>> {
  const res = await apiFetch<{ submitted: boolean }>("/api/inquiries/sponsor", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (res.offlineFallback) {
    return { ok: true, data: { submitted: true }, offlineFallback: true };
  }
  return res;
}

export async function submitNetworkingInterest(payload: {
  name: string;
  email: string;
  role: string;
  sessionTitle: string;
  organization: string;
}): Promise<ApiResult<{ submitted: boolean }>> {
  const res = await apiFetch<{ submitted: boolean }>("/api/networking/interest", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (res.offlineFallback) {
    return { ok: true, data: { submitted: true }, offlineFallback: true };
  }
  return res;
}
