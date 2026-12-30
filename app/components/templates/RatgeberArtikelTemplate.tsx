import { REGISTRIEREN_URL } from "@/lib/nutzerbereich";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Breadcrumbs } from "@/app/components/ui/Breadcrumbs";
import { JsonLd } from "@/app/components/JsonLd";
import type { RatgeberArticle } from "@/app/content/ratgeberArtikel";
import { EignungscheckTeaser } from "@/app/components/EignungscheckTeaser";
import { abschnitte, buttonMitte, leseMinuten, type Abschnitt } from "@/app/content/ratgeber/lesehilfe";
import { PAARCHECK_URL, paarcheckTeaserDe } from "@/app/content/eignungscheck";
import { werkzeugeFuer } from "@/app/content/werkzeugArtikel";

const BASE_URL = "https://medipact.de";

// Eignungscheck-Band zwischen Artikel und FAQ (26.11.2026). In Trennung und
// Erbe geht es immer um zwei Seiten – dort steht der Paar-Check vorne und der
// kostenlose Kurz-Check als kleiner Link (wie auf /preise). Für allgemeine
// Eskalations-Artikel umgekehrt: Kurz-Check vorne, Paar-Check als Nebenlink.
// Vorher stand der Check auf keiner Seite mit Reichweite (GSC 26.11.2026).
const PAARCHECK_KATEGORIEN = new Set(["Trennung & Scheidung", "Familie & Erbe"]);
const KURZCHECK_SLUGS = new Set(["schwelender-konflikt", "akuter-konflikt-was-tun", "konfliktarten"]);

function CheckBand({ article }: { article: RatgeberArticle }) {
  if (PAARCHECK_KATEGORIEN.has(article.category)) {
    return (
      <EignungscheckTeaser
        inhalt={paarcheckTeaserDe}
        href={PAARCHECK_URL}
        nebenlink={{ label: "Erst allein prüfen? Kostenloser Kurz-Check", href: "/eignungscheck" }}
      />
    );
  }
  if (KURZCHECK_SLUGS.has(article.slug)) {
    return (
      <EignungscheckTeaser
        nebenlink={{ label: "Beide Seiten einbeziehen: Paar-Check", href: PAARCHECK_URL }}
      />
    );
  }
  return null;
}

// Interne Links im Fließtext: `[Ankertext](/pfad)` in paragraph, list und
// callout wird zu <Link>. Nur interne Pfade (beginnen mit "/") — alles
// andere bleibt Text. Ankertext = Suchphrase der Zielseite, nie "mehr
// erfahren".
const INLINE_LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

function renderInline(text: string) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_LINK)) {
    const start = m.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <Link
        key={start}
        href={m[2]}
        className="font-medium text-accent-700 underline decoration-accent-300 underline-offset-4 hover:decoration-accent-600"
      >
        {m[1]}
      </Link>,
    );
    last = start + m[0].length;
  }
  if (parts.length === 0) return text;
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** Ab so vielen Zwischenüberschriften lohnt sich ein Inhaltsverzeichnis. */
const INHALT_AB = 4;

function InhaltListe({ eintraege }: { eintraege: Abschnitt[] }) {
  return (
    <ol className="space-y-2.5 text-sm leading-6">
      {eintraege.map((e) => (
        <li key={e.id}>
          <a
            href={`#${e.id}`}
            className="block text-neutral-600 underline-offset-4 transition hover:text-accent-700 hover:underline"
          >
            {e.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * Inhaltsverzeichnis ohne JavaScript: ab xl klebt es links neben dem Text,
 * darunter steht es zugeklappt über dem Artikel.
 */
function InhaltAmRand({ eintraege }: { eintraege: Abschnitt[] }) {
  return (
    <nav aria-label="Inhalt dieses Artikels" className="hidden xl:block">
      <div className="sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto border-l-2 border-accent-200 pl-5">
        <p className="mb-3 text-sm font-semibold text-neutral-900">In diesem Artikel</p>
        <InhaltListe eintraege={eintraege} />
      </div>
    </nav>
  );
}

function InhaltKlappe({ eintraege }: { eintraege: Abschnitt[] }) {
  return (
    <details className="mb-10 rounded-2xl border border-neutral-200 bg-white xl:hidden">
      <summary className="cursor-pointer px-6 py-4 font-semibold text-neutral-900">
        In diesem Artikel ({eintraege.length} Abschnitte)
      </summary>
      <nav aria-label="Inhalt dieses Artikels" className="px-6 pb-5">
        <InhaltListe eintraege={eintraege} />
      </nav>
    </details>
  );
}

/**
 * Rendert einen Ratgeber-Artikel inkl. Article- + FAQPage-JSON-LD und
 * Breadcrumbs. Server-Component (kein State) — Inhalt kommt aus
 * app/content/ratgeberArtikel.ts.
 */
export function RatgeberArtikelTemplate({ article }: { article: RatgeberArticle }) {
  const url = `${BASE_URL}/ratgeber/${article.slug}`;

  const kapitel = abschnitte(article);
  const idZuBlock = new Map(kapitel.map((k) => [k.index, k.id]));
  const mitte = buttonMitte(article);
  const zeigeInhalt = kapitel.length >= INHALT_AB;
  // Die Werkzeuge haben unten eigene Karten, "Weiterlesen" zeigt den Rest.
  const werkzeuge = werkzeugeFuer(article);
  const werkzeugPfade = new Set(werkzeuge.map((w) => w.href.split(/[?#]/)[0]));
  const weiterlesen = article.related.filter((r) => !werkzeugPfade.has(r.href.split(/[?#]/)[0]));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    inLanguage: "de",
    // `datePublished` nur, wenn das Erscheinungsdatum wirklich bekannt ist —
    // und dann steht es auch sichtbar im Artikel (siehe unten). `dateModified`
    // spiegelt exakt das sichtbare "Aktualisiert am ...".
    ...(article.published && { datePublished: article.published }),
    dateModified: article.updated,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Organization", name: "medipact", url: BASE_URL },
    publisher: {
      "@type": "Organization",
      name: "medipact",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/logo.png`,
        width: 512,
        height: 512,
      },
    },
    about: { "@type": "Thing", name: "Mediation" },
  };

  const faqSchema =
    article.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }
      : null;

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("de-DE", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const updatedLabel = formatDate(article.updated);
  const publishedLabel = article.published ? formatDate(article.published) : null;

  return (
    <>
      <JsonLd data={articleSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      <main className="app-shell pt-[73px]">
        {/* Hero */}
        <section className="relative overflow-hidden section section-base pb-8 lg:pb-10">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-[-8rem] top-[-6rem] h-72 w-72 rounded-full bg-accent-100 blur-3xl opacity-60" />
            <div className="absolute right-[-6rem] top-20 h-80 w-80 rounded-full bg-cyan-100 blur-3xl opacity-50" />
          </div>

          <div className="container relative">
            <div className="max-w-3xl">
              <Breadcrumbs
                items={[
                  { label: "Ratgeber", href: "/ratgeber" },
                  { label: article.title },
                ]}
                variant="light"
              />
              <div className="eyebrow">{article.eyebrow}</div>

              <h1 className="heading-1 mt-8">{article.title}</h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-700">
                {article.intro}
              </p>

              <p className="mt-6 text-sm text-neutral-500">
                {publishedLabel && <>Veröffentlicht am {publishedLabel} · </>}
                Aktualisiert am {updatedLabel} · ca. {leseMinuten(article)} Min. Lesezeit
              </p>
            </div>
          </div>
        </section>

        {/* Artikelinhalt */}
        <section className="section section-base pt-4 lg:pt-6">
          <div className="container xl:grid xl:grid-cols-[13rem_minmax(0,45rem)_13rem] xl:justify-between">
            {zeigeInhalt && <InhaltAmRand eintraege={kapitel} />}
            <article className="mx-auto w-full max-w-[45rem] min-w-0 xl:col-start-2">
              {article.kurz && (
                <section
                  aria-labelledby="kurz-gesagt"
                  className="mb-10 rounded-2xl bg-accent-800 px-6 py-6 text-white sm:px-8 sm:py-7"
                >
                  <h2 id="kurz-gesagt" className="text-sm font-bold text-accent-200">
                    Kurz gesagt
                  </h2>
                  <p className="mt-2 text-lg leading-8">{article.kurz}</p>
                </section>
              )}
              {zeigeInhalt && <InhaltKlappe eintraege={kapitel} />}
              {article.blocks.map((block, i) => {
                if (block.type === "heading") {
                  return (
                    <Fragment key={i}>
                      {mitte?.vor === i && (
                        <div className="mt-10">
                          <Link href={mitte.href} className="btn btn-secondary">
                            {mitte.text}
                          </Link>
                        </div>
                      )}
                      <h2 id={idZuBlock.get(i)} className="heading-2 mt-12 first:mt-0 scroll-mt-24">
                        {block.text}
                      </h2>
                    </Fragment>
                  );
                }
                if (block.type === "paragraph") {
                  return (
                    <p key={i} className="mt-5 leading-8 text-neutral-700">
                      {renderInline(block.text)}
                    </p>
                  );
                }
                if (block.type === "list") {
                  return (
                    <ul key={i} className="mt-5 space-y-2.5 text-neutral-700">
                      {block.items.map((item, j) => (
                        <li key={j} className="flex gap-3 leading-7">
                          <span className="mt-0.5 font-bold text-accent-600">•</span>
                          <span>{renderInline(item)}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === "callout") {
                  return (
                    <div
                      key={i}
                      className="mt-6 rounded-2xl border border-accent-200 bg-accent-50/60 px-6 py-5 text-neutral-700 leading-7"
                    >
                      {renderInline(block.text)}
                    </div>
                  );
                }
                if (block.type === "table") {
                  return (
                    <div
                      key={i}
                      className="mt-8 overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm"
                    >
                      <table className="w-full min-w-[560px] text-left text-sm">
                        <caption className="sr-only">{block.caption}</caption>
                        <thead>
                          <tr className="border-b border-neutral-200 bg-neutral-50 text-neutral-900">
                            {block.headers.map((h) => (
                              <th key={h} scope="col" className="px-5 py-4 font-semibold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row, r) => (
                            <tr
                              key={r}
                              className="border-b border-neutral-100 last:border-0"
                            >
                              {row.map((cell, c) =>
                                c === 0 ? (
                                  <th
                                    key={c}
                                    scope="row"
                                    className="px-5 py-4 font-semibold text-neutral-900"
                                  >
                                    {cell}
                                  </th>
                                ) : (
                                  <td key={c} className="px-5 py-4 leading-6 text-neutral-600">
                                    {cell}
                                  </td>
                                ),
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                // cta
                return (
                  <div key={i} className="mt-8">
                    <Link href={block.href} className="btn btn-primary">
                      {block.text}
                    </Link>
                  </div>
                );
              })}
            </article>
          </div>
        </section>

        <CheckBand article={article} />

        {/* FAQ */}
        {article.faq.length > 0 && (
          <section className="section section-muted">
            <div className="container max-w-3xl">
              <div className="mb-10 text-center">
                <div className="eyebrow mb-4 justify-center">Häufige Fragen</div>
                <h2 className="heading-2">Kurz beantwortet</h2>
              </div>
              <div className="space-y-4">
                {article.faq.map((item) => (
                  <div key={item.question} className="app-surface p-6 sm:p-8">
                    <h3 className="font-semibold text-neutral-900">{item.question}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Weiterlesen */}
        {weiterlesen.length > 0 && (
          <section className="section section-base border-t border-neutral-100">
            <div className="container max-w-3xl">
              <div className="mb-8 text-center">
                <h2 className="heading-2">Weiterlesen</h2>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                {weiterlesen.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-full border border-neutral-200 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:border-accent-300 hover:text-accent-700"
                  >
                    {item.label} →
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Kostenlose Werkzeuge (app/content/werkzeugArtikel.ts) */}
        <section className="section section-muted border-t border-neutral-200">
          <div className="container max-w-5xl">
            <h2 className="heading-2 text-center">Kostenlose Werkzeuge für Ihren Konflikt</h2>
            <ul className={`mt-10 grid gap-4 sm:grid-cols-2 ${werkzeuge.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {werkzeuge.map((w) => (
                <li key={w.href}>
                  <Link
                    href={w.href}
                    className="block h-full rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-accent-300"
                  >
                    <span className="font-semibold text-accent-700">{w.titel} →</span>
                    <span className="mt-2 block text-sm leading-6 text-neutral-600">{w.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* WORUM ES HIER GEHT + CTA
            Steht bewusst am Ende JEDES Ratgeber-Artikels und ist deshalb
            absichtlich identisch (Boilerplate wie ein Footer, kein Duplicate
            Content im problematischen Sinn). Grund: Die Artikel erklaeren
            Mediation, und wer sie liest, nimmt an, medipact sei ein
            Mediationstermin — im Raum oder per Zoom. Genau das ist es nicht.
            Der Text muss fuer ALLE Konfliktarten stimmen, deshalb steht hier
            "einzelne Videositzungen" und keine feste Zahl: die zwei Sitzungen
            gibt es nur im Hybrid-Paket und nur bei Trennung und Scheidung,
            im Einstiegstarif ist die Videositzung zubuchbar. Wer das aendert,
            gleicht es mit backend/app/pricing.py und /preise ab. */}
        <section className="section section-strong">
          <div className="container max-w-3xl text-center">
            <div className="eyebrow mb-4 justify-center text-accent-300">
              Worum es hier geht
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl leading-tight">
              Kein Termin im Raum. Und kein Zoom-Call.
            </h2>

            <div className="mx-auto mt-6 max-w-2xl space-y-5 text-left text-lg leading-8 text-neutral-300">
              <p>
                medipact ist ein geführtes Verfahren. Beide Seiten gehen
                getrennt voneinander durch dieselben Schritte – Fragen,
                Auswahlmöglichkeiten, Prioritäten. Sie müssen sich nicht
                gegenübersitzen, nichts vorbereiten und nichts formulieren:
                Wer mitten im Streit steckt, schreibt keine guten Texte.
              </p>
              <p>
                Ein Mediator kommt dort dazu, wo es einen
                Menschen braucht – in einzelnen Videositzungen, an den
                strittigen Punkten. Nicht in sechs Terminen, in denen erst
                einmal sortiert wird.
              </p>
              <p className="font-semibold text-white">
                Die Struktur ersetzt nicht den Mediator. Sie ersetzt die
                Stunden, in denen er zugehört hat, statt zu vermitteln.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href={REGISTRIEREN_URL} className="btn btn-primary">
                Verfahren starten
              </Link>
              <Link
                href="/methode"
                className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                So läuft das Verfahren
              </Link>
            </div>

            {/* 15.10.2026: Wer noch nicht bereit fuer ein Verfahren ist, bekommt
                die kostenlose Vorstufe angeboten (Funnel Logbuch -> Mediation). */}
            <p className="mt-6 text-sm text-neutral-400">
              Noch nicht so weit?{" "}
              <Link
                href="/konflikt-logbuch"
                className="font-semibold text-accent-300 underline-offset-4 hover:text-white hover:underline"
              >
                Erst mal festhalten, was passiert ist – kostenlos im Konflikt-Logbuch →
              </Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
