// Ziel-Suchbegriffe: "auftrag schiefgelaufen", "anzahlung zurück",
// "anzahlung zurückfordern mangelhafte leistung", "streit mit auftragnehmer",
// "auftraggeber auftragnehmer streit".
//
// Fallgeschichte (Tanzverein, Kostüme, Jubiläumsgala), frei erzählt, Namen
// und Details erfunden. Gleicher Aufbau wie kamin-nachbar-rauch: Geschichte,
// Positionen/Interessen-Tabelle, fünf Phasen, Lösungsbausteine, Checkliste,
// medipact, Ehrlichkeit zum Schluss.
//
// Rechtliches (Nachbesserung, Rückzahlung der Anzahlung, Krankheitsrisiko)
// bewusst nur als Fragen formuliert, keine Aussage zu Ansprüchen. Vor
// Veröffentlichung gegenlesen.

import type { RatgeberArticle } from "./types";

export const article: RatgeberArticle = {
  slug: "auftrag-schiefgelaufen-anzahlung",
  category: "Wirtschaftsmediation",
  title: "„Die Kostüme passen nicht, und in drei Wochen ist die Gala“: Wenn ein Auftrag zum Streit wird",
  metaTitle: "Auftrag schiefgelaufen, Anzahlung weg? Was jetzt hilft",
  description:
    "Kostüme passen nicht, die Gala naht, das Geld ist ausgegeben. Wie eine Mediation Auftraggeber und Auftragnehmer schnell zu einer Lösung führt.",
  eyebrow: "Ratgeber · Wirtschaftsmediation",
  updated: "2026-12-19",
  published: "2026-12-19",
  intro:
    "Es ist Dienstagabend im Vereinsheim. Zwölf Tänzerinnen und Tänzer stehen in ihren neuen Kostümen vor dem Spiegel. Die Jacken spannen an den Schultern, die Röcke hängen schief. Niemand sagt etwas. Dann zieht die Erste ihren Rock wieder aus und legt ihn auf den Stuhl: „So gehe ich nicht auf die Bühne.“",
  kurz:
    "Sprechen Sie früh miteinander, bevor Mahnungen und Anwaltsbriefe folgen. Oft hilft eine Lösung in der Sache mehr als die volle Rückzahlung: Nachbesserung mit festen Terminen, ein Preisnachlass oder geteilte Kosten.",
  blocks: [
    {
      type: "paragraph",
      text: "Herr Brandt, der Vorsitzende, steht daneben und spürt, wie ihm heiß wird. In drei Wochen ist die große Jubiläumsgala. Die halbe Stadt ist eingeladen. Und auf seinem Konto fehlen 10.000 Euro, die er für genau diese Kostüme angezahlt hat.",
    },
    {
      type: "paragraph",
      text: "Am anderen Ende der Stadt sitzt Frau Kessler an ihrer Nähmaschine. Sie hat drei Nächte durchgearbeitet. Sie weiß, dass es nicht gut genug war. Und sie weiß nicht, wie sie das noch retten soll.",
    },
    { type: "heading", text: "Ein Auftrag unter Freunden, der schiefging" },
    {
      type: "paragraph",
      text: "Herr Brandt und Frau Kessler kennen sich seit vielen Jahren. Sie hat schon früher für seinen Verein genäht, immer pünktlich, immer passgenau. Man sagt, die beiden seien einmal befreundet gewesen. Als der Verein neue Kostüme für seine Jubiläumsgala brauchte, gab es für ihn keine andere Wahl.",
    },
    {
      type: "paragraph",
      text: "Er zahlte 10.000 Euro an, ohne zu zögern. Sie bestellte davon einen teuren Spezialstoff. Dann wurde sie krank, für längere Zeit. Die Arbeit blieb liegen, die Termine rutschten.",
    },
    {
      type: "paragraph",
      text: "Nach drei Anproben passt immer noch nichts. Die Tanzgruppe weigert sich, in den Kostümen aufzutreten. Herr Brandt will sein Geld zurück. Frau Kessler hat es nicht mehr. Es steckt im Stoff, und beim Lieferanten ist noch eine Rechnung über 1.000 Euro offen. Ganz zu schweigen von den Stunden, die sie und ihre Angestellte in den Auftrag gesteckt haben.",
    },
    {
      type: "paragraph",
      text: "Zwei Menschen, die sich einmal vertraut haben, reden nur noch über Geld. Und die Uhr tickt.",
    },
    { type: "heading", text: "Warum ein Anwalt hier zu spät käme" },
    {
      type: "paragraph",
      text: "Auf den ersten Blick ist das ein [Fall fürs Gericht](/ratgeber/gericht-oder-mediation): Geld gezahlt, Leistung mangelhaft. Doch so einfach ist es selten. Wer hat wie viel Nachbesserung geschuldet? Was ist mit dem Stoff, der längst gekauft ist? Und wer trägt das Risiko einer Krankheit?",
    },
    {
      type: "paragraph",
      text: "Selbst wenn Herr Brandt am Ende recht bekäme: Ein Verfahren dauert Monate. Die Gala ist in drei Wochen. Ein Urteil näht keine einzige Jacke.",
    },
    {
      type: "paragraph",
      text: "Und es gibt noch etwas, das kein Gericht zurückgeben kann. Frau Kesslers guter Ruf in der Stadt. Herrn Brandts Ansehen als Vorsitzender. Und eine alte Freundschaft, die gerade leise zerbricht.",
    },
    { type: "heading", text: "Was hinter den Forderungen steckt" },
    {
      type: "paragraph",
      text: "Auf dem Tisch liegen zwei harte Positionen: „Ich will mein Geld zurück“ und „Das Geld ist weg“. Dazwischen scheint es keinen Weg zu geben. Doch hinter jeder Forderung stehen Bedürfnisse, und die liegen oft viel näher beieinander.",
    },
    {
      type: "table",
      caption: "Forderungen, Bedürfnisse, Ängste und Kränkungen von Auftraggeber und Auftragnehmerin im Streit um die Kostüme",
      headers: ["", "Herr Brandt", "Frau Kessler"],
      rows: [
        ["Was er/sie fordert", "10.000 Euro zurück", "Bezahlung für Stoff und Arbeit"],
        [
          "Was er/sie eigentlich braucht",
          "Eine Gala, auf der seine Tänzer stolz auftreten",
          "Einen Auftrag, den sie mit gutem Gewissen abschließen kann",
        ],
        ["Wovor er/sie Angst hat", "Sich vor der ganzen Stadt zu blamieren", "Ihren Ruf und ihre Existenz zu verlieren"],
        [
          "Was ihn/sie verletzt",
          "Dass sie ihn ohne ein Wort hängen ließ",
          "Dass er nur noch den Fehler sieht, nicht ihre Lage",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Der erstaunlichste Satz fällt in solchen Fällen oft erst nach einer Stunde. Etwa so: „Ehrlich gesagt geht es mir gar nicht ums Geld. Ich will nur, dass meine Leute gut aussehen.“ In diesem Moment wird aus einem Gegeneinander ein gemeinsames Ziel. Denn genau das will Frau Kessler auch.",
    },
    { type: "heading", text: "Wie eine Mediation den Knoten löst" },
    {
      type: "paragraph",
      text: "Eine Mediation folgt einem klaren Weg in fünf Phasen. Gerade unter Zeitdruck gibt diese Struktur Halt.",
    },
    {
      type: "list",
      items: [
        "Ankommen und Regeln: Beide sagen, ob sie bereit sind. Sie vereinbaren Vertraulichkeit und gegenseitigen Respekt. Für Frau Kessler ist das wichtig: Nichts von dem, was sie sagt, macht in der Stadt die Runde.",
        "Themen sammeln: Kostüme, Zeitplan, Anzahlung, offene Kosten, die Tanzgruppe. Alles kommt auf den Tisch, nichts wird bewertet.",
        "Interessen verstehen: Hier erfährt Herr Brandt zum ersten Mal von der Krankheit. Und Frau Kessler hört, wie viel Druck auf ihm lastet. Beide erkennen: Wir wollen eigentlich dasselbe.",
        "Optionen entwickeln: Erst werden Ideen gesammelt, auch ungewöhnliche. Bewertet wird später.",
        "Vereinbarung treffen: Was beide tragen können, wird konkret und messbar festgehalten, mit Terminen, Beträgen und einem Plan B.",
      ],
    },
    {
      type: "paragraph",
      text: "Mehr zum Ablauf: [Die 5 Phasen der Mediation](/ratgeber/5-phasen-der-mediation).",
    },
    { type: "heading", text: "Wie eine Lösung aussehen kann" },
    {
      type: "paragraph",
      text: "In einer Mediation entscheiden die Beteiligten selbst. Typische Bausteine in einem Fall wie diesem:",
    },
    {
      type: "list",
      items: [
        "Gemeinsame Anprobe: Die ganze Tanzgruppe kommt in die Werkstatt, damit jede Änderung sofort sitzt.",
        "Feste Termine: Anprobe, letzte Änderung und Übergabe werden schriftlich vereinbart.",
        "Abnahme durch die Tänzer: Zwei Vertreter der Gruppe sagen verbindlich, ob die Kostüme passen.",
        "Faire Kostenteilung: Zum Beispiel ein Preisnachlass statt Rückzahlung, oder der Verein übernimmt die offene Stoffrechnung.",
        "Unterstützung für die Werkstatt: Eine Aushilfe für die letzten zwei Wochen, die Kosten werden geteilt.",
        "Plan B: Ist eine Woche vor der Gala nicht alles fertig, greift eine vorher vereinbarte Notlösung.",
        "Ein Zeichen der Anerkennung: Frau Kessler wird auf der Gala als Schneiderin genannt.",
      ],
    },
    {
      type: "paragraph",
      text: "Das Ergebnis ist mehr als ein Kompromiss. Die Tänzer stehen in passenden Kostümen auf der Bühne. Frau Kessler behält ihren Ruf. Und vielleicht sitzen die beiden im nächsten Jahr wieder zusammen und planen die neuen Kostüme.",
    },
    { type: "heading", text: "Was Sie tun können, wenn ein Auftrag zu kippen droht" },
    { type: "paragraph", text: "Ob Sie Auftraggeber sind oder Auftragnehmer:" },
    {
      type: "list",
      items: [
        "Sprechen Sie Probleme früh an: Wer schweigt, lässt den anderen mit seinen Befürchtungen allein.",
        "Trennen Sie Sache und Person: Ein misslungener Auftrag macht niemanden zum schlechten Menschen.",
        "Fragen Sie nach dem Warum: Hinter „Ich will mein Geld“ steckt fast immer ein anderes Bedürfnis.",
        "Halten Sie Absprachen [schriftlich fest](/ratgeber/konflikt-dokumentieren): Termine, Abnahmen und Zahlungen geben beiden Seiten Sicherheit.",
        "Denken Sie an morgen: Wollen Sie weiter zusammenarbeiten, oder sich wenigstens noch in die Augen sehen können?",
        "Holen Sie früh eine neutrale dritte Person dazu: bevor Mahnungen und Anwaltsbriefe den Weg verbauen.",
      ],
    },
    { type: "heading", text: "So begleitet Sie medipact" },
    {
      type: "paragraph",
      text: "Wenn die Zeit drängt, fehlt oft schon die Kraft, einen Termin zu finden. medipact bringt Sie online zusammen, ohne Anfahrt und ohne wochenlanges Warten.",
    },
    {
      type: "list",
      items: [
        "Jeder erzählt zuerst für sich: Beide Seiten schildern ihre Sicht getrennt und schriftlich, im eigenen Tempo, auch abends nach der Werkstatt oder der Probe.",
        "[Eine Einladung statt eines Anwaltsbriefs](/andere-seite-einladen): medipact lädt die andere Seite neutral und wertschätzend ein. Aus der Forderung wird ein Gesprächsangebot.",
        "Ein klarer Weg in fünf Phasen: Sie wissen jederzeit, wo Sie stehen und was als Nächstes kommt.",
        "Mediatorinnen und Mediatoren: Eine neutrale Person führt durch das Gespräch und achtet darauf, dass beide Seiten gehört werden.",
        "Vertraulich: Was Sie besprechen, bleibt zwischen Ihnen.",
        "Schriftliches Ergebnis: Ihre Vereinbarung wird konkret festgehalten, damit beide sich darauf verlassen können.",
        "[Planbare Kosten](/ratgeber/mediation-kosten): Sie kennen den Preis, bevor Sie starten.",
      ],
    },
    { type: "heading", text: "Ehrlichkeit zum Schluss" },
    {
      type: "paragraph",
      text: "Eine Mediation ist kein Zaubertrick. Sie funktioniert nur, wenn beide Seiten freiwillig kommen und bereit sind, einander zuzuhören. Sie ersetzt keine Rechtsberatung. Wenn Sie wissen wollen, welche Ansprüche Sie haben, sprechen Sie mit einer Anwältin oder einem Anwalt.",
    },
    {
      type: "paragraph",
      text: "Aber wenn Ihnen mehr wichtig ist als nur recht zu bekommen, ist sie oft der schnellste Weg nach vorn.",
    },
    {
      type: "cta",
      text: "Streit um den Auftrag gemeinsam klären",
      href: "/konflikte/odr",
    },
  ],
  faq: [
    {
      question: "Wie schnell kann eine Mediation helfen, wenn ein Termin drängt?",
      answer:
        "Bei klar umrissenen Streitigkeiten reichen oft ein bis zwei Sitzungen. Online lassen sich Termine meist innerhalb weniger Tage finden.",
    },
    {
      question: "Was passiert mit meiner Anzahlung?",
      answer:
        "Das entscheiden Sie in der Mediation gemeinsam. Möglich sind zum Beispiel eine Teilrückzahlung, ein Preisnachlass oder eine Verrechnung mit der weiteren Arbeit. Welche Ansprüche Sie rechtlich hätten, klärt eine Anwältin oder ein Anwalt.",
    },
    {
      question: "Ist das Ergebnis verbindlich?",
      answer:
        "Die Vereinbarung wird schriftlich festgehalten und von beiden unterschrieben. Lassen Sie sie bei Bedarf vor der Unterschrift rechtlich prüfen.",
    },
    {
      question: "Kann ich danach trotzdem noch zum Anwalt gehen?",
      answer:
        "Ja. Eine Mediation nimmt Ihnen keine Rechte. Sie gibt Ihnen nur die Chance, eine Lösung zu finden, bevor es so weit kommt.",
    },
    {
      question: "Was, wenn wir uns persönlich kennen oder befreundet sind?",
      answer:
        "Dann ist eine Mediation oft besonders sinnvoll. Sie hilft, die Sache zu klären, ohne dass die Beziehung dabei ganz zerbricht.",
    },
  ],
  related: [
    { label: "Geschäftskonflikte lösen mit medipact", href: "/konflikte/odr" },
    { label: "Wirtschaftsmediation: Ablauf, Kosten und Beispiele", href: "/ratgeber/wirtschaftsmediation" },
    { label: "Die 5 Phasen der Mediation", href: "/ratgeber/5-phasen-der-mediation" },
  ],
};
