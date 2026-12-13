// Passes page route.
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import PassesContent from "@/components/passes/PassesContent";

export const metadata: Metadata = {
  title: "Passes & Accommodation",
  description:
    "E-Summit'27 IIT Roorkee Passes (29–31 Jan 2027) — Standard, Professional, Premium & Startup Expo Exhibitor passes with on-campus accommodation support.",
};

export default function PassesPage() {
  return (
    <PageShell withHeaderOffset sparklesPage="passes">
      <PassesContent />
    </PageShell>
  );
}
