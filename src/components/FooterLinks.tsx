import Link from "next/link";
import { LEGAL_LINKS, OTHER_LINKS } from "@/data/links";

interface FooterLinksProps {
  className?: string;
}

const LINK_CLASS =
  "underline underline-offset-4 decoration-zinc-300 hover:text-zinc-900 hover:decoration-zinc-700";

/*
 * DOCU: Footer links. Legal pages open in the same tab, other sites in a new tab.
 * @param {string} className - Extra classes for spacing, border, text size
 */
export default function FooterLinks({ className = "" }: FooterLinksProps) {
  return (
    <div className={className}>
    <nav
      aria-label="Footer"
      className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
    >
      {LEGAL_LINKS.map((link) => (
        <Link key={link.href} href={link.href} className={LINK_CLASS}>
          {link.label}
        </Link>
      ))}
      <span className="text-zinc-400">Other useful links:</span>
      {OTHER_LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 ${LINK_CLASS}`}
        >
          {link.label}
          <svg
            width="9"
            height="9"
            viewBox="0 0 10 10"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 1.5H8.5V7M8.5 1.5L1.5 8.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ))}
    </nav>
    <p className="mt-3 text-center text-zinc-400">© 2026 JCS</p>
    </div>
  );
}