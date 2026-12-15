// Attendee Portal (/dashboard): Clean Digital QR Summit Pass, On-Campus Accommodation Status, and Registered Activities.
"use client";

import { ArrowUpRight, LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import { EVENTS } from "@/data/events";
import { SUMMIT_DATES_LABEL, SUMMIT_VENUE_LABEL } from "@/data/siteConfig";
import { WORKSHOPS } from "@/data/workshops";
import { clearStoredSession, getStoredSession, loginUser, type AuthSession } from "@/lib/api";
import { ROUTES } from "@/lib/routes";

/** Deterministic visual QR pattern keyed by E-Summit ID. */
function StylizedQr({ code }: { code: string }) {
  const seed = Array.from(code).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const cells = Array.from({ length: 49 }, (_, i) => {
    const r = Math.floor(i / 7);
    const c = i % 7;
    const corner = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
    return corner || (seed + r * 13 + c * 7 + i * 3) % 3 !== 0;
  });

  return (
    <div className="grid size-[96px] grid-cols-7 gap-[3px] rounded-[4px] bg-white p-2">
      {cells.map((filled, idx) => (
        <span key={idx} className={filled ? "bg-[#040c24]" : "bg-transparent"} />
      ))}
    </div>
  );
}

export default function DashboardContent() {
  const router = useRouter();
  const [session, setSession] = useState<AuthSession | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setSession(getStoredSession());
    setMounted(true);
  }, []);

  const launchDemo = async () => {
    const res = await loginUser("delegate@iitr.ac.in", "esummit27");
    if (res.ok && res.data) setSession(res.data);
  };

  const handleSignOut = () => {
    clearStoredSession();
    setSession(null);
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
          <SectionLabel>[ DELEGATE ACCESS ]</SectionLabel>
          <h1 className="mt-3 font-satoshi text-[32px] font-bold text-white">Attendee Portal</h1>
          <p className="mt-2 font-rubik text-[15px] leading-[1.6] text-white/70">
            Sign in to view your E-Summit&apos;27 QR Pass, on-campus accommodation allocation, and registered competitions &amp; workshops.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={ROUTES.login}
              className="rounded-[4px] bg-[#1e74ff] px-6 py-3 font-satoshi text-[15px] font-semibold text-white hover:bg-[#3a86ff]"
            >
              Sign In
            </Link>
            <Link
              href={ROUTES.signup}
              className="rounded-[4px] border border-white/25 bg-white/[0.04] px-6 py-3 font-satoshi text-[15px] font-semibold text-white hover:bg-white/[0.08]"
            >
              Create Account
            </Link>
            <button
              type="button"
              onClick={launchDemo}
              className="rounded-[4px] border border-[#b3c7ff]/35 bg-[#1e74ff]/15 px-5 py-3 font-satoshi text-[14px] font-semibold text-[#b3c7ff] hover:bg-[#1e74ff]/25"
            >
              Preview Demo Pass
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { user } = session;
  const userEvents = EVENTS.filter((e) => user.registeredEvents.includes(e.slug));
  const userWorkshops = WORKSHOPS.filter((w) => user.registeredWorkshops.includes(w.id));

  return (
    <div className="relative mx-auto w-full max-w-[1440px] px-[20px] pb-16 pt-8 sm:px-[40px] lg:px-[80px] lg:pt-14">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-white/[0.12] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <SectionLabel>[ ATTENDEE PORTAL · {user.esummitId} ]</SectionLabel>
          <h1 className="mt-2 font-satoshi text-[34px] font-bold text-white sm:text-[46px]">
            Welcome, {user.fullName}
          </h1>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex items-center gap-2 self-start rounded-[4px] border border-white/15 bg-white/[0.04] px-4 py-2.5 font-satoshi text-[13.5px] font-medium text-white/75 transition-colors hover:border-white/35 hover:text-white sm:self-auto"
        >
          <LogOut className="size-4" />
          Sign Out
        </button>
      </div>

      {/* Main Grid */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Digital E-Pass + Accommodation */}
        <div className="lg:col-span-5">
          <div className="rounded-[6px] border border-[#b3c7ff]/40 bg-gradient-to-b from-[#001256] to-[#060d24] p-7 sm:p-8">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="rounded-[3px] bg-white px-2.5 py-1 font-geist-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#050d26]">
                  {(user.passTier ?? "professional").toUpperCase()} PASS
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
                  <p className="truncate font-rubik text-[13px] text-[#b3c7ff]">{user.college ?? "IIT Roorkee"}</p>
                  <p className="mt-2 font-geist-mono text-[12px] font-medium tracking-[0.14em] text-white">
                    {user.esummitId}
                  </p>
                </div>
                <StylizedQr code={user.esummitId} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                <span className="font-geist-mono text-[11px] uppercase tracking-[0.14em] text-[#b3c7ff]">
                  GATE CHECK-IN READY
                </span>
                <Link href={ROUTES.passes} className="font-satoshi text-[13px] font-semibold text-white hover:text-[#b3c7ff]">
                  Upgrade Pass →
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-[6px] border border-white/[0.12] bg-[#070e26] p-6">
            <p className="font-geist-mono text-[10.5px] uppercase tracking-[0.16em] text-[#b3c7ff]">
              ON-CAMPUS ACCOMMODATION
            </p>
            <h2 className="mt-1.5 font-satoshi text-[18px] font-bold text-white">
              IIT Roorkee Campus Stay Enabled
            </h2>
            <p className="mt-1.5 font-rubik text-[13.5px] leading-[1.6] text-white/68">
              Your stay is managed directly by the E-Summit&apos;27 Hospitality Desk. Hostel room and check-in details will appear here ahead of 29 Jan 2027.
            </p>
          </div>
        </div>

        {/* Right: Registered Competitions, Workshops & Networking */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="rounded-[6px] border border-white/[0.12] bg-[#070e26] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-satoshi text-[22px] font-bold text-white">Your Competitions</h2>
              <Link href={ROUTES.events} className="inline-flex items-center gap-1 font-satoshi text-[13.5px] font-semibold text-[#b3c7ff] hover:text-white">
                Explore All
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {userEvents.map((ev) => (
                <Link
                  key={ev.slug}
                  href={ROUTES.event(ev.slug)}
                  className="flex flex-col justify-between rounded-[4px] border border-white/12 bg-white/[0.02] p-4 transition-colors hover:border-[#b3c7ff]/40 hover:bg-white/[0.05]"
                >
                  <div>
                    <span className="font-geist-mono text-[10px] uppercase tracking-wider text-[#b3c7ff]">{ev.track}</span>
                    <p className="mt-1 font-satoshi text-[17px] font-bold text-white">{ev.title}</p>
                  </div>
                  <p className="mt-3 font-geist-mono text-[11px] text-white/60">Prize Pool: {ev.prizePool}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[6px] border border-white/[0.12] bg-[#070e26] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-satoshi text-[22px] font-bold text-white">Saved Workshops</h2>
              <Link href={ROUTES.workshops} className="inline-flex items-center gap-1 font-satoshi text-[13.5px] font-semibold text-[#b3c7ff] hover:text-white">
                Browse Workshops
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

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
          </div>

          <div className="rounded-[6px] border border-white/[0.12] bg-[#070e26] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-satoshi text-[22px] font-bold text-white">Networking Lounge Interests</h2>
              <span className="font-geist-mono text-[11px] uppercase tracking-[0.14em] text-[#b3c7ff]/80">
                On-Campus Access
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {user.networkingInterests.map((item) => (
                <span
                  key={item}
                  className="rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-satoshi text-[13.5px] font-medium text-white/90"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
