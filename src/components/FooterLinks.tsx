import Link from "next/link";
import { LEGAL_LINKS } from "@/data/links";

interface FooterLinksProps {
  className?: string;
}

const LINK_CLASS =
  "underline underline-offset-4 decoration-zinc-300 hover:text-zinc-900 hover:decoration-zinc-700";

/*
 * DOCU: Footer links. Legal pages open in the same tab.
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
    </nav>
    <p className="mt-3 text-center text-zinc-400">© 2026 JCS</p>
    </div>
  );
}