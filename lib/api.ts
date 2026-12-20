// Live backend API adapter for E-Summit'27 (Django API at https://api.esummit.in).
import type { SignupValues } from "@/lib/signupValidation";
import { getAttribution, reportClientError } from "@/lib/analytics";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.esummit.in"
).replace(/\/$/, "");

export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
  status?: number;
}

export type BackendRole = "student" | "professional" | "startup" | "ca";

export interface AuthSession {
  token: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    role: BackendRole;
    phone?: string;
    college?: string;
    organization?: string;
    startupName?: string;
    year?: string;
    gender?: string;
    state?: string;
    country?: string;
    pincode?: string;
    city?: string;
    referredBy?: string;
    passTier?: "standard" | "professional" | "premium" | "startup-expo" | "none";
    planName?: string | null;
    paymentStatus?: string;
    paymentAmount?: number | null;
    paymentDate?: string | null;
    accommodationBooked?: boolean;
    esummitId: string;
    registeredEvents: string[];
    registeredWorkshops: string[];
    networkingInterests: string[];
  };
}

export interface TicketOrderResult {
  success: boolean;
  txnid: string;
  amount: number;
  plan_type: string;
  message: string;
}

export interface TicketRecord {
  id: number;
  plan: string;
  quantity: number;
  amount: number;
  status: string;
  created: string | null;
}

const SESSION_STORAGE_KEY = "esummit27_session";

function extractErrorMessage(body: unknown, status: number): string {
  if (typeof body === "string" && body.trim()) return body.trim();
  if (body && typeof body === "object") {
    const rec = body as Record<string, unknown>;
    const candidate = rec.error || rec.error_msg || rec.message || rec.detail || rec.Faliure;
    if (typeof candidate === "string" && candidate.trim()) {
      if (candidate.toLowerCase() === "check the credentials") {
        return "No account found with that email or E-Summit ID.";
      }
      return candidate.trim();
    }
  }
  return `Request failed (${status})`;
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<ApiResult<T>> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
    });
    const text = await res.text();
    let body: unknown = {};
    if (text) {
      try {
        body = JSON.parse(text);
      } catch {
        body = text;
      }
    }
    if (!res.ok) {
      const errMsg = extractErrorMessage(body, res.status);
      if (res.status >= 500 || path.startsWith("/ticket/") || path.startsWith("/user/register") || path.startsWith("/user/login")) {
        reportClientError(`api_${res.status}`, errMsg, { endpoint: path });
      }
      return {
        ok: false,
        status: res.status,
        error: errMsg,
      };
    }
    return { ok: true, status: res.status, data: body as T };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unable to reach E-Summit server. Please check your connection.";
    reportClientError("api_network_error", msg, { endpoint: path });
    return {
      ok: false,
      error: msg,
    };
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

function normalizeRole(raw?: string): BackendRole {
  const r = (raw || "").toLowerCase();
  if (r === "proff" || r === "professional" || r === "prof") return "professional";
  if (r === "stp" || r === "startup" || r === "founder") return "startup";
  if (r === "ca" || r === "cap") return "ca";
  return "student";
}

function inferPassTier(plan?: string | null, paymentStatus?: string): AuthSession["user"]["passTier"] {
  if ((paymentStatus || "").toLowerCase() !== "success" && !plan) return "none";
  const p = (plan || "").toLowerCase();
  if (p.includes("expo")) return "startup-expo";
  if (p.includes("premium")) return "premium";
  if (p.includes("professional")) return "professional";
  if (p.includes("standard")) return "standard";
  return (paymentStatus || "").toLowerCase() === "success" ? "standard" : "none";
}

function mapGenderToBackend(gender: string): string {
  const g = gender.trim().toLowerCase();
  if (g === "male" || g === "m") return "M";
  if (g === "female" || g === "f") return "F";
  return "O";
}

interface BackendProfileData {
  role: string;
  esummit_id: string;
  full_name: string;
  email: string;
  phone_number?: string;
  gender?: string;
  collage?: string;
  year?: string;
  organisation_name?: string;
  position?: string;
  startup_name?: string;
  domain?: string;
  state?: string;
  country?: string;
  pincode?: string;
  referred_by?: string;
  payment_status?: string;
  payment_amount?: number | null;
  payment_date?: string | null;
  plan?: string | null;
}

function profileToSession(token: string, p: BackendProfileData, existing?: AuthSession | null): AuthSession {
  const paymentStatus = p.payment_status || "No Payment";
  const isPaid = paymentStatus.toLowerCase() === "success";
  return {
    token,
    user: {
      id: p.esummit_id,
      esummitId: p.esummit_id,
      fullName: p.full_name || existing?.user.fullName || "Delegate",
      email: p.email || existing?.user.email || "",
      role: normalizeRole(p.role),
      phone: p.phone_number || "",
      college: p.collage || p.organisation_name || p.startup_name || "",
      organization: p.organisation_name || "",
      startupName: p.startup_name || "",
      year: p.year || "",
      gender: p.gender || "",
      state: p.state || "",
      country: p.country || "",
      pincode: p.pincode || "",
      referredBy: p.referred_by || "",
      passTier: inferPassTier(p.plan, paymentStatus),
      planName: p.plan ?? null,
      paymentStatus,
      paymentAmount: p.payment_amount ?? null,
      paymentDate: p.payment_date ?? null,
      accommodationBooked: isPaid,
      registeredEvents: existing?.user.registeredEvents ?? [],
      registeredWorkshops: existing?.user.registeredWorkshops ?? [],
      networkingInterests: existing?.user.networkingInterests ?? [],
    },
  };
}

/** Step 1: Send 6-digit verification OTP to email (`POST /user/register/`). */
export async function sendEmailOtp(email: string): Promise<ApiResult<{ message: string; email: string }>> {
  return apiFetch<{ message: string; email: string }>("/user/register/", {
    method: "POST",
    body: JSON.stringify({ email: email.trim().toLowerCase() }),
  });
}

/** Step 2: Verify 6-digit OTP (`POST /user/verify-otp/`). */
export async function verifyEmailOtp(email: string, otp: string): Promise<ApiResult<{ message: string; verified: boolean }>> {
  return apiFetch<{ message: string; verified: boolean }>("/user/verify-otp/", {
    method: "POST",
    body: JSON.stringify({ email: email.trim().toLowerCase(), otp: otp.trim() }),
  });
}

/** Step 3: Complete delegate registration (`POST /user/complete-registration/`). */
export async function registerUser(
  payload: SignupValues & { passTier?: string },
): Promise<ApiResult<AuthSession>> {
  const cleanEmail = payload.email.trim().toLowerCase();
  const userType: "stu" | "proff" | "stp" =
    payload.role === "professional"
      ? "proff"
      : payload.role === "founder"
        ? "stp"
        : "stu";

  const userBody: Record<string, string> = {
    full_name: payload.fullName.trim(),
    email: cleanEmail,
    password: payload.password,
    phone_number: payload.phone.trim(),
    state: payload.state.trim(),
    country: payload.country.trim() || "India",
    pincode: payload.pincode.trim(),
  };

  if (userType === "stu") {
    userBody.collage = payload.collegeName.trim() || "IIT Roorkee";
    userBody.year = payload.yearOfStudy || "1";
    userBody.gender = mapGenderToBackend(payload.gender);
  } else if (userType === "proff") {
    userBody.organisation_name = payload.collegeName.trim() || "Independent";
    userBody.position = "Professional";
    userBody.gender = mapGenderToBackend(payload.gender);
  } else {
    userBody.startup_name = payload.collegeName.trim() || "Stealth Startup";
    userBody.domain = "Technology";
  }

  const res = await apiFetch<{
    n: string;
    e_id: string;
    at: string;
    role: string;
    gender?: string;
    message?: string;
  }>("/user/complete-registration/", {
    method: "POST",
    body: JSON.stringify({
      email: cleanEmail,
      UserType: userType,
      referred_by: payload.referralCode.trim().toUpperCase(),
      user: userBody,
    }),
  });

  if (!res.ok || !res.data) {
    return { ok: false, status: res.status, error: res.error ?? "Registration failed." };
  }

  const initialSession: AuthSession = {
    token: res.data.at,
    user: {
      id: res.data.e_id,
      esummitId: res.data.e_id,
      fullName: res.data.n || payload.fullName.trim(),
      email: cleanEmail,
      role: normalizeRole(res.data.role),
      phone: payload.phone.trim(),
      college: payload.collegeName.trim(),
      state: payload.state.trim(),
      country: payload.country.trim(),
      pincode: payload.pincode.trim(),
      referredBy: payload.referralCode.trim().toUpperCase(),
      passTier: "none",
      planName: null,
      paymentStatus: "No Payment",
      paymentAmount: null,
      paymentDate: null,
      accommodationBooked: false,
      registeredEvents: [],
      registeredWorkshops: [],
      networkingInterests: [],
    },
  };
  saveStoredSession(initialSession);

  // Hydrate live profile record immediately in background/inline
  const hydrated = await fetchProfile(res.data.at);
  if (hydrated.ok && hydrated.data) {
    return hydrated;
  }
  return { ok: true, data: initialSession };
}

/** Login with Email or E-Summit ID (`POST /user/login`) and hydrate live profile (`GET /user/profile`). */
export async function loginUser(identifier: string, password: string): Promise<ApiResult<AuthSession>> {
  const cleanId = identifier.trim();
  const res = await apiFetch<{
    n: string;
    at: string;
    role: string;
    e_id: string;
    gender?: string;
  }>("/user/login", {
    method: "POST",
    body: JSON.stringify({ identifier: cleanId, password }),
  });

  if (!res.ok || !res.data) {
    return { ok: false, status: res.status, error: res.error ?? "Unable to sign in." };
  }

  const baseSession: AuthSession = {
    token: res.data.at,
    user: {
      id: res.data.e_id,
      esummitId: res.data.e_id,
      fullName: res.data.n,
      email: cleanId.includes("@") ? cleanId.toLowerCase() : "",
      role: normalizeRole(res.data.role),
      gender: res.data.gender,
      passTier: "none",
      paymentStatus: "No Payment",
      registeredEvents: [],
      registeredWorkshops: [],
      networkingInterests: [],
    },
  };
  saveStoredSession(baseSession);

  const profileRes = await fetchProfile(res.data.at);
  if (profileRes.ok && profileRes.data) {
    return profileRes;
  }
  return { ok: true, data: baseSession };
}

/** Fetch live delegate profile & payment status (`GET /user/profile`). */
export async function fetchProfile(tokenOverride?: string): Promise<ApiResult<AuthSession>> {
  const existing = getStoredSession();
  const token = tokenOverride || existing?.token;
  if (!token) {
    return { ok: false, status: 401, error: "Not signed in." };
  }

  const res = await apiFetch<{ data: BackendProfileData }>("/user/profile", {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok || !res.data?.data) {
    if (res.status === 401) {
      clearStoredSession();
    }
    return { ok: false, status: res.status, error: res.error ?? "Failed to load profile." };
  }

  const session = profileToSession(token, res.data.data, existing);
  saveStoredSession(session);
  return { ok: true, data: session };
}

/** Update allowed profile fields (`PATCH /user/profile/update`). */
export async function updateProfile(
  fields: Record<string, string>,
  tokenOverride?: string,
): Promise<ApiResult<{ success: boolean; message: string; updated_fields: string[] }>> {
  const token = tokenOverride || getStoredSession()?.token;
  if (!token) {
    return { ok: false, status: 401, error: "Not signed in." };
  }
  const res = await apiFetch<{ success: boolean; message: string; updated_fields: string[] }>(
    "/user/profile/update",
    {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(fields),
    },
  );
  if (res.ok) {
    await fetchProfile(token);
  }
  return res;
}

/** Forgot password step 1: request OTP (`POST /user/forgot-password/`). */
export async function forgotPasswordSendOtp(email: string): Promise<ApiResult<{ message: string }>> {
  return apiFetch<{ message: string }>("/user/forgot-password/", {
    method: "POST",
    body: JSON.stringify({ email: email.trim().toLowerCase() }),
  });
}

/** Forgot password step 2: verify OTP (`POST /user/forgot-password/verify/`). */
export async function forgotPasswordVerifyOtp(email: string, otp: string): Promise<ApiResult<{ message: string }>> {
  return apiFetch<{ message: string }>("/user/forgot-password/verify/", {
    method: "POST",
    body: JSON.stringify({ email: email.trim().toLowerCase(), otp: otp.trim() }),
  });
}

/** Forgot password step 3: set new password (`POST /user/forgot-password/reset/`). */
export async function forgotPasswordReset(
  email: string,
  otp: string,
  newPassword: string,
): Promise<ApiResult<{ message: string }>> {
  return apiFetch<{ message: string }>("/user/forgot-password/reset/", {
    method: "POST",
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      otp: otp.trim(),
      new_password: newPassword,
    }),
  });
}

/** Create pending ticket order in backend (`POST /ticket/create-order`). */
export async function createTicketOrder(payload: {
  name: string;
  email: string;
  phone?: string;
  amount: number;
  plan_type: string;
  has_workshop?: boolean;
}): Promise<ApiResult<TicketOrderResult>> {
  const token = getStoredSession()?.token;
  const attr = getAttribution();
  return apiFetch<TicketOrderResult>("/ticket/create-order", {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: JSON.stringify({
      ...payload,
      utm_source: attr.utm_source,
      utm_medium: attr.utm_medium,
      utm_campaign: attr.utm_campaign,
      referrer_host: attr.referrer_host,
    }),
  });
}

/** Query pass purchase records (`GET /ticket/purchaseInfo`). */
export async function checkTicketInfo(
  email: string,
): Promise<ApiResult<{ has_ticket: boolean; tickets?: TicketRecord[] }>> {
  const token = getStoredSession()?.token;
  return apiFetch<{ has_ticket: boolean; tickets?: TicketRecord[] }>(
    `/ticket/purchaseInfo?email=${encodeURIComponent(email.trim().toLowerCase())}`,
    {
      method: "GET",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    },
  );
}

/** Submit sponsor/partner inquiry to backend (`POST /user/querry`). */
export async function submitPartnerInquiry(payload: {
  name: string;
  organization: string;
  email: string;
  phone: string;
  tier: string;
  message: string;
}): Promise<ApiResult<{ success: boolean; message: string }>> {
  const formattedMessage = `[Partner Inquiry · ${payload.tier} · ${payload.organization}] ${payload.message || "Interested in partnering with E-Summit'27."}`;
  return apiFetch<{ success: boolean; message: string }>("/user/querry", {
    method: "POST",
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      phone_number: payload.phone.trim() || "0000000000",
      message: formattedMessage,
    }),
  });
}

/** Submit networking interest to backend (`POST /user/querry`). */
export async function submitNetworkingInterest(payload: {
  name: string;
  email: string;
  role: string;
  sessionTitle: string;
  organization: string;
}): Promise<ApiResult<{ success: boolean; message: string }>> {
  const formattedMessage = `[Networking Interest · ${payload.sessionTitle}] Role: ${payload.role} | Org: ${payload.organization}`;
  return apiFetch<{ success: boolean; message: string }>("/user/querry", {
    method: "POST",
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      phone_number: "0000000000",
      message: formattedMessage,
    }),
  });
}


// ==================== CONTINGENT / TEAM FORMATION ====================

export interface ContingentMember {
  name: string;
  email: string;
  esummit_id: string | null;
  college: string;
  has_pass: boolean;
  pass_plan: string | null;
  is_self?: boolean;
}

export interface ContingentInfo {
  success?: boolean;
  message?: string;
  group_code: string;
  group_name: string;
  member_count: number;
  paid_count: number;
  members: ContingentMember[];
}

export async function getMyContingent(): Promise<ApiResult<ContingentInfo>> {
  const token = getStoredSession()?.token;
  if (!token) return { ok: false, status: 401, error: "Not signed in." };
  return apiFetch<ContingentInfo>("/user/group/me", {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function joinContingent(groupCode: string): Promise<ApiResult<ContingentInfo>> {
  const token = getStoredSession()?.token;
  if (!token) return { ok: false, status: 401, error: "Not signed in." };
  return apiFetch<ContingentInfo>("/user/group/update", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ group_code: groupCode.trim().toUpperCase() }),
  });
}

export async function createOrRenameContingent(
  groupName: string,
  mode: "rename" | "new" = "rename",
): Promise<ApiResult<ContingentInfo>> {
  const token = getStoredSession()?.token;
  if (!token) return { ok: false, status: 401, error: "Not signed in." };
  return apiFetch<ContingentInfo>("/user/group/create", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ group_name: groupName.trim(), mode }),
  });
}

export async function leaveContingent(): Promise<ApiResult<ContingentInfo>> {
  const token = getStoredSession()?.token;
  if (!token) return { ok: false, status: 401, error: "Not signed in." };
  return apiFetch<ContingentInfo>("/user/group/leave", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
}

// ==================== SELF-SERVE PASS UPGRADE ====================

export interface PassUpgradeResult {
  success: boolean;
  txnid: string;
  current_plan: string;
  target_plan: string;
  delta: number;
  smartpay_url: string | null;
  whatsapp_url: string;
}

export async function requestPassUpgrade(
  targetPlan: "Premium Student Pass" | "Professional Pass",
  phone?: string,
): Promise<ApiResult<PassUpgradeResult>> {
  const token = getStoredSession()?.token;
  if (!token) return { ok: false, status: 401, error: "Not signed in." };
  return apiFetch<PassUpgradeResult>("/ticket/request-upgrade", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ target_plan: targetPlan, phone: phone || "" }),
  });
}

// ==================== LIVE UNSTOP REGISTRATION SYNC ====================

export interface UnstopEventStat {
  registered: number;
  views: number | null;
  unstop_id: number;
}

export async function fetchUnstopStats(): Promise<Record<string, UnstopEventStat>> {
  try {
    const res = await fetch(`${API_BASE_URL}/events/unstop-stats`, { cache: "no-store" });
    if (!res.ok) return {};
    const body = (await res.json()) as { events?: Record<string, UnstopEventStat> };
    return body.events ?? {};
  } catch {
    return {};
  }
}


// ==================== SPONSOR PARTNERSHIP INQUIRIES ====================

export type SponsorTierChoice = "title" | "track" | "expo" | "ecosystem" | "custom";

export interface SponsorInquiryPayload {
  company_name: string;
  contact_name: string;
  email: string;
  phone?: string;
  website?: string;
  tier: SponsorTierChoice;
  budget_range?: string;
  message?: string;
  company_fax?: string;
}

export interface SponsorInquiryResult {
  success: boolean;
  id?: number;
  ref?: string;
  message: string;
}

export async function submitSponsorInquiry(
  payload: SponsorInquiryPayload,
): Promise<ApiResult<SponsorInquiryResult>> {
  const attr = getAttribution();
  return apiFetch<SponsorInquiryResult>("/public/sponsor-inquiry", {
    method: "POST",
    body: JSON.stringify({
      ...payload,
      source_page: "/sponsors",
      utm_source: attr.utm_source || "",
      utm_medium: attr.utm_medium || "",
      utm_campaign: attr.utm_campaign || "",
    }),
  });
}
