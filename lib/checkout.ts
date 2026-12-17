// Pass checkout gate: a delegate must be signed in (session re-validated against /user/profile) before any pass payment starts.
import { buildSmartPayUrl, EXPO_PASS, PASSES, type PassId } from "@/data/passes";
import { type AuthSession, fetchProfile, getStoredSession } from "@/lib/api";
import { ROUTES } from "@/lib/routes";

export interface CheckoutPass {
  id: PassId;
  name: string;
  price: string;
  smartPayUrl?: string;
}

/** Resolve a `?pass=` value to a known pass; anything else is ignored. */
export function getCheckoutPass(id: string | null | undefined): CheckoutPass | null {
  if (!id) return null;
  if (id === EXPO_PASS.id) {
    return { id: EXPO_PASS.id, name: "Startup Expo Pass", price: EXPO_PASS.price, smartPayUrl: EXPO_PASS.smartPayUrl };
  }
  const pass = PASSES.find((p) => p.id === id);
  return pass ? { id: pass.id, name: `${pass.name} Pass`, price: pass.price, smartPayUrl: pass.smartPayUrl } : null;
}

/** Login page that resumes checkout for the chosen pass once the delegate signs in. */
export function passLoginHref(id: PassId): string {
  return `${ROUTES.login}?pass=${id}`;
}

/** Whether the delegate already holds a paid E-Summit'27 pass. */
export function hasPaidPass(session: AuthSession | null | undefined): boolean {
  return session?.user.paymentStatus?.toLowerCase() === "success";
}

/** SmartPay URL for the pass, prefilled with the delegate's registered details; null if it can't be built. */
export function passPaymentUrl(pass: CheckoutPass, session: AuthSession): string | null {
  if (!pass.smartPayUrl || !session.user.email) return null;
  return buildSmartPayUrl(pass.smartPayUrl, session.user);
}

/**
 * Returns the signed-in delegate, or null when they must log in first.
 * The stored session is checked with the backend so an expired or revoked login cannot start a payment;
 * if the backend is unreachable (network/5xx) the stored login is trusted rather than blocking checkout.
 */
export async function requireDelegateSession(): Promise<AuthSession | null> {
  const stored = getStoredSession();
  if (!stored?.token) return null;

  const res = await fetchProfile(stored.token);
  if (res.ok && res.data) {
    return res.data.user.email ? res.data : null;
  }
  if (res.status && res.status >= 400 && res.status < 500) return null;
  return stored.user.email ? stored : null;
}
