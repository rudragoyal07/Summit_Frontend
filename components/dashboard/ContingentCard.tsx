"use client";

import { useEffect, useState } from "react";
import { Check, Copy, LogOut, Share2, Users } from "lucide-react";
import {
  createOrRenameContingent,
  getMyContingent,
  joinContingent,
  leaveContingent,
  type ContingentInfo,
} from "@/lib/api";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";

export default function ContingentCard() {
  const [group, setGroup] = useState<ContingentInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [joinCode, setJoinCode] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [editingName, setEditingName] = useState(false);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    const urlCode =
      typeof window !== "undefined"
        ? (new URLSearchParams(window.location.search).get("contingent") || "").trim().toUpperCase()
        : "";
    if (urlCode) setJoinCode(urlCode);

    void getMyContingent().then((res) => {
      if (!active) return;
      if (res.ok && res.data) {
        setGroup(res.data);
        setNameInput(res.data.group_name || "");
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleCopyCode = () => {
    if (!group?.group_code) return;
    void navigator.clipboard?.writeText(group.group_code);
    setCopied(true);
    trackEvent("dashboard_action", { category: "engagement", label: "copy_contingent_code" });
    setTimeout(() => setCopied(false), 1800);
  };

  const handleShareWhatsApp = () => {
    if (!group?.group_code) return;
    trackEvent("dashboard_action", { category: "engagement", label: "share_contingent_whatsapp" });
    const inviteUrl = `https://esummit.in/dashboard?contingent=${encodeURIComponent(group.group_code)}`;
    const msg = encodeURIComponent(
      `Join my E-Summit'27 IIT Roorkee contingent${group.group_name ? ` (${group.group_name})` : ""} so we're grouped together for accommodation & check-in!\n\nContingent Code: ${group.group_code}\nJoin here: ${inviteUrl}`,
    );
    window.open(`https://wa.me/?text=${msg}`, "_blank", "noopener,noreferrer");
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = joinCode.trim().toUpperCase();
    if (!code) return;
    setBusy(true);
    setFeedback(null);
    const res = await joinContingent(code);
    setBusy(false);
    if (res.ok && res.data) {
      setGroup(res.data);
      setNameInput(res.data.group_name || "");
      setJoinCode("");
      setFeedback({ kind: "ok", text: res.data.message || `Joined contingent ${res.data.group_code}.` });
      trackEvent("dashboard_action", { category: "funnel", label: "join_contingent", meta: { code: res.data.group_code } });
    } else {
      setFeedback({ kind: "err", text: res.error || "Could not join contingent." });
    }
  };

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedback(null);
    const res = await createOrRenameContingent(nameInput, "rename");
    setBusy(false);
    if (res.ok && res.data) {
      setGroup(res.data);
      setEditingName(false);
      setFeedback({ kind: "ok", text: "Contingent name saved." });
      trackEvent("dashboard_action", { category: "engagement", label: "rename_contingent" });
    } else {
      setFeedback({ kind: "err", text: res.error || "Could not update name." });
    }
  };

  const handleLeave = async () => {
    setBusy(true);
    setFeedback(null);
    const res = await leaveContingent();
    setBusy(false);
    if (res.ok && res.data) {
      setGroup(res.data);
      setNameInput(res.data.group_name || "");
      setFeedback({ kind: "ok", text: "You left the contingent and received your own code." });
      trackEvent("dashboard_action", { category: "engagement", label: "leave_contingent" });
    } else {
      setFeedback({ kind: "err", text: res.error || "Could not leave contingent." });
    }
  };

  return (
    <section className="rounded-[4px] border border-white/[0.13] bg-[#040a1d]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.1] px-6 py-4">
        <div className="flex items-center gap-2.5">
          <Users className="size-4 text-[#b3c7ff]" />
          <h2 className="font-satoshi text-[18px] font-bold text-white">Contingent / Team</h2>
        </div>
        {group && (
          <span className="font-geist-mono text-[11px] uppercase tracking-[0.14em] text-[#b3c7ff]">
            {group.member_count} {group.member_count === 1 ? "Member" : "Members"} · {group.paid_count} Paid
          </span>
        )}
      </div>

      <div className="p-6">
        <p className="font-rubik text-[13.5px] leading-[1.6] text-white/62">
          Attending with friends or college batchmates? Share your contingent code — or enter your
          teammate&apos;s code — so all website pass holders in your group stay linked together for
          accommodation &amp; campus coordination.
        </p>

        {loading ? (
          <div className="mt-5 h-24 animate-pulse rounded-[3px] border border-white/[0.08] bg-white/[0.02]" />
        ) : group ? (
          <>
            {/* Code & Actions Strip */}
            <div className="mt-5 flex flex-col justify-between gap-4 rounded-[3px] border border-white/[0.12] bg-[#060f2b] p-4 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="font-geist-mono text-[10px] uppercase tracking-[0.16em] text-white/48">
                  Your Contingent Code
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <span className="font-geist-mono text-[22px] font-semibold tracking-[0.16em] text-white">
                    {group.group_code}
                  </span>
                  {group.group_name && !editingName && (
                    <span className="font-satoshi text-[13.5px] text-[#b3c7ff]">
                      · {group.group_name}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[3px] border border-white/20 bg-white/[0.04] px-3 font-satoshi text-[12.5px] font-medium text-white transition-colors hover:border-white/45 hover:bg-white/[0.08]"
                >
                  {copied ? <Check className="size-3.5 text-emerald-300" /> : <Copy className="size-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[3px] bg-white px-3.5 font-satoshi text-[12.5px] font-semibold text-[#040c24] transition-colors hover:bg-[#dfe8ff]"
                >
                  <Share2 className="size-3.5" />
                  Invite via WhatsApp
                </button>
              </div>
            </div>

            {/* Optional Rename Row */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              {editingName ? (
                <form onSubmit={handleSaveName} className="flex w-full flex-wrap items-center gap-2">
                  <input
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="e.g. NIT Kurukshetra Contingent"
                    maxLength={80}
                    className="h-9 min-w-[200px] flex-1 rounded-[3px] border border-white/20 bg-white/[0.03] px-3 font-satoshi text-[13.5px] text-white outline-none focus:border-[#b3c7ff]"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex h-9 items-center rounded-[3px] bg-white px-3.5 font-satoshi text-[12.5px] font-semibold text-[#040c24] disabled:opacity-50"
                  >
                    Save Name
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingName(false)}
                    className="inline-flex h-9 items-center rounded-[3px] border border-white/15 px-3 font-satoshi text-[12.5px] text-white/70 hover:text-white"
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setEditingName(true)}
                    className="font-satoshi text-[12.5px] font-medium text-[#b3c7ff] transition-colors hover:text-white"
                  >
                    {group.group_name ? "Rename contingent" : "+ Name your contingent"}
                  </button>
                  {group.member_count > 1 && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleLeave}
                      className="inline-flex items-center gap-1 font-satoshi text-[12.5px] text-white/55 transition-colors hover:text-rose-300 disabled:opacity-50"
                    >
                      <LogOut className="size-3.5" />
                      Leave contingent
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Join Existing Contingent Form */}
            <form onSubmit={handleJoin} className="mt-5 border-t border-white/[0.1] pt-5">
              <label
                htmlFor="join-contingent-code"
                className="block font-geist-mono text-[10px] uppercase tracking-[0.16em] text-white/50"
              >
                Join a Friend&apos;s Contingent
              </label>
              <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="join-contingent-code"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  placeholder="Enter 6-character code (e.g. A7K9P2)"
                  maxLength={10}
                  className="h-10 flex-1 rounded-[3px] border border-white/18 bg-white/[0.03] px-3.5 font-geist-mono text-[13.5px] tracking-[0.12em] text-white uppercase outline-none placeholder:font-rubik placeholder:tracking-normal placeholder:normal-case placeholder:text-white/35 focus:border-[#b3c7ff]"
                />
                <button
                  type="submit"
                  disabled={busy || !joinCode.trim()}
                  className="inline-flex h-10 shrink-0 items-center justify-center rounded-[3px] border border-white/25 bg-white/[0.06] px-5 font-satoshi text-[13.5px] font-semibold text-white transition-colors hover:border-[#b3c7ff] hover:bg-white/[0.12] disabled:opacity-45"
                >
                  {busy ? "Joining..." : "Join Team"}
                </button>
              </div>
            </form>

            {feedback && (
              <p
                className={cn(
                  "mt-3 font-rubik text-[13px]",
                  feedback.kind === "ok" ? "text-emerald-300" : "text-rose-300",
                )}
              >
                {feedback.text}
              </p>
            )}

            {/* Members Roster */}
            <div className="mt-6 border-t border-white/[0.1] pt-4">
              <p className="font-geist-mono text-[10px] uppercase tracking-[0.16em] text-white/48">
                Contingent Members ({group.member_count})
              </p>
              <ul className="mt-2 divide-y divide-white/[0.08]">
                {group.members.map((m) => (
                  <li key={m.email} className="flex flex-wrap items-center justify-between gap-2 py-3">
                    <div className="min-w-0">
                      <p className="truncate font-satoshi text-[14.5px] font-medium text-white">
                        {m.name}
                        {m.is_self && (
                          <span className="ml-2 font-geist-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
                            (You)
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 truncate font-geist-mono text-[11px] text-white/48">
                        {m.esummit_id || m.email}
                        {m.college ? ` · ${m.college}` : ""}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "font-geist-mono text-[10.5px] uppercase tracking-[0.13em]",
                        m.has_pass ? "text-emerald-300" : "text-white/42",
                      )}
                    >
                      {m.has_pass ? m.pass_plan || "Pass Active" : "No Pass Yet"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <p className="mt-4 font-rubik text-[13.5px] text-white/50">
            Unable to load contingent details right now. Please refresh to try again.
          </p>
        )}
      </div>
    </section>
  );
}
