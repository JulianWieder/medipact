import { ratgeberBySlug } from "@/app/content/ratgeberArtikel";

// Passende Ratgeber-Artikel je kostenlosem Werkzeug (30.12.2026), gerendert von
// RatgeberLinks.tsx. Der Linktext ist die Suchphrase der Zielseite. Einen
// Artikel, den es nicht (mehr) gibt, meldet `gruppe` schon beim Build.

export type ArtikelGruppe = {
  titel: string;
  artikel: { label: string; href: string }[];
};

function gruppe(titel: string, eintraege: [slug: string, label: string][]): ArtikelGruppe {
  return {
    titel,
    artikel: eintraege.map(([slug, label]) => {
      if (!ratgeberBySlug[slug]) throw new Error(`werkzeugArtikel: kein Ratgeber-Artikel "${slug}"`);
      return { label, href: `/ratgeber/${slug}` };
    }),
  };
}

export const kostenrechnerArtikel: ArtikelGruppe[] = [
  gruppe("Kosten und Verfahren", [
    ["gericht-oder-mediation", "Gericht oder Mediation?"],
    ["mediation-kosten", "Was kostet ein Mediator?"],
    ["5-phasen-der-mediation", "Die 5 Phasen der Mediation"],
  ]),
  gruppe("Trennung und Scheidung", [
    ["scheidung-mediator-kosten", "Scheidung mit Mediator: Kosten"],
    ["scheidungsfolgenvereinbarung", "Scheidungsfolgenvereinbarung: Inhalt und Notarkosten"],
    ["was-steht-mir-bei-der-scheidung-zu", "Was steht mir bei der Scheidung zu?"],
    ["sorgerecht-und-umgangsrecht", "Sorgerecht und Umgang regeln"],
  ]),
  gruppe("Erbe und gemeinsames Haus", [
    ["erbstreit-loesen-ohne-gericht", "Erbstreit ohne Gericht lösen"],
    ["pflichtteil-einfordern", "Pflichtteil einfordern"],
    ["erbengemeinschaft-aufloesen", "Erbengemeinschaft auflösen"],
    ["haus-verkaufen-einer-will-nicht", "Haus verkaufen, wenn einer nicht will"],
  ]),
  gruppe("Nachbarschaft und Beruf", [
    ["hecke-nachbar-hoehe", "Wie hoch darf die Hecke des Nachbarn sein?"],
    ["weg-streit-mediation", "Streit in der Eigentümergemeinschaft"],
    ["kuendigung-ohne-gericht", "Kündigung: wie es ohne Gericht weitergeht"],
    ["wirtschaftsmediation", "Wirtschaftsmediation"],
  ]),
];

export const logbuchArtikel: ArtikelGruppe[] = [
  gruppe("Richtig festhalten", [
    ["konflikt-dokumentieren", "Konflikt dokumentieren: Streit-Tagebuch führen"],
    ["mobbing-tagebuch-fuehren", "Mobbing-Tagebuch mit Vorlage"],
    ["trennungsjahr-nachweisen", "Trennungsjahr nachweisen"],
    ["sorgerecht-und-umgangsrecht", "Umgangsprotokoll nach der Trennung"],
  ]),
  gruppe("Die Lage einschätzen", [
    ["schwelender-konflikt", "Schwelender Konflikt: Anzeichen"],
    ["akuter-konflikt-was-tun", "Akuter Konflikt: was tun?"],
    ["trennung-von-einem-narzissten", "Trennung von einem Narzissten"],
  ]),
  gruppe("Streit mit Nachbarn und Miterben", [
    ["hecke-nachbar-hoehe", "Wie hoch darf die Hecke des Nachbarn sein?"],
    ["kamin-nachbar-rauch", "Streit um Kaminrauch"],
    ["geschwister-streiten-ums-erbe", "Geschwister streiten ums Erbe"],
  ]),
];

export const eignungscheckArtikel: ArtikelGruppe[] = [
  gruppe("Den Konflikt verstehen", [
    ["konfliktarten", "Konfliktarten und Eskalationsstufen"],
    ["schwelender-konflikt", "Schwelender Konflikt: Anzeichen"],
    ["akuter-konflikt-was-tun", "Akuter Konflikt: was tun?"],
  ]),
  gruppe("Mediation kennenlernen", [
    ["was-ist-mediation", "Was ist Mediation?"],
    ["5-phasen-der-mediation", "Die 5 Phasen der Mediation"],
    ["was-ist-ein-mediator", "Was macht ein Mediator?"],
  ]),
  gruppe("Den Weg wählen", [
    ["gericht-oder-mediation", "Gericht oder Mediation?"],
    ["mediation-als-konfliktloesung", "Mediation als Konfliktlösung: Leitfaden"],
    ["mediation-kosten", "Was kostet ein Mediator?"],
  ]),
];

export const einladungArtikel: ArtikelGruppe[] = [
  gruppe("Partnerin oder Partner einladen", [
    ["ich-will-mich-trennen", "„Ich will mich trennen“ aussprechen"],
    ["trennung-in-wuerde", "Trennung in Würde"],
    ["scheidung-mediator-kosten", "Scheidung mit Mediator: Kosten"],
  ]),
  gruppe("Geschwister und Miterben einladen", [
    ["geschwister-streiten-ums-erbe", "Geschwister streiten ums Erbe"],
    ["erbengemeinschaft-aufloesen", "Erbengemeinschaft auflösen"],
    ["haus-verkaufen-einer-will-nicht", "Haus verkaufen, wenn einer nicht will"],
  ]),
  gruppe("Nachbarn und Geschäftspartner einladen", [
    ["kamin-nachbar-rauch", "Streit um Kaminrauch"],
    ["weg-streit-mediation", "Streit in der Eigentümergemeinschaft"],
    ["auftrag-schiefgelaufen-anzahlung", "Auftrag schiefgelaufen, Anzahlung weg"],
  ]),
  gruppe("Zum Weiterschicken", [
    ["was-ist-mediation", "Was ist Mediation?"],
    ["was-ist-ein-mediator", "Was macht ein Mediator?"],
    ["5-phasen-der-mediation", "Die 5 Phasen der Mediation"],
  ]),
];

/** Die kostenlosen Werkzeuge, wie sie unter jedem Ratgeber-Artikel stehen. */
export type Werkzeug = { titel: string; text: string; href: string };

const RECHNER_ART: Record<string, string> = {
  "Trennung & Scheidung": "trennung",
  "Familie & Erbe": "erbschaft",
  Nachbarschaft: "nachbarschaft",
  Wirtschaftsmediation: "odr",
};

// Hier geht es um Machtgefälle oder Angst: nicht zum Einladen auffordern.
const OHNE_EINLADUNG = new Set(["trennung-von-einem-narzissten", "mobbing-tagebuch-fuehren"]);

export function werkzeugeFuer(artikel: {
  slug: string;
  category: string;
  related: { href: string }[];
}): Werkzeug[] {
  // Nennt der Artikel selbst eine Rechner-Variante (?art=…), gilt die.
  const eigene = artikel.related.find((r) => r.href.startsWith("/kostenrechner?"))?.href;
  const art = RECHNER_ART[artikel.category];
  return [
    {
      titel: "Kostenrechner",
      text: "Was der Streit vor Gericht kosten würde und was eine Mediation kostet.",
      href: eigene ?? (art ? `/kostenrechner?art=${art}` : "/kostenrechner"),
    },
    {
      titel: "Konflikt-Logbuch",
      text: "Vorfälle, Gespräche und Absprachen mit Datum festhalten.",
      href: "/konflikt-logbuch",
    },
    {
      titel: "Eignungscheck",
      text: "8 Fragen, die zeigen, ob Mediation zu Ihrem Konflikt passt.",
      href: "/eignungscheck",
    },
    ...(OHNE_EINLADUNG.has(artikel.slug)
      ? []
      : [
          {
            titel: "Einladungs-Helfer",
            text: "Eine fertige Nachricht, um die andere Seite einzuladen.",
            href: "/andere-seite-einladen#gegenseite-einladen",
          },
        ]),
  ];
}
