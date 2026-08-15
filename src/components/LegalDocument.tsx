import type { ReactNode } from "react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  note?: string;
};

type LegalDocumentProps = {
  title: string;
  description: string;
  updated: string;
  eyebrow: string;
  path: string;
  intro: string;
  sections: LegalSection[];
  closing?: ReactNode;
};

export default function LegalDocument({
  title,
  description,
  updated,
  eyebrow,
  path,
  intro,
  sections,
  closing,
}: Readonly<LegalDocumentProps>) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: title, url: `${siteConfig.url}${path}` },
        ]}
      />

      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <article className="relative overflow-hidden section-y bg-surface">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 50% 35% at 100% 0%, rgba(0,102,214,0.08), transparent 55%), radial-gradient(ellipse 40% 30% at 0% 100%, rgba(24,215,232,0.06), transparent 50%)",
          }}
        />

        <div className="container-page relative max-w-3xl">
          <p className="text-sm text-muted-fg">
            Last updated: <time dateTime={updated}>{updated}</time>
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-fg">{intro}</p>

          <nav
            aria-label="On this page"
            className="mt-10 border border-line bg-page p-5 sm:p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-fg">
              On this page
            </p>
            <ol className="mt-4 space-y-2">
              {sections.map((section, i) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-sm text-foreground transition hover:text-signal-600"
                  >
                    <span className="mr-2 font-display text-xs font-bold text-signal-600 dark:text-signal-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-14 space-y-12">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  {section.title}
                </h2>
                <div
                  className="mt-3 h-px w-16 bg-gradient-to-r from-[#0066D6] to-[#18D7E8]"
                  aria-hidden="true"
                />
                {section.paragraphs?.map((p) => (
                  <p
                    key={p.slice(0, 48)}
                    className="mt-4 text-base leading-relaxed text-muted-fg"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((item) => (
                      <li
                        key={item.slice(0, 48)}
                        className="flex gap-3 text-sm leading-relaxed text-muted-fg sm:text-base"
                      >
                        <span
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gradient-to-r from-[#0066D6] to-[#18D7E8]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.note && (
                  <p className="mt-4 border-l-2 border-signal-500/40 pl-4 text-sm italic leading-relaxed text-muted-fg">
                    {section.note}
                  </p>
                )}
              </section>
            ))}
          </div>

          {closing && <div className="mt-14 border-t border-line pt-10">{closing}</div>}

          <p className="mt-12 text-sm text-muted-fg">
            Questions about this page?{" "}
            <Link
              href="/contact"
              className="font-semibold text-signal-600 underline decoration-signal-500/30 underline-offset-4 hover:text-signal-500"
            >
              Start a conversation
            </Link>
            .
          </p>
        </div>
      </article>
    </>
  );
}
