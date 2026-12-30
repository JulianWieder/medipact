import type { RatgeberArticle } from "./types";

// Keywords: Konflikt dokumentieren, Streit-Tagebuch, Konflikttagebuch,
// Lärmprotokoll, Gedächtnisprotokoll, Vorfälle festhalten, Streit dokumentieren,
// Streit-Tagebuch Vorlage, WhatsApp als Beweis sichern.
// CTA-Ziel: /konflikt-logbuch (kostenloses Feature, Trichter-Einstieg).
// 14.12.2026 ausgebaut: Vorlage, Beschreiben statt Bewerten, Belege sichern,
// je Konfliktart, Rolle in der Mediation. Rechtliches (§ 201 StGB, § 4
// MediationsG, Verwertung vor Gericht) bewusst allgemein – vor
// Veröffentlichung gegenlesen.

export const article: RatgeberArticle = {
  slug: "konflikt-dokumentieren",
  category: "Mediation",
  title: "Konflikt dokumentieren: So führen Sie ein Streit-Tagebuch",
  metaTitle: "Konflikt dokumentieren: Streit-Tagebuch führen | medipact",
  description:
    "Streit richtig dokumentieren: Was ins Konflikttagebuch gehört, eine Vorlage zum Übernehmen, Lärm- und Gedächtnisprotokoll und wie Sie WhatsApp & E-Mails sichern.",
  eyebrow: "Ratgeber · Mediation",
  updated: "2026-12-14",
  intro:
    "Ob Dauerlärm von nebenan, eskalierende E-Mails in der Erbengemeinschaft oder immer dasselbe Streitthema in der Trennung: Wer einen Konflikt dokumentiert, verschafft sich Überblick, Entlastung und eine belastbare Grundlage für jeden späteren Schritt – Gespräch, Mediation oder notfalls Gericht. Dieser Ratgeber zeigt, wie ein gutes Streit-Tagebuch aussieht, gibt Ihnen eine Vorlage an die Hand und erklärt, welche Fehler Sie vermeiden sollten.",
  kurz:
    "Notieren Sie jeden Vorfall noch am selben Tag: Datum, Uhrzeit, Beteiligte, was genau passiert ist und welche Folgen es hatte. Beschreiben statt bewerten, und alles an einem Ort sammeln.",
  blocks: [
    { type: "heading", text: "Warum Sie Ihren Konflikt dokumentieren sollten" },
    {
      type: "paragraph",
      text: "Konflikte leben von Wahrnehmung – und Wahrnehmung verändert sich. Was vor sechs Wochen gesagt wurde, erinnern beide Seiten heute unterschiedlich, und je länger der Streit dauert, desto stärker verzerrt sich das Bild. Eine zeitnahe, fortlaufende Dokumentation hält fest, was tatsächlich passiert ist: mit Datum, Beteiligten und möglichst wörtlichen Zitaten. Das entlastet auch emotional – wer aufschreibt, muss nicht alles im Kopf behalten und nachts durchspielen.",
    },
    {
      type: "paragraph",
      text: "Dazu kommt der praktische Nutzen: Ob Sie später ein klärendes Gespräch führen, eine Mediation starten oder anwaltlichen Rat einholen – überall ist die erste Frage dieselbe: Was ist wann passiert? Wer dann nur „ständig“ und „schon oft“ sagen kann, wirkt schwächer als jemand, der eine saubere Chronologie vorlegt. Eskaliert der Streit gerade, lesen Sie zuerst [Akuter Konflikt – was tun?](/ratgeber/akuter-konflikt-was-tun).",
    },
    {
      type: "paragraph",
      text: "Und es gibt einen dritten, oft unterschätzten Effekt: Beim Aufschreiben sehen Sie Muster, die Ihnen im Alltag entgehen. Kracht es immer sonntags nach der Kinderübergabe? Kommt die nächste Forderung jedes Mal, nachdem Sie nachgegeben haben? Solche Muster sind der Schlüssel zu der Frage, worum es in dem Streit eigentlich geht – und damit zu einer Lösung.",
    },
    { type: "heading", text: "Was in ein Streit-Tagebuch gehört" },
    {
      type: "list",
      items: [
        "Datum und Uhrzeit des Vorfalls – nicht das Datum, an dem Sie es aufschreiben (das notieren Sie zusätzlich).",
        "Was konkret passiert ist: Ort, Anlass, Verlauf – beschreibend statt wertend („Musik bis 1:30 Uhr“ statt „unverschämter Krach“).",
        "Wörtliche Zitate, wo möglich: prägnante Sätze aus Gesprächen und Telefonaten, kopierte Passagen aus E-Mails und WhatsApp-Nachrichten.",
        "Beteiligte und Zeugen: Wer war dabei, wer hat es mitbekommen?",
        "Ihre Reaktion und die Folgen: Was haben Sie unternommen, was hat es ausgelöst (z. B. schlaflose Nacht, Krankmeldung, abgesagter Besuch)?",
        "Belege: Wo liegt die passende E-Mail, der Screenshot, das Foto? Ein kurzer Verweis im Eintrag genügt.",
        "Ihre Belastung: eine kurze Selbsteinschätzung, wie sehr Sie die Situation getroffen hat – so wird die Entwicklung des Konflikts sichtbar.",
      ],
    },
    {
      type: "callout",
      text: "Faustregel: Schreiben Sie so, dass eine unbeteiligte Person allein aus Ihren Einträgen den Verlauf des Konflikts nachvollziehen könnte – ohne Ihre Erklärungen daneben. Und so, dass jeder Eintrag auch dann noch stimmt, wenn die Gegenseite ihn liest.",
    },
    { type: "heading", text: "Vorlage: So kann ein Eintrag aussehen", id: "vorlage" },
    {
      type: "paragraph",
      text: "Sie brauchen kein spezielles Formular. Eine Tabelle mit diesen Spalten reicht – auf Papier, in einer Tabellenkalkulation oder in einem digitalen Logbuch. Die Beispielzeilen sind erfunden und stammen aus drei verschiedenen Konflikten. Sie zeigen nur den Ton: konkret, datiert, ohne Bewertung.",
    },
    {
      type: "table",
      caption: "Vorlage für ein Streit-Tagebuch mit drei erfundenen Beispieleinträgen",
      headers: ["Datum / Uhrzeit", "Was ist passiert?", "Beteiligte / Zeugen", "Folgen für mich", "Belege", "Belastung (1–5)"],
      rows: [
        [
          "Sa, 08.11., 22:15–01:40 Uhr",
          "Laute Musik mit Bass aus der Wohnung über uns. Um 23:30 Uhr geklingelt, niemand öffnet.",
          "Nachbar 2. OG; mein Partner hat es mitbekommen",
          "Kinder zweimal aufgewacht, ich bis 2 Uhr wach",
          "Notiz im Lärmprotokoll",
          "4",
        ],
        [
          "So, 16.11., 18:05 Uhr",
          "Kinderübergabe 65 Minuten später als vereinbart. Keine Nachricht vorab. Auf Nachfrage: „Hat sich halt so ergeben.“",
          "Ex-Partnerin; Kinder anwesend",
          "Abendessen und Hausaufgaben verschoben, Streit vor den Kindern vermieden",
          "WhatsApp-Verlauf vom 16.11.",
          "3",
        ],
        [
          "Mi, 19.11., Telefonat 10:20–10:35 Uhr",
          "Bruder lehnt den Verkauf des Elternhauses erneut ab. Vorschlag von mir: Wertgutachten einholen. Antwort: „Darüber rede ich erst, wenn du die Rechnung vom Dach bezahlt hast.“",
          "Bruder; niemand sonst",
          "Keine Einigung zum Gutachten, nächster Termin offen",
          "Gedächtnisprotokoll, am selben Tag 11 Uhr",
          "4",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Wichtig ist nicht, dass jeder Eintrag vollständig ist, sondern dass Sie dranbleiben. Fünf knappe, zeitnahe Einträge sind mehr wert als ein ausführlicher Rückblick nach drei Monaten. Haben Sie erst spät angefangen, rekonstruieren Sie frühere Vorfälle so gut es geht – und kennzeichnen Sie sie offen als „nachträglich notiert am …“.",
    },
    { type: "heading", text: "Beschreiben statt bewerten: der Unterschied in der Praxis" },
    {
      type: "paragraph",
      text: "Der häufigste Fehler beim Dokumentieren ist nicht, zu wenig zu schreiben, sondern das Falsche: Urteile statt Beobachtungen. Das ist verständlich – wer verletzt ist, will das ausdrücken. Dafür gibt es aber einen besseren Ort (dazu unten mehr). In der Dokumentation zählt, was eine dritte Person nachprüfen kann.",
    },
    {
      type: "table",
      caption: "Wertende und beschreibende Formulierungen im Vergleich",
      headers: ["Wertend", "Beschreibend"],
      rows: [
        ["„Er terrorisiert das ganze Haus.“", "„Bohrgeräusche am Sonntag, 9:10 bis 11:45 Uhr, mit Pausen von wenigen Minuten.“"],
        ["„Sie hält sich nie an Absprachen.“", "„Dritte verspätete Übergabe im November (02.11., 09.11., 16.11.), jeweils 40 bis 65 Minuten.“"],
        ["„Mein Bruder blockiert aus purer Gier.“", "„Mein Bruder hat dem Verkauf am 19.11. zum dritten Mal widersprochen und ihn an die Dachrechnung geknüpft.“"],
        ["„Der Chef hat mich fertiggemacht.“", "„Im Teammeeting am 12.03. sagte mein Vorgesetzter vor fünf Kolleg:innen: ‚Das war wieder nichts.‘“"],
      ],
    },
    {
      type: "paragraph",
      text: "Die beschreibende Fassung ist nicht nur glaubwürdiger. Sie ist auch nützlicher für Sie selbst: Sie zeigt, wo genau das Problem liegt – und damit, was sich ändern müsste.",
    },
    { type: "heading", text: "Sonderfall Lärmprotokoll: Nachbarschaftsstreit dokumentieren" },
    {
      type: "paragraph",
      text: "Beim Streit um Lärm ist die Dokumentation besonders wichtig, weil einzelne Vorfälle harmlos wirken – erst die Häufung macht die Belastung greifbar. Ein Lärmprotokoll hält für jeden Vorfall fest: Datum, Beginn und Ende (Dauer!), Art des Geräuschs (Musik, Bohren, Hundegebell, Trittschall), wahrgenommene Lautstärke und die Auswirkung auf Sie (z. B. Kinder aufgewacht). Führen Sie das Protokoll über mehrere Wochen – so entsteht ein Bild, das sich weder wegdiskutieren noch als Einzelfall abtun lässt. Dasselbe hilft bei Geruch: Wie ein Streit um den [Rauch vom Kamin des Nachbarn](/ratgeber/kamin-nachbar-rauch) verläuft, zeigt ein eigener Ratgeber.",
    },
    {
      type: "paragraph",
      text: "Hilfreich ist, wenn eine zweite Person einzelne Vorfälle bestätigen kann – etwa Ihr Partner oder ein anderer Nachbar, der ebenfalls betroffen ist. Notieren Sie das direkt im Eintrag. Wie eine Klärung mit dem Nachbarn danach ablaufen kann, zeigt [Nachbarschaftsstreit lösen mit Mediation](/konflikte/nachbarschaft).",
    },
    {
      type: "paragraph",
      text: "Wichtig: Bleiben Sie fair. Heimliche Tonaufnahmen aus der Nachbarwohnung sind rechtlich heikel und in der Regel tabu – das geschriebene Protokoll mit Datum und Dauer ist der richtige Weg.",
    },
    { type: "heading", text: "Gedächtnisprotokoll: Gespräche und Telefonate festhalten" },
    {
      type: "paragraph",
      text: "Nach einem schwierigen Gespräch oder Telefonat gilt: sofort aufschreiben, idealerweise innerhalb von Stunden. Ein Gedächtnisprotokoll enthält:",
    },
    {
      type: "list",
      items: [
        "Datum, Uhrzeit, Dauer und Art des Gesprächs (persönlich, Telefon, Video) – und wann Sie das Protokoll geschrieben haben.",
        "Wer dabei war und wer das Gespräch begonnen hat.",
        "Die Kernaussagen beider Seiten, wichtige Sätze möglichst wörtlich in Anführungszeichen.",
        "Was vereinbart wurde – und was ausdrücklich nicht vereinbart wurde oder offen blieb.",
        "Wie das Gespräch endete: ruhig, abgebrochen, mit einem neuen Termin?",
      ],
    },
    {
      type: "paragraph",
      text: "Notieren Sie auch Ihren eigenen Anteil ehrlich mit: Ein Protokoll, das nur die Gegenseite schlecht aussehen lässt, verliert an Glaubwürdigkeit, auch vor Ihnen selbst. Ging es um eine wichtige Absprache, kann es sinnvoll sein, sie der anderen Seite kurz und sachlich schriftlich zu bestätigen („Wie heute besprochen, holst du die Kinder ab sofort um 17 Uhr ab.“). Widerspricht niemand, haben Sie einen Beleg – ohne dass es nach Kontrolle aussieht.",
    },
    { type: "heading", text: "Belege sichern: E-Mails, WhatsApp, Fotos und Briefe" },
    {
      type: "paragraph",
      text: "Das Tagebuch erzählt den Verlauf, die Belege stützen ihn. Viele wichtige Belege existieren nur digital – und gehen schneller verloren, als man denkt: ein neues Handy, ein gelöschter Chat, eine volle Mailbox.",
    },
    {
      type: "list",
      items: [
        "E-Mails: nicht löschen, auch die unangenehmen nicht. Legen Sie einen eigenen Ordner an und verschieben Sie alles zum Konflikt dorthin. Antworten Sie sachlich – jede Ihrer Mails ist ebenfalls Teil der Dokumentation.",
        "WhatsApp und andere Messenger: Screenshots so machen, dass Absender, Datum und Uhrzeit sichtbar sind. Zusätzlich können Sie den ganzen Verlauf über „Chat exportieren“ sichern. Behalten Sie die Originalnachrichten auf dem Gerät, falls jemand die Echtheit anzweifelt.",
        "Sprachnachrichten: aufheben und im Tagebuch mit Datum und kurzem Inhalt notieren – so finden Sie sie wieder, ohne alles anzuhören.",
        "Fotos und Videos von Schäden oder Zuständen (Riss in der Wand, zugestellte Einfahrt, überhängende Äste): mit Datum, aus Ihrer eigenen Wohnung oder vom eigenen Grundstück aus.",
        "Briefe: mit Umschlag aufheben, der Poststempel kann wichtig sein. Notieren Sie das Eingangsdatum.",
        "Kosten: Rechnungen, Überweisungen und Quittungen, die mit dem Konflikt zu tun haben – etwa Reparaturen, Fahrten, Beratung.",
      ],
    },
    {
      type: "callout",
      text: "Grenze: Gespräche heimlich aufzunehmen ist strafbar, wenn es um das nicht öffentlich gesprochene Wort geht (§ 201 StGB) – auch beim Telefonat mit dem Ex-Partner oder der Schwester. Ebenso tabu: fremde Handys oder Postfächer durchsuchen, die andere Seite heimlich filmen oder überwachen. Was Sie so gewinnen, kann Ihnen später mehr schaden als nützen.",
    },
    { type: "heading", text: "Je nach Konflikt: worauf es besonders ankommt" },
    {
      type: "paragraph",
      text: "Das Grundprinzip ist immer gleich. Welche Einträge den Unterschied machen, hängt aber vom Konflikt ab:",
    },
    {
      type: "list",
      items: [
        "Trennung und Scheidung: Absprachen zu Kindern, Übergaben, Umgangstermine, Zahlungen und Auszugsdaten. Das Trennungsdatum selbst kann später wichtig werden – wie Sie es festhalten, steht in [Trennungsjahr nachweisen](/ratgeber/trennungsjahr-nachweisen). Ziehen Sie die Kinder nie als Zeugen heran und befragen Sie sie nicht nach dem anderen Elternteil. Mehr zu Absprachen rund um die Kinder: [Sorgerecht und Umgangsrecht](/ratgeber/sorgerecht-und-umgangsrecht).",
        "Erbschaft: Wer hat welche Nachlassgegenstände, wer hat was bezahlt (Grundsteuer, Reparaturen, Versicherungen), welche Vorschläge lagen wann auf dem Tisch und wie wurde darauf reagiert? Gerade in [Erbengemeinschaften](/ratgeber/erbengemeinschaft-aufloesen) zeigt erst die Chronologie, wo eine Blockade wirklich sitzt – siehe [Geschwister streiten ums Erbe](/ratgeber/geschwister-streiten-ums-erbe).",
        "Nachbarschaft: Lärmprotokoll, Fotos vom Zustand an der Grundstücksgrenze, Schreiben an Vermieter oder Hausverwaltung. Notieren Sie auch, was Sie selbst angeboten haben – wie schnell Zugeständnisse ins Leere laufen können, zeigt der [Streit um den Kamin](/ratgeber/kamin-nachbar-rauch).",
        "Arbeitsplatz und Geschäft: Mails, Arbeitsanweisungen, Gesprächsnotizen, Lieferungen, Zahlungen und Fristen. Prüfen Sie, ob Sie dienstliche Unterlagen privat speichern dürfen. Bei Konflikten mit Vorgesetzten oder Kolleg:innen hilft die ausführliche Anleitung [Mobbing-Tagebuch führen](/ratgeber/mobbing-tagebuch-fuehren).",
      ],
    },
    { type: "heading", text: "Fakten und Gefühle trennen: zwei Spuren" },
    {
      type: "paragraph",
      text: "Wer dokumentiert, merkt schnell: Neben den Fakten drängt sich vieles andere aufs Papier. Wut, Kränkung, Zweifel, die Frage, ob man selbst übertreibt. All das ist berechtigt – nur gehört es nicht in dieselbe Spalte. Führen Sie zwei Spuren: die sachliche Dokumentation, die Sie später vielleicht einem Mediator oder Anwalt zeigen, und ein privates Journal, das nur Sie lesen.",
    },
    {
      type: "paragraph",
      text: "Die Trennung schützt beides: Die Dokumentation bleibt glaubwürdig, das Journal bleibt ehrlich. Und oft steht im Journal das, was in einer Mediation am Ende wirklich weiterhilft – worum es Ihnen eigentlich geht. Beides, Chronologie und privates Journal, führen Sie getrennt im kostenlosen [Konflikt-Logbuch](/konflikt-logbuch).",
    },
    { type: "heading", text: "Die häufigsten Fehler beim Dokumentieren" },
    {
      type: "list",
      items: [
        "Zu spät anfangen: Die wichtigsten Vorfälle liegen oft am Anfang des Konflikts – fangen Sie heute an, nicht erst „wenn es schlimmer wird“.",
        "Nur bei Eskalation schreiben: Auch ruhige Phasen und Einigungsversuche gehören ins Tagebuch – sie zeigen, dass Sie lösungsbereit waren.",
        "Werten statt beschreiben: „Er ist ein rücksichtsloser Egoist“ hilft niemandem; „Er hat den Termin zum dritten Mal ohne Absage platzen lassen“ schon.",
        "Zettelwirtschaft: Notizen in drei Apps, auf Kassenbons und in Chatverläufen sind im Ernstfall kaum rekonstruierbar – ein Ort, eine Chronologie.",
        "Dokumente löschen: Heben Sie E-Mails und Nachrichten auf, auch die unangenehmen – kopieren Sie relevante Passagen zusätzlich ins Tagebuch.",
        "Das Tagebuch als Drohung einsetzen: „Ich schreibe alles mit!“ eskaliert fast jeden Streit. Dokumentieren Sie still – für sich, nicht gegen jemanden.",
        "Öffentlich machen: Vorfälle, Fotos oder Chatverläufe der Gegenseite gehören nicht in soziale Netzwerke, Nachbarschafts-Gruppen oder den Familienchat. Das verletzt schnell Rechte anderer und verhärtet die Fronten.",
      ],
    },
    { type: "heading", text: "Wie lange dokumentieren – und wann ist es genug?" },
    {
      type: "paragraph",
      text: "Eine feste Regel gibt es nicht. Bei wiederkehrenden Störungen wie Lärm sind einige Wochen sinnvoll, damit das Muster sichtbar wird. Bei einem Streit in der Familie oder Erbengemeinschaft begleitet die Dokumentation oft die ganze Auseinandersetzung.",
    },
    {
      type: "paragraph",
      text: "Achten Sie aber auf ein Warnsignal: Wenn Sie täglich schreiben, ständig auf den nächsten Vorfall warten und das Tagebuch Ihren Kopf eher füllt als leert, hat die Dokumentation ihren Zweck erfüllt. Dann ist es Zeit für den nächsten Schritt – ein Gespräch, eine Beratung oder eine Mediation. Wie Sie erkennen, ob ein Konflikt still weiterwächst, lesen Sie unter [Schwelender Konflikt](/ratgeber/schwelender-konflikt).",
    },
    { type: "heading", text: "Was Ihre Dokumentation in einer Mediation bringt" },
    {
      type: "paragraph",
      text: "Eine Mediation ist kein Gericht. Es gibt keinen Richter, der entscheidet, wer recht hat, und niemand muss etwas beweisen. Wozu dann dokumentieren? Weil eine Mediation von Klarheit lebt. Wer seine Chronologie kennt, kann die Themen benennen, um die es gehen soll, statt sich in Einzelheiten zu verlieren – das ist genau die Phase der Themensammlung, die jede Mediation durchläuft (siehe [Die Phasen der Mediation](/ratgeber/5-phasen-der-mediation)).",
    },
    {
      type: "paragraph",
      text: "Noch wichtiger: Die Dokumentation hilft Ihnen, vom „Was ist passiert?“ zum „Was brauche ich?“ zu kommen. Wer sieht, dass sich drei Viertel der Einträge um verspätete Übergaben drehen, weiß, dass es um Verlässlichkeit geht – nicht um die eine Stunde. Genau an diesem Punkt setzt eine Mediation an: bei den Interessen hinter den Vorwürfen.",
    },
    {
      type: "paragraph",
      text: "Was Sie in eine Mediation einbringen, bleibt dort. Mediatorinnen und Mediatoren sind gesetzlich zur Verschwiegenheit verpflichtet (§ 4 Mediationsgesetz). Und Sie entscheiden selbst, was Sie überhaupt teilen.",
    },
    { type: "heading", text: "Digital statt Schuhkarton: das Konflikt-Logbuch" },
    {
      type: "paragraph",
      text: "Sie können ein Streit-Tagebuch natürlich in einem Notizbuch führen. Komfortabler ist ein digitales Werkzeug, das die Chronologie automatisch sortiert und die richtigen Fragen stellt. Genau dafür gibt es bei medipact das kostenlose Konflikt-Logbuch: Sie legen Ihren Streit einmal an und dokumentieren dann fortlaufend – Vorkommnisse, Gedanken, Gespräche, E-Mails, WhatsApp-Nachrichten und Telefonate, jeweils mit Datum, Wortlaut, Beteiligten und Belastungs-Skala. Alles bleibt privat; die Gegenseite erfährt nichts davon.",
    },
    {
      type: "paragraph",
      text: "Beide Spuren haben dort ihren Platz: Sachliche Einträge stehen in der Chronologie, persönliche Gedanken markieren Sie als „Journal (privat)“. Diese Einträge sieht niemand außer Ihnen – auch nicht in einer späteren Mediation.",
    },
    {
      type: "paragraph",
      text: "Der entscheidende Vorteil: Wenn Sie den Konflikt irgendwann lösen wollen, wandeln Sie das Logbuch mit einem Klick in eine Mediation um. Ihre gesamte Dokumentation bleibt erhalten und gibt dem Verfahren einen sauberen, faktenbasierten Startpunkt. Mediator und Gegenseite sehen nur die Einträge, die Sie ausdrücklich teilen – und Sie können jede Freigabe wieder zurückziehen.",
    },
    {
      type: "cta",
      text: "Kostenloses Konflikt-Logbuch anlegen",
      href: "/konflikt-logbuch",
    },
  ],
  faq: [
    {
      question: "Wie dokumentiere ich einen Konflikt richtig?",
      answer:
        "Zeitnah, beschreibend und chronologisch: Notieren Sie zu jedem Vorfall Datum und Uhrzeit, was konkret passiert ist, wörtliche Zitate, Beteiligte und Zeugen sowie die Folgen für Sie. Werten Sie nicht, sondern beschreiben Sie – und führen Sie alles an einem Ort.",
    },
    {
      question: "Gibt es eine Vorlage für ein Streit-Tagebuch?",
      answer:
        "Eine Tabelle mit sechs Spalten reicht: Datum und Uhrzeit, was passiert ist, Beteiligte und Zeugen, Folgen für Sie, Belege und Ihre Belastung auf einer Skala von 1 bis 5. Ein Muster mit Beispieleinträgen finden Sie in diesem Ratgeber im Abschnitt „Vorlage“.",
    },
    {
      question: "Was ist ein Lärmprotokoll und was gehört hinein?",
      answer:
        "Ein Lärmprotokoll dokumentiert Lärmstörungen im Nachbarschaftsstreit: je Vorfall Datum, Beginn, Ende, Art des Geräuschs und Auswirkung. Über mehrere Wochen geführt, macht es die tatsächliche Häufigkeit und Belastung sichtbar.",
    },
    {
      question: "Wann sollte ich ein Gedächtnisprotokoll schreiben?",
      answer:
        "So bald wie möglich nach dem Gespräch oder Telefonat, idealerweise innerhalb weniger Stunden. Je frischer die Erinnerung, desto genauer und glaubwürdiger das Protokoll – Wochen später ist es nur noch Interpretation.",
    },
    {
      question: "Darf ich Gespräche heimlich aufnehmen, um den Streit zu dokumentieren?",
      answer:
        "Nein. Wer das nicht öffentlich gesprochene Wort ohne Einwilligung aufnimmt, macht sich in Deutschland strafbar (§ 201 StGB) – auch bei Telefonaten in der Familie. Schreiben Sie stattdessen direkt nach dem Gespräch ein Gedächtnisprotokoll.",
    },
    {
      question: "Wie sichere ich WhatsApp-Nachrichten als Beleg?",
      answer:
        "Machen Sie Screenshots, auf denen Absender, Datum und Uhrzeit zu sehen sind, und sichern Sie den Verlauf zusätzlich über „Chat exportieren“. Behalten Sie die Originalnachrichten auf dem Gerät, falls die Echtheit später angezweifelt wird.",
    },
    {
      question: "Ist ein Streit-Tagebuch vor Gericht verwertbar?",
      answer:
        "Ein fortlaufend und zeitnah geführtes Protokoll kann als Indiz in ein Verfahren eingebracht werden und stärkt die Glaubwürdigkeit Ihres Vortrags; über die Verwertung entscheidet das Gericht im Einzelfall. Lassen Sie sich dazu anwaltlich beraten – die Dokumentation selbst kostet Sie nichts und hilft in jedem Fall.",
    },
    {
      question: "Muss ich der Gegenseite sagen, dass ich ein Streit-Tagebuch führe?",
      answer:
        "Nein. Ihr Tagebuch sind Ihre eigenen Notizen. Es ist sogar meist besser, es nicht anzukündigen: „Ich schreibe alles mit“ wirkt wie eine Drohung und verschärft den Streit. Ob und was Sie später teilen, entscheiden Sie selbst.",
    },
    {
      question: "Gibt es ein kostenloses Werkzeug zum Konflikt-Dokumentieren?",
      answer:
        "Ja: Das Konflikt-Logbuch von medipact ist dauerhaft kostenlos. Sie dokumentieren Vorkommnisse, Gespräche, E-Mails, WhatsApp und Telefonate in einer privaten Chronologie und können daraus jederzeit eine Mediation starten.",
    },
  ],
  related: [
    { label: "Zum kostenlosen Konflikt-Logbuch", href: "/konflikt-logbuch" },
    { label: "Mobbing-Tagebuch führen (mit Vorlage)", href: "/ratgeber/mobbing-tagebuch-fuehren" },
    { label: "Nachbarschaftsstreit: Mediation im Überblick", href: "/konflikte/nachbarschaft" },
    { label: "Schwelender Konflikt: beobachten statt abwarten", href: "/ratgeber/schwelender-konflikt" },
    { label: "Gericht oder Mediation – was passt wann?", href: "/ratgeber/gericht-oder-mediation" },
    { label: "Was ist Mediation? Einfach erklärt", href: "/ratgeber/was-ist-mediation" },
  ],
};
