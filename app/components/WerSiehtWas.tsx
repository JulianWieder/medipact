"use client";

import { useState } from "react";
import clsx from "clsx";

// Umschalter: dieselben Schritte aus mehreren Blickwinkeln. Ohne Props die
// Fassung für /eingeladen; /fuer-unternehmen übergibt eigene Blickwinkel
// (mit Personalabteilung). Regel wie in den Grundsätzen und der FAQ der
// Seiten: Gemeinsame Schritte sehen beide Seiten, vertraulich
// gekennzeichnete nur der Mediator. Muss zum Zugriff im Kern passen.
// Reine Anzeige, es wird nichts gespeichert oder gesendet.

export type Blickwinkel = { id: string; label: string };
export type SichtSchritt = { titel: string; text: string; sichtbar: string[] };

const BLICKE: Blickwinkel[] = [
  { id: "sie", label: "Sie" },
  { id: "andere", label: "Die andere Seite" },
  { id: "mediator", label: "Der Mediator" },
];

const SCHRITTE: SichtSchritt[] = [
  {
    titel: "Gemeinsamer Schritt",
    text: "Welche Themen wollen wir klären?",
    sichtbar: ["sie", "andere", "mediator"],
  },
  {
    titel: "Ihr vertraulicher Schritt",
    text: "Was ist mir wirklich wichtig?",
    sichtbar: ["sie", "mediator"],
  },
  {
    titel: "Vertraulicher Schritt der anderen Seite",
    text: "Was ist mir wirklich wichtig?",
    sichtbar: ["andere", "mediator"],
  },
];

export function WerSiehtWas({
  blicke = BLICKE,
  schritte = SCHRITTE,
  start = "andere",
}: {
  blicke?: Blickwinkel[];
  schritte?: SichtSchritt[];
  /** id des anfangs gewählten Blickwinkels. */
  start?: string;
}) {
  const [blick, setBlick] = useState(start);
  return (
    <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8">
      <h3 className="heading-3 text-neutral-900">Wer sieht was?</h3>
      <p className="mt-2 leading-7 text-neutral-600">
        Wählen Sie, mit wessen Augen Sie auf das Verfahren schauen.
      </p>
      <div role="group" aria-label="Blickwinkel" className="mt-5 flex flex-wrap gap-2">
        {blicke.map((b) => (
          <button
            key={b.id}
            type="button"
            aria-pressed={blick === b.id}
            onClick={() => setBlick(b.id)}
            className={clsx(
              "min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors",
              blick === b.id
                ? "border-accent-700 bg-accent-700 text-white"
                : "border-neutral-300 bg-white text-neutral-700 hover:border-accent-600",
            )}
          >
            {b.label}
          </button>
        ))}
      </div>
      <ul aria-live="polite" className="mt-6 space-y-3">
        {schritte.map((s, i) => {
          const offen = s.sichtbar.includes(blick);
          const wechsel = {
            transitionDelay: `${i * 70}ms`,
          };
          return (
            <li key={s.titel} className="rounded-2xl border border-neutral-200 px-5 py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="text-sm font-semibold text-neutral-900">{s.titel}</span>
                <span className={clsx("text-sm font-semibold", offen ? "text-accent-700" : "text-neutral-600")}>
                  {offen ? "sichtbar" : "nicht sichtbar"}
                </span>
              </div>
              <div className="relative mt-2 overflow-hidden">
                <p
                  aria-hidden={!offen}
                  style={wechsel}
                  className={clsx(
                    "leading-7 text-neutral-700 transition-opacity duration-300 motion-reduce:transition-none",
                    !offen && "select-none opacity-0",
                  )}
                >
                  {s.text}
                </p>
                {/* Schwärzung schiebt sich von links über den Text. */}
                <span
                  aria-hidden="true"
                  style={wechsel}
                  className={clsx(
                    "absolute inset-y-1 left-0 w-full max-w-72 origin-left rounded-md bg-neutral-800 transition-transform duration-500 motion-reduce:transition-none",
                    offen ? "scale-x-0" : "scale-x-100",
                  )}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
