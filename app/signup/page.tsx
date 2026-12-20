// Signup route: 3-step form inside one page (no footer, no sparkles; full-bleed night-sky background).
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import SignupContent from "@/components/signup/SignupContent";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your E-Summit'27 IIT Roorkee delegate account to book passes, form a contingent, and access your QR pass & NOC.",
  alternates: { canonical: "/signup" },
};

export default function SignupPage() {
  return (
    <PageShell showFooter={false} showSparkles={false}>
      <SignupContent />
    </PageShell>
  );
}
