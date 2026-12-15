// Redirects /events directly to the inline Competitions showcase on Home.
import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/routes";

export default function EventsRedirectPage() {
  redirect(ROUTES.events);
}
