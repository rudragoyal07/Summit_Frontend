"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Edit3,
  FileText,
  LogOut,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  Ticket,
  Trophy,
  User,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import QRCode from "qrcode";
import { type FormEvent, useCallback, useEffect, useState } from "react";
import { EVENTS } from "@/data/events";
import { SUMMIT_DATES_LABEL, SUMMIT_VENUE_LABEL } from "@/data/siteConfig";
import { WORKSHOPS } from "@/data/workshops";
import {
  checkTicketInfo,
  clearStoredSession,
  fetchProfile,
  getStoredSession,
  updateProfile,
  type AuthSession,
  type TicketRecord,
} from "@/lib/api";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";

const NOC_DOC_URL = "https://docs.google.com/document/d/19OMtV08uVhVLM267CBp5HTmAELYmjVX0/export?format=pdf";

function getInitials(name?: string): string {
  if (!name?.trim()) return "ES";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

function formatRoleLabel(role?: string): string {
  if (!role) return "Delegate";
  if (role === "professional") return "Professional";
  if (role === "startup") return "Startup Founder";
  if (role === "student") return "Student";
  return role.charAt(0).toUpperCase() + role.slice(1);
}

/** Real ISO-18004 scannable QR code encoding the delegate's E-Summit ID (matches gate scanner & email JPEG). */
function ScannableQr({ code, onReady }: { code: string; onReady?: (dataUrl: string) => void }) {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(code, {
      width: 384,
      margin: 2,
      errorCorrectionLevel: "M",
      color: { dark: "#040c24", light: "#ffffff" },
    })
      .then((url) => {
        if (!active) return;
        setDataUrl(url);
        onReady?.(url);
      })
      .catch(() => {
        if (active) setDataUrl("");
      });
    return () => {
      active = false;
    };
  }, [code, onReady]);

  return (
    <div className="flex size-[124px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-2 shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
      {dataUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={dataUrl}
          alt={`E-Summit'27 entry QR code for ${code}`}
          className="size-full object-contain"
        />
      ) : (
        <span className="font-geist-mono text-[10px] uppercase tracking-wider text-[#040c24]/60">
          QR...
        </span>
      )}
    </div>
  );
}

export default function DashboardContent() {
  const router = useRouter();
  const [session, setSession] = useState<AuthSession | null>(null);
  const [tickets, setTickets] = useState<TicketRecord[]>([]);
  const [mounted, setMounted] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncError, setSyncError] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [copiedId, setCopiedId] = useState(false);

  // Inline Edit Profile state
  const [editing, setEditing] = useState(false);
  const [editFullName, setEditFullName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editOrg, setEditOrg] = useState("");
  const [editState, setEditState] = useState("");
  const [editCountry, setEditCountry] = useState("");
  const [editPincode, setEditPincode] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");

  const syncFromBackend = useCallback(async (currentSession?: AuthSession | null) => {
    const active = currentSession ?? getStoredSession();
    if (!active?.token) return;
    setSyncing(true);
    setSyncError("");
    const res = await fetchProfile(active.token);
    if (res.ok && res.data) {
      setSession(res.data);
      if (res.data.user.email) {
        const tRes = await checkTicketInfo(res.data.user.email);
        if (tRes.ok && tRes.data?.tickets) {
          setTickets(tRes.data.tickets);
        }
      }
    } else if (res.status === 401) {
      setSession(null);
      setTickets([]);
    } else if (res.error) {
      setSyncError(res.error);
    }
    setSyncing(false);
  }, []);

  useEffect(() => {
    const stored = getStoredSession();
    setSession(stored);
    setMounted(true);
    if (stored?.token) {
      void syncFromBackend(stored);
    }
  }, [syncFromBackend]);

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // Clipboard blocked in non-secure context; ignore gracefully.
    }
  };

  const startEditing = () => {
    if (!session) return;
    const { user } = session;
    setEditFullName(user.fullName || "");
    setEditPhone(user.phone || "");
    setEditOrg(user.college || user.organization || user.startupName || "");
    setEditState(user.state || "");
    setEditCountry(user.country || "");
    setEditPincode(user.pincode || "");
    setSaveError("");
    setSaveMessage("");
    setEditing(true);
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!session) return;
    setSaveError("");
    setSaveMessage("");
    setSavingProfile(true);

    const fields: Record<string, string> = {};
    if (editFullName.trim()) fields.full_name = editFullName.trim();
    if (editPhone.trim()) fields.phone_number = editPhone.trim();
    if (editState.trim()) fields.state = editState.trim();
    if (editCountry.trim()) fields.country = editCountry.trim();
    if (editPincode.trim()) fields.pincode = editPincode.trim();

    if (editOrg.trim()) {
      if (session.user.role === "professional") {
        fields.organisation_name = editOrg.trim();
      } else if (session.user.role === "startup") {
        fields.startup_name = editOrg.trim();
      } else {
        fields.collage = editOrg.trim();
      }
    }

    const res = await updateProfile(fields, session.token);
    setSavingProfile(false);
    if (!res.ok) {
      setSaveError(res.error ?? "Failed to update profile.");
      return;
    }

    const refreshed = getStoredSession();
    if (refreshed) setSession(refreshed);
    setSaveMessage("Profile updated successfully.");
    setEditing(false);
  };

  const handleSignOut = () => {
    clearStoredSession();
    setSession(null);
    setTickets([]);
    router.push(ROUTES.home);
  };

  if (!mounted) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[1320px] items-center justify-center px-5">
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-[#070e26] px-5 py-2.5">
          <span className="size-2 animate-pulse rounded-full bg-[#6ea4ff]" />
          <p className="font-geist-mono text-[11.5px] uppercase tracking-[0.18em] text-[#b3c7ff]">
            Loading Dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="mx-auto flex min-h-[72vh] max-w-[520px] flex-col items-center justify-center px-5 py-16 text-center">
        <div className="relative w-full overflow-hidden rounded-2xl border border-white/[0.13] bg-[#070e26] p-8 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)] sm:p-10">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#6ea4ff]/65 to-transparent"
          />
          <div className="mx-auto flex size-13 items-center justify-center rounded-2xl border border-[#6ea4ff]/35 bg-[#1e74ff]/15 text-[#b3c7ff]">
            <User className="size-5" />
          </div>
          <p className="mt-5 font-geist-mono text-[11px] uppercase tracking-[0.18em] text-[#b3c7ff]">
            DELEGATE ACCESS
          </p>
          <h1 className="mt-2 font-satoshi text-[30px] font-bold text-white sm:text-[34px]">
            Dashboard
          </h1>
          <p className="mt-2.5 font-rubik text-[14.5px] leading-[1.65] text-white/68">
            Sign in to access your digital E-Summit&apos;27 QR Pass, profile details, and summit updates.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href={ROUTES.login}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-[#1e74ff] px-6 font-satoshi text-[14.5px] font-semibold text-white transition-colors hover:bg-[#3a86ff]"
            >
              Sign In
            </Link>
            <Link
              href={ROUTES.signup}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-xl border border-white/20 bg-white/[0.04] px-6 font-satoshi text-[14.5px] font-semibold text-white transition-colors hover:bg-white/[0.08]"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { user } = session;
  const isPassConfirmed =
    (user.paymentStatus || "").toLowerCase() === "success" ||
    tickets.some((t) => t.status.toLowerCase() === "success");
  const activePlanTitle = isPassConfirmed
    ? user.planName || `${user.passTier ?? "Summit"} Pass`
    : "Pass Pending";
  const userEvents = EVENTS.filter((e) => user.registeredEvents.includes(e.slug));
  const userWorkshops = WORKSHOPS.filter((w) => user.registeredWorkshops.includes(w.id));
  const orgLabel =
    user.role === "professional"
      ? "Organization"
      : user.role === "startup"
        ? "Startup"
        : "College / Institution";
  const orgValue = user.college || user.organization || user.startupName || "—";
  const locationValue = [user.state, user.country].filter(Boolean).join(", ") || "—";
  const initials = getInitials(user.fullName);

  return (
    <div className="relative mx-auto w-full max-w-[1320px] px-5 pb-20 pt-8 sm:px-8 lg:pt-12 xl:px-12">
      {/* Top Executive Header */}
      <div className="flex flex-col gap-6 border-b border-white/[0.1] pb-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4 sm:items-center">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-[#6ea4ff]/35 bg-gradient-to-br from-[#1e74ff]/30 to-[#0a1640] font-satoshi text-[18px] font-bold tracking-wide text-white shadow-[0_10px_28px_rgba(30,116,255,0.22)] sm:size-16 sm:text-[20px]">
            {initials}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-geist-mono text-[10.5px] uppercase tracking-[0.16em] text-[#b3c7ff]/85">
                Delegate Dashboard
              </span>
              <span className="text-white/25">·</span>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-geist-mono text-[10px] uppercase tracking-[0.12em]",
                  isPassConfirmed
                    ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
                    : "border-amber-400/35 bg-amber-500/12 text-amber-200",
                )}
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    isPassConfirmed ? "bg-emerald-400" : "bg-amber-300",
                  )}
                />
                {isPassConfirmed ? "Pass Active" : "Pass Pending"}
              </span>
            </div>

            <h1 className="mt-1.5 truncate font-satoshi text-[28px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[38px]">
              Welcome, {user.fullName}
            </h1>

            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => void handleCopyId(user.esummitId)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-2.5 py-1 font-geist-mono text-[12px] text-[#b3c7ff] transition-colors hover:border-[#b3c7ff]/40 hover:bg-white/[0.08]"
                title="Copy your E-Summit ID"
              >
                <span>{user.esummitId}</span>
                {copiedId ? (
                  <Check className="size-3.5 text-emerald-300" />
                ) : (
                  <Copy className="size-3.5 text-white/55" />
                )}
              </button>
              {copiedId && (
                <span className="font-rubik text-[12px] text-emerald-300">Copied</span>
              )}
              {syncError && (
                <span className="font-rubik text-[12.5px] text-amber-200">
                  Sync note: {syncError}
                </span>
              )}
              {saveMessage && (
                <span className="inline-flex items-center gap-1 font-rubik text-[12.5px] text-emerald-300">
                  <CheckCircle2 className="size-3.5" />
                  {saveMessage}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void syncFromBackend()}
            disabled={syncing}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3.5 font-satoshi text-[13.5px] font-medium text-white/85 transition-colors hover:border-white/30 hover:bg-white/[0.08] disabled:opacity-55"
          >
            <RefreshCw className={`size-4 ${syncing ? "animate-spin" : ""}`} />
            {syncing ? "Syncing..." : "Refresh"}
          </button>
          <button
            type="button"
            onClick={editing ? () => setEditing(false) : startEditing}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#6ea4ff]/35 bg-[#1e74ff]/15 px-3.5 font-satoshi text-[13.5px] font-medium text-[#b3c7ff] transition-colors hover:bg-[#1e74ff]/25 hover:text-white"
          >
            {editing ? <X className="size-4" /> : <Edit3 className="size-4" />}
            {editing ? "Close Editor" : "Edit Profile"}
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3.5 font-satoshi text-[13.5px] font-medium text-white/75 transition-colors hover:border-rose-400/35 hover:bg-rose-500/10 hover:text-rose-200"
          >
            <LogOut className="size-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Contextual Pass Prompt Banner (only when no active pass yet) */}
      {!isPassConfirmed && (
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#6ea4ff]/35 bg-gradient-to-r from-[#0c1d52] via-[#09153c] to-[#070f2b] p-5 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-start gap-3.5">
            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#6ea4ff]/35 bg-[#1e74ff]/20 text-[#b3c7ff]">
              <Ticket className="size-5" />
            </span>
            <div>
              <h2 className="font-satoshi text-[17px] font-bold text-white">
                Activate your E-Summit&apos;27 Delegate Pass
              </h2>
              <p className="mt-0.5 font-rubik text-[13.5px] leading-[1.55] text-white/68">
                Complete your pass booking to confirm campus entry, speaker sessions, workshops, and hospitality perks.
              </p>
            </div>
          </div>
          <Link
            href={ROUTES.passes}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 font-satoshi text-[14px] font-bold text-[#071133] transition-colors hover:bg-[#e8efff]"
          >
            Get Your Pass
            <ArrowRight className="size-4" />
          </Link>
        </div>
      )}

      {/* Main Two-Column Dashboard Grid */}
      <div className="mt-8 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
        {/* Left Column: Boarding-Pass Digital Summit Pass */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-[#6ea4ff]/35 bg-gradient-to-b from-[#0b1b4f] via-[#081234] to-[#060c22] shadow-[0_24px_70px_-20px_rgba(30,116,255,0.35)]">
            <div
              aria-hidden="true"
              className="h-[3px] w-full bg-gradient-to-r from-[#1e74ff]/50 via-[#b3c7ff] to-[#1e74ff]/50"
            />

            {/* Ticket Top Half */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="font-geist-mono text-[10.5px] uppercase tracking-[0.18em] text-[#b3c7ff]">
                  E-SUMMIT&apos;27 · E-PASS
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-geist-mono text-[10px] uppercase tracking-[0.12em]",
                    isPassConfirmed
                      ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                      : "border-white/20 bg-white/[0.06] text-white/80",
                  )}
                >
                  <ShieldCheck className="size-3" />
                  {isPassConfirmed ? "Confirmed" : "Pending"}
                </span>
              </div>

              <div className="mt-6">
                <p className="font-geist-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                  Delegate
                </p>
                <p className="mt-1 font-satoshi text-[24px] font-bold leading-snug text-white">
                  {user.fullName}
                </p>
                <p className="mt-1 font-rubik text-[13.5px] text-[#b3c7ff]">
                  {activePlanTitle}
                  {isPassConfirmed && user.paymentAmount ? ` · ₹${user.paymentAmount}` : ""}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                <div>
                  <p className="font-geist-mono text-[9.5px] uppercase tracking-[0.15em] text-white/45">
                    E-Summit ID
                  </p>
                  <p className="mt-1 font-geist-mono text-[13px] font-medium text-white">
                    {user.esummitId}
                  </p>
                </div>
                <div>
                  <p className="font-geist-mono text-[9.5px] uppercase tracking-[0.15em] text-white/45">
                    Dates
                  </p>
                  <p className="mt-1 font-satoshi text-[13px] font-semibold text-white">
                    {SUMMIT_DATES_LABEL}
                  </p>
                </div>
              </div>
            </div>

            {/* Perforated Ticket Divider */}
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="-ml-3 size-6 shrink-0 rounded-full border border-[#6ea4ff]/30 bg-[#020617]"
              />
              <div className="mx-2 flex-1 border-t border-dashed border-white/20" />
              <span
                aria-hidden="true"
                className="-mr-3 size-6 shrink-0 rounded-full border border-[#6ea4ff]/30 bg-[#020617]"
              />
            </div>

            {/* Ticket Bottom Half: QR + Actions */}
            <div className="p-6 sm:p-7">
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <ScannableQr code={user.esummitId} onReady={setQrDataUrl} />

                <div className="min-w-0 flex-1">
                  <p className="font-geist-mono text-[10px] uppercase tracking-[0.16em] text-[#b3c7ff]">
                    {isPassConfirmed ? "Gate Check-In Ready" : "Check-In Pass Preview"}
                  </p>
                  <p className="mt-1.5 font-rubik text-[13px] leading-[1.55] text-white/68">
                    {isPassConfirmed
                      ? `Present this QR code with a valid photo ID at ${SUMMIT_VENUE_LABEL} for instant campus check-in.`
                      : `Your digital QR code is linked to your account. Complete pass booking to enable gate check-in at ${SUMMIT_VENUE_LABEL}.`}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {qrDataUrl && (
                  <a
                    href={qrDataUrl}
                    download={`ESummit27-${user.esummitId}.png`}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 font-satoshi text-[13px] font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/[0.12]"
                  >
                    <Download className="size-3.5" />
                    Download QR
                  </a>
                )}
                <a
                  href={NOC_DOC_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#6ea4ff]/35 bg-[#1e74ff]/15 px-3.5 font-satoshi text-[13px] font-semibold text-[#b3c7ff] transition-colors hover:bg-[#1e74ff]/25 hover:text-white",
                    !qrDataUrl && "sm:col-span-2",
                  )}
                >
                  <FileText className="size-3.5" />
                  Download NOC
                </a>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.1] pt-4">
                <span className="font-rubik text-[12.5px] text-white/55">
                  {SUMMIT_VENUE_LABEL}
                </span>
                <Link
                  href={ROUTES.passes}
                  className="inline-flex items-center gap-1 font-satoshi text-[13px] font-semibold text-white transition-colors hover:text-[#b3c7ff]"
                >
                  {isPassConfirmed ? "View Passes" : "Book Summit Pass"}
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Overview Tiles, Profile, Pass Records, Tracks */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          {/* 3-Tile Quick Summary Strip */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.1] bg-[#070e25] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/48">
                  Pass Status
                </span>
                <Ticket className="size-4 text-[#6ea4ff]" />
              </div>
              <p className="mt-2.5 truncate font-satoshi text-[16px] font-bold text-white">
                {activePlanTitle}
              </p>
              <p className="mt-0.5 font-rubik text-[12px] text-white/50">
                {isPassConfirmed ? "Verified for entry" : "Awaiting booking"}
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.1] bg-[#070e25] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/48">
                  Category
                </span>
                <User className="size-4 text-[#6ea4ff]" />
              </div>
              <p className="mt-2.5 truncate font-satoshi text-[16px] font-bold text-white">
                {formatRoleLabel(user.role)}
              </p>
              <p className="mt-0.5 truncate font-rubik text-[12px] text-white/50">
                {orgValue}
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.1] bg-[#070e25] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/48">
                  Summit Dates
                </span>
                <CalendarDays className="size-4 text-[#6ea4ff]" />
              </div>
              <p className="mt-2.5 font-satoshi text-[16px] font-bold text-white">
                {SUMMIT_DATES_LABEL}
              </p>
              <p className="mt-0.5 truncate font-rubik text-[12px] text-white/50">
                {SUMMIT_VENUE_LABEL}
              </p>
            </div>
          </div>

          {/* Delegate Profile Card (with seamless in-place editor) */}
          <div className="rounded-2xl border border-white/[0.11] bg-[#070e25] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-satoshi text-[20px] font-bold text-white sm:text-[22px]">
                  Delegate Profile
                </h2>
                <p className="mt-0.5 font-rubik text-[13px] text-white/50">
                  Details synced with your E-Summit&apos;27 delegate pass
                </p>
              </div>
              <button
                type="button"
                onClick={editing ? () => setEditing(false) : startEditing}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 font-satoshi text-[13px] font-medium text-white/80 transition-colors hover:border-[#b3c7ff]/40 hover:text-white"
              >
                {editing ? <X className="size-3.5" /> : <Edit3 className="size-3.5" />}
                {editing ? "Cancel" : "Edit"}
              </button>
            </div>

            {editing ? (
              <form onSubmit={handleSaveProfile} className="mt-5 border-t border-white/[0.09] pt-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                      Full Name
                    </label>
                    <input
                      value={editFullName}
                      onChange={(e) => setEditFullName(e.target.value)}
                      required
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none transition-colors focus:border-[#6ea4ff]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                      Phone Number
                    </label>
                    <input
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none transition-colors focus:border-[#6ea4ff]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                      {orgLabel}
                    </label>
                    <input
                      value={editOrg}
                      onChange={(e) => setEditOrg(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none transition-colors focus:border-[#6ea4ff]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                      State
                    </label>
                    <input
                      value={editState}
                      onChange={(e) => setEditState(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none transition-colors focus:border-[#6ea4ff]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                      Country
                    </label>
                    <input
                      value={editCountry}
                      onChange={(e) => setEditCountry(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none transition-colors focus:border-[#6ea4ff]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                      Pincode
                    </label>
                    <input
                      value={editPincode}
                      onChange={(e) => setEditPincode(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none transition-colors focus:border-[#6ea4ff]"
                    />
                  </div>
                </div>

                {saveError && (
                  <p className="mt-4 rounded-xl border border-rose-400/35 bg-rose-500/10 px-3.5 py-2.5 font-rubik text-[13px] text-rose-200">
                    {saveError}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="inline-flex h-10 items-center justify-center rounded-xl bg-[#1e74ff] px-5 font-satoshi text-[14px] font-semibold text-white transition-colors hover:bg-[#3a86ff] disabled:opacity-60"
                  >
                    {savingProfile ? "Saving Changes..." : "Save Changes"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-white/15 px-4 font-satoshi text-[14px] font-medium text-white/75 transition-colors hover:bg-white/[0.06]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <dl className="mt-5 grid grid-cols-1 gap-3.5 border-t border-white/[0.09] pt-5 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-[#b3c7ff]">
                    <Mail className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                      Email
                    </dt>
                    <dd className="mt-0.5 truncate font-satoshi text-[14.5px] font-medium text-white">
                      {user.email || "—"}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-[#b3c7ff]">
                    <Phone className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                      Phone
                    </dt>
                    <dd className="mt-0.5 font-satoshi text-[14.5px] font-medium text-white">
                      {user.phone || "—"}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-[#b3c7ff]">
                    <Building2 className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                      {orgLabel}
                    </dt>
                    <dd className="mt-0.5 truncate font-satoshi text-[14.5px] font-medium text-white">
                      {orgValue}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-[#b3c7ff]">
                    <MapPin className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                      Location
                    </dt>
                    <dd className="mt-0.5 truncate font-satoshi text-[14.5px] font-medium text-white">
                      {locationValue}
                      {user.pincode ? ` · ${user.pincode}` : ""}
                    </dd>
                  </div>
                </div>
              </dl>
            )}
          </div>

          {/* Ticket / Payment History */}
          {tickets.length > 0 && (
            <div className="rounded-2xl border border-white/[0.11] bg-[#070e25] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-satoshi text-[20px] font-bold text-white sm:text-[22px]">
                  Pass Records
                </h2>
                <span className="font-geist-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45">
                  {tickets.length} {tickets.length === 1 ? "Record" : "Records"}
                </span>
              </div>
              <div className="mt-4 divide-y divide-white/[0.08] border-t border-white/[0.09]">
                {tickets.map((t) => {
                  const s = t.status.toLowerCase();
                  const statusTone =
                    s === "success"
                      ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
                      : s === "failed"
                        ? "border-rose-400/35 bg-rose-500/15 text-rose-200"
                        : "border-amber-400/35 bg-amber-500/12 text-amber-200";
                  return (
                    <div key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                      <div>
                        <p className="font-satoshi text-[15.5px] font-semibold text-white">{t.plan}</p>
                        <p className="mt-0.5 font-geist-mono text-[11.5px] text-white/55 tabular-nums">
                          Qty {t.quantity} · ₹{t.amount}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 font-geist-mono text-[10px] uppercase tracking-[0.12em]",
                          statusTone,
                        )}
                      >
                        {t.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Summit Tracks: Competitions & Workshops */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Competitions */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.11] bg-[#070e25] p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-[#6ea4ff]/30 bg-[#1e74ff]/15 text-[#b3c7ff]">
                    <Trophy className="size-5" />
                  </span>
                  <Link
                    href={ROUTES.events}
                    className="inline-flex items-center gap-1 font-satoshi text-[13px] font-semibold text-[#b3c7ff] transition-colors hover:text-white"
                  >
                    Explore All
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>

                <h2 className="mt-4 font-satoshi text-[20px] font-bold text-white">
                  Competitions
                </h2>

                {userEvents.length > 0 ? (
                  <div className="mt-4 flex flex-col gap-2.5">
                    {userEvents.map((ev) => (
                      <Link
                        key={ev.slug}
                        href={ROUTES.event(ev.slug)}
                        className="rounded-xl border border-white/[0.09] bg-white/[0.025] p-3.5 transition-colors hover:border-[#b3c7ff]/40 hover:bg-white/[0.05]"
                      >
                        <span className="font-geist-mono text-[9.5px] uppercase tracking-wider text-[#b3c7ff]">
                          {ev.track}
                        </span>
                        <p className="mt-0.5 font-satoshi text-[15.5px] font-bold text-white">
                          {ev.title}
                        </p>
                        <p className="mt-1 font-geist-mono text-[11px] text-white/55">
                          Prize Pool: {ev.prizePool}
                        </p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 font-rubik text-[13.5px] leading-[1.6] text-white/62">
                    Explore E-Summit&apos;27 flagship competitions across Ideastorm, Productathon, Case Challenge, and Investo.
                  </p>
                )}
              </div>

              <Link
                href={ROUTES.events}
                className="mt-5 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.04] font-satoshi text-[13.5px] font-semibold text-white transition-colors hover:border-[#b3c7ff]/40 hover:bg-white/[0.08]"
              >
                Browse Competitions
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            {/* Workshops & Sessions */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.11] bg-[#070e25] p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-[#6ea4ff]/30 bg-[#1e74ff]/15 text-[#b3c7ff]">
                    <Wrench className="size-5" />
                  </span>
                  <Link
                    href={ROUTES.workshops}
                    className="inline-flex items-center gap-1 font-satoshi text-[13px] font-semibold text-[#b3c7ff] transition-colors hover:text-white"
                  >
                    View Schedule
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>

                <h2 className="mt-4 font-satoshi text-[20px] font-bold text-white">
                  Workshops &amp; Sessions
                </h2>

                {userWorkshops.length > 0 ? (
                  <div className="mt-4 flex flex-col gap-2.5">
                    {userWorkshops.map((w) => (
                      <div
                        key={w.id}
                        className="rounded-xl border border-white/[0.09] bg-white/[0.025] p-3.5"
                      >
                        <p className="font-satoshi text-[15px] font-semibold text-white">{w.title}</p>
                        <div className="mt-1 flex items-center justify-between gap-2">
                          <span className="font-geist-mono text-[10.5px] text-white/55">
                            {w.track} · {w.duration}
                          </span>
                          <span className="font-geist-mono text-[10px] uppercase tracking-wider text-emerald-300">
                            Reserved
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 font-rubik text-[13.5px] leading-[1.6] text-white/62">
                    Hands-on workshops across AI, product engineering, and venture finance included with eligible summit passes.
                  </p>
                )}
              </div>

              <Link
                href={ROUTES.workshops}
                className="mt-5 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.04] font-satoshi text-[13.5px] font-semibold text-white transition-colors hover:border-[#b3c7ff]/40 hover:bg-white/[0.08]"
              >
                Browse Workshops
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
