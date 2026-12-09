// Footer copy, address, contacts and social links (Figma "Wrapper" 410:2362).
export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export const FOOTER_ABOUT =
  "E-Summit IIT Roorkee is North India's largest entrepreneurial fest, organized by the Entrepreneurship Cell to inspire and empower future leaders.";

export const FOOTER_ADDRESS: string[] = ["E-Cell Office, SAC Building", "IIT Roorkee", "Roorkee, Uttarakhand - 247667"];

export const FOOTER_CONTACTS = {
  email: "esummit@iitr.ac.in",
  phone: "+91 7222996098",
} as const;

// TODO(content): Figma has no profile URLs — replace "#" with the real E-Cell IITR profile links.
export const FOOTER_SOCIALS: SocialLink[] = [
  { label: "Facebook", href: "#", icon: "/icons/shared/icon-facebook.svg" },
  { label: "Twitter", href: "#", icon: "/icons/shared/icon-twitter.svg" },
  { label: "Instagram", href: "#", icon: "/icons/shared/icon-instagram.svg" },
  { label: "LinkedIn", href: "#", icon: "/icons/shared/icon-linkedin.svg" },
  { label: "YouTube", href: "#", icon: "/icons/shared/icon-youtube.svg" },
];

export const FOOTER_CREDIT = "Made with ❤️ by Design & Tech Team";
export const FOOTER_COPYRIGHT = "© 2027 E-Summit IIT Roorkee. All rights reserved.";
