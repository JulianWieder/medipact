// Serverseitige Suche fürs Verzeichnis (/mediator-finden, Ortsseiten,
// /suche). Umkreis, Entfernung und Sortierung macht der Kern
// (lib/mediatoren.ts: ladeVerzeichnis) – hier wird nur zusammengestellt,
// was die Seite zeigt:
//
//   nahe      Antwort des Kerns auf die Suche (mit PLZ/Ort: im Umkreis,
//             nächste zuerst; ohne: alphabetisch)
//   perVideo  mit Ort: wer weiter weg sitzt, aber per Video arbeitet –
//             eigene Gruppe, damit es nicht wie „in der Nähe“ aussieht
//
// „vor Ort / per Video“ ist ein reiner Anzeige-Filter auf Feldern, die der
// Kern mitliefert.

import { UMKREISE, UMKREIS_STANDARD } from "@/lib/umkreis";
import { bereichAus, ladeVerzeichnis, type Mediator } from "@/lib/mediatoren";

export type Form = "alle" | "vor_ort" | "online";

export type Suche = { wo: string; umkreis: number; bereich: string; form: Form };

export type SuchErgebnis = {
  /** false = Kern nicht erreichbar, Seite ohne Live-Daten. */
  verfuegbar: boolean;
  /** Alle freigegebenen Profile (Merkliste, angebotene Schwerpunkte). */
  alle: Mediator[];
  nahe: Mediator[];
  perVideo: Mediator[];
  suche: Suche;
};

type Roh = Record<string, string | string[] | undefined>;

function text(v: string | string[] | undefined): string {
  return ((Array.isArray(v) ? v[0] : v) ?? "").trim();
}

/** Suchparameter aus der URL lesen – unbekannte Werte fallen auf den Standard. */
export function sucheAus(roh: Roh, vorgabe: Partial<Suche> = {}): Suche {
  const km = Number(text(roh.umkreis));
  const form = text(roh.form);
  return {
    wo: text(roh.wo).slice(0, 80) || vorgabe.wo || "",
    umkreis: (UMKREISE as readonly number[]).includes(km) ? km : (vorgabe.umkreis ?? UMKREIS_STANDARD),
    bereich: bereichAus(text(roh.bereich)) ?? vorgabe.bereich ?? "",
    form: form === "vor_ort" || form === "online" ? form : "alle",
  };
}

function passtForm(m: Mediator, form: Form): boolean {
  return form === "alle" || (form === "online" ? m.online : m.vor_ort);
}

export async function sucheMediatoren(suche: Suche): Promise<SuchErgebnis> {
  const bereich = suche.bereich || undefined;
  const [alle, treffer] = await Promise.all([
    ladeVerzeichnis(),
    suche.wo || bereich ? ladeVerzeichnis({ wo: suche.wo, umkreis: suche.umkreis, bereich }) : null,
  ]);
  if (alle === null) return { verfuegbar: false, alle: [], nahe: [], perVideo: [], suche };

  const roh = suche.wo || bereich ? (treffer ?? []) : alle;
  const nahe = roh.filter((m) => passtForm(m, suche.form));
  const drin = new Set(nahe.map((m) => m.slug));
  // Video-Gruppe nur, wenn es im Umkreis Treffer gibt: Bei unbekanntem Ort
  // liefert der Kern [] – dann Hinweis statt einer Liste, die wie „alle“ aussieht.
  const perVideo =
    suche.wo && nahe.length > 0 && suche.form !== "vor_ort"
      ? alle.filter((m) => m.online && !drin.has(m.slug) && (!bereich || m.bereiche.includes(bereich)))
      : [];
  return { verfuegbar: true, alle, nahe, perVideo, suche };
}

/** Link mit Suchparametern, Standardwerte weggelassen. */
export function sucheHref(pfad: string, s: Partial<Suche>): string {
  const p = new URLSearchParams();
  if (s.wo) p.set("wo", s.wo);
  if (s.wo && s.umkreis && s.umkreis !== UMKREIS_STANDARD) p.set("umkreis", String(s.umkreis));
  if (s.bereich) p.set("bereich", s.bereich);
  if (s.form && s.form !== "alle") p.set("form", s.form);
  const q = p.toString();
  return q ? `${pfad}?${q}` : pfad;
}
