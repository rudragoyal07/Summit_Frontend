// Root layout: fonts, metadata, and Lenis smooth scrolling.
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { fontVariables } from "@/lib/fonts";
import CursorRipples from "@/components/layout/CursorRipples";
import SmoothScroll from "@/components/layout/SmoothScroll";
import AnalyticsTracker from "@/components/layout/AnalyticsTracker";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "E-Summit'27 | IIT Roorkee — Reifying Future Citadels",
    template: "%s | E-Summit'27 IIT Roorkee",
  },
  description:
    "E-Summit'27 — Reifying Future Citadels. North India's flagship entrepreneurship summit by E-Cell IIT Roorkee, 29th–31st January 2027. Speakers, Competitions, Workshops, Startup Expo, Internship Fair & Networking Lounge.",
  openGraph: {
    title: "E-Summit'27 | IIT Roorkee — Reifying Future Citadels",
    description:
      "Three days of keynotes, ₹15L+ competitions, hands-on workshops, Startup Expo, Internship Fair & Networking Lounge at IIT Roorkee (29–31 Jan 2027).",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000718",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="bg-[#000718] font-satoshi text-white antialiased">
        <SmoothScroll />
        <AnalyticsTracker />
        <CursorRipples />
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
