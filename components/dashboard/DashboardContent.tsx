// Attendee Portal (/dashboard): Live backend profile hydration, QR Summit Pass, ticket status, inline profile editor, and On-Campus Accommodation status.
"use client";

import { ArrowUpRight, CheckCircle2, Download, Edit3, FileText, LogOut, RefreshCw, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import QRCode from "qrcode";
import { type FormEvent, useCallback, useEffect, useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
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
import { ROUTES } from "@/lib/routes";

const NOC_DOC_URL = "https://docs.google.com/document/d/19OMtV08uVhVLM267CBp5HTmAELYmjVX0/export?format=pdf";

/** Real ISO-18004 scannable QR code encoding the delegate's E-Summit ID (matches gate scanner & email JPEG). */
function ScannableQr({ code, onReady }: { code: string; onReady?: (dataUrl: string) => void }) {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(code, {
      width: 360,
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
    <div className="flex size-[104px] shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-white p-1.5">
      {dataUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={dataUrl}
          alt={`E-Summit'27 entry QR code for ${code}`}
          className="size-full object-contain"
        />
      ) : (
        <span className="font-geist-mono text-[9px] uppercase tracking-wider text-[#040c24]/60">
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
      <div className="mx-auto flex min-h-[60vh] max-w-[1440px] items-center justify-center px-5">
        <p className="font-geist-mono text-[12px] uppercase tracking-[0.2em] text-[#b3c7ff]">Loading Portal...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-[640px] flex-col items-center justify-center px-5 py-16 text-center">
        <div className="w-full rounded-[6px] border border-white/[0.12] bg-[#070e26] p-8 sm:p-10">
          <SectionLabel>DELEGATE ACCESS</SectionLabel>
          <h1 className="mt-3 font-satoshi text-[32px] font-bold text-white">Attendee Portal</h1>
          <p className="mt-2 font-rubik text-[15px] leading-[1.6] text-white/70">
            Sign in with your E-Summit&apos;27 account to view your QR pass, payment status, delegate profile, and on-campus accommodation allocation.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={ROUTES.login}
              className="rounded-[4px] bg-[#1e74ff] px-6 py-3 font-satoshi text-[15px] font-semibold text-white transition-colors hover:bg-[#3a86ff]"
            >
              Sign In
            </Link>
            <Link
              href={ROUTES.signup}
              className="rounded-[4px] border border-white/25 bg-white/[0.04] px-6 py-3 font-satoshi text-[15px] font-semibold text-white transition-colors hover:bg-white/[0.08]"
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
  const passBadgeLabel = isPassConfirmed
    ? (user.planName || `${user.passTier ?? "Summit"} Pass`).toUpperCase()
    : "PASS PENDING";
  const userEvents = EVENTS.filter((e) => user.registeredEvents.includes(e.slug));
  const userWorkshops = WORKSHOPS.filter((w) => user.registeredWorkshops.includes(w.id));
  const orgLabel =
    user.role === "professional"
      ? "Organization"
      : user.role === "startup"
        ? "Startup"
        : "College / Institution";

  return (
    <div className="relative mx-auto w-full max-w-[1440px] px-[20px] pb-16 pt-8 sm:px-[40px] lg:px-[80px] lg:pt-14">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-white/[0.12] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <SectionLabel>ATTENDEE PORTAL · {user.esummitId}</SectionLabel>
          <h1 className="mt-2 font-satoshi text-[34px] font-bold text-white sm:text-[46px]">
            Welcome, {user.fullName}
          </h1>
          {syncError && (
            <p className="mt-2 font-rubik text-[13px] text-amber-200">
              Live sync note: {syncError}
            </p>
          )}
          {saveMessage && (
            <p className="mt-2 inline-flex items-center gap-1.5 font-rubik text-[13px] text-emerald-300">
              <CheckCircle2 className="size-4" />
              {saveMessage}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void syncFromBackend()}
            disabled={syncing}
            className="inline-flex items-center gap-2 rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[13.5px] font-medium text-white/80 transition-colors hover:border-white/35 hover:text-white disabled:opacity-55"
          >
            <RefreshCw className={`size-4 ${syncing ? "animate-spin" : ""}`} />
            {syncing ? "Syncing..." : "Refresh"}
          </button>
          <button
            type="button"
            onClick={editing ? () => setEditing(false) : startEditing}
            className="inline-flex items-center gap-2 rounded-[4px] border border-[#b3c7ff]/30 bg-[#1e74ff]/15 px-3.5 py-2.5 font-satoshi text-[13.5px] font-medium text-[#b3c7ff] transition-colors hover:bg-[#1e74ff]/25"
          >
            {editing ? <X className="size-4" /> : <Edit3 className="size-4" />}
            {editing ? "Cancel Edit" : "Edit Profile"}
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 rounded-[4px] border border-white/15 bg-white/[0.04] px-4 py-2.5 font-satoshi text-[13.5px] font-medium text-white/75 transition-colors hover:border-white/35 hover:text-white"
          >
            <LogOut className="size-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Inline Profile Editor */}
      {editing && (
        <form
          onSubmit={handleSaveProfile}
          className="mt-7 rounded-[6px] border border-[#b3c7ff]/35 bg-[#070f2b] p-6 sm:p-7"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-geist-mono text-[10.5px] uppercase tracking-[0.16em] text-[#b3c7ff]">
                DELEGATE DETAILS
              </p>
              <h2 className="mt-1 font-satoshi text-[20px] font-bold text-white">Update Profile</h2>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1 block font-geist-mono text-[10.5px] uppercase tracking-wider text-white/65">
                Full Name
              </label>
              <input
                value={editFullName}
                onChange={(e) => setEditFullName(e.target.value)}
                required
                className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
              />
            </div>
            <div>
              <label className="mb-1 block font-geist-mono text-[10.5px] uppercase tracking-wider text-white/65">
                Phone Number
              </label>
              <input
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
              />
            </div>
            <div>
              <label className="mb-1 block font-geist-mono text-[10.5px] uppercase tracking-wider text-white/65">
                {orgLabel}
              </label>
              <input
                value={editOrg}
                onChange={(e) => setEditOrg(e.target.value)}
                className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
              />
            </div>
            <div>
              <label className="mb-1 block font-geist-mono text-[10.5px] uppercase tracking-wider text-white/65">
                State
              </label>
              <input
                value={editState}
                onChange={(e) => setEditState(e.target.value)}
                className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
              />
            </div>
            <div>
              <label className="mb-1 block font-geist-mono text-[10.5px] uppercase tracking-wider text-white/65">
                Country
              </label>
              <input
                value={editCountry}
                onChange={(e) => setEditCountry(e.target.value)}
                className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
              />
            </div>
            <div>
              <label className="mb-1 block font-geist-mono text-[10.5px] uppercase tracking-wider text-white/65">
                Pincode
              </label>
              <input
                value={editPincode}
                onChange={(e) => setEditPincode(e.target.value)}
                className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
              />
            </div>
          </div>

          {saveError && (
            <p role="alert" className="mt-4 rounded-[4px] border border-rose-400/35 bg-rose-500/10 px-3.5 py-2 font-rubik text-[13px] text-rose-200">
              {saveError}
            </p>
          )}

          <div className="mt-5 flex items-center gap-3">
            <button
              type="submit"
              disabled={savingProfile}
              className="rounded-[4px] bg-[#1e74ff] px-5 py-2.5 font-satoshi text-[14px] font-semibold text-white transition-colors hover:bg-[#3a86ff] disabled:opacity-60"
            >
              {savingProfile ? "Saving..." : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-[4px] border border-white/20 px-4 py-2.5 font-satoshi text-[14px] font-medium text-white/75 hover:bg-white/[0.06]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Main Grid */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Digital E-Pass + Accommodation */}
        <div className="lg:col-span-5">
          <div className="rounded-[6px] border border-[#b3c7ff]/40 bg-gradient-to-b from-[#001256] to-[#060d24] p-7 sm:p-8">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={
                    isPassConfirmed
                      ? "rounded-[3px] bg-white px-2.5 py-1 font-geist-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#050d26]"
                      : "rounded-[3px] border border-amber-300/40 bg-amber-400/15 px-2.5 py-1 font-geist-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-200"
                  }
                >
                  {passBadgeLabel}
                </span>
                <span className="font-geist-mono text-[11px] tracking-[0.14em] text-white/70">
                  {SUMMIT_DATES_LABEL}
                </span>
              </div>

              <div>
                <p className="font-cinzel text-[26px] font-bold tracking-[0.06em] text-white">E-SUMMIT &apos;27</p>
                <p className="font-geist-mono text-[10.5px] uppercase tracking-[0.18em] text-[#b3c7ff]">
                  REIFYING FUTURE CITADELS · {SUMMIT_VENUE_LABEL}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-[4px] border border-white/15 bg-[#02081b]/75 p-4">
                <div className="min-w-0">
                  <p className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/50">DELEGATE</p>
                  <p className="truncate font-satoshi text-[20px] font-bold text-white">{user.fullName}</p>
                  <p className="truncate font-rubik text-[13px] text-[#b3c7ff]">
                    {user.college || user.organization || user.startupName || user.email}
                  </p>
                  <p className="mt-2 font-geist-mono text-[12px] font-medium tracking-[0.14em] text-white">
                    {user.esummitId}
                  </p>
                </div>
                <ScannableQr code={user.esummitId} onReady={setQrDataUrl} />
              </div>

              {/* Pass actions: Download QR + Download NOC */}
              <div className="flex flex-wrap items-center gap-2.5">
                {qrDataUrl && (
                  <a
                    href={qrDataUrl}
                    download={`ESummit27_QR_${user.esummitId}.png`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-[4px] border border-white/20 bg-white/[0.06] px-3.5 py-2.5 font-satoshi text-[13px] font-semibold text-white transition-colors hover:border-[#b3c7ff]/60 hover:bg-white/[0.12]"
                  >
                    <Download className="size-3.5" />
                    Download QR
                  </a>
                )}
                <a
                  href={NOC_DOC_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-[4px] border border-[#b3c7ff]/35 bg-[#1e74ff]/20 px-3.5 py-2.5 font-satoshi text-[13px] font-semibold text-[#b3c7ff] transition-colors hover:bg-[#1e74ff]/30 hover:text-white"
                >
                  <FileText className="size-3.5" />
                  Download NOC
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                <span className="font-geist-mono text-[11px] uppercase tracking-[0.14em] text-[#b3c7ff]">
                  {isPassConfirmed
                    ? `GATE CHECK-IN READY${user.paymentAmount ? ` · ₹${user.paymentAmount}` : ""}`
                    : "NO ACTIVE PASS YET"}
                </span>
                <Link href={ROUTES.passes} className="font-satoshi text-[13px] font-semibold text-white hover:text-[#b3c7ff]">
                  {isPassConfirmed ? "View Passes →" : "Book Summit Pass →"}
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-[6px] border border-white/[0.12] bg-[#070e26] p-6">
            <p className="font-geist-mono text-[10.5px] uppercase tracking-[0.16em] text-[#b3c7ff]">
              ON-CAMPUS ACCOMMODATION &amp; ENTRY
            </p>
            <h2 className="mt-1.5 font-satoshi text-[18px] font-bold text-white">
              {isPassConfirmed ? "IIT Roorkee Campus Stay Enabled" : "Included with Confirmed Pass"}
            </h2>
            <p className="mt-1.5 font-rubik text-[13.5px] leading-[1.6] text-white/68">
              {isPassConfirmed
                ? "Your stay is managed directly by the E-Summit'27 Hospitality Desk. Please carry your printed Non-Objection Certificate (NOC) with a passport photo, Aadhaar card, and the QR code above for smooth campus entry."
                : "On-campus accommodation inside IIT Roorkee is arranged by the E-Summit'27 Hospitality Desk once your delegate pass is confirmed."}
            </p>
          </div>
        </div>

        {/* Right: Delegate Profile Summary, Pass Orders & Summit Tracks */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          {/* Delegate Profile Card */}
          <div className="rounded-[6px] border border-white/[0.12] bg-[#070e26] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-satoshi text-[22px] font-bold text-white">Delegate Profile</h2>
              <span className="font-geist-mono text-[11px] uppercase tracking-[0.14em] text-[#b3c7ff]">
                {user.role.toUpperCase()}
              </span>
            </div>
            <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-white/[0.1] pt-5 sm:grid-cols-2">
              <div>
                <dt className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/50">Email</dt>
                <dd className="mt-1 truncate font-satoshi text-[15px] text-white">{user.email || "—"}</dd>
              </div>
              <div>
                <dt className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/50">Phone</dt>
                <dd className="mt-1 font-satoshi text-[15px] text-white">{user.phone || "—"}</dd>
              </div>
              <div>
                <dt className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/50">{orgLabel}</dt>
                <dd className="mt-1 font-satoshi text-[15px] text-white">
                  {user.college || user.organization || user.startupName || "—"}
                </dd>
              </div>
              <div>
                <dt className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-white/50">Location</dt>
                <dd className="mt-1 font-satoshi text-[15px] text-white">
                  {[user.state, user.country].filter(Boolean).join(", ") || "—"}
                </dd>
              </div>
            </dl>
          </div>

          {/* Ticket / Payment History */}
          {tickets.length > 0 && (
            <div className="rounded-[6px] border border-white/[0.12] bg-[#070e26] p-6 sm:p-7">
              <h2 className="font-satoshi text-[22px] font-bold text-white">Pass Records</h2>
              <div className="mt-4 divide-y divide-white/[0.1] border-t border-white/[0.1]">
                {tickets.map((t) => (
                  <div key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                    <div>
                      <p className="font-satoshi text-[16px] font-semibold text-white">{t.plan}</p>
                      <p className="font-geist-mono text-[11px] text-white/55">
                        Qty {t.quantity} · ₹{t.amount}
                      </p>
                    </div>
                    <span className="font-geist-mono text-[10.5px] uppercase tracking-[0.12em] text-[#b3c7ff]">
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Competitions */}
          <div className="rounded-[6px] border border-white/[0.12] bg-[#070e26] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-satoshi text-[22px] font-bold text-white">Competitions</h2>
              <Link
                href={ROUTES.events}
                className="inline-flex items-center gap-1 font-satoshi text-[13.5px] font-semibold text-[#b3c7ff] hover:text-white"
              >
                Explore All
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            {userEvents.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {userEvents.map((ev) => (
                  <Link
                    key={ev.slug}
                    href={ROUTES.event(ev.slug)}
                    className="flex flex-col justify-between rounded-[4px] border border-white/12 bg-white/[0.02] p-4 transition-colors hover:border-[#b3c7ff]/40 hover:bg-white/[0.05]"
                  >
                    <div>
                      <span className="font-geist-mono text-[10px] uppercase tracking-wider text-[#b3c7ff]">
                        {ev.track}
                      </span>
                      <p className="mt-1 font-satoshi text-[17px] font-bold text-white">{ev.title}</p>
                    </div>
                    <p className="mt-3 font-geist-mono text-[11px] text-white/60">Prize Pool: {ev.prizePool}</p>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-3 font-rubik text-[14px] leading-[1.6] text-white/65">
                Explore flagship competitions including Ideastorm, Productathon, Case Challenge, and Investo and register with your E-Summit ID <strong className="text-white">{user.esummitId}</strong>.
              </p>
            )}
          </div>

          {/* Workshops */}
          <div className="rounded-[6px] border border-white/[0.12] bg-[#070e26] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-satoshi text-[22px] font-bold text-white">Workshops &amp; Sessions</h2>
              <Link
                href={ROUTES.workshops}
                className="inline-flex items-center gap-1 font-satoshi text-[13.5px] font-semibold text-[#b3c7ff] hover:text-white"
              >
                Browse Workshops
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            {userWorkshops.length > 0 ? (
              <div className="mt-5 divide-y divide-white/[0.1] border-t border-white/[0.1]">
                {userWorkshops.map((w) => (
                  <div key={w.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                    <div>
                      <p className="font-satoshi text-[16px] font-semibold text-white">{w.title}</p>
                      <p className="font-geist-mono text-[11px] text-white/55">
                        {w.track} · {w.duration}
                      </p>
                    </div>
                    <span className="font-geist-mono text-[10.5px] uppercase tracking-[0.12em] text-[#b3c7ff]">
                      Seat Reserved
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 font-rubik text-[14px] leading-[1.6] text-white/65">
                Hands-on workshops across AI, product engineering, and venture finance unlock with your E-Summit&apos;27 delegate pass.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
