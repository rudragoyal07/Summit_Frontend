// Startup Expo & Internship Fair page route.
import type { Metadata } from "next";
import scroll from "@/components/ui/ScrollScenes.module.css";
import PageShell from "@/components/layout/PageShell";
import StartupExpoContent from "@/components/startup-expo/StartupExpoContent";

export const metadata: Metadata = {
  title: "Startup Expo & Internship Fair",
  description:
    "120+ exhibiting startups across 4 innovation zones, 50+ investors, and IIT Roorkee's Internship & Talent Fair at E-Summit'27.",
};

export default function StartupExpoPage() {
  return (
    <PageShell withHeaderOffset sparklesPage="startup-expo" footerClassName={scroll.finale}>
      <StartupExpoContent />
    </PageShell>
  );
}
