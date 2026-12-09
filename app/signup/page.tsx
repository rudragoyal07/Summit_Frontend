// Signup route: 3-step form inside one page (no footer, no sparkles; full-bleed night-sky background).
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import SignupContent from "@/components/signup/SignupContent";

export const metadata: Metadata = { title: "Sign up | E-Summit'27" };

export default function SignupPage() {
  return (
    <PageShell showFooter={false} showSparkles={false}>
      <SignupContent />
    </PageShell>
  );
}
