import Link from "next/link";
import type { ArtikelGruppe } from "@/app/content/werkzeugArtikel";

/**
 * „Passend dazu im Ratgeber" unter den kostenlosen Werkzeugen (Kostenrechner,
 * Logbuch, Eignungscheck, Einladungs-Helfer). Welche Artikel wo stehen,
 * entscheidet app/content/werkzeugArtikel.ts.
 */
export function RatgeberLinks({
  gruppen,
  titel = "Passend dazu im Ratgeber",
  className = "section-base",
}: {
  gruppen: ArtikelGruppe[];
  titel?: string;
  className?: string;
}) {
  return (
    <section className={`section ${className}`}>
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <h2 className="heading-2">{titel}</h2>
        <div
          className={`mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 ${gruppen.length === 3 ? "lg:grid-cols-3" : ""}`}
        >
          {gruppen.map((g) => (
            <div key={g.titel} className="border-t border-neutral-200 pt-5">
              <h3 className="font-semibold text-neutral-900">{g.titel}</h3>
              <ul className="mt-3 space-y-1">
                {g.artikel.map((a) => (
                  <li key={a.href}>
                    <Link
                      href={a.href}
                      className="inline-block py-1 leading-6 text-accent-700 underline decoration-accent-300 underline-offset-4 hover:decoration-accent-600"
                    >
                      {a.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
