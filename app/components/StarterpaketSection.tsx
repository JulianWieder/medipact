import { ArrowLink } from "@/app/components/ui/ArrowLink";
import { Button } from "@/app/components/ui/Button";
import { Reveal } from "@/app/components/ui/motion";
import type { StarterpaketInhalt } from "@/app/content/starterpaket";
import { STARTERPAKET_URL } from "@/lib/mediatorVermittlung";

/**
 * Das digitale Starterpaket als eigener Weg neben dem Online-Verfahren
 * (Modell: lib/mediatorVermittlung.ts). Ausführlich auf /methode,
 * `kompakt` auf /preise, `StarterpaketTeaser` auf der Startseite.
 *
 * Das Paket ist der Einstieg für alle, die erst verstehen wollen, wie Mediation arbeitet,
 * und mehrere Mediator:innen kennenlernen möchten. Die drei `zweck`-Karten
 * sagen genau das, bevor Phasen und Preis kommen – inklusive der Grenze:
 * Das Paket klärt, ob eine Lösung erreichbar ist, eine Einigung entsteht
 * darin noch nicht.
 *
 * `kompakt` (seit 03.11.2026, /preise): nur Einleitung und Preiskarte, dazu
 * ein Link auf /methode#starterpaket. Zweck, Phasen und Gesprächsleitfaden
 * stehen ausführlich auf /methode.
 */
export function StarterpaketSection({
  inhalt,
  kompakt = false,
}: {
  inhalt: StarterpaketInhalt;
  kompakt?: boolean;
}) {
  if (kompakt) {
    return (
      <section
        id="starterpaket"
        className="section section-muted scroll-mt-20 border-y border-neutral-200"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-start lg:px-8">
          <div className="max-w-3xl">
            <div className="eyebrow mb-4">{inhalt.eyebrow}</div>
            <h2 className="text-3xl font-black leading-[1.15] tracking-tight text-neutral-900 sm:text-4xl">
              {inhalt.title}
              <span className="block text-accent-700">
                {inhalt.titleHighlight}
              </span>
            </h2>
            <p className="mt-5 text-lg leading-8 text-neutral-700">
              {inhalt.text}
            </p>
            <ul className="mt-8 space-y-4">
              {inhalt.zweck.map((z) => (
                <li key={z.title} className="flex gap-3">
                  <span className="font-bold text-accent-600">✓</span>
                  <span className="font-semibold text-neutral-900">
                    {z.title}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ArrowLink href="/methode#starterpaket">
                Wie das Starterpaket abläuft
              </ArrowLink>
            </div>
          </div>
          <Preiskarte inhalt={inhalt} />
        </div>
      </section>
    );
  }

  return (
    <section
      id="starterpaket"
      className="section section-muted scroll-mt-20 border-y border-neutral-200"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="eyebrow mb-4">{inhalt.eyebrow}</div>
          <h2 className="text-3xl font-black leading-[1.15] tracking-tight text-neutral-900 sm:text-4xl">
            {inhalt.title}
            <span className="block text-accent-700">
              {inhalt.titleHighlight}
            </span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-neutral-700">
            {inhalt.text}
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {inhalt.zweck.map((z, i) => (
            <Reveal
              key={z.title}
              delay={i * 0.05}
              className="rounded-3xl border border-accent-200 bg-white p-7 shadow-sm"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-700">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-neutral-900">
                {z.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-neutral-700">
                {z.text}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Links Phasen + Leitfaden, rechts die Preiskarte: Die Preiskarte ist
            deutlich höher als die vier Phasen allein, deshalb füllt der
            Leitfaden die Spalte darunter statt einer Leerfläche. */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <div className="space-y-6">
            <ol className="grid gap-4 sm:grid-cols-2">
              {inhalt.phasen.map((phase, i) => {
                const uebergabe = i === inhalt.phasen.length - 1;
                return (
                  <li
                    key={phase.title}
                    className={
                      "rounded-3xl border p-6 " +
                      (uebergabe
                        ? "border-accent-300 bg-accent-50/60"
                        : "border-neutral-200 bg-white")
                    }
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-600 text-sm font-bold text-white">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-base font-semibold text-neutral-900">
                        {phase.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-neutral-600">
                      {phase.text}
                    </p>
                  </li>
                );
              })}
            </ol>

            {/* Leitfaden der Kennenlerngespräche: zeigt, was in den 20 Minuten
              konkret passiert – die Gespräche sind der Kern des Pakets. */}
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold tracking-tight text-neutral-900">
                {inhalt.gespraech.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-neutral-700">
                {inhalt.gespraech.intro}
              </p>
              <ul className="mt-5 grid gap-x-8 gap-y-3 text-sm leading-6 text-neutral-700 sm:grid-cols-2">
                {inhalt.gespraech.punkte.map((punkt) => (
                  <li key={punkt} className="flex gap-2">
                    <span className="font-bold text-accent-600">✓</span>
                    <span>{punkt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Preiskarte inhalt={inhalt} />
        </div>
      </div>
    </section>
  );
}

/**
 * Startseite (seit 30.12.2026): ein kurzer Block statt der ganzen Sektion.
 * Phasen, Gesprächsleitfaden und Zahlungsdetails stehen auf /methode.
 */
export function StarterpaketTeaser({ inhalt }: { inhalt: StarterpaketInhalt }) {
  return (
    <section
      id="starterpaket"
      className="scroll-mt-20 border-y border-neutral-200 bg-neutral-50 py-12 sm:py-16"
    >
      <div className="mx-auto grid max-w-5xl gap-8 px-6 md:grid-cols-[1fr_auto] md:items-center md:gap-12 lg:px-8">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-neutral-900 sm:text-3xl">
            {inhalt.name}
          </h2>
          <p className="mt-3 text-base leading-7 text-neutral-700">
            {inhalt.kurz}
          </p>
          <ul className="mt-5 space-y-2 text-sm leading-6 text-neutral-700">
            {[...inhalt.zweck.map((z) => z.title), inhalt.fallanalyse.title].map(
              (punkt) => (
                <li key={punkt} className="flex gap-2">
                  <span aria-hidden className="font-bold text-accent-600">✓</span>
                  <span>{punkt}</span>
                </li>
              ),
            )}
          </ul>
        </div>
        <div className="md:w-64">
          <div className="text-4xl font-black tracking-tight text-neutral-900">
            {inhalt.preis}
          </div>
          <p className="mt-2 text-sm leading-6 text-neutral-600">
            {inhalt.preisHinweis}
          </p>
          <Button href={STARTERPAKET_URL} className="mt-5 w-full">
            {inhalt.cta}
          </Button>
          <div className="mt-4 text-center">
            <ArrowLink href="/methode#starterpaket" className="text-sm">
              {inhalt.ctaMehr}
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function Preiskarte({ inhalt }: { inhalt: StarterpaketInhalt }) {
  return (
    <div className="rounded-[2rem] border border-neutral-200 bg-white p-8 shadow-sm">
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-700">
        {inhalt.name}
      </div>
      <div className="mt-4 text-5xl font-black tracking-tight text-neutral-900">
        {inhalt.preis}
      </div>
      <p className="mt-2 text-sm text-neutral-500">
        {inhalt.preisHinweis}
      </p>
      <ul className="mt-6 space-y-3 border-t border-neutral-100 pt-6 text-sm text-neutral-700">
        {inhalt.punkte.map((punkt) => (
          <li key={punkt} className="flex gap-2">
            <span className="font-bold text-accent-600">✓</span>
            <span>{punkt}</span>
          </li>
        ))}
      </ul>
      {/* Fallanalyse als Teil des Pakets, nicht als eigener Schritt
          daneben (Einstieg-Sektion der Startseite nennt sie nicht mehr
          separat). */}
      <div className="mt-6 rounded-2xl border border-accent-200 bg-accent-50/60 p-5">
        <div className="text-sm font-semibold text-accent-800">
          {inhalt.fallanalyse.title}
        </div>
        <p className="mt-1 text-sm leading-6 text-neutral-700">
          {inhalt.fallanalyse.text}
        </p>
      </div>
      <p className="mt-4 rounded-2xl bg-neutral-50 p-5 text-sm leading-6 text-neutral-600">
        {inhalt.danach}
      </p>
      <Button href={STARTERPAKET_URL} className="mt-6 w-full">
        {inhalt.cta}
      </Button>
      <div className="mt-4 text-center">
        <ArrowLink
          href="/mediator-finden#verzeichnis"
          className="text-sm"
        >
          {inhalt.ctaProfile}
        </ArrowLink>
      </div>
    </div>
  );
}
