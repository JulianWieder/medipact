import { NextRequest, NextResponse } from "next/server";
import { darfZaehlen, istMobil, sauberesPfad } from "@/lib/messanfrage";
import { startseiteSpeichern } from "@/lib/seitenaufrufe";
import { OHNE_KLICKS, istAbschnitt } from "@/lib/startseitenMessung";

// POST /api/startseite - per sendBeacon aus StartseitenMessung.tsx.
// Gespeichert wird bewusst nur der Tag, keine Uhrzeit: Sonst liessen sich die
// Meldungen eines Besuchs ueber die Zeit wieder zusammensetzen.
export async function POST(request: NextRequest) {
  const leer = new NextResponse(null, { status: 204 });
  if (!darfZaehlen(request)) return leer;

  let daten: { abschnitt?: unknown; ziel?: unknown };
  try {
    daten = JSON.parse(await request.text());
  } catch {
    return leer;
  }
  if (!istAbschnitt(daten?.abschnitt)) return leer;

  // Ohne `ziel` = Abschnitt gesehen, mit `ziel` = Link darin angeklickt.
  const klick = daten.ziel !== undefined;
  const ziel = klick ? sauberesPfad(daten.ziel) : null;
  if (klick && (!ziel || OHNE_KLICKS.includes(daten.abschnitt))) return leer;

  try {
    await startseiteSpeichern({
      tag: new Date().toISOString().slice(0, 10),
      abschnitt: daten.abschnitt,
      ziel,
      mobil: istMobil(request),
    });
  } catch (fehler) {
    console.error("Startseiten-Messung nicht gespeichert:", fehler);
  }
  return leer;
}
