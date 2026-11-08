export interface SiteLink {
  label: string;
  href: string;
}

export const LEGAL_LINKS: SiteLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];

export const OTHER_LINKS: SiteLink[] = [
  { label: "Klickt", href: "https://klickt.go-live.me/" },
  { label: "Certify", href: "https://certify-free-online.vercel.app/" },
];