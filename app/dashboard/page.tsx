// Attendee Portal route (/dashboard).
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import DashboardContent from "@/components/dashboard/DashboardContent";

export const metadata: Metadata = {
  alternates: { canonical: "/dashboard" },
  title: "Dashboard & E-Pass",
  description: "Access your digital E-Summit'27 QR Pass and view your competition and workshop registrations.",
};

export default function DashboardPage() {
  return (
    <PageShell withHeaderOffset sparklesPage="passes">
      <DashboardContent />
    </PageShell>
  );
}
