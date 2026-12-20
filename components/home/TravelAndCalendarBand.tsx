"use client";
// Editorial "Save the Dates" (.ics / Google Calendar) + "Reaching IIT Roorkee" travel ledger.
import { CalendarPlus, Download, MapPin, Plane, Train, Bus } from "lucide-react";
import { downloadSummitIcs, SUMMIT_GOOGLE_CALENDAR_URL } from "@/lib/calendar";
import { trackEvent } from "@/lib/analytics";

const ROUTES_TO_CAMPUS = [
  {
    icon: Train,
    mode: "By Train",
    hub: "Roorkee Railway Station (RK)",
    distance: "4 km · ~10 min",
    detail: "Direct trains from New Delhi, Chandigarh, Lucknow, Dehradun & Mumbai. Autos & e-rickshaws run round-the-clock to IIT Roorkee Main Gate / Century Gate.",
  },
  {
    icon: Plane,
    mode: "By Air",
    hub: "Jolly Grant Airport, Dehradun (DED)",
    distance: "68 km · ~1.5 hrs",
    detail: "Pre-paid taxis and app cabs connect Dehradun Airport straight to IIT Roorkee campus via NH-334.",
  },
  {
    icon: Bus,
    mode: "By Road",
    hub: "Delhi NCR / ISBT Kashmiri Gate",
    distance: "180 km · ~3.5–4 hrs",
    detail: "Frequent AC Volvo & UPSRTC buses to Roorkee Bus Stand (2 km from IIT Roorkee). Smooth highway drive via Delhi–Meerut Expressway & NH-334.",
  },
];

export default function TravelAndCalendarBand() {
  return (
    <section
      id="reaching-iitr"
      aria-labelledby="travel-heading"
      className="relative w-full border-t border-white/[0.08] py-[72px] lg:py-[104px]"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-[40px] px-[20px] sm:px-[40px] lg:grid-cols-12 lg:gap-[56px] lg:px-[80px]">
        {/* Left: Add E-Summit'27 to Calendar */}
        <div className="flex flex-col justify-between rounded-[4px] border border-white/[0.13] bg-[#040a1d] p-6 sm:p-8 lg:col-span-5">
          <div>
            <p className="font-geist-mono text-[11px] uppercase tracking-[0.2em] text-[#b3c7ff]">
              Plan Your Visit
            </p>
            <h2
              id="travel-heading"
              className="mt-3 font-satoshi text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[36px]"
            >
              29–31 January 2027
            </h2>
            <p className="mt-3 font-rubik text-[14.5px] leading-[1.65] text-white/65">
              Three days of keynotes, competitions, hands-on workshops, Startup Expo, and pro-nights
              on campus at IIT Roorkee. Block your calendar now so you don&apos;t miss check-in or
              prelims deadlines.
            </p>

            <div className="mt-6 flex items-start gap-2.5 border-t border-white/[0.1] pt-5 text-[13.5px] text-white/75">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#b3c7ff]" />
              <span className="font-rubik leading-[1.5]">
                Indian Institute of Technology Roorkee, Haridwar Highway, Roorkee, Uttarakhand 247667
              </span>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
            <a
              href={SUMMIT_GOOGLE_CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("cta_click", { category: "engagement", label: "add_google_calendar" })}
              className="inline-flex h-[42px] flex-1 items-center justify-center gap-2 rounded-[3px] bg-white px-4 font-satoshi text-[13.5px] font-semibold text-[#040c24] transition-colors hover:bg-[#dfe8ff]"
            >
              <CalendarPlus className="size-4" />
              Google Calendar
            </a>
            <button
              type="button"
              onClick={() => {
                trackEvent("cta_click", { category: "engagement", label: "download_ics_calendar" });
                downloadSummitIcs();
              }}
              className="inline-flex h-[42px] flex-1 items-center justify-center gap-2 rounded-[3px] border border-white/[0.2] bg-transparent px-4 font-satoshi text-[13.5px] font-medium text-white transition-colors hover:border-[#b3c7ff]/60 hover:bg-white/[0.04]"
            >
              <Download className="size-4 text-[#b3c7ff]" />
              Download .ics
            </button>
          </div>
        </div>

        {/* Right: Reaching IIT Roorkee ledger */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="font-geist-mono text-[11px] uppercase tracking-[0.2em] text-[#b3c7ff]">
              Travel &amp; Campus Arrival
            </p>
            <h3 className="mt-2 font-satoshi text-[26px] font-bold tracking-[-0.015em] text-white sm:text-[32px]">
              Reaching IIT Roorkee
            </h3>

            <div className="mt-6 divide-y divide-white/[0.1] border-y border-white/[0.1]">
              {ROUTES_TO_CAMPUS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.mode} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                    <div className="flex items-center gap-2.5 sm:col-span-4">
                      <Icon className="size-4 shrink-0 text-[#b3c7ff]" />
                      <div>
                        <p className="font-satoshi text-[15px] font-semibold text-white">{item.mode}</p>
                        <p className="font-geist-mono text-[11px] text-[#b3c7ff]/85">{item.distance}</p>
                      </div>
                    </div>
                    <div className="sm:col-span-8">
                      <p className="font-satoshi text-[15px] font-medium text-white">{item.hub}</p>
                      <p className="mt-1 font-rubik text-[13.5px] leading-[1.55] text-white/60">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-5 font-rubik text-[13px] leading-[1.6] text-white/55">
            <strong className="font-medium text-white/85">Check-in checklist:</strong> Bring a valid
            College or Government Photo ID, your E-Summit&apos;27 QR Pass, and your signed NOC
            (downloadable from your Dashboard) for fast gate &amp; hostel verification.
          </p>
        </div>
      </div>
    </section>
  );
}
