// 08.11.2026: "mediation versus gerichtsverfahren kosten und dauer" (91 Impr,
// GSC 07.08.–06.11.) landete auf /kostenrechner (Pos 53). Dieser Artikel ist
// jetzt die Zielseite für den Vergleich: Tabelle Kosten/Dauer/Ergebnis/
// Vertraulichkeit früh im Text, Title/Description auf die Query. Der
// Kostenrechner verlinkt prominent hierher und umgekehrt. Stundensatz-Spanne
// wie in mediation-kosten (Familie/Erbe), keine medipact-Preise.

import type { RatgeberArticle } from "./types";

export const article: RatgeberArticle = {
  slug: "gericht-oder-mediation",
  category: "Mediation",
  title: "„Wir sehen uns vor Gericht“ – warum dieser Satz teuer wird und was wirklich hilft",
  metaTitle: "Mediation vs. Gerichtsverfahren: Kosten & Dauer im Vergleich",
  description:
    "Mediation oder Gerichtsverfahren? Kosten, Dauer, Ergebnis und Vertraulichkeit im direkten Vergleich – und wann der Weg vor Gericht trotzdem richtig ist.",
  eyebrow: "Ratgeber · Mediation",
  updated: "2026-11-29",
  intro:
    "„Wir sehen uns vor Gericht.“ Der Satz fühlt sich stark an. Nach Gerechtigkeit. Nach: Jetzt wird das endlich geklärt. Aber zwischen diesem Satz und einem Urteil liegen Monate oder Jahre, eine Rechnung, die du heute nicht kennst – und ein Ausgang, den dir niemand versprechen kann. Dieser Artikel zeigt, was vor Gericht wirklich passiert. Und welchen Weg du gehen kannst, bevor du diesen Satz aussprichst.",
  kurz:
    "Vor Gericht entscheidet ein Fremder, und wer verliert, zahlt im Zivilprozess in der Regel beide Seiten. In der Mediation entscheidet ihr selbst, meist schneller und zu planbaren Kosten. Sie setzt aber voraus, dass beide mitmachen.",
  blocks: [
    {
      type: "paragraph",
      text: "Du bist im Recht. Da bist du sicher. Der Nachbar hat den Zaun versetzt, der Geschäftspartner die Vereinbarung gebrochen, die Miterbin blockiert das Haus. Jeder, dem du die Geschichte erzählst, sagt dasselbe: Das kannst du dir nicht gefallen lassen. Also zum Anwalt. Klage einreichen. Der Richter wird das schon sehen wie du.",
    },
    {
      type: "paragraph",
      text: "Wird er vielleicht. Vielleicht auch nicht. Und genau da beginnt das Problem.",
    },
    { type: "heading", text: "Mediation vs. Gerichtsverfahren: Kosten und Dauer im Vergleich" },
    {
      type: "table",
      caption: "Mediation und Gerichtsverfahren im Vergleich: Kosten, Dauer, Ergebnis, Vertraulichkeit",
      headers: ["Merkmal", "Gerichtsverfahren", "Mediation"],
      rows: [
        [
          "Kosten",
          "Richten sich nach dem Streitwert: Gericht, eigener Anwalt, oft ein Gutachten. Wer verliert, zahlt in der Regel auch die gesetzlichen Anwaltskosten der Gegenseite.",
          "Stundensatz (im privaten Bereich etwa 150–250 € pro Stunde) oder Festpreis, meist zwischen beiden Seiten geteilt. Kein Risiko, die Gegenseite zu bezahlen.",
        ],
        [
          "Dauer",
          "Erste Instanz häufig viele Monate, mit Gutachten oder Berufung oft mehrere Jahre.",
          "Meist einige Wochen bis wenige Monate – je nachdem, wie viele Themen zu klären sind.",
        ],
        [
          "Wer entscheidet",
          "Eine Richterin oder ein Richter, nach Beweislage.",
          "Die Beteiligten selbst. Die Mediatorin führt das Verfahren, entscheidet aber nichts.",
        ],
        [
          "Ergebnis",
          "Urteil oder Beschluss, oft Alles-oder-nichts. Muss notfalls vollstreckt werden.",
          "Vereinbarung entlang der Interessen beider Seiten. Ein Vertrag; bei Bedarf notariell beurkundet und damit vollstreckbar.",
        ],
        [
          "Vertraulichkeit",
          "Verhandlungen sind grundsätzlich öffentlich (Familiensachen ausgenommen).",
          "Vertraulich; die Mediatorin ist gesetzlich zur Verschwiegenheit verpflichtet.",
        ],
        [
          "Beziehung danach",
          "Meist zusätzlich belastet – es gibt Sieger und Verlierer.",
          "Bleibt eher erhalten, weil beide der Lösung zugestimmt haben.",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Was ein Gerichtsverfahren in deinem Fall konkret kosten würde – nach den gesetzlichen Gebührentabellen, mit jeder Position –, rechnet der [Kostenrechner](/kostenrechner) aus und stellt die Kosten einer Mediation daneben. Die Tabelle zeigt die Unterschiede, der Rest dieses Artikels, warum sie im Alltag so viel ausmachen.",
    },
    {
      type: "cta",
      text: "Kosten für deinen Fall berechnen",
      href: "/kostenrechner",
    },
    { type: "heading", text: "Was dir vorher niemand sagt: Recht haben ist nicht Recht bekommen" },
    {
      type: "paragraph",
      text: "Vor Gericht zählt nicht, was passiert ist. Es zählt, was du beweisen kannst. Das Gespräch, in dem alles zugesagt wurde? Ohne Zeugen schwer zu belegen. Die Zeugin, die dabei war? Erinnert sich nach zwei Jahren anders, als du hoffst. Der Richter kennt weder dich noch deine Geschichte – er kennt die Akte. Und er entscheidet nach Beweislast, nicht nach Bauchgefühl. Juristen haben dafür einen alten Spruch: Vor Gericht und auf hoher See ist man in Gottes Hand. Sie sagen ihn nicht ohne Grund.",
    },
    { type: "heading", text: "Die Rechnung kommt doppelt" },
    {
      type: "paragraph",
      text: "Gerichts- und Anwaltskosten richten sich nach dem Streitwert. Je mehr auf dem Spiel steht, desto teurer wird jeder Schritt – dein Anwalt, der Anwalt der Gegenseite, das Gericht, oft noch ein Sachverständigengutachten obendrauf. Und jetzt der Teil, den viele erst verstehen, wenn es zu spät ist: Verlierst du den Prozess, zahlst du in aller Regel nicht nur deine eigenen Kosten, sondern auch die der Gegenseite. Du kannst also im Recht sein, einen Formfehler oder ein Beweisproblem haben – und am Ende die komplette Rechnung beider Seiten tragen.",
    },
    {
      type: "callout",
      text: "Prozesskostenrisiko heißt: Du wettest dein Geld auf einen Ausgang, den niemand kennt. Wer verliert, zahlt meist alles – auch die Anwälte der Gegenseite.",
    },
    { type: "heading", text: "Und es dauert. Länger, als du denkst." },
    {
      type: "paragraph",
      text: "Klage einreichen heißt nicht, dass es losgeht. Es heißt: warten. Auf den ersten Termin, auf Schriftsatzfristen, auf das Gutachten, auf den nächsten Termin, der verschoben wird. Erstinstanzliche Verfahren ziehen sich häufig über viele Monate – und wenn eine Seite in Berufung geht, reden wir über Jahre. Jahre, in denen der Konflikt nicht gelöst ist, sondern eingefroren. Jahre, in denen du jedem Brief vom Gericht mit Herzklopfen entgegensiehst. Der Streit läuft nicht neben deinem Leben. Er läuft mittendrin.",
    },
    {
      type: "heading",
      text: "Der Denkfehler dahinter: Aktivität fühlt sich an wie Fortschritt",
    },
    {
      type: "paragraph",
      text: "In diesen Monaten passiert ununterbrochen etwas. Ein Schriftsatz geht raus, eine Frist läuft, der Anwalt ruft an, die Gegenseite antwortet, du sammelst Belege, du liest alte Nachrichten zum dritten Mal. Das kostet Zeit und Kraft, und es fühlt sich an, als kämpftest du für deine Sache. Die unangenehme Wahrheit: beschäftigt sein ist nicht dasselbe wie vorankommen. Der siebte Schriftsatz bringt dich der Lösung nicht näher als der sechste – er verlängert nur die Akte.",
    },
    {
      type: "paragraph",
      text: "Das ist keine Schwäche deines Anwalts, sondern die Bauart des Verfahrens. Ein Prozess ist dafür gebaut, Positionen auszutauschen, bis ein Dritter entscheidet. Er produziert deshalb sehr viel Vorgang und sehr wenig Annäherung. Wer aus einem Streit wieder herauskommen will, muss irgendwann die Frage wechseln: nicht mehr ‚Was kann ich als Nächstes tun?‘, sondern ‚Was davon bringt mich tatsächlich weiter?‘",
    },
    {
      type: "callout",
      text: "Ein einfacher Test: Schreib auf, was du in den letzten vier Wochen für diesen Streit getan hast. Daneben, was sich dadurch verändert hat. Bei den meisten bleibt die zweite Spalte leer.",
    },
    { type: "heading", text: "Selbst wenn du gewinnst" },
    {
      type: "paragraph",
      text: "Sagen wir, es läuft gut. Du bekommst dein Urteil. Was du damit noch nicht hast: dein Geld. Ein Urteil muss vollstreckt werden – und wenn bei der Gegenseite nichts zu holen ist, hast du gewonnen und stehst trotzdem mit leeren Händen da. Was du danach sicher nicht mehr hast: eine Beziehung zur Gegenseite. Der Nachbar wohnt aber weiter nebenan. Die Miterbin bleibt deine Schwester. Der Geschäftspartner sitzt weiter im selben Markt, manchmal im selben Büro. Warum ein Urteil oft zu spät käme, zeigt der Fall [Auftrag schiefgelaufen, Anzahlung weg](/ratgeber/auftrag-schiefgelaufen-anzahlung). Ein Prozess kennt nur Sieger und Verlierer – und produziert erstaunlich oft zwei Verlierer.",
    },
    {
      type: "paragraph",
      text: "Und noch etwas entscheidet das Gericht nie: was du eigentlich brauchst. Ein Urteil beantwortet die Rechtsfrage. Es beantwortet nicht, wie ihr das Haus fair aufteilt, wie die Übergabe der Firma weitergeht oder wie ihr euch künftig am Gartenzaun begegnet. Alles oder nichts – dazwischen gibt es vor Gericht wenig.",
    },
    { type: "heading", text: "Es geht auch anders: Online-Mediation" },
    {
      type: "paragraph",
      text: "Mediation dreht die Logik um. Statt dass ein Dritter über euch entscheidet, erarbeitet ihr die Lösung selbst – mit einem neutralen Mediator, der das Verfahren führt. Das Ergebnis ist keine Niederlage für eine Seite, sondern eine Vereinbarung, die beide unterschreiben, weil sie für beide funktioniert. Und online fällt dabei genau das weg, was viele vom ersten Schritt abhält: Niemand muss der Gegenseite in einem Raum gegenübersitzen. Kein gemeinsamer Termin in einer fremden Kanzlei, keine Anreise, kein Aufschieben, bis es eskaliert ist.",
    },
    {
      type: "list",
      items: [
        "Wochen statt Jahre: Ein strukturiertes Verfahren mit klaren Schritten – nicht der Rhythmus überlasteter Gerichte.",
        "Vertraulich statt öffentlich: Was ihr besprecht, bleibt zwischen euch. Ein Gerichtsverfahren ist grundsätzlich öffentlich.",
        "Ihr entscheidet – nicht ein Dritter: Keine Alles-oder-nichts-Entscheidung, sondern eine Lösung entlang eurer Interessen.",
        "Planbare Kosten statt Streitwert-Spirale: keine Wette auf den Ausgang, kein Risiko, die Anwälte beider Seiten zu bezahlen.",
        "Beziehung erhalten statt verbrennen: entscheidend, wenn man sich weiter begegnet – als Familie, Nachbarn oder Geschäftspartner.",
      ],
    },
    {
      type: "paragraph",
      text: "Und falls die andere Seite schon einen Anwalt eingeschaltet hat: Auch dann ist eine Mediation nicht vom Tisch. Entscheidend ist, wie der Vorschlag ankommt – nicht als Rückzug, sondern als gemeinsames Angebot, den Ort des Streits zu wechseln. Oft hilft es, wenn nicht du selbst, sondern eine neutrale Stelle einlädt. Was vom Gegner kommt, wird im Streit zuerst misstrauisch gelesen.",
    },
    { type: "heading", text: "Warum medipact?" },
    {
      type: "paragraph",
      text: "medipact ist Online-Mediation als geführtes Verfahren. Du beschreibst deinen Konflikt, medipact lädt die andere Seite ein – neutral und wertschätzend, damit aus der Einladung kein neuer Streit wird. Danach führt dich die Plattform Schritt für Schritt durch die [fünf Phasen der Mediation](/ratgeber/5-phasen-der-mediation): vom Auftakt über die Themen und Interessen bis zur Vereinbarung, die am Ende beide Seiten tragen.",
    },
    {
      type: "list",
      items: [
        "Der Mensch im Mittelpunkt: Ein erfahrener Mediator begleitet dein Verfahren; ein strukturierter, digitaler Prozess ordnet Eingaben, fasst Phasen zusammen und bereitet Optionen vor. Die Entscheidungen trefft ihr.",
        "Bewährte Methoden: medipact arbeitet mit anerkannten Mediationsansätzen wie dem Harvard-Konzept oder der Shuttle-Mediation – passend zum Konflikt, nicht nach Schema F.",
        "In deinem Tempo: Du antwortest, wann du klar denken kannst – abends, am Wochenende, nach dem ersten Ärger. Nicht dann, wenn ein Termin es diktiert.",
        "Transparenter [Preis](/ratgeber/mediation-kosten): Du kennst die Kosten, bevor du startest. Keine offene Stundenuhr, kein Streitwert-Risiko.",
        "Für die Konflikte, die wirklich wehtun: [Trennung](/scheidungsmediation), [Erbschaft](/konflikte/erbschaft), [Nachbarschaft](/konflikte/nachbarschaft) und [geschäftliche Konflikte](/ratgeber/wirtschaftsmediation).",
        "Alles dokumentiert: Jeder Schritt ist festgehalten – bis zur Abschlussvereinbarung, die ihr gemeinsam formuliert.",
      ],
    },
    {
      type: "callout",
      text: "Eine faire Lösung ist kein Zufall und kein Glücksfall vor Gericht. Sie ist das Ergebnis eines guten Verfahrens.",
    },
    { type: "heading", text: "Wann das Gericht trotzdem der richtige Ort ist" },
    {
      type: "paragraph",
      text: "Ehrlichkeit gehört dazu: Es gibt Situationen, in denen du vor Gericht gehörst. Wenn du Schutz brauchst – etwa bei Gewalt oder Bedrohung. Wenn es eilt und nur eine einstweilige Verfügung hilft. Wenn die Gegenseite jedes Gespräch verweigert. Oder wenn Fristen wie die Verjährung drohen – das klärst du am besten früh mit einer Anwältin oder einem Anwalt. Mediation ersetzt keine Rechtsberatung, und dieser Artikel auch nicht. Aber in sehr vielen Konflikten ist der Gang vor Gericht nicht der erste nötige Schritt – sondern der teuerste letzte.",
    },
    {
      type: "cta",
      text: "Pakete und Preise ansehen",
      href: "/preise",
    },
  ],
  faq: [
    {
      question: "Was passiert, wenn man einen Gerichtsprozess verliert?",
      answer:
        "Wer einen Zivilprozess verliert, trägt in der Regel die gesamten Verfahrenskosten – Gerichtskosten, die eigenen Anwaltskosten und die gesetzlichen Anwaltskosten der Gegenseite. Bei hohen Streitwerten summiert sich das schnell auf mehrere Tausend Euro.",
    },
    {
      question: "Wie lange dauert ein Gerichtsverfahren in Deutschland?",
      answer:
        "Das hängt stark von Gericht, Komplexität und Beweisaufnahme ab: Erstinstanzliche Zivilverfahren dauern häufig viele Monate, mit Gutachten oder Berufung oft mehrere Jahre. Eine Mediation ist meist in Wochen abgeschlossen.",
    },
    {
      question: "Kann Mediation ein Gerichtsverfahren ersetzen?",
      answer:
        "In vielen Konflikten ja: Einigen sich die Parteien in der Mediation, ist ein Prozess überflüssig. Scheitert die Mediation, bleibt der Rechtsweg offen – verbaut wird durch den Versuch also nichts.",
    },
    {
      question: "Ist das Ergebnis einer Mediation rechtlich bindend?",
      answer:
        "Die Abschlussvereinbarung ist ein Vertrag und damit für beide Seiten verbindlich. Für einzelne Themen – etwa die Scheidung selbst oder Immobilienübertragungen – sind zusätzlich notarielle oder gerichtliche Schritte nötig; darauf weist ein seriöses Verfahren hin.",
    },
    {
      question: "Was kostet ein Rechtsstreit im Vergleich zur Mediation?",
      answer:
        "Prozesskosten wachsen mit dem Streitwert und sind vorab kaum kalkulierbar, zumal der Verlierer meist beide Seiten bezahlt. Online-Mediation bei medipact hat einen transparenten, vorab bekannten Preis und ist in den meisten Fällen deutlich günstiger.",
    },
  ],
  related: [
    { label: "Was steht mir bei der Scheidung zu?", href: "/ratgeber/was-steht-mir-bei-der-scheidung-zu" },
    { label: "Kostenrechner: Gericht oder Mediation?", href: "/kostenrechner" },
    { label: "Was kostet eine Mediation?", href: "/ratgeber/mediation-kosten" },
    { label: "Was ist Mediation?", href: "/ratgeber/was-ist-mediation" },
    { label: "Die 5 Phasen der Mediation", href: "/ratgeber/5-phasen-der-mediation" },
    { label: "Online Dispute Resolution (ODR): Streit digital beilegen", href: "/ratgeber/online-dispute-resolution" },
    { label: "So funktioniert medipact: Die Methode", href: "/methode" },
  ],
};
