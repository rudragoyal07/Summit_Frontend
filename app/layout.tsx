// Root layout: fonts, metadata, base colors.
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-Summit'27 | IIT Roorkee",
  description: "E-Summit'27 — Reifying Future Citadels. North India's largest entrepreneurial fest by E-Cell IIT Roorkee, 29th–31st January 2027.",
};

export const viewport: Viewport = {
  themeColor: "#000718",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="bg-[#000718] font-satoshi text-white antialiased">{children}</body>
    </html>
  );
}
