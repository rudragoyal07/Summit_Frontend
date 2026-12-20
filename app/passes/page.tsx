// Passes page route.
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import PassesContent from "@/components/passes/PassesContent";

export const metadata: Metadata = {
  alternates: { canonical: "/passes" },
  title: "Passes",
  description:
    "Compare Standard, Premium and Professional passes for E-Summit'27 at IIT Roorkee, 29–31 January 2027, or apply for a Startup Expo stall.",
};

export default function PassesPage() {
  return (
    <PageShell withHeaderOffset sparklesPage="passes">
      <PassesContent />
    </PageShell>
  );
}
