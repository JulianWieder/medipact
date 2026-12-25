import type { NextRequest } from "next/server";

// Gemeinsame Pruefungen der eigenen Zaehlung (/api/seitenaufruf und
// /api/startseite).

// Crawler und Vorschau-Bots fuehren zwar selten JS aus, die, die es tun,
// sollen die Zahlen aber nicht aufblaehen.
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit/i;

// Ein harmloser Deckel gegen Log-Spam: 120 Meldungen pro Minute und IP. Die IP
// lebt nur in diesem Speicher, ins Log kommt sie nie.
const FENSTER_MS = 60_000;
const MAX_PRO_FENSTER = 120;
const zaehler = new Map<string, { start: number; anzahl: number }>();

function zuViele(ip: string): boolean {
  const jetzt = Date.now();
  if (zaehler.size > 5_000) {
    for (const [schluessel, eintrag] of zaehler) {
      if (jetzt - eintrag.start > FENSTER_MS) zaehler.delete(schluessel);
    }
  }
  const eintrag = zaehler.get(ip);
  if (!eintrag || jetzt - eintrag.start > FENSTER_MS) {
    zaehler.set(ip, { start: jetzt, anzahl: 1 });
    return false;
  }
  eintrag.anzahl += 1;
  return eintrag.anzahl > MAX_PRO_FENSTER;
}

/** Nur der Pfad, ohne Query/Fragment, in vernuenftiger Laenge - sonst null. */
export function sauberesPfad(wert: unknown): string | null {
  if (typeof wert !== "string" || !wert.startsWith("/")) return null;
  const pfad = wert.split(/[?#]/)[0].slice(0, 200);
  return /^\/[\w\-./%~]*$/.test(pfad) ? pfad : null;
}

/** false bei Bots, fehlendem User-Agent und zu vielen Meldungen. */
export function darfZaehlen(request: NextRequest): boolean {
  const ua = request.headers.get("user-agent") ?? "";
  if (!ua || BOT.test(ua)) return false;
  const ip =
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unbekannt";
  return !zuViele(ip);
}

export function istMobil(request: NextRequest): boolean {
  return /Mobi|Android|iPhone|iPad/i.test(request.headers.get("user-agent") ?? "");
}
