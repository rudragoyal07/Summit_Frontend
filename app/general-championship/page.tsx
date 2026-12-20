// General Championship page (/general-championship).
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import GeneralChampionshipContent from "@/components/general-championship/GeneralChampionshipContent";

export const metadata: Metadata = {
  alternates: { canonical: "/general-championship" },
  title: "General Championship | E-Summit'27 IIT Roorkee",
  description:
    "Inter-college contingent championship across E-Summit'27 competitions at IIT Roorkee (29–31 January 2027).",
};

export default function GeneralChampionshipPage() {
  return (
    <PageShell sparklesPage="startup-expo" withHeaderOffset>
      <GeneralChampionshipContent />
    </PageShell>
  );
}
