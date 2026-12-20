// Startup Expo & Internship Fair page route.
import type { Metadata } from "next";
import scroll from "@/components/ui/ScrollScenes.module.css";
import PageShell from "@/components/layout/PageShell";
import StartupExpoContent from "@/components/startup-expo/StartupExpoContent";

export const metadata: Metadata = {
  alternates: { canonical: "/startup-expo" },
  title: "Startup Expo & Internship Fair",
  description:
    "See the startups and investors from the 2026 Expo and explore product demos, investor pitches and the Internship & Job Fair at E-Summit'27, IIT Roorkee.",
};

export default function StartupExpoPage() {
  return (
    <PageShell withHeaderOffset sparklesPage="startup-expo" footerClassName={scroll.finale}>
      <StartupExpoContent />
    </PageShell>
  );
}
