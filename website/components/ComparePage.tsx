import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { localeAlternates, SITE_URL, APP_STORE_URL, PLAY_STORE_URL } from "@/lib/site";
import { renderParagraphs } from "@/lib/markdown-lite";
import {
  COMPARE_AS_OF,
  COMPARE_SLUGS,
  COMPARE_SOURCES,
  COMPARE_TABLES,
  getCompare,
  type CompareSlug,
} from "@/lib/compare";

export async function compareMetadata(
  params: Promise<{ locale: string }>,
  slug: CompareSlug
): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const page = getCompare(locale).pages[slug];
  const url = `${SITE_URL}/${locale}/${slug}`;
  return {
    title: `${page.metaTitle} · Holo Fridge`,
    description: page.description,
    alternates: localeAlternates(locale, `/${slug}`),
    openGraph: {
      type: "article",
      url,
      title: page.metaTitle,
      description: page.description,
      modifiedTime: COMPARE_AS_OF,
    },
    twitter: { card: "summary_large_image", title: page.metaTitle, description: page.description },
  };
}

function formatDate(iso: string, locale: Locale): string {
  return new Date(iso).toLocaleDateString(locale === "pt" ? "pt-BR" : locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** FAQPage + SoftwareApplication (no ratings, ever) + BreadcrumbList. */
function CompareStructuredData({ locale, slug }: { locale: Locale; slug: CompareSlug }) {
  const { vocab, pages } = getCompare(locale);
  const page = pages[slug];
  const url = `${SITE_URL}/${locale}/${slug}`;
  const graph = [
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      url,
      inLanguage: locale,
      mainEntity: page.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": ["SoftwareApplication", "MobileApplication"],
      "@id": `${url}#app`,
      name: "Holo Fridge",
      alternateName: ["Holo", "HoloFridge"],
      url: SITE_URL,
      applicationCategory: "LifestyleApplication",
      operatingSystem: "iOS, Android",
      downloadUrl: [APP_STORE_URL, PLAY_STORE_URL],
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: [
        { "@type": "Offer", name: "Free", price: "0", priceCurrency: "EUR" },
        { "@type": "Offer", name: "Standard", price: "2.49", priceCurrency: "EUR", description: "Monthly subscription, eurozone price" },
        { "@type": "Offer", name: "Premium", price: "4.99", priceCurrency: "EUR", description: "Monthly subscription, eurozone price" },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: vocab.home, item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: page.title, item: url },
      ],
    },
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}

export async function ComparePage({
  params,
  slug,
}: {
  params: Promise<{ locale: string }>;
  slug: CompareSlug;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const { vocab, pages } = getCompare(locale);
  const page = pages[slug];
  const table = COMPARE_TABLES[slug];
  const sources = COMPARE_SOURCES.filter((s) => (table.sources as readonly number[]).includes(s.id));
  const others = COMPARE_SLUGS.filter((s) => s !== slug);

  return (
    <>
      <Navbar locale={locale} />
      <CompareStructuredData locale={locale} slug={slug} />

      <main className="relative pb-24 pt-28 sm:pt-32">
        <article className="mx-auto max-w-[820px] px-4 sm:px-8">
          <Reveal y={14}>
            <p className="text-sm text-bodyGray dark:text-white/60">
              {vocab.kicker} · {vocab.updated} {formatDate(COMPARE_AS_OF, locale)}
            </p>
          </Reveal>

          <Reveal delay={0.05} y={18}>
            <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tightish text-charcoal dark:text-white sm:text-4xl lg:text-[2.75rem]">
              {page.title}
            </h1>
          </Reveal>

          <Reveal delay={0.1} y={16}>
            <div className="mt-8 max-w-[680px] space-y-5 text-lg leading-relaxed text-charcoal/90 dark:text-white/85">
              {renderParagraphs(page.intro)}
              <p className="text-base text-bodyGray dark:text-white/60">{vocab.disclosure}</p>
            </div>
          </Reveal>

          {/* Comparison table */}
          <Reveal delay={0.14} y={14}>
            <figure className="mt-12">
              <div className="overflow-x-auto rounded-2xl border border-divider/60 bg-white/50 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
                <table className="w-full min-w-[560px] border-collapse text-left text-[15px] leading-snug">
                  <caption className="sr-only">{page.tableCaption}</caption>
                  <thead>
                    <tr>
                      <th scope="col" className="w-[22%] px-5 py-4 text-xs font-medium uppercase tracking-[0.18em] text-bodyGray dark:text-white/50">
                        <span className="sr-only">{page.tableCaption}</span>
                      </th>
                      {table.columns.map((c) => (
                        <th
                          key={c.name}
                          scope="col"
                          className={
                            "px-5 py-4 text-sm font-semibold " +
                            (c.holo
                              ? "bg-[#3FC9BA]/[0.08] text-deepTurquoise dark:text-glowTurquoise"
                              : "text-charcoal dark:text-white")
                          }
                        >
                          {c.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map(([row, cells]) => (
                      <tr key={row} className="border-t border-divider/50 dark:border-white/10">
                        <th scope="row" className="px-5 py-4 align-top text-sm font-medium text-bodyGray dark:text-white/60">
                          {vocab.rows[row]}
                        </th>
                        {cells.map((cell, i) => (
                          <td
                            key={i}
                            className={
                              "px-5 py-4 align-top " +
                              (table.columns[i]?.holo ? "bg-[#3FC9BA]/[0.08] " : "") +
                              (cell === "na"
                                ? "text-bodyGray/70 dark:text-white/40"
                                : "text-charcoal/90 dark:text-white/85")
                            }
                          >
                            {vocab.v[cell]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <figcaption className="mt-4 space-y-1 text-sm leading-relaxed text-bodyGray dark:text-white/55">
                <p>{vocab.asOf}</p>
                <p>{vocab.pricesNote}</p>
              </figcaption>
            </figure>
          </Reveal>

          {/* Closing */}
          <Reveal delay={0.18} y={14}>
            <div className="mt-14 rounded-2xl border border-divider/60 bg-white/40 p-6 dark:border-white/10 dark:bg-white/5 sm:p-8">
              <p className="text-base leading-relaxed text-charcoal/85 dark:text-white/80">{page.closing}</p>
              <Link
                href={`/${locale}#download`}
                className="mt-4 inline-block font-medium text-deepTurquoise hover:underline dark:text-glowTurquoise"
              >
                {vocab.cta} →
              </Link>
            </div>
          </Reveal>

          {/* FAQ */}
          <Reveal delay={0.2} y={14}>
            <section className="mt-14 max-w-[680px]">
              <h2 className="text-xl font-semibold text-charcoal dark:text-white sm:text-2xl">{vocab.questions}</h2>
              <div className="mt-6 space-y-6">
                {page.faq.map((f) => (
                  <div key={f.q}>
                    <h3 className="text-base font-semibold text-charcoal dark:text-white">{f.q}</h3>
                    <p className="mt-2 text-base leading-relaxed text-charcoal/85 dark:text-white/80">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* Sources */}
          <Reveal delay={0.22} y={14}>
            <section className="mt-14">
              <h2 className="text-xl font-semibold text-charcoal dark:text-white sm:text-2xl">{vocab.sources}</h2>
              <ol className="mt-6 list-inside list-decimal space-y-2 text-sm text-bodyGray dark:text-white/70">
                {sources.map((s) => (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noopener" className="text-deepTurquoise hover:underline dark:text-glowTurquoise">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          {/* More comparisons */}
          <Reveal delay={0.24} y={14}>
            <nav className="mt-14 border-t border-divider/50 pt-8 dark:border-white/10" aria-label={vocab.more}>
              <p className="text-sm text-bodyGray dark:text-white/60">{vocab.more}</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {others.map((s) => (
                  <li key={s}>
                    <Link href={`/${locale}/${s}`} className="font-medium text-charcoal hover:text-deepTurquoise dark:text-white dark:hover:text-glowTurquoise">
                      {pages[s].short}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>
        </article>
      </main>

      <Footer locale={locale} />
    </>
  );
}
