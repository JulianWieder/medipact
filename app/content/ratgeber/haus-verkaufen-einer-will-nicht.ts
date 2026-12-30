// Ziel-Suchbegriffe (GSC 14.10.2026, fünfter Export in Folge ohne passende
// Seite): "trennung haus verkaufen" (10 Impr, Pos 97), "haus verkaufen
// trennung" (7), "erbengemeinschaft grundstück einer will nicht verkaufen"
// (10, Pos 86).
//
// Zuständigkeit: haus-bei-scheidung beantwortet "welche Wege gibt es mit dem
// Haus" (Übernahme, Verkauf, Vermietung). Dieser Artikel beantwortet nur den
// Blockade-Fall: ein Miteigentümer will verkaufen, der andere nicht – gleich,
// ob nach Trennung oder in der Erbengemeinschaft. Erb-Spezifika (Mehrheiten,
// Verwaltung) bleiben in erbengemeinschaft-blockade und werden verlinkt.
//
// 08.11.2026 – Ausbau zur Pillar-Seite. GSC 07.08.–06.11.: 403 Impr, Pos 59,
// verteilt auf 20+ Varianten ("erbengemeinschaft haus verkaufen einer will
// nicht", "zwei eigentümer einer will nicht verkaufen", "2 eigentümer 1 will
// nicht", "miteigentümer will nicht verkaufen", "scheidung haus verkaufen
// einer will nicht", "haus verkaufen bei streit", "haushälfte verkaufen",
// "elternhaus verkaufen anderer wohnort"). Gliederung nach Konstellation,
// die Varianten stehen wörtlich als FAQ-Fragen (FAQPage-JSON-LD automatisch).
// Erb-Detailfragen bleiben trotzdem in erbengemeinschaft-blockade bzw. der
// Erb-Zielseite erbstreit-loesen-ohne-gericht.
//
// 21.11.2026 – GSC 3 Monate: Cluster mit 65 Queries, ~970 Impr, Pos 51,
// 0 Klicks. Der Title "Haus geerbt, einer will nicht verkaufen" verengte auf
// Erbe, die meisten Impressionen kommen aber aus der neutralen Formulierung
// ("zwei eigentümer einer will nicht verkaufen", "einer will haus verkaufen
// anderer nicht", "miteigentümer will nicht verkaufen"). Title deshalb
// neutral, Erbengemeinschaft und Scheidung in der Description. FAQ um
// "kann mein mann mich zwingen …" und "einer will verkaufen, der andere
// nicht" ergänzt. Reine Immobilien-Queries (Hausanteil, halbes Haus) nur im
// Abschnitt "Haushälfte verkaufen" mitgenommen, nicht gezielt bedient.
//
// 26.11.2026 – Absatz zum Paar-Check vor den "Fünf Fragen"; das Check-Band
// selbst rendert das Template (Kategorie Trennung & Scheidung).
//
// 14.12.2026 – größter Cluster der Website: 73 Queries, ~2.000 Impr, Pos 47
// (Seite 2.351 Impr, Pos 41, 3 Klicks). "Zuschlag verhindern" schon auf
// Pos 7. Suchende wollen ihre rechtlichen Wege kennen, deshalb Tiefe statt
// Breite: Auszahlung mit Rechenbeispiel und Steuern, Verkauf des
// Miteigentumsanteils, Teilungsversteigerung mit Ablauf, Dauer und
// eigenem Abschnitt "verhindern / Zuschlag stoppen", Kostentabelle.
// "2 Eigentümer, einer will nicht verkaufen" in H1 und metaTitle. Mediation
// erst am Ende als Ausweg, nicht als Einstieg.
//
// 19.12.2026 – GSC 18.09.–17.12.: 2.566 Impr, Pos 40, 3 Klicks (Stand
// 14.12. ist darin erst drei Tage enthalten). Inhalt deckt alle Queries
// ab, deshalb nur: Links auf 301-Ziele (erbengemeinschaft-blockade,
// haus-bei-scheidung) durch Live-Seiten ersetzt, "Hausanteil" in die
// Haushälfte-H2, Direktantwort unter "Zuschlag verhindern".
//
// Rechtliches (§ 180 ZVG Einstellung, 5/10- und 7/10-Grenze, § 1365 BGB,
// § 745/§ 1361b BGB Nutzungsentschädigung, GrESt-Befreiungen, § 23 EStG)
// bewusst allgemein und mit "in der Regel" formuliert. Vor Veröffentlichung
// juristisch gegenlesen.

import type { RatgeberArticle } from "./types";

export const article: RatgeberArticle = {
  slug: "haus-verkaufen-einer-will-nicht",
  category: "Trennung & Scheidung",
  title: "2 Eigentümer, einer will nicht verkaufen: Ihre Wege beim gemeinsamen Haus",
  // 14.12.2026: Suchsprache "2 Eigentümer" vorn (siehe Kopfkommentar).
  metaTitle: "Haus: 2 Eigentümer, einer will nicht verkaufen – was tun?",
  description:
    "2 Eigentümer, einer will nicht verkaufen? Auszahlung, Haushälfte, Teilungsversteigerung: Ablauf, Kosten, Fristen und wie man den Zuschlag verhindert.",
  eyebrow: "Ratgeber · Trennung & Erbe",
  updated: "2026-12-19",
  published: "2026-10-16",
  intro:
    "Ein Haus, zwei oder mehr Eigentümer, und einer will verkaufen, während der andere nicht will: Das passiert nach einer Trennung ebenso wie in der Erbengemeinschaft oder unter Miteigentümern, die gemeinsam gekauft haben. Solange niemand nachgibt, steht alles still – die Raten laufen weiter, das Haus steht leer oder wird nur von einem genutzt, und jeder Monat verschärft den Streit. Dieser Ratgeber zeigt, welche rechtlichen Wege Sie haben: Auszahlung, Verkauf der eigenen Haushälfte, Teilungsversteigerung – mit Ablauf, Fristen und Kosten. Und er zeigt, wie Sie eine laufende Versteigerung stoppen können.",
  kurz:
    "Verkaufen können nur alle Eigentümer gemeinsam. Niemand muss aber dauerhaft Miteigentümer bleiben: Möglich sind Auszahlung, ein späterer gemeinsamer Verkauf, der Verkauf des eigenen Anteils oder als letztes Mittel die Teilungsversteigerung.",
  blocks: [
    { type: "heading", text: "Warum einer allein nicht verkaufen kann" },
    {
      type: "paragraph",
      text: "Gehört ein Haus mehreren Personen, kann es nur verkauft werden, wenn alle Eigentümer zustimmen. Das gilt für Ehepaare, die beide im Grundbuch stehen, genauso wie für Geschwister in einer Erbengemeinschaft. Wer nicht unterschreibt, blockiert den freihändigen Verkauf – auch dann, wenn er nur einen kleinen Anteil hält.",
    },
    {
      type: "paragraph",
      text: "Umgekehrt kann aber auch niemand dauerhaft gezwungen werden, Miteigentümer zu bleiben. Jeder Beteiligte kann grundsätzlich verlangen, dass die Gemeinschaft aufgelöst wird. Lässt sich das nicht einvernehmlich regeln, bleibt am Ende die Teilungsversteigerung. Genau diese Spannung – keiner kann allein verkaufen, aber jeder kann die Versteigerung beantragen – bestimmt, wie Verhandlungen in dieser Lage verlaufen.",
    },
    {
      type: "callout",
      text: "Hinweis: Dieser Ratgeber gibt einen allgemeinen Überblick und ersetzt keine Rechtsberatung. Ob und wie die beschriebenen Wege in Ihrem Fall gehen, hängt vom Grundbuch, vom Güterstand, vom Testament und von Fristen ab. Lassen Sie das vor wichtigen Schritten anwaltlich oder notariell prüfen.",
    },
    { type: "heading", text: "Die fünf Wege aus der Blockade" },
    {
      type: "table",
      caption: "Wege, wenn ein Miteigentümer das Haus verkaufen will und der andere nicht",
      headers: ["Weg", "Was passiert", "Wann er passt"],
      rows: [
        [
          "Übernahme",
          "Einer behält das Haus und zahlt den anderen aus; die Bank muss die Finanzierung auf ihn allein umstellen.",
          "wenn einer im Haus bleiben will und es sich allein leisten kann",
        ],
        [
          "Gemeinsamer Verkauf",
          "Das Haus wird freihändig zum Marktpreis verkauft, der Erlös nach Anteilen geteilt.",
          "wenn keiner das Haus halten kann oder will",
        ],
        [
          "Aufschub mit Regeln",
          "Verkauf erst zu einem vereinbarten Zeitpunkt, etwa wenn die Kinder aus der Schule sind; bis dahin klare Absprachen zu Nutzung, Miete und Kosten.",
          "wenn der Zeitpunkt der eigentliche Streitpunkt ist",
        ],
        [
          "Verkauf des eigenen Anteils",
          "Ein Miteigentümer verkauft nur seinen Anteil (bzw. als Miterbe seinen Erbteil) an einen Dritten; die übrigen bleiben Eigentümer.",
          "wenn jemand schnell aussteigen will und einen Abschlag in Kauf nimmt",
        ],
        [
          "Teilungsversteigerung",
          "Ein Miteigentümer beantragt die Versteigerung beim Amtsgericht; der Erlös wird nach Abzug der Kosten verteilt.",
          "wenn jede Einigung gescheitert ist",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Die ersten drei Wege setzen eine Einigung voraus, die letzten beiden kann jeder Miteigentümer allein gehen. Wer weiß, was die einseitigen Wege kosten, verhandelt über die einvernehmlichen meist ganz anders. Deshalb lohnt es sich, alle fünf zu kennen – auch die, die man nicht gehen will.",
    },
    { type: "heading", text: "Auszahlung: Wie viel bekommt der, der geht?", id: "auszahlung" },
    {
      type: "paragraph",
      text: "Die Übernahme ist der häufigste Ausweg, wenn einer im Haus bleiben will. Gestritten wird dann selten über das Ob, sondern über den Betrag. Die Rechnung selbst ist einfach, wenn die Zahlen feststehen:",
    },
    {
      type: "list",
      items: [
        "Verkehrswert ermitteln: am besten über ein gemeinsam beauftragtes Gutachten oder zwei Maklerbewertungen, deren Mittelwert beide akzeptieren.",
        "Restschuld abziehen: Was noch auf Kredite und Grundschulden offen ist, mindert den Wert für beide.",
        "Nach Anteilen teilen: Bei hälftigem Eigentum steht jedem die Hälfte des Nettowerts zu, bei Erben die Erbquote.",
        "Ausgleich berücksichtigen: Wer seit der Trennung oder dem Erbfall Raten, Grundsteuer oder Reparaturen allein getragen hat, kann je nach Fall einen Ausgleich verlangen. Umgekehrt kann für die alleinige Nutzung eine Nutzungsentschädigung angerechnet werden.",
      ],
    },
    {
      type: "table",
      caption: "Rechenbeispiel für die Auszahlung bei zwei hälftigen Eigentümern (vereinfacht, ohne Ausgleichsposten)",
      headers: ["Posten", "Betrag"],
      rows: [
        ["Verkehrswert laut Gutachten", "400.000 €"],
        ["minus Restschuld bei der Bank", "– 160.000 €"],
        ["= Nettowert des Hauses", "240.000 €"],
        ["davon die Hälfte (Auszahlungsbetrag)", "120.000 €"],
        ["Bank: neue Finanzierung für den Übernehmenden", "160.000 € Restschuld + 120.000 € Auszahlung"],
      ],
    },
    {
      type: "paragraph",
      text: "Das Beispiel zeigt den Knackpunkt: Wer übernimmt, braucht nicht nur den Auszahlungsbetrag, sondern muss auch die gesamte Restschuld allein tragen können. Die Bank muss den Ausscheidenden aus der Haftung entlassen – sonst haftet er weiter für einen Kredit auf ein Haus, das ihm nicht mehr gehört. Eine Finanzierungszusage vor der Verhandlung erspart deshalb viel Streit.",
    },
    {
      type: "list",
      items: [
        "Notar und Grundbuch: Die Übertragung des Anteils muss notariell beurkundet werden. Als Faustregel fallen grob 1,5 bis 2 Prozent des Werts des übertragenen Anteils an; wer sie trägt, ist Verhandlungssache.",
        "Grunderwerbsteuer: Zwischen Ehegatten, auch im Zuge von Trennung und Scheidung, und zwischen Miterben bei der Erbauseinandersetzung fällt in der Regel keine an. Unverheiratete Paare und Geschwister, die gemeinsam gekauft haben, zahlen sie dagegen auf den übernommenen Anteil.",
        "Spekulationssteuer: Wer seinen Anteil vor weniger als zehn Jahren gekauft hat und nicht mehr selbst darin wohnt, sollte vor der Übertragung steuerlich prüfen lassen, ob auf den Gewinn Einkommensteuer anfällt.",
      ],
    },
    { type: "heading", text: "Erbengemeinschaft: Haus verkaufen, wenn einer nicht will" },
    {
      type: "paragraph",
      text: "Erben mehrere Geschwister das Elternhaus, gehört es ihnen als [Erbengemeinschaft](/ratgeber/erbengemeinschaft-aufloesen) gemeinsam – nicht jedem ein bestimmter Teil des Hauses, sondern allen zusammen das Ganze. Über die laufende Verwaltung (Reparaturen, Vermietung, Nebenkosten) entscheidet die Mehrheit nach Erbquoten. Für den Verkauf müssen dagegen alle zustimmen. Ein einzelner Erbe kann den Verkauf also blockieren, aber nicht verhindern, dass die Erbengemeinschaft irgendwann aufgelöst wird.",
    },
    {
      type: "list",
      items: [
        "Erbteil verkaufen: Jeder Miterbe kann seinen gesamten Anteil am Nachlass notariell an einen Dritten verkaufen, ohne dass die anderen zustimmen müssen. Die Miterben haben dann ein gesetzliches Vorkaufsrecht und können den Anteil zu denselben Bedingungen selbst übernehmen.",
        "Auszahlung: Ein Erbe übernimmt das Haus und zahlt die anderen nach ihrer Quote aus – Rechnung wie oben. Grunderwerbsteuer fällt dabei in der Regel nicht an.",
        "Teilungsversteigerung: Jeder Miterbe kann sie beantragen, wenn keine Einigung gelingt – mit den unten beschriebenen Nachteilen.",
      ],
    },
    {
      type: "paragraph",
      text: "Ein häufiger Sonderfall: Die Erben wohnen weit auseinander, und keiner kann sich vor Ort um das Elternhaus kümmern. Dann blockiert oft nicht der Unwille, sondern die Organisation. Hilfreich ist, früh festzulegen, wer Ansprechpartner für Makler, Handwerker und Behörden ist, und dafür eine schriftliche Vollmacht der anderen zu erteilen. Den Notartermin für den Verkauf müssen nicht alle gemeinsam wahrnehmen; Vollmachten oder nachträgliche Genehmigungen sind möglich.",
    },
    {
      type: "paragraph",
      text: "Was hinter der Blockade unter Geschwistern meist steckt, beschreibt [Geschwister streiten ums Erbe](/ratgeber/geschwister-streiten-ums-erbe). Welche außergerichtlichen Wege es für den ganzen Nachlass gibt, steht im Ratgeber [Erbstreit ohne Gericht lösen](/ratgeber/erbstreit-loesen-ohne-gericht).",
    },
    { type: "heading", text: "Scheidung und Trennung: Haus verkaufen, wenn einer nicht will" },
    {
      type: "paragraph",
      text: "Stehen beide Ehepartner im Grundbuch, gilt nach der Trennung dasselbe wie für alle Miteigentümer: Verkaufen geht nur gemeinsam, die Auflösung der Gemeinschaft kann aber jeder verlangen. Drei Besonderheiten machen die Lage nach einer Trennung trotzdem eigen.",
    },
    {
      type: "list",
      items: [
        "Zustimmung des Ehepartners: Im gesetzlichen Güterstand braucht ein Ehegatte für Geschäfte über sein Vermögen im Ganzen die Zustimmung des anderen. Ist das Haus nahezu das gesamte Vermögen, kann das auch für den Antrag auf Teilungsversteigerung gelten.",
        "Nutzung und Ausgleich: Wohnt einer weiter im Haus, kann der Ausgezogene unter Umständen eine Nutzungsentschädigung verlangen – während der Trennungszeit nach den Regeln für Ehegatten, danach wie unter allen Miteigentümern. Umgekehrt zählt, wer seit der Trennung Kredit, Grundsteuer und Reparaturen bezahlt.",
        "Kinder: Leben gemeinsame Kinder im Haus, kann eine Teilungsversteigerung auf Antrag eingestellt werden, wenn sonst ihr Wohl ernsthaft gefährdet wäre. Der Zeitpunkt des Verkaufs ist deshalb oft der eigentliche Streitpunkt.",
      ],
    },
    {
      type: "paragraph",
      text: "Weil das Haus mit Zugewinn und Unterhalt zusammenhängt, lässt es sich nach einer Trennung selten isoliert lösen. Was jedem dabei zusteht, zeigt [Was steht mir bei der Scheidung zu?](/ratgeber/was-steht-mir-bei-der-scheidung-zu); verbindlich geregelt wird es meist in der [Scheidungsfolgenvereinbarung](/ratgeber/scheidungsfolgenvereinbarung), die oft in einer [Scheidungsmediation](/scheidungsmediation) entsteht.",
    },
    { type: "heading", text: "Zwei Eigentümer, einer will nicht verkaufen: Miteigentum allgemein" },
    {
      type: "paragraph",
      text: "Auch ohne Erbe oder Ehe stehen oft zwei Namen im Grundbuch: bei unverheirateten Paaren, bei Geschwistern, die gemeinsam gekauft haben, oder bei Freunden mit einer gemeinsamen Ferienwohnung. Rechtlich ist das meist eine Bruchteilsgemeinschaft – jedem gehört ein ideeller Anteil, etwa die Hälfte. Jeder kann verlangen, dass die Gemeinschaft aufgehoben wird, sofern das nicht vertraglich ausgeschlossen wurde. Ein Grund ist dafür nicht nötig.",
    },
    {
      type: "paragraph",
      text: "Bis dahin gilt: Die Lasten des Hauses – Kredit, Grundsteuer, Versicherung, notwendige Reparaturen – tragen die Miteigentümer nach ihren Anteilen. Nutzt einer das Haus allein, kann der andere eine Neuregelung der Nutzung verlangen, die oft auf eine Nutzungsentschädigung hinausläuft. Beides sollte man ab dem ersten Streit [dokumentieren](/ratgeber/konflikt-dokumentieren); es fließt später in jede Auszahlung ein.",
    },
    {
      type: "paragraph",
      text: "Für die Praxis heißt das: Bei zwei Eigentümern, von denen einer nicht verkaufen will, stehen dieselben Wege offen wie oben – Auszahlung, gemeinsamer Verkauf, Aufschub mit Regeln, Verkauf des eigenen Anteils oder Teilungsversteigerung.",
    },
    { type: "heading", text: "Haushälfte oder Hausanteil verkaufen: Geht das ohne Zustimmung?", id: "haushaelfte" },
    {
      type: "paragraph",
      text: "Ja. Den eigenen Miteigentumsanteil – etwa eine Haushälfte – darf jeder Miteigentümer ohne Zustimmung der anderen verkaufen; nötig ist nur ein notarieller Kaufvertrag. Ein Vorkaufsrecht der übrigen Miteigentümer besteht bei der Bruchteilsgemeinschaft nur, wenn es vereinbart und im Grundbuch eingetragen ist. Anders bei Erben: Wer seinen Erbteil verkauft, muss den Miterben den Vorkauf ermöglichen.",
    },
    {
      type: "paragraph",
      text: "Der Haken ist der Preis. Wer eine Haushälfte kauft, bekommt kein Haus, sondern einen Anteil an einem Haus, das er nicht allein nutzen kann – und einen Miteigentümer, mit dem er sich einigen muss. Entsprechend klein ist der Kreis der Interessenten, und der Erlös liegt in der Regel deutlich unter der Hälfte des Verkehrswerts. Ist das Haus noch mit einer gemeinsamen Grundschuld belastet, wird es noch schwieriger: Die Bank muss mitspielen.",
    },
    {
      type: "list",
      items: [
        "Wer kauft: meist Investoren, die sich auf Miteigentumsanteile spezialisiert haben. Sie kalkulieren mit einer späteren Teilungsversteigerung oder damit, den Verbleibenden zur Einigung zu bewegen.",
        "Was es für den Verbleibenden bedeutet: Er hat danach einen fremden Miteigentümer, der seinerseits die Teilungsversteigerung beantragen kann – und dabei weniger Rücksicht nimmt als ein Ex-Partner oder Geschwister.",
        "Was es für den Verkäufer bedeutet: schnelles Geld, aber weniger als bei jedem anderen Weg. Oft ist es klüger, den Anteil zuerst dem Miteigentümer selbst anzubieten – zu einem Preis zwischen Investorenangebot und halbem Verkehrswert.",
      ],
    },
    {
      type: "paragraph",
      text: "Schon die Ankündigung, die Haushälfte an einen Investor zu verkaufen, verändert deshalb oft die Verhandlung. Wer sie einsetzt, sollte vorher ein konkretes Angebot kennen – sonst bleibt es eine Drohung ohne Zahl.",
    },
    { type: "heading", text: "Teilungsversteigerung: Ablauf und Dauer", id: "teilungsversteigerung" },
    {
      type: "list",
      items: [
        "Antrag: Ein Miteigentümer beantragt die Versteigerung beim Amtsgericht, in dessen Bezirk das Haus liegt. Ein Urteil oder eine Zustimmung der anderen braucht er dafür grundsätzlich nicht – bei Ehegatten im gesetzlichen Güterstand kann eine Ausnahme gelten (siehe unten).",
        "Anordnung: Das Gericht ordnet die Versteigerung an und stellt den Beschluss den übrigen Eigentümern zu. Ab jetzt laufen Fristen: Ein Antrag auf einstweilige Einstellung ist innerhalb von zwei Wochen nach der Belehrung zu stellen.",
        "Gutachten: Ein Sachverständiger ermittelt den Verkehrswert. Wird ihm der Zutritt verweigert, schätzt er von außen – mit entsprechenden Abschlägen. Das Gericht setzt den Wert anschließend fest.",
        "Versteigerungstermin: Jeder, auch jeder Miteigentümer, kann bieten. Im ersten Termin wird der Zuschlag versagt, wenn das Meistgebot unter der Hälfte des Verkehrswerts liegt; unter bestimmten Voraussetzungen auch unter sieben Zehnteln. In einem weiteren Termin entfallen diese Grenzen.",
        "Zuschlag: Mit dem Zuschlag wird der Meistbietende Eigentümer. Er zahlt das Gebot ans Gericht; bestehen bleibende Belastungen aus dem Grundbuch übernimmt er zusätzlich.",
        "Erlös: Nach Abzug der Verfahrenskosten steht der Erlös allen bisherigen Eigentümern gemeinsam zu. Über die Aufteilung müssen sie sich dann noch einigen – sonst wird das Geld hinterlegt und der Streit geht weiter.",
      ],
    },
    {
      type: "paragraph",
      text: "Wie lange das dauert, hängt vor allem davon ab, ob sich jemand wehrt. Ohne Einstellungsanträge vergeht vom Antrag bis zum Termin oft rund ein Jahr; mit Einstellungen und einem zweiten Termin werden es nicht selten zwei Jahre und mehr. In dieser Zeit laufen Raten, Grundsteuer und Streit weiter.",
    },
    {
      type: "paragraph",
      text: "Die Teilungsversteigerung wird oft als Drohung eingesetzt, weil sie den Blockierenden zum Handeln zwingt. Sie ist aber für beide Seiten meist ein Verlustgeschäft. Bei einer Versteigerung bieten Interessenten in der Regel vorsichtiger als bei einem normalen Verkauf: Sie können das Haus oft nicht von innen besichtigen, und die Käuferschicht ist kleiner. Der Erlös liegt deshalb häufig unter dem, was ein freihändiger Verkauf gebracht hätte – den Verlust tragen alle Eigentümer anteilig.",
    },
    {
      type: "heading",
      // 19.12.2026: Query "zuschlag verhindern" Pos 7,1 / 62 Impr / 0 Klicks –
      // Phrase jetzt vorn in der H2, direkte Antwort als erster Absatz.
      text: "Zuschlag bei der Teilungsversteigerung verhindern oder das Verfahren stoppen",
      id: "zuschlag-verhindern",
    },
    {
      type: "paragraph",
      text: "Den Zuschlag verhindern Sie am sichersten mit einer Einigung: Der Antragsteller kann seinen Antrag bis zum Zuschlag zurücknehmen oder die Einstellung bewilligen. Daneben gibt es die einstweilige Einstellung auf Antrag (Frist: zwei Wochen), den Schutz gemeinsamer Kinder und im ersten Termin die Versagung bei zu niedrigem Gebot.",
    },
    {
      type: "paragraph",
      text: "Dauerhaft verhindern lässt sich eine Teilungsversteigerung in der Regel nicht – das Recht, die Gemeinschaft aufzulösen, hat jeder Miteigentümer. Aufschieben, stoppen oder überflüssig machen lässt sie sich aber durchaus. Das sind die Hebel, ungefähr in der Reihenfolge, in der sie im Verfahren eine Rolle spielen:",
    },
    {
      type: "list",
      items: [
        "Zustimmung des Ehepartners fehlt: Ist das Haus nahezu das gesamte Vermögen des Antragstellers und leben die Eheleute im gesetzlichen Güterstand, kann der Antrag ohne Zustimmung des anderen unzulässig sein. Das muss der Betroffene selbst geltend machen – anwaltlich prüfen lassen, und zwar früh.",
        "Einstweilige Einstellung beantragen: Ein Miteigentümer kann beantragen, das Verfahren für bis zu sechs Monate einzustellen, wenn seine Interessen die des Antragstellers überwiegen. Das geht einmal erneut. Frist: zwei Wochen nach der Belehrung.",
        "Schutz gemeinsamer Kinder: Betreibt ein Ehegatte oder früherer Ehegatte die Versteigerung, kann sie eingestellt werden, wenn sonst das Wohl eines gemeinsamen Kindes ernsthaft gefährdet wäre – auch wiederholt, insgesamt aber höchstens fünf Jahre.",
        "Einigung vor dem Zuschlag: Der Antragsteller kann seinen Antrag bis zum Zuschlag zurücknehmen oder die Einstellung bewilligen. Eine Einigung über Auszahlung oder freihändigen Verkauf beendet die Versteigerung also auch dann noch, wenn der Termin schon feststeht.",
        "Zuschlag im ersten Termin: Liegt das Meistgebot unter der Hälfte des Verkehrswerts, wird der Zuschlag versagt; unter bestimmten Voraussetzungen kann ein Berechtigter die Versagung auch unter sieben Zehnteln beantragen. Im zweiten Termin gilt das nicht mehr.",
        "Selbst mitbieten: Wer das Haus behalten will, kann im Termin mitbieten. Weil ihm ein Teil des Erlöses ohnehin zusteht, muss er wirtschaftlich nur den Anteil der anderen aufbringen – braucht aber eine Finanzierung, die das Gericht akzeptiert, und kann überboten werden.",
        "Härtefall: In seltenen Ausnahmefällen, etwa bei konkreter Gefahr für Leben oder Gesundheit, kann das Gericht die Versteigerung wegen einer sittenwidrigen Härte einstellen. Darauf sollte man nicht bauen.",
      ],
    },
    {
      type: "callout",
      text: "Wer den Zuschlag verhindert, hat das Problem nur vertagt: Das Haus gehört weiter beiden, und der andere kann erneut beantragen. Die gewonnene Zeit lohnt sich nur, wenn sie für eine Einigung genutzt wird.",
    },
    { type: "heading", text: "Was kostet welcher Weg?", id: "kosten" },
    {
      type: "table",
      caption: "Kosten von Teilungsversteigerung, freihändigem Verkauf und Übernahme im Vergleich",
      headers: ["Kostenpunkt", "Teilungsversteigerung", "Freihändiger Verkauf", "Übernahme / Auszahlung"],
      rows: [
        [
          "Gericht",
          "Gebühren für Verfahren und Versteigerungstermin nach dem Verkehrswert; der Antragsteller leistet einen Vorschuss, am Ende gehen sie vorab vom Erlös ab",
          "keine",
          "keine",
        ],
        [
          "Gutachten",
          "Verkehrswertgutachten des Gerichts, oft mehrere Tausend Euro, ebenfalls aus dem Erlös",
          "optional, meist Maklerbewertung",
          "empfehlenswert, Kosten teilen sich beide",
        ],
        [
          "Notar und Grundbuch",
          "keine für die Eigentümer; die Zuschlagsgebühr zahlt der Ersteher",
          "trägt üblicherweise der Käufer",
          "grob 1,5 bis 2 % des übertragenen Anteils",
        ],
        [
          "Makler",
          "keine",
          "je nach Vereinbarung anteilig",
          "keine",
        ],
        [
          "Anwälte",
          "jede Seite selbst",
          "meist nicht nötig",
          "für Vertragsprüfung sinnvoll",
        ],
        [
          "Mindererlös",
          "häufig spürbar unter Marktpreis, alle tragen ihn anteilig",
          "Marktpreis",
          "verhandelter Wert, meist nahe am Gutachten",
        ],
        [
          "Dauer",
          "oft ein bis zwei Jahre, mit Einstellungen länger",
          "wenige Monate",
          "wenige Wochen bis Monate, je nach Bank",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Unterm Strich ist die Teilungsversteigerung fast immer der teuerste Weg – nicht wegen der Gebühren, sondern wegen des Mindererlöses und der Zeit. Wie sich Gerichts- und Einigungskosten in Ihrem Fall unterscheiden, zeigt der [Kostenrechner](/kostenrechner).",
    },
    { type: "heading", text: "Worum es in Wahrheit meistens geht" },
    {
      type: "paragraph",
      text: "Wer nicht verkaufen will, hat dafür fast immer einen Grund, der mit dem Haus selbst wenig zu tun hat. Nach einer Trennung ist es oft die Angst, den Kindern das Zuhause zu nehmen, oder das Gefühl, mit dem Verkauf das Scheitern der Beziehung zu besiegeln. In Erbengemeinschaften ist es häufig das Elternhaus, an dem Erinnerungen hängen – oder der Eindruck, dass ein Geschwister sich schon lange um nichts gekümmert hat und jetzt nur an das Geld will.",
    },
    {
      type: "paragraph",
      text: "Solange über den Preis gestritten wird, bleiben diese Gründe unausgesprochen. Eine Einigung wird erst möglich, wenn sie auf dem Tisch liegen: Ein Aufschub bis zum Schulabschluss, ein Vorkaufsrecht, ein Erinnerungsstück aus dem Haus oder eine faire Anrechnung bisher getragener Kosten lösen oft mehr als ein weiteres Wertgutachten.",
    },
    {
      type: "paragraph",
      text: "Ob der andere überhaupt zu einem Gespräch bereit ist, lässt sich vorher prüfen. Im Paar-Check beantworten beide Eigentümer dieselben Fragen getrennt; danach sehen beide, wie weit der Streit aus jeder Sicht eskaliert ist und ob es eine gemeinsame Gesprächsbasis gibt. Wer erst allein einschätzen will, wo der Konflikt steht, nutzt den kostenlosen [Eignungscheck](/eignungscheck).",
    },
    { type: "heading", text: "Fünf Fragen, die vor jeder Verhandlung geklärt sein sollten" },
    {
      type: "list",
      items: [
        "Was ist das Haus wert? Ein gemeinsam beauftragtes Gutachten verhindert, dass jeder mit seiner eigenen Zahl argumentiert.",
        "Wer zahlt seit der Trennung oder dem Erbfall Kredit, Grundsteuer, Versicherung und Reparaturen – und wie wird das angerechnet?",
        "Wer nutzt das Haus, und steht dafür ein Ausgleich im Raum?",
        "Kann einer das Haus tatsächlich übernehmen? Eine Finanzierungszusage der Bank klärt das schneller als jede Diskussion.",
        "Gibt es einen Zeitpunkt, zu dem ein Verkauf für alle akzeptabel wäre?",
      ],
    },
    {
      type: "cta",
      text: "Kostenlos im Konflikt-Logbuch festhalten",
      href: "/konflikt-logbuch",
    },
    { type: "heading", text: "Der Ausweg vor der Versteigerung: Einigung mit Mediation" },
    {
      type: "paragraph",
      text: "Wenn direkte Gespräche gescheitert sind und keiner die Versteigerung wirklich will, ist eine Mediation oft der letzte Weg, der beiden mehr lässt als das Gericht. Darin werden genau diese Fragen der Reihe nach geklärt: erst die Fakten, dann die Interessen hinter den Positionen, dann die Optionen. Das Ergebnis ist eine schriftliche Vereinbarung – etwa über Übernahme und Auszahlungsbetrag, über den Verkaufszeitpunkt oder über die Aufteilung der laufenden Kosten bis dahin. Geht es um Eigentum am Haus, muss die Übertragung anschließend notariell beurkundet werden; die Mediation liefert den Inhalt, der Notar die Form. Wie Sie den anderen Eigentümer dafür ansprechen, zeigt [Miteigentümer zur Mediation einladen](/andere-seite-einladen).",
    },
    {
      type: "paragraph",
      text: "Auch eine laufende Teilungsversteigerung steht dem nicht im Weg: Der Antragsteller kann die Einstellung des Verfahrens bewilligen, solange verhandelt wird, und es fortsetzen lassen, wenn die Einigung scheitert. Nach einer Trennung gehört das Haus meist mit Unterhalt und Zugewinn in eine Scheidungsfolgenvereinbarung; in der Erbengemeinschaft ist es oft nur der größte Posten der gesamten Auseinandersetzung.",
    },
    {
      type: "cta",
      text: "Versteigerung oder Einigung: Kosten vergleichen",
      href: "/kostenrechner",
    },
    {
      type: "cta",
      text: "Passende Mediator:in finden",
      href: "/mediator-finden",
    },
    {
      type: "cta",
      text: "Haus und Trennung gemeinsam regeln",
      href: "/scheidungsmediation",
    },
    {
      type: "cta",
      text: "Elternhaus im Erbe gemeinsam regeln",
      href: "/konflikte/erbschaft",
    },
  ],
  faq: [
    {
      question: "Zwei Eigentümer, einer will nicht verkaufen – was nun?",
      answer:
        "Bei zwei Eigentümern kann keiner allein verkaufen, aber jeder kann die Aufhebung der Gemeinschaft verlangen. Die Wege sind: der andere übernimmt und zahlt aus, gemeinsamer Verkauf zu einem späteren Zeitpunkt, Verkauf des eigenen Anteils an einen Dritten oder als letztes Mittel die Teilungsversteigerung beim Amtsgericht.",
    },
    {
      question: "Einer will das Haus verkaufen, der andere nicht – was tun?",
      answer:
        "Verkaufen können nur alle Eigentümer gemeinsam, zwingen kann aber auch keiner den anderen, dauerhaft Miteigentümer zu bleiben. Die Wege sind Auszahlung, gemeinsamer Verkauf zu einem späteren Zeitpunkt, Verkauf des eigenen Anteils oder als letztes Mittel die Teilungsversteigerung. Zuerst lohnt es sich zu klären, warum der andere nicht verkaufen will.",
    },
    {
      question: "Miteigentümer will nicht verkaufen – was kann ich tun?",
      answer:
        "Sie können ihm anbieten, Ihren Anteil zu übernehmen, Ihren Anteil an einen Dritten verkaufen oder die Teilungsversteigerung beim Amtsgericht beantragen. Bis dahin tragen beide die Lasten nach Anteilen, und für die alleinige Nutzung kann eine Nutzungsentschädigung fällig werden. Wer die Kosten der einseitigen Wege kennt, verhandelt meist erfolgreicher.",
    },
    {
      question: "Miteigentümer will nicht verkaufen: Kann ich meine Haushälfte verkaufen?",
      answer:
        "Ja, den eigenen Miteigentumsanteil dürfen Sie ohne Zustimmung des anderen notariell verkaufen. Weil der Käufer nur einen Anteil und einen fremden Miteigentümer bekommt, gibt es wenige Interessenten, meist spezialisierte Investoren, und der Preis liegt in der Regel deutlich unter dem halben Verkehrswert.",
    },
    {
      question: "Wie kann ich den Zuschlag bei einer Teilungsversteigerung verhindern?",
      answer:
        "Am sichersten durch eine Einigung: Der Antragsteller kann seinen Antrag bis zum Zuschlag zurücknehmen oder die Einstellung bewilligen. Daneben gibt es die einstweilige Einstellung auf Antrag, den Schutz gemeinsamer Kinder, im ersten Termin die Wertgrenzen von fünf bzw. sieben Zehnteln und die Möglichkeit, selbst mitzubieten. Lassen Sie die Fristen anwaltlich prüfen.",
    },
    {
      question: "Kann man eine Teilungsversteigerung verhindern?",
      answer:
        "Dauerhaft in der Regel nicht, denn jeder Miteigentümer darf die Auflösung der Gemeinschaft verlangen. Aufschieben lässt sie sich durch Einstellungsanträge, bei Ehegatten unter Umständen durch fehlende Zustimmung, und überflüssig wird sie durch eine Einigung über Auszahlung oder freihändigen Verkauf.",
    },
    {
      question: "Wie lange dauert eine Teilungsversteigerung?",
      answer:
        "Vom Antrag bis zum Versteigerungstermin vergeht oft rund ein Jahr. Werden Einstellungsanträge gestellt oder ist ein zweiter Termin nötig, dauert es nicht selten zwei Jahre und länger. Danach muss der Erlös noch verteilt werden.",
    },
    {
      question: "Was kostet eine Teilungsversteigerung?",
      answer:
        "Gerichtsgebühren und das Verkehrswertgutachten richten sich nach dem Wert des Hauses und werden vorab aus dem Erlös bezahlt; wer den Antrag stellt, muss einen Vorschuss leisten. Anwaltskosten trägt jede Seite selbst. Der größte Posten ist oft unsichtbar: der Mindererlös gegenüber einem freien Verkauf, den alle anteilig tragen.",
    },
    {
      question: "Kann ich bei der Teilungsversteigerung selbst mitbieten?",
      answer:
        "Ja, jeder Miteigentümer darf mitbieten. Weil ihm ein Teil des Erlöses ohnehin zusteht, muss er wirtschaftlich nur die Anteile der anderen aufbringen. Er braucht aber eine Finanzierung und kann von Dritten überboten werden – eine verhandelte Übernahme ist meist günstiger.",
    },
    {
      question: "Wie berechne ich die Auszahlung, wenn einer das Haus übernimmt?",
      answer:
        "Verkehrswert minus Restschuld ergibt den Nettowert; davon steht jedem sein Anteil zu, bei hälftigem Eigentum also die Hälfte. Dazu kommen Ausgleichsposten, etwa allein getragene Raten oder eine Nutzungsentschädigung. Der Übernehmende muss außerdem die gesamte Restschuld allein finanzieren können.",
    },
    {
      question: "Fällt bei der Übernahme eines Hausanteils Grunderwerbsteuer an?",
      answer:
        "Zwischen Ehegatten, auch bei Trennung und Scheidung, und zwischen Miterben bei der Erbauseinandersetzung in der Regel nicht. Unverheiratete Paare und Geschwister, die gemeinsam gekauft haben, zahlen sie dagegen auf den übernommenen Anteil. Im Einzelfall steuerlich prüfen lassen.",
    },
    {
      question: "Kann mein Mann mich zwingen, das Haus zu verkaufen?",
      answer:
        "Zu Ihrer Unterschrift unter einen Kaufvertrag nicht, wenn Sie beide im Grundbuch stehen. Er kann aber die Teilungsversteigerung beantragen; im gesetzlichen Güterstand braucht er dafür unter Umständen Ihre Zustimmung, wenn das Haus fast sein ganzes Vermögen ist. Gehört das Haus ihm allein, gilt diese Zustimmungsfrage für den Verkauf selbst. Lassen Sie Ihre Lage anwaltlich prüfen.",
    },
    {
      question: "Erbengemeinschaft: Haus verkaufen, einer will nicht – was tun?",
      answer:
        "Für den Verkauf müssen alle Erben zustimmen, ein Einzelner kann ihn also blockieren. Auflösen lässt sich die Erbengemeinschaft trotzdem: durch Auszahlung des Blockierenden, durch Verkauf eines Erbteils oder notfalls durch Teilungsversteigerung. Vorher lohnt es sich, den Grund der Ablehnung zu klären – oft geht es um Erinnerungen oder getragene Kosten, nicht um den Preis.",
    },
    {
      question: "Scheidung: Haus verkaufen, einer will nicht – was gilt?",
      answer:
        "Stehen beide im Grundbuch, geht ein Verkauf nur gemeinsam. Jeder kann aber die Teilungsversteigerung beantragen; im gesetzlichen Güterstand kann dafür die Zustimmung des anderen nötig sein, wenn das Haus fast das ganze Vermögen ist. Leben Kinder im Haus, kann das Verfahren zeitweise eingestellt werden. Meist wird das Haus deshalb zusammen mit Zugewinn und Unterhalt geregelt.",
    },
    {
      question: "Kann ich das Haus verkaufen, wenn mein Ex-Partner nicht zustimmt?",
      answer:
        "Freihändig nicht, wenn Sie beide im Grundbuch stehen – für den Verkauf müssen alle Eigentümer unterschreiben. Möglich ist eine Teilungsversteigerung beim Amtsgericht. Sie bringt in der Regel aber weniger ein als ein normaler Verkauf und dauert lange, deshalb lohnt sich fast immer zuerst ein Einigungsversuch.",
    },
    {
      question: "Haus verkaufen bei Streit: Wie geht das?",
      answer:
        "Am günstigsten über eine Einigung, die zuerst die Fakten klärt: ein gemeinsames Wertgutachten, eine Aufstellung der bisher getragenen Kosten und eine Finanzierungsauskunft der Bank. Danach lassen sich Übernahme, gemeinsamer Verkauf oder ein Aufschub verhandeln. Gelingt das direkt nicht, hilft oft eine neutrale Person. Die Teilungsversteigerung bleibt das teuerste Mittel.",
    },
    {
      question: "Wie verkauft man das Elternhaus, wenn die Erben an anderen Orten wohnen?",
      answer:
        "Am einfachsten, indem die Erben eine Person vor Ort oder einen Makler beauftragen und dieser Person eine schriftliche Vollmacht erteilen. Beim Notartermin müssen nicht alle anwesend sein, Vollmachten oder nachträgliche Genehmigungen genügen. Wichtig ist, vorher gemeinsam festzulegen, zu welchem Mindestpreis verkauft werden darf.",
    },
    {
      question: "Was ist eine Teilungsversteigerung?",
      answer:
        "Eine Zwangsversteigerung, mit der eine Eigentümergemeinschaft aufgelöst wird, wenn sich die Miteigentümer nicht einigen. Jeder Miteigentümer kann sie beim Amtsgericht beantragen. Der Erlös wird nach Abzug der Kosten nach Anteilen verteilt.",
    },
    {
      question: "Kann einer den anderen aus dem gemeinsamen Haus auszahlen?",
      answer:
        "Ja, das ist der häufigste Weg, wenn einer im Haus bleiben will. Dafür braucht es eine Einigung über den Wert und meist eine neue Finanzierung, bei der die Bank den Ausscheidenden aus dem Kredit entlässt. Die Übertragung des Anteils wird notariell beurkundet.",
    },
    {
      question: "Wer zahlt die Raten, solange über den Verkauf gestritten wird?",
      answer:
        "Gegenüber der Bank haften in der Regel alle Kreditnehmer weiter, auch nach einer Trennung. Wie die Zahlungen untereinander ausgeglichen werden, ist eine der wichtigsten Fragen der Einigung – deshalb sollte jede Zahlung ab dem Zeitpunkt der Trennung oder des Erbfalls dokumentiert werden.",
    },
  ],
  related: [
    { label: "Scheidungsmediation: Ablauf und Kosten", href: "/scheidungsmediation" },
    { label: "Erbstreit: Mediation für Erbengemeinschaften", href: "/konflikte/erbschaft" },
    { label: "Was steht mir bei der Scheidung zu?", href: "/ratgeber/was-steht-mir-bei-der-scheidung-zu" },
    { label: "Erbstreit ohne Gericht lösen", href: "/ratgeber/erbstreit-loesen-ohne-gericht" },
    { label: "Scheidungsfolgenvereinbarung (Scheidungsvertrag)", href: "/ratgeber/scheidungsfolgenvereinbarung" },
    { label: "Geschwister streiten ums Erbe – was tun?", href: "/ratgeber/geschwister-streiten-ums-erbe" },
    { label: "Konflikt dokumentieren: Streit-Tagebuch führen", href: "/ratgeber/konflikt-dokumentieren" },
    { label: "Kostenrechner: Gericht oder Mediation?", href: "/kostenrechner" },
  ],
};
