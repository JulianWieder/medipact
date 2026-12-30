/**
 * Feste Texte fuer die Einladung an die andere Seite.
 *
 * Dieselbe Datei liegt in medipact und mandexis (kerno) unter
 * lib/einladungsvorlagen.ts: Aenderungen immer in beiden Repos machen.
 *
 * Regeln fuer die Texte: keine Vorwuerfe, keine Fristen oder Drohungen, keine
 * Rechtsauskunft. Kosten und Freiwilligkeit wie auf /eingeladen.
 */

export type EmpfaengerAnrede = "du" | "sie";
export type VorlagenArt = "trennung" | "nachbarschaft" | "erbschaft" | "geschaeft" | "allgemein";

type Vorlage = {
  label: string;
  ueberschrift: string;
  einstieg: Record<EmpfaengerAnrede, string>;
  /** Stehen hinter "Besprechen würde ich gern:", deshalb mit Artikel. */
  themen: string[];
};

export const EINLADUNGSVORLAGEN: Record<VorlagenArt, Vorlage> = {
  trennung: {
    label: "Trennung",
    ueberschrift: "Unsere Trennung in Ruhe klären",
    einstieg: {
      du: "bei unserer Trennung ist noch einiges offen. Ich möchte das gern in Ruhe mit dir klären, möglichst ohne Gericht.",
      sie: "bei unserer Trennung ist noch einiges offen. Ich möchte das gern in Ruhe mit Ihnen klären, möglichst ohne Gericht.",
    },
    themen: ["die Zeit mit den Kindern", "die Wohnung oder das Haus", "die Finanzen", "den Hausrat"],
  },
  nachbarschaft: {
    label: "Nachbarschaft",
    ueberschrift: "Ein Gespräch unter Nachbarn",
    einstieg: {
      du: "zwischen uns als Nachbarn ist etwas offen, das ich gern in Ruhe mit dir klären möchte. Mir liegt daran, dass wir gut nebeneinander wohnen können.",
      sie: "zwischen uns als Nachbarn ist etwas offen, das ich gern in Ruhe mit Ihnen klären möchte. Mir liegt daran, dass wir gut nebeneinander wohnen können.",
    },
    themen: ["die Ruhezeiten", "die Grundstücksgrenze", "Hecke und Bäume", "das Parken"],
  },
  erbschaft: {
    label: "Erbschaft",
    ueberschrift: "Das Erbe gemeinsam klären",
    einstieg: {
      du: "beim Erbe kommen wir allein gerade nicht weiter. Ich möchte mit dir eine Lösung finden, nach der wir noch gut miteinander reden können.",
      sie: "beim Erbe kommen wir allein gerade nicht weiter. Ich möchte mit Ihnen eine Lösung finden, nach der wir noch gut miteinander reden können.",
    },
    themen: ["das Haus", "die Aufteilung", "die persönlichen Erinnerungsstücke", "die laufenden Kosten"],
  },
  geschaeft: {
    label: "Wirtschaft",
    ueberschrift: "Vorschlag für ein klärendes Gespräch",
    einstieg: {
      du: "in unserer Zusammenarbeit gibt es einen offenen Punkt, den ich gern sachlich und zügig mit dir klären möchte.",
      sie: "in unserer Zusammenarbeit gibt es einen offenen Punkt, den ich gern sachlich und zügig mit Ihnen klären möchte.",
    },
    themen: ["die Leistung", "die Bezahlung", "die Termine", "die weitere Zusammenarbeit"],
  },
  allgemein: {
    label: "Anderes Thema",
    ueberschrift: "Einladung zu einem klärenden Gespräch",
    einstieg: {
      du: "zwischen uns ist etwas offen, das ich gern in Ruhe mit dir klären möchte.",
      sie: "zwischen uns ist etwas offen, das ich gern in Ruhe mit Ihnen klären möchte.",
    },
    themen: [],
  },
};

const GESCHAEFTLICH = new Set(["geschaeft", "odr", "b2b", "ecommerce", "schlichtung", "organisation", "arbeitsplatz"]);

/** Art eines Falls auf eine Vorlage abbilden; Unbekanntes bleibt allgemein. */
export function vorlagenArt(art: string | null | undefined): VorlagenArt {
  if (art === "trennung" || art === "nachbarschaft" || art === "erbschaft") return art;
  return art && GESCHAEFTLICH.has(art) ? "geschaeft" : "allgemein";
}

function aufzaehlen(teile: string[]): string {
  if (teile.length < 2) return teile.join("");
  return `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}`;
}

/** Absaetze der Nachricht, ohne Gruss. Beginnt klein (nach "Hallo …,"). */
export function einladungsAbsaetze({
  art,
  anrede,
  themen = [],
  anliegen = "",
  ueber = "",
}: {
  art: VorlagenArt;
  anrede: EmpfaengerAnrede;
  themen?: string[];
  /** Eigener Satz zum Anliegen, in kerno auf Wunsch von der KI vorgeschlagen. */
  anliegen?: string;
  /** Plattform, z. B. "medipact". Leer lassen, wo die Mail schon eine Marke traegt. */
  ueber?: string;
}): string[] {
  const du = anrede === "du";
  const mitte = [
    themen.length ? `Besprechen würde ich gern: ${aufzaehlen(themen)}.` : "",
    anliegen.trim(),
  ].filter(Boolean).join(" ");
  return [
    EINLADUNGSVORLAGEN[art].einstieg[anrede],
    mitte,
    `Deshalb schlage ich eine Mediation${ueber ? ` über ${ueber}` : ""} vor, also ein geordnetes Gespräch mit neutraler Unterstützung. Niemand entscheidet über uns. Am Ende gilt nur, was wir beide wollen.`,
    du
      ? "Die Teilnahme ist freiwillig. Schau es dir bitte in Ruhe an und entscheide dann."
      : "Die Teilnahme ist freiwillig. Bitte schauen Sie es sich in Ruhe an und entscheiden Sie dann.",
  ].filter(Boolean);
}

/** Nachricht ohne Gruss, fuer das Feld "Persönliche Nachricht" in kerno. */
export function einladungsNachricht(angaben: Parameters<typeof einladungsAbsaetze>[0]): string {
  const text = einladungsAbsaetze(angaben).join("\n\n");
  return text.charAt(0).toUpperCase() + text.slice(1);
}
