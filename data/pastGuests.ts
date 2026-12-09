// Home "Our Recent Past Guests" marquee cards (Figma 410:2262): all cards share one size; they enlarge only on hover.

export interface PastGuest {
  name: string;
  /** Rendered uppercase; `company` is bold. */
  title: string;
  company: string;
  photo: string;
  size: "small" | "large";
}

const guest = (size: PastGuest["size"]): PastGuest => ({
  name: "Aman Gupta",
  title: "co-founder",
  company: "Boat",
  photo: "/images/home/past-guest-aman-gupta.webp",
  size,
});

export const PAST_GUESTS: PastGuest[] = [
  guest("small"),
  guest("small"),
  guest("small"),
  guest("small"),
  guest("small"),
  guest("small"),
  guest("small"),
];
