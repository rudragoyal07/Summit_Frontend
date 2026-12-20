// Sponsors & Partners page route.
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import SponsorsContent from "@/components/sponsors/SponsorsContent";
import { getPreviousPartnerLogos } from "@/lib/previousPartners";

export const metadata: Metadata = {
  alternates: { canonical: "/sponsors" },
  title: "Sponsors & Partners",
  description:
    "Title Partners, Track Sponsors, Venture & Ecosystem Allies powering E-Summit'27 IIT Roorkee.",
};

export default function SponsorsPage() {
  return (
    <PageShell withHeaderOffset sparklesPage="sponsors">
      <SponsorsContent partnerLogos={getPreviousPartnerLogos()} />
    </PageShell>
  );
}
