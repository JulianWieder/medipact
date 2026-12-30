/**
 * Nachrichten des Einladungs-Helfers je Anlass: erste Einladung, Nachfrage,
 * Antwort auf ein Nein. Dazu die Kostenzeile je Konfliktart.
 *
 * Nur für die Website. Der Text der ersten Einladung kommt weiter aus
 * lib/einladungsvorlagen.ts (dieselbe Datei wie in mandexis).
 * Regeln wie dort: keine Vorwürfe, keine Fristen, kein Druck.
 */

import {
  EINLADUNGSVORLAGEN,
  einladungsAbsaetze,
  type EmpfaengerAnrede,
  type VorlagenArt,
} from "@/lib/einladungsvorlagen";

export type Stufe = "erste" | "nachfrage" | "nein";

export const STUFEN: { wert: Stufe; label: string }[] = [
  { wert: "erste", label: "Erste Einladung" },
  { wert: "nachfrage", label: "Noch keine Antwort" },
  { wert: "nein", label: "Nach einem Nein" },
];

// Abrechnung "once" (backend/app/pricing.py, /preise): Es zahlt nur, wer den
// Fall anlegt. Bei allen anderen Arten zahlt jede Seite ihren Anteil.
const NUR_EINLADENDE_ZAHLT = new Set<VorlagenArt>(["erbschaft", "geschaeft"]);

export function nurEinladendeZahlt(art: VorlagenArt): boolean {
  return NUR_EINLADENDE_ZAHLT.has(art);
}

type Angaben = {
  stufe: Stufe;
  art: VorlagenArt;
  anrede: EmpfaengerAnrede;
  themen: string[];
  /** Die einladende Person zahlt den Anteil der anderen Seite mit. */
  uebernahme: boolean;
  ueber: string;
};

export function stufenBetreff({ stufe, art, anrede }: Pick<Angaben, "stufe" | "art" | "anrede">): string {
  if (stufe === "nachfrage") return "Kurze Nachfrage zu meinem Vorschlag";
  if (stufe === "nein") return anrede === "du" ? "Danke für deine Antwort" : "Danke für Ihre Antwort";
  return EINLADUNGSVORLAGEN[art].ueberschrift;
}

/** Kostenzeile, wenn die andere Seite nichts zahlt; sonst leer. */
function kostenfrei({ art, anrede, uebernahme }: Pick<Angaben, "art" | "anrede" | "uebernahme">): string {
  const du = anrede === "du";
  if (nurEinladendeZahlt(art)) {
    return `Die Kosten für das Verfahren trage ich, für ${du ? "dich" : "Sie"} ist es kostenlos.`;
  }
  return uebernahme ? `${du ? "Deinen" : "Ihren"} Anteil an den Kosten übernehme ich.` : "";
}

/** Absätze ohne Gruß. Der erste beginnt klein (nach "Hallo …,"). */
export function stufenAbsaetze(angaben: Angaben): string[] {
  const { stufe, art, anrede, themen, ueber } = angaben;
  const du = anrede === "du";
  const kosten = kostenfrei(angaben);

  if (stufe === "nachfrage") {
    return [
      `vor einigen Tagen habe ich ${du ? "dir" : "Ihnen"} eine Mediation über ${ueber} vorgeschlagen. Ich möchte nur sichergehen, dass meine Nachricht angekommen ist.`,
      du
        ? "Nimm dir gern die Zeit, die du brauchst. Wenn du Fragen hast, sag mir einfach Bescheid. Auch ein Nein ist in Ordnung."
        : "Nehmen Sie sich gern die Zeit, die Sie brauchen. Wenn Sie Fragen haben, sagen Sie mir einfach Bescheid. Auch ein Nein ist in Ordnung.",
      kosten,
    ].filter(Boolean);
  }

  if (stufe === "nein") {
    const beispiel = themen.length ? `, zum Beispiel ${themen[0]}` : "";
    return [
      du
        ? "danke, dass du mir geantwortet hast. Eine Mediation ist freiwillig, und ich respektiere deine Entscheidung."
        : "danke, dass Sie mir geantwortet haben. Eine Mediation ist freiwillig, und ich respektiere Ihre Entscheidung.",
      `${du ? "Magst du mir sagen, was dich daran stört?" : "Mögen Sie mir sagen, was Sie daran stört?"} Vielleicht passt ein kleinerer Schritt besser: Wir könnten erst einmal nur ein einziges Thema klären${beispiel}.`,
      kosten,
      `Falls ${du ? "du es dir" : "Sie es sich"} später anders ${du ? "überlegst" : "überlegen"}, gilt mein Vorschlag über ${ueber} weiter.`,
    ].filter(Boolean);
  }

  return [...einladungsAbsaetze({ art, anrede, themen, ueber }), kosten].filter(Boolean);
}
