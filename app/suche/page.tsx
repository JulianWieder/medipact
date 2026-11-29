import type { Metadata } from "next";
import NextLink from "next/link";
import { Breadcrumbs } from "@/app/components/ui/Breadcrumbs";
import { Button } from "@/app/components/ui/Button";
import { SchemaBaum } from "@/app/components/SchemaBaum";
import { MediatorKarte } from "@/app/mediator-finden/MediatorenVerzeichnis";
import { sucheAus, sucheHref, sucheMediatoren } from "@/app/mediator-finden/suche";
import { ratgeberArticles } from "@/app/content/ratgeber";
import { pageMetadata } from "@/lib/seo";
import { BEREICHE, bereichLabel, datumLabel, ladePruefschemata, ladeVermittlung } from "@/lib/mediatoren";
import { STARTERPAKET_URL, STARTPAKET_NAME, STARTPAKET_PREIS } from "@/lib/mediatorVermittlung";
import { REGISTRIEREN_URL } from "@/lib/nutzerbereich";

// Ergebnisseite der Suche auf der Startseite (MediatorSuche: Schwerpunkt +
// PLZ/Ort). Zuerst Ergebnisse, dann die Wege – wer nur schauen will, steht
// nicht sofort vor einem Konto-Formular. Alles aus dem Kern (lib/mediatoren.ts):
//   1. Mediator:innen aus dem Verzeichnis, mit Ort im Umkreis von 50 km;
//   2. freigegebene Prüfschemata (theoretisch, ohne Ergebnis für einen Fall);
//   3. passende Ratgeber-Artikel und die Konfliktseite;
//   4. die Wege: Starterpaket, Online-Verfahren, Kurz-Check, Fall anlegen.
// Keine Fallbewertung, keine Erfolgsaussichten (RDG). noindex: Jede
// Kombination wäre sonst eine dünne Seite im Index.
// Vorbild: projekte/mandexis/frontend/app/suche/page.tsx.

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Mediator:innen und Infos zu Ihrem Konflikt | medipact",
    description:
      "Schwerpunkt und Ort wählen: geprüfte Mediator:innen, passende Ratgeber und die Wege, wie Sie mit medipact weitermachen können.",
    path: "/suche",
  }),
  robots: { index: false, follow: true },
};

const UMKREIS_SUCHE = 50;

// Ratgeber-Kategorie je Schwerpunkt (app/content/ratgeber: `category`).
const RATGEBER_KATEGORIE: Record<string, string> = {
  trennung: "Trennung & Scheidung",
  erbschaft: "Familie & Erbe",
  familie: "Familie & Erbe",
  nachbarschaft: "Nachbarschaft",
  miete: "Nachbarschaft",
  geschaeft: "Wirtschaftsmediation",
  wirtschaft: "Wirtschaftsmediation",
};

// Konfliktseite je Schwerpunkt – nur Seiten, die es gibt; /konflikte/odr
// direkt, nie die Weiterleitung /konflikte/geschaeft.
const KONFLIKT_SEITE: Record<string, string> = {
  trennung: "/scheidungsmediation",
  erbschaft: "/konflikte/erbschaft",
  familie: "/konflikte/erbschaft",
  nachbarschaft: "/konflikte/nachbarschaft",
  miete: "/konflikte/mietverhaeltnis",
  geschaeft: "/konflikte/arbeitsplatz",
  wirtschaft: "/konflikte/odr",
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function SuchePage({ searchParams }: Props) {
  const suche = sucheAus(await searchParams, { umkreis: UMKREIS_SUCHE });
  const [ergebnis, schemata, vermittlung] = await Promise.all([
    sucheMediatoren(suche),
    ladePruefschemata(),
    ladeVermittlung(),
  ]);

  const kategorie = RATGEBER_KATEGORIE[suche.bereich] ?? "Mediation";
  const ratgeber = ratgeberArticles.filter((a) => a.category === kategorie).slice(0, 3);
  const konfliktSeite = KONFLIKT_SEITE[suche.bereich];
  const ueberschrift = [suche.bereich ? bereichLabel(suche.bereich) : "Alle Schwerpunkte", suche.wo]
    .filter(Boolean)
    .join(" · ");
  const treffer = ergebnis.nahe;
  const fachkraefte = vermittlung?.kennzahlen?.fachkraefte;
  const verzeichnisHref = `${sucheHref("/mediator-finden", suche)}#verzeichnis`;

  return (
    <main>
      <section className="section section-base pt-28 lg:pt-32">
        <div className="container max-w-5xl">
          <Breadcrumbs items={[{ label: "Suche" }]} />
          <div className="eyebrow mb-4 mt-8">Ihre Suche</div>
          <h1 className="heading-1">{ueberschrift}</h1>

          <form
            method="get"
            action="/suche"
            className="mt-8 flex flex-col gap-3 rounded-3xl border border-neutral-200 bg-neutral-50 p-4 sm:flex-row sm:flex-wrap sm:items-end"
          >
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-neutral-600 sm:min-w-[14rem] sm:flex-1">
              Worum geht es?
              <select
                name="bereich"
                defaultValue={suche.bereich}
                className="h-11 rounded-full border border-neutral-200 bg-white px-4 text-sm font-normal text-neutral-900"
              >
                <option value="">Alle Schwerpunkte</option>
                {BEREICHE.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-neutral-600 sm:min-w-[14rem] sm:flex-1">
              PLZ oder Ort (optional)
              <input
                name="wo"
                defaultValue={suche.wo}
                placeholder="z. B. 60311 oder Frankfurt"
                autoComplete="postal-code"
                className="h-11 rounded-full border border-neutral-200 bg-white px-4 text-sm font-normal text-neutral-900"
              />
            </label>
            <button
              type="submit"
              className="h-11 rounded-full bg-accent-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-700"
            >
              Suchen
            </button>
          </form>

          {/* 1. Mediator:innen */}
          <Abschnitt
            kicker="Mediator:innen"
            titel={[
              suche.bereich ? bereichLabel(suche.bereich) : "Im Verzeichnis",
              suche.wo ? `bis ${suche.umkreis} km um ${suche.wo}` : null,
            ]
              .filter(Boolean)
              .join(" · ")}
          >
            {!ergebnis.verfuegbar ? (
              <Kasten>
                Das Verzeichnis ist gerade nicht verfügbar. Bitte versuchen Sie es in ein paar Minuten noch einmal – die
                Wege unten funktionieren trotzdem.
              </Kasten>
            ) : treffer.length > 0 ? (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {treffer.slice(0, 6).map((m) => (
                  <li key={m.slug}>
                    <MediatorKarte m={m} />
                  </li>
                ))}
              </ul>
            ) : (
              <Kasten>
                {suche.wo
                  ? `Im Umkreis von ${suche.umkreis} km um „${suche.wo}“ haben wir kein passendes Profil gefunden – vielleicht kennen wir den Ort unter diesem Namen nicht; mit der Postleitzahl klappt es am sichersten.`
                  : "Für diesen Schwerpunkt steht noch niemand mit öffentlichem Profil im Verzeichnis."}{" "}
                Im {STARTPAKET_NAME} machen Ihnen passende Mediator:innen nach der Interessenphase trotzdem Angebote.
              </Kasten>
            )}
            {ergebnis.verfuegbar && (
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <NextLink href={verzeichnisHref} className="font-semibold text-accent-700 hover:underline">
                  {treffer.length > 6 ? `Alle ${treffer.length} im Verzeichnis →` : "Zum Verzeichnis →"}
                </NextLink>
                {typeof fachkraefte === "number" && fachkraefte > 0 && (
                  <span className="text-neutral-500">
                    {`${fachkraefte === 1 ? "Eine Mediatorin oder ein Mediator arbeitet" : `${fachkraefte} Mediator:innen arbeiten`} insgesamt über medipact.`}
                  </span>
                )}
              </div>
            )}
            <p className="mt-4 text-xs text-neutral-500">
              Reihenfolge ohne bezahlte Platzierung: mit Ort nach Entfernung, sonst alphabetisch.
            </p>
          </Abschnitt>

          {/* 2. Theoretische Prüfschemata – nur, was im Kern freigegeben ist */}
          {schemata.length > 0 && (
            <Abschnitt kicker="Zum Einordnen" titel="Worauf es allgemein ankommt">
              <p className="mb-6 max-w-2xl text-sm leading-6 text-neutral-600">
                So sieht die Prüfung allgemein aus – welche Punkte eine Rolle spielen und welche Ausnahmen es gibt. Das
                ist keine Einschätzung Ihres Falls und sagt nichts darüber, wie er ausgeht.
              </p>
              <div className="grid gap-6">
                {schemata.map((s) => (
                  <div key={s.schluessel} className="rounded-3xl border border-neutral-200 bg-white p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="heading-3">{s.titel}</h3>
                      {datumLabel(s.stand) && (
                        <span className="text-xs text-neutral-500">{`Stand ${datumLabel(s.stand)}`}</span>
                      )}
                    </div>
                    <div className="mt-4">
                      <SchemaBaum baum={s.baum} />
                    </div>
                  </div>
                ))}
              </div>
            </Abschnitt>
          )}

          {/* 3. Ratgeber */}
          {(ratgeber.length > 0 || konfliktSeite) && (
            <Abschnitt kicker="Zum Weiterlesen" titel="Ratgeber">
              <ul className="grid gap-4 md:grid-cols-3">
                {ratgeber.map((a) => (
                  <li key={a.slug}>
                    <NextLink
                      href={`/ratgeber/${a.slug}`}
                      className="flex h-full flex-col gap-2 rounded-3xl border border-neutral-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-accent-300"
                    >
                      <span className="font-semibold text-neutral-900">{a.title}</span>
                      <span className="text-sm text-neutral-600">{a.description}</span>
                    </NextLink>
                  </li>
                ))}
              </ul>
              {konfliktSeite && (
                <NextLink
                  href={konfliktSeite}
                  className="mt-5 inline-block text-sm font-semibold text-accent-700 hover:underline"
                >
                  {`Mehr zu ${bereichLabel(suche.bereich)} →`}
                </NextLink>
              )}
            </Abschnitt>
          )}

          {/* 4. Wege – die Registrierung ist einer davon, nicht der einzige */}
          <Abschnitt kicker="Wie es weitergehen kann" titel="Ihre Wege mit medipact">
            <ul className="grid gap-4 md:grid-cols-2">
              <Weg
                titel={`${STARTPAKET_NAME} · ${STARTPAKET_PREIS}`}
                text="Den Fall mit beiden Seiten digital vorbereiten und dann Mediator:innen kennenlernen. Eine Einigung gehört noch nicht zum Paket."
                href={STARTERPAKET_URL}
                label="Starterpaket buchen"
                primaer
              />
              <Weg
                titel="Online-Verfahren"
                text="Beide Seiten arbeiten getrennt und in ihrem Tempo, ohne feste Termine."
                href="/methode"
                label="So funktioniert es"
              />
              <Weg
                titel="Kostenloser Kurz-Check"
                text="Ein paar Fragen zur Einordnung. Ihre Antworten bleiben in Ihrem Browser."
                href="/eignungscheck"
                label="Kurz-Check machen"
              />
              <Weg
                titel="Fall anlegen"
                text="Konto anlegen und den Fall in Ruhe beschreiben – entscheiden können Sie danach."
                href={REGISTRIEREN_URL}
                label="Fall anlegen"
              />
            </ul>
          </Abschnitt>
        </div>
      </section>
    </main>
  );
}

function Abschnitt({ kicker, titel, children }: { kicker: string; titel: string; children: React.ReactNode }) {
  return (
    <section className="mt-16">
      <div className="eyebrow">{kicker}</div>
      <h2 className="heading-2 mt-3">{titel}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Kasten({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 leading-7 text-neutral-700">{children}</p>
  );
}

function Weg({
  titel,
  text,
  href,
  label,
  primaer = false,
}: {
  titel: string;
  text: string;
  href: string;
  label: string;
  primaer?: boolean;
}) {
  return (
    <li className="flex flex-col rounded-3xl border border-neutral-200 bg-white p-6">
      <h3 className="text-lg font-semibold text-neutral-900">{titel}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-neutral-600">{text}</p>
      <div className="mt-5">
        {primaer ? (
          <Button href={href} size="sm">
            {label}
          </Button>
        ) : (
          <NextLink href={href} className="text-sm font-semibold text-accent-700 hover:underline">
            {`${label} →`}
          </NextLink>
        )}
      </div>
    </li>
  );
}
