import Link from "next/link";
import FooterLinks from "@/components/FooterLinks";
import Header from "@/components/Header";
import type { LegalDoc } from "@/data/legal/types";

interface LegalPageProps {
  doc: LegalDoc;
}

/*
 * DOCU: Shared layout for the Privacy and Terms pages.
 * @param {LegalDoc} doc - Page text
 */
export default function LegalPage({ doc }: LegalPageProps) {
  return (
    <div className="min-h-dvh bg-[#fafaf9] text-zinc-900 antialiased selection:bg-zinc-900 selection:text-white">
      <Header isHome={false} />

      <main className="mx-auto max-w-[720px] px-4 md:px-8 py-10 md:py-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-[13px] text-zinc-500">
            <li>
              <Link
                href="/"
                className="font-medium underline-offset-4 hover:text-zinc-900 hover:underline"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-zinc-300">
              /
            </li>
            <li aria-current="page" className="font-medium text-zinc-900">
              {doc.title}
            </li>
          </ol>
        </nav>

        <article className="mt-8">
          <h1 className="text-[30px] font-semibold tracking-[-0.02em] leading-tight">
            {doc.title}
          </h1>
          <p className="mono mt-2 text-[12px] text-zinc-400">
            Last updated {doc.updated}
          </p>
          <p className="mt-6 text-[15px] leading-relaxed text-zinc-600">
            {doc.intro}
          </p>

          {doc.sections.map((section) => (
            <section key={section.heading} className="mt-9">
              <h2 className="text-[16px] font-semibold tracking-[-0.01em]">
                {section.heading}
              </h2>
              {section.content.map((block, index) =>
                typeof block === "string" ? (
                  <p
                    key={index}
                    className="mt-2.5 text-[14px] leading-relaxed text-zinc-600"
                  >
                    {block}
                  </p>
                ) : (
                  <ul
                    key={index}
                    className="mt-2.5 list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-zinc-600 marker:text-zinc-300"
                  >
                    {block.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )
              )}
            </section>
          ))}
        </article>

        <FooterLinks className="mt-14 border-t border-zinc-200 pt-6 text-[12px] text-zinc-500" />
      </main>
    </div>
  );
}