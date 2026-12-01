export interface SiteLink {
  label: string;
  href: string;
}

export const LEGAL_LINKS: SiteLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];