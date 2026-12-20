// Dedicated Login route (/login).
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import LoginContent from "@/components/auth/LoginContent";

export const metadata: Metadata = {
  alternates: { canonical: "/login" },
  title: "Login",
  description: "Sign in to your E-Summit'27 IIT Roorkee Dashboard to access your digital QR Pass and registrations.",
};

export default function LoginPage() {
  return (
    <PageShell showFooter={false} showSparkles={false}>
      <LoginContent />
    </PageShell>
  );
}
