// Ziel-Suchbegriffe: "erbstreit lösen ohne gericht", "erbengemeinschaft
// streit lösen", "erbauseinandersetzung ohne gericht".
// 08.11.2026 dazu (GSC 07.08.–06.11., Seite Pos 11,4): "erbstreit ohne gericht"
// (Pos 17), "erbengemeinschaft streit schlichten ohne gericht" (19),
// "erbengemeinschaft konfliktlösung ohne gericht" (19,6) – je ein H2.
// Zielseite des Erb-Clusters: andere Erb-Seiten verlinken mit Anchor
// "Erbstreit ohne Gericht lösen" hierher.
//
// Pillar des Erb-Clusters. Vertiefung zum Pflichtteil steht bewusst in einem
// eigenen Artikel (pflichtteil-einfordern), damit beide Suchintentionen eine
// eigene URL bekommen und sich nicht kannibalisieren.
//
// Preise aus backend/app/pricing.py: erbschaft = 399 € "once", d.h. nur die
// anlegende Partei zahlt, die übrigen Erben zahlen nichts. Bei
// Preisänderungen hier UND auf /preise nachziehen.
//
// Rechtliche Angaben (Teilungsversteigerung, Fristen, Erbengemeinschaft)
// bewusst ohne Beträge und ohne Fristenzahlen formuliert – vor
// Veröffentlichung juristisch gegenlesen.
// Ausnahmen seit 12.12.2026 (KI-Übersicht zitiert die Seite, Fragen nach
// Dauer/Kosten): grobe Spannen in "Wie lange dauert …" und "Wer trägt die
// Kosten …" (Beispiel 100.000 € Streitwert, GKG/RVG 1. Instanz grob
// gerechnet, Gutachten nicht enthalten) und die regelmäßige Verjährung des
// Pflichtteils (3 Jahre, §§ 195, 199 BGB).
// 14.12.2026 – Snippet doch neu: Seite Pos 7, 123 Impr, 0 Klicks; Queries
// "erbstreit ohne gericht", "erbengemeinschaft streit schlichten ohne
// gericht", "erbengemeinschaft konfliktlösung ohne gericht" auf Pos 7–14.
// H1, metaTitle und Description greifen die Phrasen jetzt wörtlich auf.
// Inhalt unverändert. Interne Links aus /konflikte/erbschaft und den drei
// Erb-Cases mit Anchor "Erbstreit ohne Gericht lösen".

import type { RatgeberArticle } from "./types";

export const article: RatgeberArticle = {
  slug: "erbstreit-loesen-ohne-gericht",
  category: "Familie & Erbe",
  title: "Erbstreit ohne Gericht lösen: Streit in der Erbengemeinschaft schlichten",
  // 14.12.2026: Suchphrasen wörtlich (siehe Kopfkommentar).
  metaTitle: "Erbstreit ohne Gericht lösen: Erbengemeinschaft schlichten",
  description:
    "Erbstreit ohne Gericht? So schlichten Sie Streit in der Erbengemeinschaft: 5 Wege zur Konfliktlösung ohne Gericht, mit Dauer und Kosten. Mediation: 399 €.",
  eyebrow: "Ratgeber · Familie & Erbe",
  updated: "2026-12-25",
  intro:
    "Ein Erbstreit ist selten ein reiner Streit ums Geld. Es geht um Anerkennung, um alte Rollen zwischen Geschwistern und um die Frage, wer sich damals gekümmert hat. Genau deshalb lassen sich Erbstreitigkeiten vor Gericht oft nur formal beenden – und emotional gar nicht. Dieser Artikel zeigt, wie eine außergerichtliche Einigung abläuft, was sie kostet und wann sie nicht mehr funktioniert.",
  kurz:
    "Ohne Gericht geht es per Gespräch, Mediation oder Vermittlung durch einen Notar. In allen drei Fällen müssen am Ende alle Erben zustimmen. Bei medipact kostet die Mediation 399 € für den ganzen Fall.",
  blocks: [
    {
      type: "heading",
      text: "Warum Erbstreitigkeiten so oft eskalieren",
    },
    {
      type: "paragraph",
      text: "Beim Erbe treffen drei Dinge gleichzeitig aufeinander: eine Trauersituation, unklare oder als ungerecht empfundene Regelungen und eine Zwangsgemeinschaft, die niemand gewählt hat. Miterben müssen gemeinsam entscheiden, obwohl sie sich unter Umständen seit Jahren nicht verstehen – und eine einzige Person kann jede Entscheidung blockieren. Das Ergebnis ist häufig ein Stillstand, in dem eine Immobilie leer steht, an Wert verliert und trotzdem Kosten verursacht.",
    },
    {
      type: "paragraph",
      text: "Dazu kommt: Was auf dem Tisch verhandelt wird, ist selten das eigentliche Thema. Wer über den Wert des Elternhauses streitet, streitet oft darüber, wer die letzten Jahre die Pflege übernommen hat und ob das je anerkannt wurde. Ein Gericht kann diese Frage nicht beantworten – es kann nur den Verkehrswert feststellen.",
    },
    {
      type: "list",
      items: [
        "Immobilien: Einer will halten, einer verkaufen, einer selbst einziehen – und alle drei müssen zustimmen.",
        "Pflegeleistungen: Wer jahrelang gepflegt hat, erwartet einen Ausgleich; die Geschwister sehen das anders.",
        "Vorempfänge: Schenkungen zu Lebzeiten an ein Kind gelten den anderen als längst erhaltener Erbteil.",
        "Testament: Formulierungen sind unklar, oder eine Seite zweifelt die Wirksamkeit an.",
        "Hausrat und Erinnerungsstücke: Objektiv geringwertig, emotional der härteste Streitpunkt.",
        "Unternehmensnachfolge: Wer übernimmt den Familienbetrieb, wer wird ausgezahlt, welche Rolle behalten die Eltern?",
      ],
    },
    {
      type: "heading",
      text: "Was ein Gerichtsverfahren im Erbstreit tatsächlich bedeutet",
    },
    {
      type: "paragraph",
      text: "Der ungünstigste Ausgang eines blockierten Erbstreits um eine Immobilie ist die Teilungsversteigerung: Jeder Miterbe kann sie beantragen, wenn keine Einigung zustande kommt. Der Nachlass wird dadurch zwar teilbar – meist aber zu einem Preis, der unter dem liegt, was ein normaler Verkauf gebracht hätte. Am Ende verlieren rechnerisch alle Beteiligten, und die Familienbeziehungen sind zusätzlich zerstört.",
    },
    {
      type: "paragraph",
      text: "Auch ohne Versteigerung gilt: Anwalts- und Gerichtskosten richten sich nach dem Wert des Nachlasses. Bei einer Immobilie im Nachlass ist dieser Wert hoch – die Kosten entsprechend. Und weil in Erbverfahren häufig Gutachten nötig werden, ziehen sich die Verfahren über Jahre. Das Geld, um das gestritten wird, schrumpft währenddessen.",
    },
    {
      type: "heading",
      text: "Wie lange dauert ein Erbstreit vor Gericht?",
    },
    {
      type: "paragraph",
      text: "Eine Klage in erster Instanz dauert vor dem Landgericht meist ein knappes Jahr bis eineinhalb Jahre. Muss ein Gutachten etwa zum Wert einer Immobilie eingeholt werden, kommen oft mehrere Monate hinzu; legt eine Seite Berufung ein, noch einmal ein Jahr oder mehr. Erbstreitigkeiten über mehrere Instanzen dauern deshalb nicht selten zwei bis fünf Jahre. Eine Teilungsversteigerung zieht sich ebenfalls häufig über ein Jahr.",
    },
    {
      type: "paragraph",
      text: "Eine Mediation braucht in der Regel wenige Wochen bis einige Monate, je nachdem, wie viele Erben beteiligt sind und ob erst eine Bewertung des Nachlasses nötig ist. Den Takt bestimmen die Erben selbst, nicht der Terminkalender eines Gerichts. Das sind Erfahrungswerte, keine Zusage: Wie lange es im Einzelfall dauert, hängt vom Gericht, vom Nachlass und von der Bereitschaft aller Beteiligten ab.",
    },
    {
      type: "heading",
      text: "Erbstreit ohne Gericht: Diese Wege gibt es",
    },
    {
      type: "paragraph",
      text: "„Ohne Gericht“ heißt nicht „ohne Hilfe“. Zwischen dem Gespräch am Küchentisch und der Klage liegen mehrere Wege, die sich darin unterscheiden, wer am Ende entscheidet – die Erben selbst oder eine dritte Person.",
    },
    {
      type: "list",
      items: [
        "Direkte Verhandlung: Funktioniert, solange alle noch miteinander reden und die Werte weitgehend unstrittig sind. Am besten mit gemeinsamem Nachlassverzeichnis und schriftlichem Ergebnis.",
        "Mediation: Eine neutrale Person führt durch das Gespräch, entscheidet aber nichts. Die Erben erarbeiten die Lösung selbst – deshalb hält sie in der Regel auch.",
        "Notarielle Vermittlung: Auf Antrag eines Miterben kann ein Notar die Auseinandersetzung vermitteln und einen Teilungsplan vorschlagen (§§ 363 ff. FamFG). Er kann aber keine Einigung erzwingen – widerspricht ein Erbe, stockt das Verfahren.",
        "Schiedsverfahren: Ein privates Schiedsgericht entscheidet verbindlich anstelle des staatlichen Gerichts. Voraussetzung ist eine Schiedsvereinbarung aller Erben oder eine Schiedsklausel im Testament.",
        "Anwaltlicher Vergleich: Die Anwälte beider Seiten handeln einen Vergleich aus. Das bleibt außergerichtlich, wird aber schnell teuer, weil jede Seite ihre eigene Vertretung bezahlt.",
      ],
    },
    {
      type: "heading",
      text: "Erbengemeinschaft: Streit schlichten ohne Gericht",
    },
    {
      type: "paragraph",
      text: "In der [Erbengemeinschaft](/ratgeber/erbengemeinschaft-aufloesen) gehört der Nachlass allen gemeinsam. Über die laufende Verwaltung – Reparaturen, Vermietung, Nebenkosten – entscheidet die Mehrheit nach Erbquoten; für die endgültige Aufteilung müssen dagegen alle zustimmen. Genau deshalb kann eine einzige Person die Auseinandersetzung blockieren. Was hinter einer solchen Blockade unter Geschwistern meist steckt, beschreibt [Geschwister streiten ums Erbe](/ratgeber/geschwister-streiten-ums-erbe); geht es um eine Immobilie, lesen Sie [Erbengemeinschaft: Haus verkaufen, wenn einer nicht will](/ratgeber/haus-verkaufen-einer-will-nicht).",
    },
    {
      type: "paragraph",
      text: "Wer den Streit schlichten will, trennt am besten das Dringende vom Endgültigen: Zuerst eine Übergangsregelung für die laufenden Kosten und die Nutzung der Immobilie, damit kein Schaden entsteht, während verhandelt wird. Dann ein gemeinsames Nachlassverzeichnis und eine Bewertung durch eine Person, die alle akzeptieren. Erst danach geht es um die Verteilung.",
    },
    {
      type: "heading",
      text: "Erbengemeinschaft: Konfliktlösung ohne Gericht – der Ablauf",
    },
    {
      type: "paragraph",
      text: "Eine Erbmediation folgt einer festen Reihenfolge, die verhindert, dass zu früh über Zahlen gesprochen wird. Genau daran scheitern Verhandlungen am Küchentisch: Es liegt sofort ein Vorschlag auf dem Tisch, jemand fühlt sich übergangen, und das Gespräch kippt.",
    },
    {
      type: "list",
      items: [
        "Getrennte Fallaufnahme: Jede Seite schildert ihre Sicht zunächst allein und schriftlich – niemand muss dem anderen gegenübersitzen.",
        "Bestandsaufnahme: Was gehört zum Nachlass, welche Werte sind unstrittig, wo gehen die Einschätzungen auseinander?",
        "Interessen statt Positionen: Nicht „ich will das Haus“, sondern warum – Sicherheit, Erinnerung, Altersvorsorge, Anerkennung.",
        "Optionen entwickeln: Übernahme mit Ausgleichszahlung, Verkauf mit Vorkaufsrecht, Vermietung auf Zeit, Ratenlösung.",
        "Vereinbarung: Wer übernimmt was, wer zahlt wann, was passiert mit dem Hausrat – schriftlich und konkret.",
      ],
    },
    {
      type: "callout",
      text: "Der wichtigste Schritt ist die gemeinsame Bewertungsgrundlage. Solange jede Seite ihr eigenes Wertgutachten mitbringt, wird über Gutachten gestritten statt über Lösungen. Einigen Sie sich zuerst darauf, wer bewertet – dann auf das Ergebnis.",
    },
    {
      type: "heading",
      text: "Was ist, wenn die Erben nicht mehr miteinander sprechen?",
    },
    {
      type: "paragraph",
      text: "Das ist eher der Normalfall als die Ausnahme – und kein Ausschlussgrund. Ein Online-Verfahren ist dafür sogar besser geeignet als ein gemeinsamer Termin: Jede Seite bearbeitet die strukturierte Fallaufnahme getrennt und asynchron. Wer aufschreibt, statt im Affekt zu antworten, formuliert überlegter. Erst wenn die Positionen und die dahinterliegenden Interessen erfasst sind, wird zusammengeführt. Was hinter einem [Erbstreit unter Geschwistern](/ratgeber/geschwister-streiten-ums-erbe) meist eigentlich steckt, beschreibt ein eigener Ratgeber.",
    },
    {
      type: "paragraph",
      text: "Bei stark eskalierten Konflikten bleibt das Verfahren durchgehend getrennt – die sogenannte Shuttle-Mediation. Die Beteiligten begegnen sich dabei nie direkt; die neutrale Person pendelt zwischen den Seiten und trägt Vorschläge hin und her. Das ist langsamer als ein gemeinsames Gespräch, aber immer noch um ein Vielfaches schneller als ein Prozess.",
    },
    {
      type: "heading",
      text: "Wer trägt die Kosten bei Erbstreitigkeiten?",
    },
    {
      type: "paragraph",
      text: "Im Zivilprozess gilt: Wer verliert, zahlt die Gerichtskosten und die Anwaltskosten beider Seiten; wer nur teilweise gewinnt, trägt die Kosten anteilig. Die Höhe richtet sich nach dem Streitwert, meist dem Wert des umstrittenen Erbteils. Als grobe Orientierung: Bei einem Streitwert von 100.000 € kommen in der ersten Instanz für Gericht und beide Anwälte zusammen schnell 12.000 bis 15.000 € zusammen – Gutachten und eine zweite Instanz nicht eingerechnet. In Nachlassverfahren wie dem Erbscheinsverfahren verteilt das Gericht die Kosten nach Ermessen. Mit eigenen Zahlen rechnen können Sie im [Kostenrechner](/kostenrechner).",
    },
    {
      type: "paragraph",
      text: "Eine Mediation bei medipact kostet dagegen pauschal 399 € pro Fall, unabhängig vom Wert des Nachlasses. Diese Angaben sind eine Orientierung, keine Rechtsberatung: Was im konkreten Fall an Kosten droht, klärt eine Anwältin oder ein Anwalt.",
    },
    {
      type: "heading",
      text: "Was kostet eine Erbmediation?",
    },
    {
      type: "paragraph",
      text: "Bei medipact kostet die Erbschaftsmediation pauschal 399 € für den gesamten Fall. Anders als bei anderen Konfliktarten zahlt nur die Partei, die den Fall anlegt – für die übrigen Erben entstehen keine Kosten. Das ist bewusst so gebaut: In Erbstreitigkeiten scheitert der erste Schritt oft daran, dass niemand ihn machen und dafür auch noch zahlen will. Für die erste Nachricht an die anderen Erben gibt es eine Vorlage: [Miterben zur Mediation einladen](/andere-seite-einladen).",
    },
    {
      type: "paragraph",
      text: "Frei tätige Mediatorinnen und Mediatoren rechnen meist stündlich ab; die Kosten werden dann in der Regel nach Erbquote oder zu gleichen Teilen aufgeteilt. Hinzu kommen in beiden Fällen mögliche Zusatzkosten: Notar bei der Auseinandersetzung von Grundbesitz, eine Wertermittlung für die Immobilie und die anwaltliche Prüfung der Vereinbarung vor der Unterschrift.",
    },
    {
      type: "heading",
      text: "Ist die Einigung rechtlich verbindlich?",
    },
    {
      type: "paragraph",
      text: "Die Abschlussvereinbarung ist ein bindender Vertrag zwischen den Erben. Gehören Grundstücke oder GmbH-Anteile zum Nachlass oder überträgt ein Erbe seinen ganzen Erbteil, ist zusätzlich eine notarielle Beurkundung erforderlich. Für andere Nachlasswerte wie Konten oder Hausrat genügt in der Regel die schriftliche Vereinbarung. Die Mediation erarbeitet also den Inhalt – die Form gibt das Recht vor.",
    },
    {
      type: "callout",
      text: "Mediation ersetzt keine Rechtsberatung. Die Mediatorin ist allparteilich und berät keine Seite einseitig. Lassen Sie die Vereinbarung vor der Unterschrift anwaltlich prüfen, besonders bei Immobilien, Unternehmensanteilen oder Auslandsvermögen.",
    },
    {
      type: "heading",
      text: "Erbstreit vermeiden: Erbmediation schon zu Lebzeiten",
    },
    {
      type: "paragraph",
      text: "Mediation wirkt nicht nur, wenn der Streit schon da ist. Eltern, die Nachlass, Schenkungen oder die Übergabe des Familienbetriebs gemeinsam mit allen Kindern besprechen, nehmen dem späteren Erbfall viel Sprengkraft. Gerade die Fragen, an denen Erbengemeinschaften später scheitern – wer das Haus übernimmt, wie Pflege angerechnet wird, was eine frühere Schenkung bedeutet –, lassen sich zu Lebzeiten in Ruhe klären. Das Ergebnis fließt dann in Testament, Übergabevertrag oder Pflichtteilsverzicht ein. Ein Testament kann auch handschriftlich verfasst werden; der Pflichtteilsverzicht und die Übergabe einer Immobilie müssen notariell beurkundet werden.",
    },
    {
      type: "heading",
      text: "Geht es um den Pflichtteil?",
    },
    {
      type: "paragraph",
      text: "Auch der Pflichtteil muss nicht eingeklagt werden: Er lässt sich außergerichtlich einfordern, und auch hier ist eine Mediation möglich – etwa, wenn über den Wert des Nachlasses oder eine Ratenzahlung gestritten wird. Beachten Sie dabei die Verjährung: Pflichtteilsansprüche verjähren in der Regel nach drei Jahren, gerechnet ab dem Ende des Jahres, in dem Sie vom Erbfall und von Ihrer Enterbung erfahren haben. Während beide Seiten verhandeln, auch in einer Mediation, ist die Verjährung nach § 203 BGB gehemmt; eine unbeantwortete Einladung genügt dafür nicht. Wird die Zeit knapp, lassen Sie die Frist anwaltlich sichern. Mehr dazu im Ratgeber [Pflichtteil einfordern](/ratgeber/pflichtteil-einfordern).",
    },
    {
      type: "heading",
      text: "Wann Mediation im Erbstreit nicht der richtige Weg ist",
    },
    {
      type: "paragraph",
      text: "Es gibt Konstellationen, in denen der Gang zum Gericht die richtige Entscheidung ist. Wenn der begründete Verdacht besteht, dass Nachlassgegenstände beiseitegeschafft wurden oder eine Seite Auskünfte systematisch verweigert, braucht es die Zwangsmittel des Rechtswegs. Auch bei Zweifeln an der Wirksamkeit eines Testaments oder an der Testierfähigkeit der verstorbenen Person ist eine gerichtliche Klärung nötig – diese Frage kann keine Vereinbarung ersetzen.",
    },
    {
      type: "list",
      items: [
        "Es besteht Verdacht auf verschwiegene oder beiseitegeschaffte Nachlasswerte.",
        "Die Wirksamkeit des Testaments oder die Testierfähigkeit ist ernsthaft strittig.",
        "Eine Seite verweigert jede Auskunft und jede Teilnahme.",
        "Fristen drohen zu verjähren und müssen fristwahrend geltend gemacht werden.",
      ],
    },
    {
      type: "paragraph",
      text: "In allen anderen Fällen gilt: Je früher Sie ansetzen, desto größer der Spielraum. Erbstreitigkeiten werden mit der Zeit nicht klarer, sondern härter – und jede zusätzliche Runde Anwaltsschriftsätze verkleinert genau den Nachlass, um den gestritten wird.",
    },
    {
      type: "cta",
      text: "Erbstreit klären – 399 € pro Fall",
      href: "/konflikte/erbschaft",
    },
  ],
  faq: [
    {
      question: "Wie kann eine Erbengemeinschaft Streit ohne Gericht schlichten?",
      answer:
        "Am häufigsten über eine Mediation oder eine notarielle Vermittlung: Beide setzen auf eine Einigung aller Erben, die eine neutrale Person begleitet. Soll eine dritte Person verbindlich entscheiden, ohne dass es vor ein staatliches Gericht geht, braucht es eine Schiedsvereinbarung aller Erben oder eine Schiedsklausel im Testament.",
    },
    {
      question: "Was ist Erbmediation?",
      answer:
        "Erbmediation ist ein strukturiertes Verfahren, in dem eine allparteiliche Mediatorin Erben oder künftige Erben dabei unterstützt, Streit über den Nachlass einvernehmlich zu lösen, statt vor Gericht zu prozessieren. Sie kann nach dem Erbfall oder vorbeugend zu Lebzeiten stattfinden.",
    },
    {
      question: "Kann Mediation einen Erbstreit schon zu Lebzeiten verhindern?",
      answer:
        "Ja. In einer vorbeugenden Erbmediation regeln Eltern und Kinder Nachlass, Schenkungen oder die Unternehmensnachfolge gemeinsam. Weil alle Beteiligten die Regelung mittragen, entstehen im Erbfall deutlich seltener Konflikte.",
    },
    {
      question: "Wie kann man einen Erbstreit ohne Gericht lösen?",
      answer:
        "Über eine Erbmediation: Beide Seiten schildern ihre Sicht zunächst getrennt, danach werden Nachlasswerte gemeinsam erfasst, die Interessen hinter den Forderungen herausgearbeitet und Lösungsoptionen entwickelt – etwa Übernahme mit Ausgleichszahlung statt Verkauf. Am Ende steht eine schriftliche Auseinandersetzungsvereinbarung, die bei Grundbesitz notariell beurkundet wird.",
    },
    {
      question: "Was kostet eine Mediation im Erbstreit?",
      answer:
        "Bei medipact kostet die Erbschaftsmediation pauschal 399 € für den gesamten Fall – nur die anlegende Partei zahlt, für die übrigen Erben entstehen keine Kosten. Frei tätige Mediatorinnen rechnen meist stündlich ab und teilen die Kosten nach Erbquote. Hinzu kommen je nach Nachlass Notar-, Bewertungs- und Prüfkosten.",
    },
    {
      question: "Kann Mediation eine Erbengemeinschaft auflösen?",
      answer:
        "Die Mediation erarbeitet die Auseinandersetzungsvereinbarung, mit der sich eine Erbengemeinschaft auflösen lässt: wer welchen Gegenstand übernimmt, wie mit einer Immobilie verfahren wird, welche Ausgleichszahlungen fließen. Die Umsetzung erfordert je nach Vermögen zusätzliche Schritte, bei Grundstücken eine notarielle Beurkundung.",
    },
    {
      question: "Was passiert, wenn sich die Erben nicht einigen?",
      answer:
        "Bleibt eine Einigung aus, kann jeder Miterbe die Teilungsversteigerung einer Immobilie beantragen. Der Nachlass wird dadurch teilbar, der erzielte Preis liegt aber meist unter dem eines normalen Verkaufs – rechnerisch verlieren alle Beteiligten. Deshalb lohnt sich ein ernsthafter Einigungsversuch fast immer, selbst bei tief zerstrittenen Geschwistern.",
    },
    {
      question: "Wie lange dauert ein Erbstreit vor Gericht?",
      answer:
        "Die erste Instanz dauert meist ein knappes Jahr bis eineinhalb Jahre, mit Gutachten oft länger; über mehrere Instanzen sind zwei bis fünf Jahre nicht selten. Wie lange genau, hängt vom Gericht ab, von Gutachten etwa zum Wert einer Immobilie und davon, ob eine Seite Rechtsmittel einlegt. Eine Mediation dauert in der Regel wenige Wochen bis einige Monate, weil die Erben Tempo und Themen selbst bestimmen.",
    },
    {
      question: "Wer trägt die Kosten bei Erbstreitigkeiten?",
      answer:
        "Im Zivilprozess trägt grundsätzlich die unterlegene Partei die Gerichtskosten und die Anwaltskosten beider Seiten; wer nur teilweise gewinnt, zahlt anteilig. Die Höhe richtet sich nach dem Streitwert, meist dem Wert des umstrittenen Erbteils; bei 100.000 € kommen in der ersten Instanz für Gericht und beide Anwälte grob 12.000 bis 15.000 € zusammen. In Nachlassverfahren wie dem Erbscheinsverfahren verteilt das Gericht die Kosten nach Ermessen. Bei medipact zahlt nur die Partei, die den Fall anlegt, die Pauschale von 399 € pro Fall.",
    },
    {
      question: "Funktioniert Mediation, wenn die Geschwister nicht mehr miteinander reden?",
      answer:
        "Ja. Im Online-Verfahren bearbeitet jede Seite die Fallaufnahme getrennt und asynchron – ein gemeinsamer Termin ist nicht erforderlich. Bei stark eskalierten Fällen läuft das Verfahren durchgehend getrennt als Shuttle-Mediation: Die neutrale Person pendelt zwischen den Seiten, die Beteiligten begegnen sich nie direkt.",
    },
  ],
  related: [
    { label: "Geschwister streiten ums Erbe – was tun?", href: "/ratgeber/geschwister-streiten-ums-erbe" },
    { label: "Erbengemeinschaft auflösen, ohne die Familie zu verlieren", href: "/ratgeber/erbengemeinschaft-aufloesen" },
    { label: "Kostenrechner: Gericht oder Mediation?", href: "/kostenrechner" },
    { label: "Erbschaft & Familie: Mediation im Überblick", href: "/konflikte/erbschaft" },
    { label: "Pflichtteil: streiten oder verhandeln?", href: "/ratgeber/pflichtteil-einfordern" },
    { label: "Gericht oder Mediation?", href: "/ratgeber/gericht-oder-mediation" },
    { label: "Was kostet eine Mediation?", href: "/ratgeber/mediation-kosten" },
  ],
};
