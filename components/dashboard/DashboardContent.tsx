"use client";

import { ArrowUpRight, Check, Copy, Download, FileText, RefreshCw } from "lucide-react";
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
import { CalendarPlus, MapPin } from "lucide-react";
import { cn } from "@/lib/cn";
import ContingentCard from "@/components/dashboard/ContingentCard";
import PassUpgradeCard from "@/components/dashboard/PassUpgradeCard";
import { downloadSummitIcs, SUMMIT_GOOGLE_CALENDAR_URL } from "@/lib/calendar";
import { trackEvent } from "@/lib/analytics";
import { ROUTES } from "@/lib/routes";

const WHATSAPP_COMMUNITY_URL = "https://chat.whatsapp.com/Jl1SAf1uJ68HLeC8mMDWCZ";
const NOC_DOC_URL = "https://docs.google.com/document/d/19OMtV08uVhVLM267CBp5HTmAELYmjVX0/export?format=pdf";

function formatRoleLabel(role?: string): string {
  if (!role) return "Delegate";
  if (role === "professional") return "Professional";
  if (role === "startup") return "Startup Founder";
  if (role === "student") return "Student";
  return role.charAt(0).toUpperCase() + role.slice(1);
}

/** ISO-18004 scannable QR code encoding the delegate's E-Summit ID. */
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
    <div className="flex size-[132px] shrink-0 items-center justify-center rounded-[3px] bg-white p-2">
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
      // Ignore if clipboard API is unavailable.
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
    setSaveMessage("Profile updated.");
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
      <div className="mx-auto flex min-h-[60vh] max-w-[1280px] items-center justify-center px-5">
        <p className="font-geist-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
          Loading Dashboard...
        </p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-[460px] flex-col items-center justify-center px-5 py-16">
        <div className="w-full rounded-[4px] border border-white/[0.14] bg-[#040a1d] p-8 sm:p-9">
          <p className="font-geist-mono text-[10.5px] uppercase tracking-[0.18em] text-[#b3c7ff]/80">
            Delegate Access
          </p>
          <h1 className="mt-2.5 font-satoshi text-[28px] font-bold text-white">Dashboard</h1>
          <p className="mt-2 font-rubik text-[14px] leading-[1.6] text-white/62">
            Sign in to view your E-Summit&apos;27 QR pass, account details, and pass records.
          </p>
          <div className="mt-7 flex gap-3">
            <Link
              href={ROUTES.login}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-[3px] bg-white px-5 font-satoshi text-[14.5px] font-semibold text-[#040c24] transition-colors hover:bg-[#dfe8ff]"
            >
              Sign In
            </Link>
            <Link
              href={ROUTES.signup}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-[3px] border border-white/25 px-5 font-satoshi text-[14.5px] font-semibold text-white transition-colors hover:bg-white/[0.06]"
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
    : "No active pass";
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

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 pb-20 pt-10 sm:px-8 lg:pt-14 xl:px-10">
      {/* Editorial Top Header */}
      <header className="flex flex-col gap-5 border-b border-white/[0.12] pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="font-geist-mono text-[11px] uppercase tracking-[0.2em] text-[#b3c7ff]/75">
            E-Summit&apos;27 · Dashboard
          </p>
          <h1 className="mt-2 truncate font-satoshi text-[32px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[42px]">
            {user.fullName}
          </h1>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px]">
            <button
              type="button"
              onClick={() => void handleCopyId(user.esummitId)}
              className="inline-flex items-center gap-1.5 font-geist-mono text-[12.5px] text-[#b3c7ff] transition-colors hover:text-white"
              title="Copy E-Summit ID"
            >
              <span>{user.esummitId}</span>
              {copiedId ? (
                <Check className="size-3.5 text-emerald-300" />
              ) : (
                <Copy className="size-3.5 text-white/45" />
              )}
            </button>
            <span className="text-white/25">·</span>
            <span className="font-rubik text-white/60">{formatRoleLabel(user.role)}</span>
            {copiedId && <span className="font-rubik text-[12px] text-emerald-300">Copied</span>}
            {saveMessage && <span className="font-rubik text-[12.5px] text-emerald-300">{saveMessage}</span>}
            {syncError && <span className="font-rubik text-[12.5px] text-amber-200">{syncError}</span>}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => void syncFromBackend()}
            disabled={syncing}
            className="inline-flex h-9 items-center gap-1.5 rounded-[3px] border border-white/[0.14] px-3.5 font-satoshi text-[13px] font-medium text-white/80 transition-colors hover:border-white/35 hover:text-white disabled:opacity-55"
          >
            <RefreshCw className={cn("size-3.5", syncing && "animate-spin")} />
            {syncing ? "Syncing" : "Refresh"}
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex h-9 items-center rounded-[3px] border border-white/[0.14] px-3.5 font-satoshi text-[13px] font-medium text-white/70 transition-colors hover:border-white/35 hover:text-white"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Unpaid Pass Notice Strip */}
      {!isPassConfirmed && (
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[4px] border border-[#b3c7ff]/28 bg-[#08153b] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <p className="font-rubik text-[14px] leading-[1.55] text-white/82">
            Your delegate pass is not active yet. Book a summit pass to confirm campus check-in, speaker sessions, and hospitality perks.
          </p>
          <Link
            href={ROUTES.passes}
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-[3px] bg-white px-5 font-satoshi text-[13.5px] font-semibold text-[#040c24] transition-colors hover:bg-[#dfe8ff]"
          >
            Get Your Pass
          </Link>
        </div>
      )}

      {/* Main Two-Column Workspace */}
      <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Architectural E-Pass Credential */}
        <aside className="space-y-4 lg:sticky lg:top-28 lg:col-span-5">
          <div className="overflow-hidden rounded-[4px] border border-white/[0.16] bg-[#060f2b]">
            {/* Masthead */}
            <div className="flex items-baseline justify-between border-b border-white/[0.1] px-6 py-4">
              <span className="font-cinzel text-[14px] tracking-[0.14em] text-white">
                E-SUMMIT&apos;27
              </span>
              <span className="font-geist-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                {SUMMIT_DATES_LABEL}
              </span>
            </div>

            {/* Credential Body */}
            <div className="p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <ScannableQr code={user.esummitId} onReady={setQrDataUrl} />

                <div className="min-w-0 flex-1 space-y-3">
                  <div>
                    <p className="font-geist-mono text-[9.5px] uppercase tracking-[0.16em] text-white/45">
                      Delegate
                    </p>
                    <p className="mt-0.5 truncate font-satoshi text-[20px] font-bold text-white">
                      {user.fullName}
                    </p>
                  </div>

                  <div>
                    <p className="font-geist-mono text-[9.5px] uppercase tracking-[0.16em] text-white/45">
                      E-Summit ID
                    </p>
                    <p className="mt-0.5 font-geist-mono text-[13px] text-[#b3c7ff]">
                      {user.esummitId}
                    </p>
                  </div>

                  <div>
                    <p className="font-geist-mono text-[9.5px] uppercase tracking-[0.16em] text-white/45">
                      Pass Status
                    </p>
                    <p
                      className={cn(
                        "mt-0.5 font-satoshi text-[14px] font-semibold",
                        isPassConfirmed ? "text-emerald-300" : "text-amber-200",
                      )}
                    >
                      {activePlanTitle}
                      {isPassConfirmed && user.paymentAmount ? ` · ₹${user.paymentAmount}` : ""}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-5 border-t border-white/[0.09] pt-4 font-rubik text-[12.5px] leading-[1.6] text-white/55">
                {isPassConfirmed
                  ? `Present this QR code alongside a valid photo ID at ${SUMMIT_VENUE_LABEL} for gate check-in.`
                  : `Your QR code is bound to your account. Complete pass payment to activate campus check-in at ${SUMMIT_VENUE_LABEL}.`}
              </p>

              {/* Utility Actions */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {qrDataUrl && (
                  <a
                    href={qrDataUrl}
                    download={`ESummit27-${user.esummitId}.png`}
                    onClick={() => trackEvent("dashboard_action", { category: "engagement", label: "download_qr" })}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-[3px] border border-white/20 bg-white/[0.04] px-3.5 font-satoshi text-[13px] font-medium text-white transition-colors hover:border-white/45 hover:bg-white/[0.08]"
                  >
                    <Download className="size-3.5" />
                    Download QR
                  </a>
                )}
                <a
                  href={NOC_DOC_URL}
                  onClick={() => trackEvent("dashboard_action", { category: "engagement", label: "download_noc" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex h-10 items-center justify-center gap-2 rounded-[3px] border border-white/20 bg-white/[0.04] px-3.5 font-satoshi text-[13px] font-medium text-white transition-colors hover:border-white/45 hover:bg-white/[0.08]",
                    !qrDataUrl && "sm:col-span-2",
                  )}
                >
                  <FileText className="size-3.5" />
                  Download NOC
                </a>
              </div>
            </div>

            {/* Calendar & Travel Utility Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.1] bg-[#040a1d]/70 px-6 py-3">
              <div className="flex items-center gap-3">
                <a
                  href={SUMMIT_GOOGLE_CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("dashboard_action", { category: "engagement", label: "dashboard_google_calendar" })}
                  className="inline-flex items-center gap-1.5 font-satoshi text-[12px] font-medium text-white/75 transition-colors hover:text-white"
                >
                  <CalendarPlus className="size-3.5 text-[#b3c7ff]" />
                  Google Cal
                </a>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent("dashboard_action", { category: "engagement", label: "dashboard_ics" });
                    downloadSummitIcs();
                  }}
                  className="font-satoshi text-[12px] font-medium text-white/60 transition-colors hover:text-white"
                >
                  .ics
                </button>
              </div>
              <Link
                href="/#reaching-iitr"
                className="inline-flex items-center gap-1 font-satoshi text-[12px] font-medium text-[#b3c7ff] transition-colors hover:text-white"
              >
                <MapPin className="size-3.5" />
                Reaching IITR
              </Link>
            </div>

            {/* Footer Link */}
            <div className="flex items-center justify-between border-t border-white/[0.1] bg-[#040a1d] px-6 py-3.5">
              <span className="font-rubik text-[12.5px] text-white/50">{SUMMIT_VENUE_LABEL}</span>
              <Link
                href={ROUTES.passes}
                className="font-satoshi text-[13px] font-semibold text-[#b3c7ff] transition-colors hover:text-white"
              >
                {isPassConfirmed ? "View Passes →" : "Book Pass →"}
              </Link>
            </div>
          </div>

          {/* Official E-Summit 27 WhatsApp Community (open to all signed-in delegates) */}
          <div className="rounded-[4px] border border-emerald-400/25 bg-[#061326] p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-geist-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300">
                  Official Community · WhatsApp
                </p>
                <h2 className="mt-1 font-satoshi text-[16.5px] font-bold text-white">
                  Join E-Summit&apos;27 Updates
                </h2>
              </div>
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.68-.62-2.96-1.28-4.89-4.27-5.04-4.47-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.3.59-.37.79-.37.2 0 .39.01.57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.67-.15.27.1 1.74.82 2.04.97.3.15.49.22.57.34.07.13.07.72-.17 1.4Z" />
                </svg>
              </span>
            </div>
            <p className="mt-2 font-rubik text-[13px] leading-[1.6] text-white/68">
              Get speaker reveals, workshop drops, competition deadlines, and campus updates directly from the IIT Roorkee team.
            </p>
            <a
              href={WHATSAPP_COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("dashboard_action", { category: "engagement", label: "join_whatsapp_community" })}
              className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[3px] bg-emerald-400 px-4 font-satoshi text-[13.5px] font-semibold text-[#04131d] transition-colors hover:bg-emerald-300"
            >
              <span>Join WhatsApp Community</span>
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </aside>

        {/* Right: Clean Tabular Account Ledger */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          {/* Profile Ledger */}
          <section className="rounded-[4px] border border-white/[0.13] bg-[#040a1d]">
            <div className="flex items-center justify-between border-b border-white/[0.1] px-6 py-4">
              <h2 className="font-satoshi text-[18px] font-bold text-white">Profile</h2>
              <button
                type="button"
                onClick={editing ? () => setEditing(false) : startEditing}
                className="font-satoshi text-[13px] font-medium text-[#b3c7ff] transition-colors hover:text-white"
              >
                {editing ? "Cancel" : "Edit"}
              </button>
            </div>

            {editing ? (
              <form onSubmit={handleSaveProfile} className="p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                      Full Name
                    </label>
                    <input
                      value={editFullName}
                      onChange={(e) => setEditFullName(e.target.value)}
                      required
                      className="w-full rounded-[3px] border border-white/15 bg-white/[0.03] px-3 py-2 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                      Phone Number
                    </label>
                    <input
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full rounded-[3px] border border-white/15 bg-white/[0.03] px-3 py-2 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                      {orgLabel}
                    </label>
                    <input
                      value={editOrg}
                      onChange={(e) => setEditOrg(e.target.value)}
                      className="w-full rounded-[3px] border border-white/15 bg-white/[0.03] px-3 py-2 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                      State
                    </label>
                    <input
                      value={editState}
                      onChange={(e) => setEditState(e.target.value)}
                      className="w-full rounded-[3px] border border-white/15 bg-white/[0.03] px-3 py-2 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                      Country
                    </label>
                    <input
                      value={editCountry}
                      onChange={(e) => setEditCountry(e.target.value)}
                      className="w-full rounded-[3px] border border-white/15 bg-white/[0.03] px-3 py-2 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                      Pincode
                    </label>
                    <input
                      value={editPincode}
                      onChange={(e) => setEditPincode(e.target.value)}
                      className="w-full rounded-[3px] border border-white/15 bg-white/[0.03] px-3 py-2 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                    />
                  </div>
                </div>

                {saveError && (
                  <p className="mt-4 font-rubik text-[13px] text-rose-300">{saveError}</p>
                )}

                <div className="mt-5 flex items-center gap-2.5">
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="inline-flex h-10 items-center justify-center rounded-[3px] bg-white px-5 font-satoshi text-[13.5px] font-semibold text-[#040c24] transition-colors hover:bg-[#dfe8ff] disabled:opacity-60"
                  >
                    {savingProfile ? "Saving..." : "Save Changes"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="inline-flex h-10 items-center justify-center rounded-[3px] border border-white/20 px-4 font-satoshi text-[13.5px] font-medium text-white/75 hover:bg-white/[0.05]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <dl className="divide-y divide-white/[0.08] px-6">
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-rubik text-[13px] text-white/48">Email</dt>
                  <dd className="truncate font-satoshi text-[14.5px] text-white sm:col-span-2">
                    {user.email || "—"}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-rubik text-[13px] text-white/48">Phone</dt>
                  <dd className="font-satoshi text-[14.5px] text-white sm:col-span-2">
                    {user.phone || "—"}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-rubik text-[13px] text-white/48">{orgLabel}</dt>
                  <dd className="font-satoshi text-[14.5px] text-white sm:col-span-2">
                    {orgValue}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-rubik text-[13px] text-white/48">Location</dt>
                  <dd className="font-satoshi text-[14.5px] text-white sm:col-span-2">
                    {locationValue}
                    {user.pincode ? `, ${user.pincode}` : ""}
                  </dd>
                </div>
              </dl>
            )}
          </section>

          {/* Pass Records */}
          {tickets.length > 0 && (
            <section className="rounded-[4px] border border-white/[0.13] bg-[#040a1d]">
              <div className="border-b border-white/[0.1] px-6 py-4">
                <h2 className="font-satoshi text-[18px] font-bold text-white">Pass Records</h2>
              </div>
              <div className="divide-y divide-white/[0.08] px-6">
                {tickets.map((t) => {
                  const s = t.status.toLowerCase();
                  const statusColor =
                    s === "success"
                      ? "text-emerald-300"
                      : s === "failed"
                        ? "text-rose-300"
                        : "text-amber-200";
                  return (
                    <div key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                      <div>
                        <p className="font-satoshi text-[15px] font-semibold text-white">{t.plan}</p>
                        <p className="mt-0.5 font-geist-mono text-[11.5px] text-white/48 tabular-nums">
                          Qty {t.quantity} · ₹{t.amount}
                        </p>
                      </div>
                      <span className={cn("font-geist-mono text-[11px] uppercase tracking-[0.14em]", statusColor)}>
                        {t.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Self-Serve Pass Upgrade */}
          {isPassConfirmed && (
            <PassUpgradeCard
              currentPlan={activePlanTitle}
              user={{ fullName: user.fullName, email: user.email, phone: user.phone }}
            />
          )}

          {/* Contingent / Team Formation */}
          <ContingentCard />

          {/* Summit Directory (Competitions & Workshops) */}
          <section className="rounded-[4px] border border-white/[0.13] bg-[#040a1d]">
            <div className="border-b border-white/[0.1] px-6 py-4">
              <h2 className="font-satoshi text-[18px] font-bold text-white">Summit Tracks</h2>
            </div>

            <div className="divide-y divide-white/[0.08]">
              {/* Competitions */}
              <div className="px-6 py-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-satoshi text-[15.5px] font-semibold text-white">
                      Competitions
                    </h3>
                    {userEvents.length === 0 && (
                      <p className="mt-1 font-rubik text-[13.5px] text-white/58">
                        Ideastorm, Productathon, Case Challenge, and Investo.
                      </p>
                    )}
                  </div>
                  <Link
                    href={ROUTES.events}
                    className="inline-flex shrink-0 items-center gap-1 font-satoshi text-[13px] font-medium text-[#b3c7ff] transition-colors hover:text-white"
                  >
                    Explore
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>

                {userEvents.length > 0 && (
                  <div className="mt-3.5 divide-y divide-white/[0.06] border-t border-white/[0.08]">
                    {userEvents.map((ev) => (
                      <Link
                        key={ev.slug}
                        href={ROUTES.event(ev.slug)}
                        className="flex items-center justify-between gap-3 py-2.5 text-[14px] text-white/88 transition-colors hover:text-[#b3c7ff]"
                      >
                        <span className="font-satoshi font-medium">{ev.title}</span>
                        <span className="font-geist-mono text-[11px] text-white/48">{ev.track}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Workshops */}
              <div className="px-6 py-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-satoshi text-[15.5px] font-semibold text-white">
                      Workshops &amp; Sessions
                    </h3>
                    {userWorkshops.length === 0 && (
                      <p className="mt-1 font-rubik text-[13.5px] text-white/58">
                        Hands-on sessions across AI, product engineering, and venture finance.
                      </p>
                    )}
                  </div>
                  <Link
                    href={ROUTES.workshops}
                    className="inline-flex shrink-0 items-center gap-1 font-satoshi text-[13px] font-medium text-[#b3c7ff] transition-colors hover:text-white"
                  >
                    Browse
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>

                {userWorkshops.length > 0 && (
                  <div className="mt-3.5 divide-y divide-white/[0.06] border-t border-white/[0.08]">
                    {userWorkshops.map((w) => (
                      <div key={w.id} className="flex items-center justify-between gap-3 py-2.5">
                        <span className="font-satoshi text-[14px] font-medium text-white/88">
                          {w.title}
                        </span>
                        <span className="font-geist-mono text-[10.5px] uppercase tracking-[0.12em] text-emerald-300">
                          Reserved
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
