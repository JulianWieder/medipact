import { NextRequest, NextResponse } from "next/server";
import { seitenaufrufSpeichern } from "@/lib/seitenaufrufe";
import { darfZaehlen, istMobil, sauberesPfad } from "@/lib/messanfrage";
import { istNutzerbereich } from "@/lib/nutzerbereich";

/** Interner Pfad oder Host der verweisenden Seite; alles andere wird null. */
function sauberesVon(wert: unknown): string | null {
  if (typeof wert !== "string" || !wert) return null;
  if (wert.startsWith("/")) return sauberesPfad(wert);
  return /^[a-z0-9.-]{1,100}$/i.test(wert) ? wert.toLowerCase() : null;
}

// POST /api/seitenaufruf - kommt per navigator.sendBeacon aus
// app/components/Seitenaufrufe.tsx. Antwortet immer 204: der Browser
// wertet die Antwort ohnehin nicht aus.
export async function POST(request: NextRequest) {
  const leer = new NextResponse(null, { status: 204 });

  if (!darfZaehlen(request)) return leer;

  let daten: { pfad?: unknown; von?: unknown };
  try {
    daten = JSON.parse(await request.text());
  } catch {
    return leer;
  }

  const pfad = sauberesPfad(daten.pfad);
  if (!pfad || istNutzerbereich(pfad) || pfad.startsWith("/intern")) return leer;

  try {
    await seitenaufrufSpeichern({
      t: new Date().toISOString(),
      pfad,
      von: sauberesVon(daten.von),
      mobil: istMobil(request),
    });
  } catch (fehler) {
    // Ein volles oder schreibgeschuetztes Verzeichnis darf die Seite nicht
    // stoeren - aber im pm2-Log sichtbar sein.
    console.error("Seitenaufruf nicht gespeichert:", fehler);
  }
  return leer;
}
