/**
 * "Wer steckt hinter medipact" — E-E-A-T / Urheberschaft section für /about.
 *
 * Google-Regel, die das umsetzt: Eine Seite soll zeigen, wer hinter dem
 * Inhalt steht (echter Name, Rolle, Belege) — nicht nur eine gesichtslose
 * Firmenstimme. Gezeigt werden ausschließlich prüfbare Angaben (Name und
 * Rolle, identisch zum Impressum). `credentials` ist mit Absicht leer und
 * bleibt es, bis Julian etwas eintragen möchte (Entscheidung 26.12.2026).
 *
 * Der Personen-Knoten für Suchmaschinen (Person/founder) hängt NICHT hier,
 * sondern im AboutPage-JSON-LD in app/about/page.tsx — dort am globalen
 * Organization-Knoten. Diese Komponente ist die sichtbare Entsprechung dazu;
 * wenn hier ein Name geändert wird, muss er dort mitgeändert werden.
 *
 * Sobald `credentials` einen Eintrag hat, erscheint die Liste automatisch.
 * Ebenso lohnt ein LinkedIn-Link (linkedinUrl unten), sobald vorhanden.
 *
 * Foto: fotos/julian-wieder.jpg ist der quadratische Zuschnitt aus
 * fotos/Aragon-Headshot-Julian-Wieder-2026-03-25-46.jpeg.
 */

import Image from "next/image";
import Link from "next/link";
import julianFoto from "@/fotos/julian-wieder.jpg";

const credentials: string[] = [];

const linkedinUrl: string | null = null;

export function FounderSection() {
  return (
    // Sitzt im `beforeCta`-Slot des MarketingPageTemplate, also vor dem
    // Schluss-CTA (bis 26.12.2026 hing der Block dahinter am Seitenende).
    <section className="section section-muted border-t border-neutral-200">
      <div className="container max-w-4xl">
        <div className="eyebrow mb-4">Urheberschaft</div>
        <h2 className="heading-2 text-neutral-900">Wer steckt hinter medipact</h2>

        <div className="mt-8 flex flex-col gap-6 rounded-xl border border-neutral-200 bg-white p-6 sm:flex-row sm:items-start sm:gap-8 sm:p-8">
          <Image
            src={julianFoto}
            alt="Julian Wieder, Gründer von medipact"
            sizes="128px"
            className="h-28 w-28 shrink-0 rounded-full object-cover ring-1 ring-neutral-200 sm:h-32 sm:w-32"
          />

          <div>
            <h3 className="heading-3">Julian Wieder</h3>
            <p className="mt-1 text-sm font-medium text-accent-700">
              Gründer, medipact
            </p>

            <div className="mt-4 space-y-4 leading-7 text-neutral-600">
              <p>
                medipact ist aus einer einfachen Beobachtung entstanden: Die
                Konflikte, die Menschen am längsten belasten, landen fast nie
                vor Gericht. Sie sind zu klein für ein Verfahren, zu teuer für
                eine klassische Mediation zum Stundensatz — und bleiben
                deshalb ungeklärt.
              </p>
              <p>
                Julian Wieder hat medipact gegründet, um genau diese Lücke zu
                schließen: nicht mit einem weiteren Videotermin, sondern mit
                einem Einigungsprozess, der für jeden Fall gleich läuft und
                deshalb einen festen Preis haben kann. Verantwortliche Stelle
                und vollständige Anbieterangaben stehen im Impressum.
              </p>
            </div>

            {credentials.length > 0 && (
              <ul className="mt-4 space-y-2 text-neutral-700">
                {credentials.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
              <Link href="/impressum" className="text-accent-700 hover:underline">
                Impressum ansehen →
              </Link>
              <Link href="/kontakt" className="text-accent-700 hover:underline">
                Kontakt aufnehmen →
              </Link>

              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-700 hover:underline"
                >
                  LinkedIn-Profil ansehen →
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
