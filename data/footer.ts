// Footer copy, address, contacts and social links.
export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export const FOOTER_ABOUT =
  "E-Summit'27 IIT Roorkee — Reifying Future Citadels. North India's flagship entrepreneurship summit by E-Cell IIT Roorkee, uniting founders, investors, builders, and future leaders from 29–31 January 2027.";

export const FOOTER_ADDRESS: string[] = [
  "E-Cell Office, SAC Building",
  "IIT Roorkee, Roorkee",
  "Uttarakhand - 247667",
];

export const FOOTER_CONTACTS = {
  email: "esummit@iitr.ac.in",
} as const;

export interface FooterPoc {
  name: string;
  phone: string;
}

export const FOOTER_POCS: FooterPoc[] = [
  { name: "Rudra Goyal", phone: "+91 90457 70133" },
  { name: "Akshay Kumar", phone: "+91 70091 66575" },
  { name: "Jai Rohiwal", phone: "+91 91167 22122" },
  { name: "Suvrat Jain", phone: "+91 88159 99688" },
  { name: "Harshil Kejriwal", phone: "+91 69018 88188" },
  { name: "Om Narayana Mohanty", phone: "+91 97771 60704" },
];

export const FOOTER_SOCIALS: SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/ecelliitr/", icon: "/icons/shared/icon-instagram.svg" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/ecelliitr/", icon: "/icons/shared/icon-linkedin.svg" },
  { label: "Twitter", href: "https://x.com/ecell_iitr", icon: "/icons/shared/icon-twitter.svg" },
  { label: "YouTube", href: "https://www.youtube.com/@ecelliitr", icon: "/icons/shared/icon-youtube.svg" },
  { label: "Facebook", href: "https://www.facebook.com/ecelliitr/", icon: "/icons/shared/icon-facebook.svg" },
];

export const FOOTER_CREDIT = "Crafted by E-Cell IIT Roorkee · Design & Tech";
export const FOOTER_COPYRIGHT = "© 2027 E-Summit IIT Roorkee. All rights reserved.";
