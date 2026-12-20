// E-Summit'27 calendar export helpers (.ics download + Google Calendar link).

export const SUMMIT_GOOGLE_CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" + encodeURIComponent("E-Summit'27 — IIT Roorkee") +
  "&dates=20270129T033000Z/20270131T153000Z" +
  "&details=" + encodeURIComponent(
    "E-Summit'27 — Reifying Future Citadels, by E-Cell IIT Roorkee. Keynotes, Competitions, Workshops, Startup Expo, Internship Fair & Networking Lounge. https://esummit.in"
  ) +
  "&location=" + encodeURIComponent("IIT Roorkee, Roorkee, Uttarakhand 247667, India");

export function buildSummitIcs(): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//E-Cell IIT Roorkee//E-Summit 27//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:esummit27-iitr@esummit.in",
    "DTSTAMP:20261220T000000Z",
    "DTSTART:20270129T033000Z",
    "DTEND:20270131T153000Z",
    "SUMMARY:E-Summit'27 — IIT Roorkee",
    "DESCRIPTION:Reifying Future Citadels. North India's flagship entrepreneurship summit by E-Cell IIT Roorkee. Passes, schedule & dashboard: https://esummit.in",
    "LOCATION:IIT Roorkee, Roorkee, Uttarakhand 247667, India",
    "URL:https://esummit.in",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadSummitIcs(): void {
  if (typeof window === "undefined") return;
  const blob = new Blob([buildSummitIcs()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ESummit27-IIT-Roorkee.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
