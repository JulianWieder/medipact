"use client";

// Terminanfrage für das Erstgespräch. Wie KontaktFormular.tsx ohne Versand
// durch die Website: Das Formular setzt eine fertige E-Mail im eigenen
// Mailprogramm auf, nichts wird gespeichert. Deshalb heißen die Zeiten
// „Vorschlag“: gebucht ist erst, was wir per Mail bestätigen.

import { useState } from "react";

const EMPFAENGER = "hallo@medipact.de";

const THEMEN = [
  "Team oder Abteilungen",
  "Führungskraft und Team",
  "Geschäftsführung und Betriebsrat",
  "Gesellschafter oder Nachfolge",
  "Streit mit einem Geschäftspartner",
  "Laufender Bedarf (Monatstarif)",
];

const ZEITEN = ["vormittags", "mittags", "nachmittags"];

const FELD =
  "mt-1.5 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-base text-neutral-900 outline-none focus:border-accent-400 focus:ring-2 focus:ring-accent-100";
const LABEL = "block text-sm font-semibold text-neutral-700";

function datumDeutsch(iso: string) {
  const [j, m, t] = iso.split("-");
  return `${t}.${m}.${j}`;
}

export function ErstgespraechFormular() {
  const [geoeffnet, setGeoeffnet] = useState(false);

  function absenden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const daten = new FormData(e.currentTarget);
    const wert = (k: string) => String(daten.get(k) ?? "").trim();
    const termin = (nr: number) =>
      wert(`tag${nr}`) ? `${datumDeutsch(wert(`tag${nr}`))}, ${wert(`zeit${nr}`)}` : "";
    const zeilen = [
      "Guten Tag,",
      "",
      "ich möchte ein Erstgespräch vereinbaren.",
      "",
      `Name: ${wert("name")}`,
      `Unternehmen: ${wert("firma")}`,
      wert("thema") ? `Thema: ${wert("thema")}` : null,
      `Gespräch per: ${wert("weg")}`,
      wert("telefon") ? `Telefon: ${wert("telefon")}` : null,
      `Terminvorschlag 1: ${termin(1)}`,
      termin(2) ? `Terminvorschlag 2: ${termin(2)}` : null,
    ].filter((zeile) => zeile !== null);
    const betreff = `Erstgespräch – ${wert("firma")}`;
    window.location.href = `mailto:${EMPFAENGER}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(zeilen.join("\n"))}`;
    setGeoeffnet(true);
  }

  return (
    <form onSubmit={absenden} className="mt-10 space-y-5 text-left">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={LABEL}>
          Name
          <input name="name" required autoComplete="name" className={FELD} />
        </label>
        <label className={LABEL}>
          Unternehmen
          <input name="firma" required autoComplete="organization" className={FELD} />
        </label>
        <label className={LABEL}>
          Worum geht es? <span className="font-normal text-neutral-500">(optional)</span>
          <select name="thema" defaultValue="" className={FELD}>
            <option value="">Bitte wählen</option>
            {THEMEN.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className={LABEL}>
          Gespräch per
          <select name="weg" defaultValue="Video" className={FELD}>
            <option>Video</option>
            <option>Telefon</option>
          </select>
        </label>
      </div>

      {[1, 2].map((nr) => (
        <fieldset key={nr} className="grid gap-5 sm:grid-cols-2">
          <legend className="sr-only">Terminvorschlag {nr}</legend>
          <label className={LABEL}>
            {nr === 1 ? "Ihr Wunschtag" : "Ausweichtag"}{" "}
            {nr === 2 && <span className="font-normal text-neutral-500">(optional)</span>}
            <input name={`tag${nr}`} type="date" required={nr === 1} className={FELD} />
          </label>
          <label className={LABEL}>
            Tageszeit
            <select name={`zeit${nr}`} defaultValue={ZEITEN[0]} className={FELD}>
              {ZEITEN.map((z) => (
                <option key={z}>{z}</option>
              ))}
            </select>
          </label>
        </fieldset>
      ))}

      <label className={LABEL}>
        Telefon <span className="font-normal text-neutral-500">(optional)</span>
        <input name="telefon" type="tel" autoComplete="tel" className={FELD} />
      </label>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-primary flex-none">
          Terminanfrage vorbereiten
        </button>
        <p className="text-sm leading-6 text-neutral-600">
          Öffnet Ihr Mailprogramm mit der fertigen Anfrage. Der Termin steht, sobald wir ihn bestätigen.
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
