"use client";

// Verzeichnis auf /mediator-finden und den Ortsseiten. Die Treffer kommen
// fertig vom Server (app/mediator-finden/suche.ts → Kern): Umkreis,
// Entfernung und Reihenfolge entscheidet der Kern, nicht diese Komponente.
//
// Der Filter ist ein GET-Formular (wo, umkreis, bereich, form) und
// funktioniert ohne JavaScript. Client-Komponente ist das hier nur wegen
// der Merkliste: bis zu MERKLISTE_MAX Profile vormerken, ohne Konto
// (lib/merkliste.ts). Die Leiste unten bucht das Starterpaket mit genau
// dieser Vorauswahl.

import NextLink from "next/link";
import clsx from "clsx";
import { Button } from "@/app/components/ui/Button";
import {
  KENNENLERN_ANZAHL,
  KENNENLERN_MINUTEN,
  MERKLISTE_MAX,
  STARTERPAKET_URL,
  STARTPAKET_PREIS,
  starterpaketUrl,
} from "@/lib/mediatorVermittlung";
import { useMerkliste } from "@/lib/merkliste";
import { MerkenButton } from "./MerkenButton";
import {
  BEREICHE,
  bereichLabel,
  fotoUrl,
  initialen,
  kmLabel,
  stundensatzLabel,
  type Mediator,
} from "@/lib/mediatoren";
import { UMKREISE } from "@/lib/umkreis";
import { sucheHref, type SuchErgebnis } from "./suche";

const FELD =
  "h-11 rounded-full border border-neutral-200 bg-white px-4 text-sm text-neutral-900 outline-none focus:border-accent-400 focus:ring-2 focus:ring-accent-100";

export function MediatorenVerzeichnis({
  ergebnis,
  aktion = "/mediator-finden",
  kopf,
  ortsseiten = [],
}: {
  ergebnis: SuchErgebnis;
  /** Ziel des Suchformulars. Ortsseiten schicken auf /mediator-finden. */
  aktion?: string;
  kopf?: { eyebrow: string; titel: string; intro: React.ReactNode };
  /** Links „Mediator:innen nach Ort" – nur indexierte Ortsseiten. */
  ortsseiten?: { slug: string; name: string }[];
}) {
  const { verfuegbar, alle, nahe, perVideo, suche } = ergebnis;
  const merkliste = useMerkliste();

  // Nur Slugs, die es im Verzeichnis noch gibt – ein zurückgezogenes Profil
  // soll nicht still mitgebucht werden.
  const vorgemerkt = merkliste.liste.filter((slug) => alle.some((m) => m.slug === slug));
  const gefiltert = Boolean(suche.wo || suche.bereich || suche.form !== "alle");

  return (
    <section id="verzeichnis" className="section section-base">
      <div className="container">
        <div className="mb-10 max-w-3xl">
          <div className="eyebrow mb-4">{kopf?.eyebrow ?? "Unsere Mediator:innen"}</div>
          <h2 className="heading-2">{kopf?.titel ?? "Wählen Sie selbst, mit wem Sie sprechen"}</h2>
          <p className="mt-5 text-lg leading-8 text-neutral-600">
            {kopf?.intro ?? (
              <>
                Jedes Profil haben wir vor der Veröffentlichung geprüft. Merken Sie sich bis zu {MERKLISTE_MAX}{" "}
                Personen vor – im Starterpaket lernen Sie bis zu {KENNENLERN_ANZAHL} von ihnen je{" "}
                {KENNENLERN_MINUTEN} Minuten kennen. Dazu kommen Angebote von Mediator:innen, die zu Ihrem Fall
                passen.
              </>
            )}
          </p>
        </div>

        {!verfuegbar ? (
          <Hinweis titel="Das Verzeichnis ist gerade nicht verfügbar.">
            Die Profile lassen sich im Moment nicht laden – bitte versuchen Sie es in ein paar Minuten noch einmal. Das
            Starterpaket können Sie auch ohne Vorauswahl buchen: Nach der Interessenphase machen Ihnen passende
            Mediator:innen Angebote.
          </Hinweis>
        ) : alle.length === 0 ? (
          <Hinweis titel="Das Verzeichnis wächst gerade.">
            Bis die ersten Profile online sind, starten Sie ohne Vorauswahl: Nach der Interessenphase machen Ihnen
            passende Mediator:innen Angebote.
          </Hinweis>
        ) : (
          <>
            <form
              method="get"
              action={`${aktion}#verzeichnis`}
              className="mb-8 flex flex-col gap-3 rounded-3xl border border-neutral-200 bg-neutral-50 p-4 sm:flex-row sm:flex-wrap sm:items-end"
            >
              <Feld label="PLZ oder Ort">
                <input
                  name="wo"
                  defaultValue={suche.wo}
                  placeholder="z. B. 60311 oder Frankfurt"
                  inputMode="search"
                  autoComplete="postal-code"
                  className={clsx(FELD, "w-full sm:w-56")}
                />
              </Feld>
              <Feld label="Umkreis">
                <select name="umkreis" defaultValue={String(suche.umkreis)} className={FELD}>
                  {UMKREISE.map((km) => (
                    <option key={km} value={km}>
                      {`bis ${km} km`}
                    </option>
                  ))}
                </select>
              </Feld>
              <Feld label="Schwerpunkt">
                <select name="bereich" defaultValue={suche.bereich} className={FELD}>
                  <option value="">Alle Bereiche</option>
                  {BEREICHE.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </Feld>
              <Feld label="Form">
                <select name="form" defaultValue={suche.form} className={FELD}>
                  <option value="alle">Vor Ort & Video</option>
                  <option value="vor_ort">Nur vor Ort</option>
                  <option value="online">Nur per Video</option>
                </select>
              </Feld>
              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  className="h-11 rounded-full bg-accent-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-700"
                >
                  Suchen
                </button>
                {gefiltert && (
                  <NextLink
                    href={`${aktion}#verzeichnis`}
                    className="text-sm font-medium text-neutral-500 hover:text-neutral-800"
                  >
                    Zurücksetzen
                  </NextLink>
                )}
              </div>
            </form>

            {suche.wo && nahe.length > 0 && (
              <p className="mb-6 text-sm text-neutral-500">
                {`${nahe.length === 1 ? "1 Profil" : `${nahe.length} Profile`} im Umkreis von ${suche.umkreis} km um ${suche.wo}, nächste zuerst.`}
              </p>
            )}

            {nahe.length === 0 ? (
              <div className="rounded-3xl border border-neutral-200 bg-white p-6 text-neutral-700">
                <p className="font-semibold text-neutral-900">
                  {suche.wo
                    ? `Im Umkreis von ${suche.umkreis} km um „${suche.wo}“ haben wir kein passendes Profil gefunden.`
                    : "Für diese Auswahl gibt es noch kein Profil."}
                </p>
                {suche.wo && (
                  <p className="mt-2 text-sm">
                    Vielleicht kennen wir den Ort unter diesem Namen nicht – mit der Postleitzahl klappt es am
                    sichersten. Oder Sie wählen einen größeren Umkreis.
                  </p>
                )}
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
                  <NextLink href={STARTERPAKET_URL} className="text-accent-700 hover:underline">
                    Ohne Vorauswahl starten – passende Mediator:innen machen Ihnen Angebote
                  </NextLink>
                  {suche.form !== "online" && (
                    <NextLink
                      href={`${sucheHref(aktion, { bereich: suche.bereich, form: "online" })}#verzeichnis`}
                      className="text-accent-700 hover:underline"
                    >
                      Mediator:innen per Video ansehen
                    </NextLink>
                  )}
                </div>
              </div>
            ) : (
              <Raster liste={nahe} merkliste={merkliste} />
            )}

            {perVideo.length > 0 && (
              <div className="mt-14">
                <h3 className="heading-3">Per Video, unabhängig vom Ort</h3>
                <p className="mb-6 mt-2 text-neutral-600">
                  Diese Mediator:innen arbeiten weiter entfernt, führen die Mediation aber auch per Video.
                </p>
                <Raster liste={perVideo} merkliste={merkliste} />
              </div>
            )}

            <p className="mt-8 max-w-3xl text-xs leading-5 text-neutral-500">
              Reihenfolge: ohne Ort alphabetisch, mit PLZ oder Ort nach Entfernung (Luftlinie zwischen
              Postleitzahl-Mittelpunkten). Eine bezahlte Platzierung gibt es nicht. Ortsdaten:{" "}
              <a href="https://www.geonames.org" className="underline" rel="noopener" target="_blank">
                GeoNames
              </a>
              ,{" "}
              <a
                href="https://creativecommons.org/licenses/by/4.0/deed.de"
                className="underline"
                rel="noopener"
                target="_blank"
              >
                CC BY 4.0
              </a>
              .
            </p>
          </>
        )}

        {ortsseiten.length > 0 && (
          <nav aria-label="Mediator:innen nach Ort" className="mt-16 border-t border-neutral-200 pt-10">
            <h3 className="heading-3">Mediator:innen nach Ort</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {ortsseiten.map((o) => (
                <li key={o.slug}>
                  <NextLink
                    href={`/mediator-finden/ort/${o.slug}`}
                    className="inline-block rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:border-accent-300 hover:text-accent-800"
                  >
                    {`Mediation in ${o.name}`}
                  </NextLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
      {vorgemerkt.length > 0 && (
        <MerklistenLeiste
          namen={vorgemerkt.map((slug) => alle.find((m) => m.slug === slug)?.anzeigename ?? slug)}
          href={starterpaketUrl(vorgemerkt)}
          onLeeren={merkliste.leeren}
        />
      )}
    </section>
  );
}

function Feld({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-xs font-semibold text-neutral-600">
      {label}
      {children}
    </label>
  );
}

function Hinweis({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-8 text-neutral-700">
      <p className="text-lg font-semibold text-neutral-900">{titel}</p>
      <p className="mt-2 max-w-2xl">{children}</p>
      <Button href={STARTERPAKET_URL} className="mt-6">
        Starterpaket buchen
      </Button>
    </div>
  );
}

export function Raster({
  liste,
  merkliste,
}: {
  liste: Mediator[];
  merkliste: ReturnType<typeof useMerkliste>;
}) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {liste.map((m) => (
        <li key={m.slug}>
          <MediatorKarte
            m={m}
            vorgemerkt={merkliste.vorgemerkt(m.slug)}
            gesperrt={merkliste.voll && !merkliste.vorgemerkt(m.slug)}
            onMerken={() => merkliste.umschalten(m.slug)}
          />
        </li>
      ))}
    </ul>
  );
}

function MerklistenLeiste({
  namen,
  href,
  onLeeren,
}: {
  namen: string[];
  href: string;
  onLeeren: () => void;
}) {
  return (
    <div className="sticky bottom-4 z-30 mx-auto mt-10 max-w-3xl px-4">
      <div className="flex flex-col gap-3 rounded-3xl border border-accent-200 bg-white/95 p-4 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.35)] backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-neutral-900">
            {namen.length} von {MERKLISTE_MAX} vorgemerkt
          </p>
          <p className="truncate text-sm text-neutral-600">{namen.join(", ")}</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onLeeren}
            className="text-sm font-medium text-neutral-500 hover:text-neutral-800"
          >
            Leeren
          </button>
          <Button href={href} size="sm">
            {`Starterpaket buchen · ${STARTPAKET_PREIS}`}
          </Button>
        </div>
      </div>
    </div>
  );
}

/** Karte im Verzeichnis und auf /suche. Ohne `onMerken` kein Merken-Button. */
export function MediatorKarte({
  m,
  vorgemerkt = false,
  gesperrt = false,
  onMerken,
}: {
  m: Mediator;
  vorgemerkt?: boolean;
  gesperrt?: boolean;
  onMerken?: () => void;
}) {
  const foto = fotoUrl(m);
  const satz = stundensatzLabel(m.stundensatz_cent);
  const km = m.entfernung_km;
  // Kein Button im Link: Die Karte ist ein Container, Foto und Name
  // verlinken auf das Profil, der Merken-Button steht daneben.
  return (
    <div
      className={clsx(
        "group flex h-full flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-20px_rgba(15,23,42,0.18)]",
        vorgemerkt ? "border-accent-400 ring-2 ring-accent-100" : "border-neutral-200 hover:border-accent-300",
      )}
    >
      <NextLink
        href={`/mediator-finden/${m.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-neutral-100"
        tabIndex={-1}
        aria-hidden
      >
        {foto ? (
          // Bilder kommen über den eigenen Proxy, feste Kachelgröße.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={foto}
            alt={`Foto von ${m.anzeigename}`}
            width={480}
            height={360}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl font-semibold text-neutral-300">
            {initialen(m.anzeigename)}
          </div>
        )}
        {vorgemerkt && (
          <span className="absolute left-4 top-4 rounded-full bg-accent-600 px-3 py-1 text-xs font-semibold text-white">
            Vorgemerkt
          </span>
        )}
      </NextLink>
      <div className="flex flex-1 flex-col p-6">
        <NextLink
          href={`/mediator-finden/${m.slug}`}
          className="text-lg font-semibold text-neutral-900 hover:text-accent-700"
        >
          {m.anzeigename}
        </NextLink>
        {m.titel && <p className="mt-1 text-sm text-neutral-600">{m.titel}</p>}
        <p className="mt-3 text-sm text-neutral-500">
          {[m.orte.join(", "), km != null && kmLabel(km), m.vor_ort && "vor Ort", m.online && "per Video"]
            .filter(Boolean)
            .join(" · ")}
        </p>
        {m.bereiche.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {m.bereiche.slice(0, 4).map((b) => (
              <span key={b} className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700">
                {bereichLabel(b)}
              </span>
            ))}
          </div>
        )}
        {satz && <p className="mt-4 text-sm text-neutral-700">{satz}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm">
          {onMerken ? <MerkenButton vorgemerkt={vorgemerkt} gesperrt={gesperrt} onClick={onMerken} /> : <span />}
          <NextLink href={`/mediator-finden/${m.slug}`} className="font-semibold text-accent-700">
            Profil <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </NextLink>
        </div>
      </div>
    </div>
  );
}
