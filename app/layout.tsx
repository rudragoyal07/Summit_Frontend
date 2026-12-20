// Root layout: fonts, metadata, SEO/OG/Twitter cards, Lenis smooth scrolling, and first-party analytics.
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { fontVariables } from "@/lib/fonts";
import SmoothScroll from "@/components/layout/SmoothScroll";
import AnalyticsTracker from "@/components/layout/AnalyticsTracker";
import "./globals.css";

const SITE_URL = "https://esummit.in";
const OG_IMAGE = "/images/og-esummit27.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "E-Summit'27 | IIT Roorkee — Reifying Future Citadels",
    template: "%s | E-Summit'27 IIT Roorkee",
  },
  description:
    "E-Summit'27 — Reifying Future Citadels. North India's flagship entrepreneurship summit by E-Cell IIT Roorkee, 29th–31st January 2027. Speakers, Competitions, Workshops, Startup Expo, Internship Fair & Networking Lounge.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "E-Summit'27 | IIT Roorkee — Reifying Future Citadels",
    description:
      "Three days of keynotes, ₹15L+ competitions, hands-on workshops, Startup Expo, Internship Fair & Networking Lounge at IIT Roorkee (29–31 Jan 2027).",
    url: SITE_URL,
    siteName: "E-Summit'27 IIT Roorkee",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "E-Summit'27 IIT Roorkee — Reifying Future Citadels (29–31 Jan 2027)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Summit'27 | IIT Roorkee — Reifying Future Citadels",
    description:
      "North India's flagship entrepreneurship summit by E-Cell IIT Roorkee, 29–31 January 2027.",
    images: [OG_IMAGE],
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
        {children}
      </body>
    </html>
  );
}
