"use client";

// Kurzes Kontaktformular auf /kontakt. Es gibt keinen Mailversand auf der
// Website und keinen Kontakt-Endpunkt im Kern – deshalb setzt das Formular
// eine fertige E-Mail im eigenen Mailprogramm auf (mailto). Nichts geht an
// uns, bevor dort „Senden“ gedrückt wird; nichts wird gespeichert.
// Die Adresse und Telefonnummer darunter bleiben für alle ohne Mailprogramm.

import { useState } from "react";

const EMPFAENGER = "hallo@medipact.de";

const ANLAESSE = [
  "Trennung & Scheidung",
  "Erbschaft",
  "Nachbarschaft",
  "Wirtschaft & Team",
  "Etwas anderes / weiß ich nicht",
];

const FELD =
  "mt-1.5 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-base text-neutral-900 outline-none focus:border-accent-400 focus:ring-2 focus:ring-accent-100";

export function KontaktFormular() {
  const [geoeffnet, setGeoeffnet] = useState(false);

  function absenden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const daten = new FormData(e.currentTarget);
    const wert = (k: string) => String(daten.get(k) ?? "").trim();
    const anlass = wert("anlass");
    const angaben = [
      `Name: ${wert("name")}`,
      anlass ? `Worum es geht: ${anlass}` : "",
      wert("telefon") ? `Rückruf unter: ${wert("telefon")}` : "",
    ].filter(Boolean);
    const zeilen = [wert("nachricht"), "", "—", ...angaben];
    const betreff = `Anfrage über medipact.de${anlass ? ` – ${anlass}` : ""}`;
    window.location.href = `mailto:${EMPFAENGER}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(zeilen.join("\n"))}`;
    setGeoeffnet(true);
  }

  return (
    <form onSubmit={absenden} className="mt-8 space-y-5 text-left">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-neutral-700">
          Name
          <input name="name" required autoComplete="name" className={FELD} />
        </label>
        <label className="block text-sm font-semibold text-neutral-700">
          Worum geht es?
          <select name="anlass" defaultValue="" className={FELD}>
            <option value="">Bitte wählen</option>
            {ANLAESSE.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold text-neutral-700">
        Ihre Frage
        <textarea
          name="nachricht"
          required
          rows={5}
          placeholder="Ein paar Sätze reichen – was ist passiert, was möchten Sie wissen?"
          className={FELD}
        />
      </label>
      <label className="block text-sm font-semibold text-neutral-700">
        Telefon für einen Rückruf <span className="font-normal text-neutral-500">(optional)</span>
        <input name="telefon" type="tel" autoComplete="tel" className={FELD} />
      </label>
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="rounded-full bg-accent-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-700"
        >
          E-Mail vorbereiten
        </button>
        <p className="text-xs leading-5 text-neutral-500">
          Öffnet Ihr Mailprogramm mit dieser Nachricht. Erst wenn Sie dort senden, erreicht sie uns.
        </p>
      </div>
      {geoeffnet && (
        <p role="status" className="rounded-2xl bg-accent-50 p-4 text-sm text-accent-900">
          Hat sich kein Mailprogramm geöffnet? Schreiben Sie uns direkt an{" "}
          <a href={`mailto:${EMPFAENGER}`} className="font-semibold underline">
            {EMPFAENGER}
          </a>
          .
        </p>
      )}
    </form>
  );
}
