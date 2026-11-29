/**
 * Verzeichnis der Mediator:innen – die Daten kommen aus dem Kern (kerno-api).
 *
 * Mediator:innen pflegen ihr Profil im Workspace von app.medipact.de
 * (Einstellungen), die Verwaltung prüft die Qualifikation und gibt frei.
 * Hier erscheint nur, was beide freigegeben haben: kerno liefert unter
 * /oeffentlich/verzeichnis ausschließlich diese Einträge, ohne E-Mail und
 * ohne interne IDs. Kanzlei/Anschrift/Telefon kämen nur, wenn die Marke
 * Kontaktdaten zeigt – bei medipact ist das aus (gebucht wird über
 * medipact), deshalb stehen die Felder hier gar nicht erst im Typ.
 *
 * Keine eigene Datenbank, keine Kopie, keine doppelte Logik: Umkreis,
 * Sortierung und Freigabe entscheidet der Kern. Abgerufen wird NUR
 * serverseitig (Server Components, Route Handler) – der Kern ist von außen
 * nicht erreichbar:
 *
 *   KERNO_API_URL       Standard http://127.0.0.1:8001
 *   KERNO_MANDANT_HOST  Standard app.medipact.de (Header X-Mandant-Host;
 *                       ein unbekannter Host bekommt 404, kein Standardmandant)
 *
 * Vorbild: projekte/mandexis/frontend/lib/vermittlung.ts.
 */

export interface WerdegangStation {
  jahr: number | null;
  station: string;
}

export interface Mediator {
  slug: string;
  /** Wie im Kern freigegeben, bei medipact meist „Jana M.“ – so lassen. */
  anzeigename: string;
  titel: string | null;
  kurzvita: string | null;
  ausbildung: string | null;
  hat_foto: boolean;
  bereiche: string[];
  orte: string[];
  sprachen: string[];
  vor_ort: boolean;
  online: boolean;
  stundensatz_cent: number | null;
  werdegang?: WerdegangStation[];
  mitgliedschaften?: string[];
  veroeffentlichungen?: string[];
  /** ISO-Datum der Freigabe = Stand der Prüfung durch die Verwaltung. */
  geprueft_am?: string | null;
  /** Luftlinie zwischen PLZ-Mittelpunkten, nur mit PLZ/Ort in der Suche. */
  entfernung_km?: number | null;
  /** Bei Mediation meist leer – nur anzeigen, wenn gesetzt. */
  kammer?: string | null;
  zulassung_jahr?: number | null;
  fachanwaltschaften?: string[];
}

// Schlüssel wortgleich in kerno: app/workspace/verzeichnis.ts (BEREICHE).
// Beide Listen gemeinsam ändern.
export const BEREICHE: { id: string; label: string }[] = [
  { id: "trennung", label: "Trennung & Scheidung" },
  { id: "erbschaft", label: "Erbschaft" },
  { id: "nachbarschaft", label: "Nachbarschaft" },
  { id: "geschaeft", label: "Team & Organisation" },
  { id: "familie", label: "Familie & Generationen" },
  { id: "wirtschaft", label: "Wirtschaft & Verträge" },
  { id: "miete", label: "Miete & Wohnen" },
  { id: "schule", label: "Schule & Ausbildung" },
];

export function bereichLabel(id: string): string {
  return BEREICHE.find((b) => b.id === id)?.label ?? id;
}

/** Nur bekannte Schlüssel durchlassen (Suchparameter aus der URL). */
export function bereichAus(wert: string | undefined): string | undefined {
  return wert && BEREICHE.some((b) => b.id === wert) ? wert : undefined;
}

export function stundensatzLabel(cent: number | null): string | null {
  if (cent == null) return null;
  return `${(cent / 100).toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })} pro Stunde`;
}

export function kmLabel(km: number): string {
  return km < 2 ? "unter 2 km" : `ca. ${Math.round(km)} km`;
}

/** Platzhalter ohne Foto: „Jana M.“ → „JM“. */
export function initialen(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");
}

export function datumLabel(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? null
    : d.toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
}

/** Bild über den eigenen Proxy (app/mediator-finden/[slug]/foto) – der Kern ist von außen nicht erreichbar. */
export function fotoUrl(m: Pick<Mediator, "slug" | "hat_foto">): string | null {
  return m.hat_foto ? `/mediator-finden/${encodeURIComponent(m.slug)}/foto` : null;
}

function kern(): { basis: string; headers: Record<string, string> } {
  const basis = (process.env.KERNO_API_URL?.trim() || "http://127.0.0.1:8001").replace(/\/$/, "");
  const host = process.env.KERNO_MANDANT_HOST?.trim() || "app.medipact.de";
  return { basis, headers: { "X-Mandant-Host": host } };
}

// Fünf Minuten: eine Freigabe im Workspace ist nach kurzer Zeit sichtbar,
// ohne dass jeder Seitenaufruf den Kern fragt.
const FRISCH = 300;

/** Rohe Antwort des Kerns; null = nicht erreichbar. */
async function anfrage(pfad: string): Promise<Response | null> {
  const { basis, headers } = kern();
  try {
    return await fetch(`${basis}${pfad}`, { headers, next: { revalidate: FRISCH } });
  } catch {
    return null;
  }
}

/** JSON bei 200, sonst null (nicht erreichbar, 404, Fehler). */
async function json<T>(pfad: string): Promise<T | null> {
  const res = await anfrage(pfad);
  if (!res?.ok) return null;
  try {
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/** Suche im Verzeichnis: fünf Ziffern = PLZ, sonst Ortsname. */
export type VerzeichnisSuche = { wo?: string; umkreis?: number; bereich?: string };

/**
 * null = Kern nicht erreichbar; [] = niemand passt bzw. noch niemand
 * freigegeben. Ohne `wo` alphabetisch, mit `wo` nach Entfernung
 * (`entfernung_km`), mit `umkreis` nur darin. Unbekannter Ort + Umkreis
 * liefert [] – bewusst nicht „alle“.
 */
export async function ladeVerzeichnis(suche: VerzeichnisSuche = {}): Promise<Mediator[] | null> {
  const params = new URLSearchParams();
  const wo = suche.wo?.trim() ?? "";
  if (/^\d{5}$/.test(wo)) params.set("plz", wo);
  else if (wo) params.set("ort", wo.slice(0, 80));
  if (wo && suche.umkreis && suche.umkreis > 0 && suche.umkreis <= 500) {
    params.set("umkreis", String(suche.umkreis));
  }
  if (suche.bereich) params.set("bereich", suche.bereich);
  const query = params.toString();
  const liste = await json<Mediator[]>(`/oeffentlich/verzeichnis${query ? `?${query}` : ""}`);
  return Array.isArray(liste) ? liste : null;
}

/** Ganze Liste, leer bei Störung – für Sitemap und Ortsseiten. */
export async function ladeMediatoren(): Promise<Mediator[]> {
  return (await ladeVerzeichnis()) ?? [];
}

/** undefined = Kern nicht erreichbar; null = kein (freigegebenes) Profil unter diesem Slug. */
export async function ladeMediator(slug: string): Promise<Mediator | null | undefined> {
  const res = await anfrage(`/oeffentlich/verzeichnis/${encodeURIComponent(slug)}`);
  if (!res) return undefined;
  if (res.status === 404) return null;
  if (!res.ok) return undefined;
  try {
    return (await res.json()) as Mediator;
  } catch {
    return undefined;
  }
}

/** Für den Foto-Proxy; null = kein Foto oder Kern nicht erreichbar. */
export async function ladeMediatorFoto(slug: string): Promise<Response | null> {
  const res = await anfrage(`/oeffentlich/verzeichnis/${encodeURIComponent(slug)}/foto`);
  return res?.ok ? res : null;
}

// ── Theoretische Prüfschemata (GET /oeffentlich/pruefschemata) ──────────────
// Nur freigegebene Schemata, als Baum aus Prüfpunkten – ohne Werte, ohne
// Ergebnis für einen Fall. Eine Bewertung des Einzelfalls gibt es auf der
// Website bewusst nicht (RDG).

export type SchemaKnoten = {
  titel: string | null;
  quelle: string | null;
  /** "voraussetzung" | "untervoraussetzung" | "ausnahme" | null */
  schicht: string | null;
  /** "UND" | "ODER" | "XODER" | "NICHT" – nur mit Kindern */
  op?: string;
  kinder?: SchemaKnoten[];
};

export type OeffentlichesSchema = {
  schluessel: string;
  titel: string;
  rechtsgebiet: string | null;
  /** Datum der Freigabe, ISO */
  stand: string | null;
  baum: SchemaKnoten;
};

/** Leer, wenn nichts freigegeben ist oder der Kern nicht antwortet. */
export async function ladePruefschemata(): Promise<OeffentlichesSchema[]> {
  const liste = await json<OeffentlichesSchema[]>("/oeffentlich/pruefschemata");
  return Array.isArray(liste) ? liste : [];
}

// ── Vermittlung (GET /oeffentlich/vermittlung) ──────────────────────────────
// Bei medipact 404, solange die Zuordnung nicht „Angebote“ ist. Nur bei 200
// nutzen, sonst Abschnitt weglassen.

export type Vermittlung = {
  kennzahlen?: { fachkraefte?: number; offene_anfragen?: number };
};

export async function ladeVermittlung(): Promise<Vermittlung | null> {
  return json<Vermittlung>("/oeffentlich/vermittlung");
}
