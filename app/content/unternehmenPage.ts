// app/content/unternehmenPage.ts
//
// Landingpage /fuer-unternehmen: Ansprache von Personalabteilung und
// Geschäftsführung, die für ANDERE klären lassen.
//
// Abgrenzung: /konflikte/odr spricht Geschäftspartner und Gesellschafter an
// (Zielphrase „Mediation bei Geschäftspartnern"), /konflikte/arbeitsplatz die
// Beteiligten selbst, /ratgeber/wirtschaftsmediation erklärt den Begriff.
// Diese Phrasen hier nicht in Title oder H1 ziehen.
//
// Preise wie auf /preise (Einzelfall: pricing.py im Kern). Keine
// Wirkungszahlen, Kundenlogos oder Zitate, solange es keine echten gibt.

import { ERSTGESPRAECH_MINUTEN } from "@/lib/erstgespraech";

const TELEFON_ANZEIGE = "+49 1520 9942351";

export const unternehmenPageContent = {
  eyebrow: "Für Unternehmen",
  title: "Mediation für Unternehmen:",
  titleHighlight: "klären, bevor jemand kündigt.",
  intro:
    "Zwei Abteilungen reden nur noch über Tickets, eine Führungskraft und ihr Team kommen nicht mehr zusammen. medipact gibt der Klärung einen festen Ablauf: Jede Seite schildert ihre Sicht getrennt und neben dem Tagesgeschäft, eine neutrale Person begleitet das Verfahren.",

  primaryCta: { label: "Erstgespräch vereinbaren", href: "#erstgespraech" },
  secondaryCta: { label: "Was erfährt HR?", href: "#wer-sieht-was" },

  featuresTitle: "Wann Mediation im Unternehmen hilft",
  featuresIntro:
    "Sie passt, wenn die Beteiligten weiter miteinander arbeiten müssen und allein nicht mehr weiterkommen.",
  features: [
    {
      title: "Streit im Team",
      text: "Zwei Kolleg:innen oder zwei Abteilungen blockieren sich. Oft steckt dahinter eine ungeklärte Zuständigkeit, kein schlechter Charakter.",
    },
    {
      title: "Führungskraft und Team",
      text: "Gespräche unter vier Augen haben nichts gebracht, und die nächsthöhere Ebene gilt als parteiisch. Dann hilft jemand von außen.",
      link: { label: "Konflikte am Arbeitsplatz", href: "/konflikte/arbeitsplatz" },
    },
    {
      title: "Geschäftsführung und Betriebsrat",
      text: "Der Ton ist verhärtet, obwohl beide Seiten ein Ergebnis brauchen. Mediation ersetzt weder Betriebsvereinbarung noch Einigungsstelle, kann aber das Gespräch davor wieder möglich machen.",
    },
    {
      title: "Gesellschafter und Nachfolge",
      text: "Ein Patt unter Gesellschaftern oder eine Übergabe, bei der Familie und Firma durcheinandergeraten.",
      link: { label: "Mediation bei Geschäftspartnern", href: "/konflikte/odr" },
    },
  ],

  processTitle: "Vom Erstgespräch zur Vereinbarung",
  process: [
    {
      title: "Erstgespräch",
      text: `${ERSTGESPRAECH_MINUTEN} Minuten per Video oder Telefon, kostenlos. Sie schildern die Lage ohne Namen, wir sagen Ihnen, ob Mediation passt und was sie kostet.`,
    },
    {
      title: "Auftrag klären",
      text: "Ziel, Beteiligte und Rahmen legen wir mit der Person fest, die für den Konflikt zuständig ist. Auch, wer am Ende was erfährt.",
    },
    {
      title: "Beteiligte einladen",
      text: "Wir richten den Fall ein und laden die Beteiligten ein. Die Teilnahme ist freiwillig, und wer ablehnt, darf dadurch keine Nachteile haben.",
    },
    {
      title: "Getrennt schildern, gemeinsam klären",
      text: "Jede Seite schreibt zuerst für sich auf, worum es geht und was ihr wichtig ist. Danach geht es um die Punkte, die wirklich strittig sind.",
    },
    {
      title: "Vereinbarung",
      text: "Am Ende steht schriftlich, wer was bis wann tut. Sie gilt nur, wenn alle Beteiligten zustimmen.",
    },
  ],

  comparisonTitle: "Einzelfall oder laufender Bedarf",
  comparisonIntro:
    "Ein einzelner Konflikt hat einen Festpreis, den das Unternehmen trägt. Die Monatstarife sind für laufenden Bedarf gedacht.",
  comparisonPlans: [
    {
      title: "Einzelfall",
      status: "399 € bis 1.900 €, einmalig",
      features: [
        "399 € bei einem Konflikt im Arbeitsverhältnis",
        "1.200 € bei einem Vertragsstreit mit einem anderen Unternehmen",
        "1.900 € bei Team, Führung, Gesellschaftern oder Nachfolge",
        "Preis pro Fall, nicht pro Person",
      ],
      featured: true,
    },
    {
      title: "Business Light",
      status: "1.000 € im Monat",
      features: [
        "Bis zu 10 Mediationen im Monat",
        "Alle Konfliktarten, intern und mit Geschäftspartnern",
        "Für Mittelstand und einzelne HR-Teams",
      ],
    },
    {
      title: "Business und Premium",
      status: "5.000 € im Monat oder individuell",
      features: [
        "Business: bis zu 50 Mediationen im Monat",
        "Premium: Mediator:innen inklusive, feste Ansprechperson",
        "Premium mit individuellem Preis",
      ],
    },
  ],

  faqTitle: "Was Personalabteilungen fragen",
  faqs: [
    {
      question: "Was erfahren wir als Auftraggeber?",
      answer:
        "Beim Einzelfall wissen Sie, dass es den Fall gibt, wer beteiligt ist und was er kostet. Ein eigenes Konto im Fall hat die Personalabteilung nicht, sie liest also nicht mit. Die Vereinbarung bekommen Sie, wenn die Beteiligten sie weitergeben. Was für die Umsetzung bekannt sein muss, klären wir vor dem Start mit allen.",
    },
    {
      question: "Gilt das auch in den Monatstarifen?",
      answer:
        "Nicht automatisch. Ein Firmenkonto, mit dem Sie Fälle selbst verwalten, hat weitergehende Einsicht in die Fälle Ihres Unternehmens, auch in deren Inhalte. Soll HR nichts mitlesen, arbeiten wir ohne Firmenkonto. Das legen wir im Erstgespräch fest.",
    },
    {
      question: "Und wenn die Geschäftsführung selbst Teil des Konflikts ist?",
      answer:
        "Dann ist sie Beteiligte wie alle anderen. Sie sieht die gemeinsamen Schritte, aber nicht die vertraulichen Angaben der anderen Seite. Den Auftrag sollte in diesem Fall jemand geben, der nicht beteiligt ist.",
    },
    {
      question: "Können wir Mitarbeitende zur Teilnahme verpflichten?",
      answer:
        "Nein. Mediation ist freiwillig, und jede Person kann sie jederzeit beenden. Sie können die Teilnahme anbieten und Arbeitszeit dafür freigeben.",
    },
    {
      question: "Wie wählen Sie Mediator:innen aus?",
      answer:
        "Jede Person im Verzeichnis hat eine abgeschlossene Mediationsausbildung, wir haben ihre Angaben geprüft und sie persönlich kennengelernt.",
      link: { label: "So prüfen wir", href: "/mediator-finden#pruefung" },
    },
    {
      question: "Wann ist Mediation der falsche Weg?",
      answer:
        "Bei Verdacht auf Straftaten, Belästigung oder Diskriminierung muss der Arbeitgeber selbst handeln und schützen. Das lässt sich nicht an eine Mediation abgeben. Auch wenn die Entscheidung schon gefallen ist, sollte niemand zu einer Klärung eingeladen werden, die keine mehr ist.",
    },
  ],

  finalCtaTitle: "Lieber gleich sprechen?",
  finalCtaText: "Rufen Sie an. Für ein erstes Gespräch brauchen wir keine Namen und keine Unterlagen.",
  finalPrimaryCta: { label: TELEFON_ANZEIGE, href: "tel:+4915209942351" },
  finalCta: { label: "Alle Preise ansehen", href: "/preise" },
};
