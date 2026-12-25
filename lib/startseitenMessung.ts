// Welche Abschnitte der Startseite werden gesehen, und wo wird geklickt?
// Reihenfolge = Reihenfolge auf der Seite. Der Schluessel steht als
// `data-abschnitt` in app/[locale]/page.tsx, Kopf- und Fusszeile erkennt
// StartseitenMessung.tsx am <header>/<footer>.
export const ABSCHNITTE = {
  kopfzeile: "Kopfzeile (nur Klicks)",
  hero: "Hero",
  themenbuehne: "Themenbühne",
  einstieg: "Einstieg in drei Schritten",
  starterpaket: "Starterpaket",
  kurzcheck: "Kurz-Check (nur Ansichten)",
  mediatorsuche: "Mediator:innen-Suche",
  ersthilfe: "Der Anfang entscheidet",
  eingeladen: "Hinweis für Eingeladene",
  zweiwelten: "Zwei Welten",
  themen: "Wofür medipact gemacht ist",
  logbuch: "Konflikt-Logbuch",
  ablauf: "In 6 Schritten",
  faelle: "So klingt ein Ausgang",
  mission: "Mission",
  wussten: "Wussten Sie schon?",
  newsletter: "Newsletter",
  cta: "Schluss-CTA",
  fusszeile: "Fußzeile (nur Klicks)",
} as const;

export type Abschnitt = keyof typeof ABSCHNITTE;

/** Hier werden keine Klicks gezaehlt: Das Ziel verriete das Ergebnis des
 *  Checks (z. B. Anwaltsvermittlung bei harten Konflikten). */
export const OHNE_KLICKS: readonly string[] = ["kurzcheck"];

export const istAbschnitt = (wert: unknown): wert is Abschnitt =>
  typeof wert === "string" && Object.keys(ABSCHNITTE).includes(wert);
