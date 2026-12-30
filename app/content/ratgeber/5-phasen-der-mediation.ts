import type { RatgeberArticle } from "./types";

export const article: RatgeberArticle = {
  slug: "5-phasen-der-mediation",
  category: "Mediation",
  // Slug, gerankte Suchphrase und Sichtbares müssen dasselbe Kompositum
  // tragen: Gesucht wird "5 Phasen der Mediation". Titel und H1 sprachen
  // vorher nur von "Phasen der Mediation" bzw. dem 7-Phasen-Modell — die
  // Zahl stand nirgends prominent. Dass das 7-Phasen-Modell die genauere
  // Darstellung ist, bleibt inhaltlich richtig und steht weiter im Text;
  // es gehört nur nicht an die Stelle, an der Google die Übereinstimmung
  // mit der Suchanfrage prüft.
  title: "Die 5 Phasen der Mediation – Ablauf und 7-Phasen-Modell",
  // 25.10.2026: Pos 7,7 / 58 Impr / 1,7 % CTR (GSC 3 Monate bis 23.10.). Title
  // und Description versprechen jetzt die drei Dinge, die der Artikel zusätzlich
  // zur Aufzählung liefert: Ziel je Phase, Beispiel, 7-Phasen-Modell.
  // 08.11.2026: Pos 8,3 / 66 Impr (GSC 07.08.–06.11.). Neue Queries fragen
  // nach dem Ablauf ("wie läuft eine mediation ab", "mediation ablauf",
  // "mediationsprozess"). Title und Description nehmen das auf, die Zahl 5
  // bleibt vorne; zwei FAQs beantworten die Ablauf-Frage wörtlich
  // (FAQPage-JSON-LD erzeugt RatgeberArtikelTemplate automatisch).
  // 21.11.2026: Snippet neu (GSC: Seite 1, 0 Klicks), Inhalt unverändert.
  metaTitle: "5 Phasen der Mediation: Ablauf mit Tabelle und Beispiel",
  description:
    "Wie läuft eine Mediation ab? Die 5 Phasen nach Besemer von der Einleitung bis zur Vereinbarung – Ziel und Leitfrage je Phase, plus das 7-Phasen-Modell.",
  eyebrow: "Ratgeber · Mediation",
  updated: "2026-12-25",
  intro:
    "Die 5 Phasen der Mediation sind der Standard-Ablauf jedes Mediationsverfahrens: Einleitung, Themensammlung, Interessenklärung, Lösungssuche und Abschlussvereinbarung. Zählt man Vorbereitung und Umsetzung dazu, ergibt sich das ausführlichere 7-Phasen-Modell – gemeint ist derselbe Prozess. Dieser Ablauf gibt dem Gespräch Struktur und sorgt dafür, dass am Ende eine tragfähige Lösung steht statt eines neuen Streits.",
  kurz:
    "Einleitung, Themensammlung, Interessenklärung, Suche nach Lösungen, Vereinbarung: So läuft jede Mediation ab. Die wichtigste Phase ist die dritte, denn erst wenn klar ist, was beide wirklich brauchen, tragen Lösungen.",
  blocks: [
    { type: "heading", text: "Die 5 Phasen der Mediation im Überblick" },
    {
      type: "paragraph",
      text: "Wer nach den 5 Phasen der Mediation sucht, meint in aller Regel das Modell nach Christoph Besemer: Einleitung, Themensammlung, Interessenklärung, Suche nach Lösungsoptionen und Abschlussvereinbarung. Die folgende Tabelle zeigt diese fünf Kernphasen mit ihrem jeweiligen Ziel – darunter gehen wir den vollständigen Ablauf in sieben Schritten durch, inklusive Vorbereitung und Umsetzung.",
    },
    {
      type: "table",
      caption:
        "Die 5 Phasen der Mediation: Bezeichnung, Ziel der Phase und typische Leitfrage",
      headers: ["Phase", "Bezeichnung", "Ziel", "Leitfrage"],
      rows: [
        [
          "1",
          "Einleitung",
          "Rahmen, Rolle und Gesprächsregeln klären",
          "Wie arbeiten wir miteinander?",
        ],
        [
          "2",
          "Themensammlung",
          "Alle Streitpunkte offen auf den Tisch legen",
          "Worüber müssen wir sprechen?",
        ],
        [
          "3",
          "Interessenklärung",
          "Bedürfnisse hinter den Forderungen herausarbeiten",
          "Warum ist das wichtig?",
        ],
        [
          "4",
          "Lösungsoptionen",
          "Möglichst viele Ideen ohne Bewertung sammeln",
          "Was wäre denkbar?",
        ],
        [
          "5",
          "Abschlussvereinbarung",
          "Die beste Option auswählen und schriftlich festhalten",
          "Worauf einigen wir uns?",
        ],
      ],
    },
    { type: "heading", text: "Vom 5-Phasen- zum 7-Phasen-Modell" },
    {
      type: "paragraph",
      text: "Mediation ist ein strukturiertes Verfahren zur Konfliktlösung, bei dem eine neutrale dritte Person – der Mediator – die Beteiligten dabei unterstützt, selbst eine Lösung zu finden. Damit dieser Prozess nicht im Kreis läuft, folgt er einem festen Ablauf. Häufig wird er kurz als Fünf-Phasen-Modell (nach Christoph Besemer) beschrieben; zählt man Vorbereitung und Umsetzung mit, ergibt sich das ausführlichere Sieben-Phasen-Modell. Gemeint ist derselbe Prozess – wir gehen ihn hier in sieben Schritten durch.",
    },
    {
      type: "paragraph",
      text: "Wichtig ist die Reihenfolge: Jede Phase baut auf der vorherigen auf. Erst wenn geklärt ist, worum es überhaupt geht und was den Parteien wirklich wichtig ist, ergibt die Suche nach Lösungen Sinn. Genau dieser Aufbau unterscheidet Mediation von einem gewöhnlichen Streitgespräch.",
    },
    { type: "heading", text: "Phase 1: Vorbereitung und Arbeitsbündnis" },
    {
      type: "paragraph",
      text: "Noch vor dem eigentlichen Gespräch steht die Vorbereitung. Es wird geklärt, ob [Mediation für den Konflikt überhaupt geeignet](/eignungscheck) ist und ob alle Beteiligten freiwillig mitmachen. Der Mediator nimmt Kontakt zu beiden Seiten auf und schafft den organisatorischen Rahmen – erst wenn alle an Bord sind, kann die Mediation beginnen. Wer dafür eine neutrale Begleitung sucht, kann über medipact einen [Mediator finden](/mediator-finden). Muss die andere Seite erst noch zustimmen, hilft unsere [Vorlage für die Einladung zur Mediation](/andere-seite-einladen).",
    },
    {
      type: "paragraph",
      text: "Gerade diese Phase wird oft unterschätzt. Die Beteiligten wollen „endlich zum Thema kommen“ – doch wenn eine Mediation später abbricht oder als gescheitert gilt, liegt die Ursache im Rückblick meist hier: in einem unklaren Auftrag oder einem Rahmen, den nicht alle mittragen. Umgekehrt hält ein Verfahren mit solidem Anfang auch spätere Schwierigkeiten im Gespräch aus.",
    },
    {
      type: "paragraph",
      text: "Die Vorbereitung umfasst typischerweise drei Schritte:",
    },
    {
      type: "list",
      items: [
        "Erstkontakt und Auftragsklärung: Meist meldet sich zuerst eine Seite. Geklärt werden nur Rahmendaten – worum es grob geht, wer beteiligt ist, was bisher versucht wurde. Details zum Streit bespricht der Mediator bewusst noch nicht, damit kein Auftrag nur einer Seite entsteht. Im Mittelpunkt steht die Frage, wie die andere Seite für ein gemeinsames Gespräch gewonnen werden kann.",
        "Vorbereitung durch den Mediator: Er verschafft sich ein Bild davon, wer beteiligt ist und wie die Personen zueinander stehen – in der Familienmediation etwa als Genogramm, im [Unternehmen](/ratgeber/wirtschaftsmediation) als Organigramm – und plant daraus den Einstieg.",
        "Erste gemeinsame Sitzung: Der Mediator erklärt Rolle und Arbeitsweise, alle schildern ihre Erwartungen und Bedenken. Am Ende entscheiden die Beteiligten, ob und mit wem sie weiterarbeiten wollen.",
      ],
    },
    {
      type: "paragraph",
      text: "Manchmal zeigt sich schon in der Vorbereitung, dass ein anderes Verfahren besser passt – zum Beispiel zuerst eine Rechtsberatung, ein Coaching oder eine Moderation. Auch das ist ein gutes Ergebnis. Vorgespräche mit nur einer Seite sind möglich, etwa bei stark eskalierten Konflikten, bergen aber Risiken: Sie können intransparent wirken und laden dazu ein, den Mediator auf die eigene Seite zu ziehen. Ein guter Mediator legt deshalb offen, mit wem er bereits gesprochen hat.",
    },
    { type: "heading", text: "Phase 2: Einleitung und Auftragsklärung" },
    {
      type: "paragraph",
      text: "In der Einleitung geht es um den Rahmen. Der Mediator erklärt, wie das Verfahren abläuft und welche Rolle er einnimmt: Er moderiert das Gespräch, ergreift aber für keine Seite Partei und schlägt auch keine Lösung vor. Die Verantwortung für das Ergebnis bleibt bei den Beteiligten.",
    },
    {
      type: "paragraph",
      text: "Gemeinsam werden Gesprächsregeln vereinbart – etwa ausreden lassen, keine Beleidigungen, Vertraulichkeit. Anschließend wird häufig eine Mediationsvereinbarung geschlossen, die den Rahmen und die Freiwilligkeit festhält.",
    },
    {
      type: "list",
      items: [
        "Ablauf und Rolle des Mediators werden erklärt",
        "Gesprächsregeln werden gemeinsam festgelegt",
        "Freiwilligkeit und Vertraulichkeit werden zugesichert",
        "Eine Mediationsvereinbarung kann unterzeichnet werden",
      ],
    },
    { type: "heading", text: "Was steht in einem Mediationsvertrag?", id: "mediationsvertrag" },
    {
      type: "paragraph",
      text: "Den Abschluss von Vorbereitung und Einleitung bildet in der Regel der Mediationsvertrag, auch Mediationsvereinbarung genannt. Er hält das Arbeitsbündnis fest – die Regeln, nach denen die Beteiligten und der Mediator zusammenarbeiten. Typische Inhalte:",
    },
    {
      type: "list",
      items: [
        "Beteiligte: wer an der Mediation teilnimmt und wer den Mediator beauftragt",
        "Ziel: eine faire Lösung, die alle mittragen – und wie offen das Ergebnis ist",
        "Rolle des Mediators: allparteilich, ohne Rechtsrat und ohne Entscheidungsbefugnis; die Verantwortung für die Inhalte liegt bei den Parteien",
        "Umgang mit Informationen: was vertraulich bleibt und welche Unterlagen offengelegt werden",
        "Freiwilligkeit und Beendigung: jede Seite und der Mediator können das Verfahren jederzeit beenden",
        "Organisatorisches: zeitlicher Rahmen, Ort oder Online-Ablauf, Kosten und deren Verteilung",
      ],
    },
    {
      type: "paragraph",
      text: "Unterschrieben wird oft schon in der ersten Sitzung – oder zu Beginn der zweiten, nachdem alle den Entwurf in Ruhe gelesen haben. Wichtig ist der Unterschied zur Abschlussvereinbarung: Der Mediationsvertrag regelt das Verfahren, nicht das Ergebnis. Die inhaltliche Einigung entsteht erst am Ende.",
    },
    // 21.11.2026: Beispiel-Einleitung ergänzt (Wunsch: typischer Ablauf zum
    // Mitlesen). Fiktiver Fall, Namen erfunden. Die Kurzfassung in
    // was-ist-mediation verlinkt hierher, deshalb die feste id.
    {
      type: "heading",
      id: "beispiel-einleitung",
      text: "Beispiel: So klingt die Einleitung einer Mediation",
    },
    {
      type: "paragraph",
      text: "Wie die Einleitung praktisch aussieht, zeigt ein erfundener, aber typischer Fall: Frau Weber und Herr Berger wohnen im selben Mietshaus. Nach einem lauten Streit im Treppenhaus haben beide einer Mediation zugestimmt. So oder ähnlich eröffnet eine Mediatorin oder ein Mediator die erste Sitzung, Schritt für Schritt.",
    },
    {
      type: "paragraph",
      text: "1. Begrüßung und Würdigung. „Guten Tag, Frau Weber, guten Tag, Herr Berger. Schön, dass Sie beide gekommen sind. Nach dem, was im Treppenhaus passiert ist, ist das nicht selbstverständlich, und ich sehe darin schon einen ersten Schritt.“ Die Würdigung ist kein Höflichkeitsritual. Beide haben sich überwunden, und das auszusprechen nimmt dem Anfang etwas von seiner Anspannung.",
    },
    {
      type: "paragraph",
      text: "2. Die Rolle des Mediators. „Kurz zu meiner Rolle: Ich bin allparteilich. Das heißt, ich bin für Sie beide gleichermaßen da und werde nicht beurteilen, wer recht hat. Ich treffe auch keine Entscheidungen. Meine Aufgabe ist, das Gespräch so zu strukturieren, dass jeder von Ihnen gehört wird und Sie gemeinsam eine Lösung finden können.“",
    },
    {
      type: "paragraph",
      text: "3. Die Prinzipien. „Ein paar Grundsätze sind mir wichtig: Die Teilnahme ist freiwillig, Sie können die Mediation jederzeit beenden. Alles, was hier gesagt wird, bleibt vertraulich, auch gegenüber der Hausverwaltung, es sei denn, Sie vereinbaren etwas anderes. Und die Lösung entwickeln Sie selbst. Nur was Sie beide wirklich mittragen, kommt am Ende in eine Vereinbarung.“",
    },
    {
      type: "paragraph",
      text: "4. Der Ablauf. „Wir gehen in mehreren Schritten vor. Zuerst sammeln wir, welche Themen Ihnen wichtig sind. Dann schauen wir genauer hin, was hinter Ihren Standpunkten steckt. Danach entwickeln wir gemeinsam Lösungsideen, und am Ende halten wir fest, worauf Sie sich einigen. Für heute haben wir etwa 90 Minuten. Falls wir mehr Zeit brauchen, vereinbaren wir einen weiteren Termin.“ In diesen vier Sätzen stecken die Phasen, die in diesem Artikel folgen.",
    },
    {
      type: "paragraph",
      text: "5. Die Gesprächsregeln. „Damit das Gespräch gut gelingt, schlage ich zwei Regeln vor: Wir lassen einander ausreden, und jeder spricht möglichst von sich selbst, also davon, wie er etwas erlebt, statt dem anderen etwas vorzuwerfen. Es kann trotzdem mal emotional werden, das ist in Ordnung. Ich achte darauf, dass es fair bleibt. Können Sie beide diesen Regeln zustimmen? Möchten Sie noch etwas ergänzen?“ Danach wartet die Mediatorin, bis beide ausdrücklich zugestimmt haben, erst die eine Seite, dann die andere. Die Regeln gelten, weil beide Ja gesagt haben, nicht weil sie vorgegeben wurden.",
    },
    {
      type: "paragraph",
      text: "6. Offene Fragen klären. „Haben Sie noch Fragen zum Ablauf oder zu meiner Rolle, bevor wir starten?“ Wer hier nachfragt, etwa zu Kosten, Dauer oder zur Vertraulichkeit, ist nicht schwierig, sondern sorgfältig.",
    },
    {
      type: "paragraph",
      text: "7. Übergang zur Themensammlung. „Dann würde ich Sie bitten, mir nacheinander zu schildern, worum es aus Ihrer Sicht geht und was Sie heute besprechen möchten. Wer von Ihnen möchte beginnen? Der andere kommt danach genauso ausführlich zu Wort.“ Damit endet die Einleitung, und die nächste Phase beginnt.",
    },
    {
      type: "callout",
      text: "Die Einleitung dauert oft nur zehn bis fünfzehn Minuten, entscheidet aber viel: Wer erlebt, dass beide Seiten dieselben Regeln, dieselbe Redezeit und dieselbe Aufmerksamkeit bekommen, kann sich in den folgenden Phasen eher öffnen.",
    },
    {
      type: "paragraph",
      text: "Ein Hinweis zur Vertraulichkeit: Die Mediatorin selbst ist nach § 4 Mediationsgesetz zur Verschwiegenheit verpflichtet, mit wenigen gesetzlichen Ausnahmen, etwa wenn das Kindeswohl gefährdet ist. Ob auch die Beteiligten untereinander Stillschweigen bewahren, etwa gegenüber Hausverwaltung, Arbeitgeber oder Familie, legen sie selbst fest, meist in der Mediationsvereinbarung.",
    },
    { type: "heading", text: "Phase 3: Themensammlung" },
    {
      type: "paragraph",
      text: "Jetzt wird zusammengetragen, worüber überhaupt gesprochen werden soll. Beide Seiten schildern aus ihrer Sicht, welche Themen und Streitpunkte offen sind – zunächst ohne Bewertung und ohne Diskussion. Der Mediator sammelt, ordnet und fasst zusammen, damit eine gemeinsame Themenliste entsteht.",
    },
    {
      type: "paragraph",
      text: "Diese Phase schafft Überblick. Oft zeigt sich hier bereits, dass hinter einem großen Streit mehrere kleinere, klar benennbare Themen stecken, die sich einzeln bearbeiten lassen.",
    },
    { type: "heading", text: "Phase 4: Interessenklärung" },
    {
      type: "paragraph",
      text: "Diese Phase ist das Herzstück der Mediation. Hinter jeder Forderung – der sogenannten Position – steckt ein tieferliegendes Interesse: ein Bedürfnis, eine Sorge, ein Wunsch. Während Positionen sich oft gegenseitig ausschließen, lassen sich Interessen häufig miteinander vereinbaren.",
    },
    {
      type: "callout",
      text: "Beispiel: Zwei Nachbarn streiten über einen Zaun (Position). Dahinter stehen das Bedürfnis nach Ruhe auf der einen und nach einem freien Blick auf der anderen Seite (Interessen). Kennt man die Interessen, wird eine Lösung möglich, die beiden gerecht wird.",
    },
    {
      type: "paragraph",
      text: "Der Mediator unterstützt diesen Schritt mit Fragen, spiegelt Aussagen und hilft, gegenseitiges Verständnis aufzubauen. Erst wenn die Interessen klar sind, ist die Grundlage für gute Lösungen gelegt.",
    },
    { type: "heading", text: "Phase 5: Suche nach Lösungsoptionen" },
    {
      type: "paragraph",
      text: "Nun werden Ideen entwickelt – möglichst viele und zunächst ohne Bewertung. Methoden wie Brainstorming helfen, kreativ zu werden und auch ungewöhnliche Optionen zuzulassen. Ziel ist es, Lösungen zu finden, die mehrere Interessen gleichzeitig erfüllen (Win-win), statt einen Kompromiss zu erzwingen, mit dem am Ende niemand zufrieden ist.",
    },
    { type: "heading", text: "Phase 6: Bewertung und Verhandlung" },
    {
      type: "paragraph",
      text: "Die gesammelten Ideen werden nun bewertet und verhandelt: Ist die Lösung fair für alle? Ist sie praktisch umsetzbar? Was spricht dafür, was dagegen? Schritt für Schritt nähern sich die Parteien der Option, die beiden am besten gerecht wird, und arbeiten deren Details konkret aus – wer tut was bis wann.",
    },
    { type: "heading", text: "Phase 7: Abschlussvereinbarung und Umsetzung" },
    {
      type: "paragraph",
      text: "Die beste Lösung wird in einer schriftlichen Abschlussvereinbarung festgehalten und von den Beteiligten unterzeichnet. Damit ist die Mediation abgeschlossen. In der Umsetzungsphase wird die Vereinbarung im Alltag gelebt; optional prüft ein Folgetermin, ob sie in der Praxis hält, und klärt offene Punkte.",
    },
    { type: "heading", text: "Fester Phasen-Rahmen, individuell festgelegte Schritte" },
    {
      type: "paragraph",
      text: "Die sieben Phasen geben den verlässlichen Rahmen vor – diese Struktur bleibt. Was innerhalb einer Phase konkret passiert, legt bei medipact aber die Plattform individuell für Ihren Fall fest: Der Mediator bestimmt über den Workflow, welche Schritte eine Phase enthält, ergänzt sie, lässt Nicht-Zutreffendes weg oder sortiert um. So bekommt jeder Konflikt genau den Weg, den er braucht, ohne dass die bewährte Struktur verloren geht.",
    },
    { type: "heading", text: "Das Ziel: die gemeinsame Einigung" },
    {
      type: "paragraph",
      text: "Bei allem bleibt das Ziel dasselbe – eine tragfähige Einigung, die beide Seiten mittragen. medipact macht dieses Ziel greifbar: Am Ende des Prozesses stehen fünf konkrete Lösungsvorschläge zur Auswahl, aus denen die Parteien gemeinsam wählen.",
    },
    {
      type: "callout",
      text: "Für Leserinnen und Leser dieses Artikels: Haben Sie in Ihrer Mediation bei medipact einer Lösung zugestimmt und sich mit der anderen Seite geeinigt, erstatten wir Ihnen mit dem Code RATGEBER15 15 % Ihres Anteils. Der Code gilt erst nach der Einigung, nicht beim Bezahlen: Schreiben Sie uns dann über die [Kontaktseite](/kontakt) und nennen Sie den Code. Zusatzleistungen sind ausgenommen, ohne Einigung gibt es keine Erstattung.",
    },
  ],
  faq: [
    // Erste Frage bewusst wörtlich die Suchanfrage, erster Satz der Antwort
    // ist die vollständige Aufzählung – das ist das Format, das Google für
    // "Nutzer fragen auch" und Featured Snippets übernimmt.
    {
      question: "Was sind die 5 Phasen der Mediation?",
      answer:
        "Die 5 Phasen der Mediation sind: Einleitung, Themensammlung, Interessenklärung, Suche nach Lösungsoptionen und Abschlussvereinbarung. Jede Phase baut auf der vorherigen auf – erst wenn Themen und Interessen geklärt sind, ergibt die Lösungssuche Sinn.",
    },
    {
      question: "Wie läuft eine Mediation ab?",
      answer:
        "Eine Mediation läuft in festen Phasen ab: Zuerst klärt die Mediatorin Rolle und Regeln, dann sammeln die Beteiligten die Streitthemen, arbeiten die Interessen dahinter heraus, entwickeln gemeinsam Lösungsoptionen und halten die Einigung zum Schluss schriftlich fest. Die Mediatorin entscheidet nichts, sie führt durch diesen Ablauf.",
    },
    {
      question: "Was steht in einem Mediationsvertrag?",
      answer:
        "Ein Mediationsvertrag regelt das Verfahren, nicht das Ergebnis: Beteiligte, Ziel, Rolle des Mediators, Vertraulichkeit, Freiwilligkeit und Beendigung sowie Zeitrahmen und Kosten. Er wird zu Beginn der Mediation unterschrieben.",
    },
    {
      question: "Warum ist die Vorbereitung der Mediation so wichtig?",
      answer:
        "Weil dort das Fundament gelegt wird. Wenn Mediationen scheitern, liegt die Ursache meist in einem unklaren Auftrag am Anfang – nicht in der Gesprächsführung später. Ein solider Rahmen trägt dagegen auch durch schwierige Phasen.",
    },
    {
      question: "Wie lange dauert ein Mediationsprozess?",
      answer:
        "Das hängt vor allem von der Zahl der Streitthemen ab. Ein klar umrissener Konflikt, etwa unter Nachbarn, ist oft nach wenigen Sitzungen geklärt; eine Trennung mit Kindern, Unterhalt und Vermögen braucht mehr Termine und zieht sich meist über einige Wochen bis Monate. Ein Gerichtsverfahren dauert in vergleichbaren Fällen in der Regel deutlich länger.",
    },
    {
      question: "Wie viele Phasen hat eine Mediation?",
      answer:
        "Ausführlich betrachtet sieben – kurz wird der Ablauf oft als Fünf-Phasen-Modell zusammengefasst. Die sieben Phasen sind: Vorbereitung, Einleitung, Themensammlung, Interessenklärung, Suche nach Lösungsoptionen, Bewertung und Verhandlung sowie Abschlussvereinbarung und Umsetzung.",
    },
    {
      question: "Was ist die wichtigste Phase der Mediation?",
      answer:
        "Als Herzstück gilt die Interessenklärung. Hier wird herausgearbeitet, welche Bedürfnisse hinter den Forderungen stehen – die Grundlage für Lösungen, die für beide Seiten tragfähig sind.",
    },
    {
      question: "Muss man alle Phasen der Mediation durchlaufen?",
      answer:
        "Ja, die Reihenfolge ist bewusst aufeinander aufgebaut. Jede Phase schafft die Grundlage für die nächste. Erst wenn Themen und Interessen geklärt sind, ergibt die Lösungssuche Sinn.",
    },
    {
      question: "Wer hat das Phasenmodell der Mediation entwickelt?",
      answer:
        "Das bekannte Fünf-Phasen-Modell geht auf den Mediator und Autor Christoph Besemer zurück. Es ist heute ein weit verbreiteter Standard für den Ablauf von Mediationsverfahren.",
    },
  ],
  // Der Artikel hing bisher nur im Ratgeber-Cluster. Die Links auf die
  // Konfliktart-Seiten führen die Leser vom Ablauf-Wissen zum konkreten
  // Anliegen — und geben den /konflikte-Seiten Linkkraft aus einem der
  // stärksten Artikel.
  related: [
    { label: "Kostenrechner: Gericht oder Einigung?", href: "/kostenrechner" },
    { label: "Mediation als Konfliktlösung – der Leitfaden", href: "/ratgeber/mediation-als-konfliktloesung" },
    { label: "Was ist Mediation? Definition & Ablauf", href: "/ratgeber/was-ist-mediation" },
    { label: "Was ist ein Mediator?", href: "/ratgeber/was-ist-ein-mediator" },
    { label: "Was kostet eine Mediation?", href: "/ratgeber/mediation-kosten" },
    { label: "Konfliktarten: die 6 Arten im Überblick", href: "/ratgeber/konfliktarten" },
    { label: "Mediation bei Trennung & Scheidung", href: "/scheidungsmediation" },
    { label: "Mediation bei Erbstreit", href: "/konflikte/erbschaft" },
    { label: "So funktioniert medipact", href: "/methode" },
  ],
};
