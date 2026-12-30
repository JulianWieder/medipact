// Ziel-Suchbegriffe: "erbengemeinschaft auflösen", "raus aus der
// erbengemeinschaft", "erbauseinandersetzungsvertrag", "aus erbengemeinschaft
// aussteigen". Vorschlag E3 aus docs/longtail-keywordplan-2026-08-17.md.
//
// Fallgeschichte (drei Geschwister, Elternhaus, Ring), Namen und Details
// erfunden. Aufbau wie kamin-nachbar-rauch und auftrag-schiefgelaufen.
//
// Abgrenzung im Erb-Cluster, bitte nicht verwischen:
// - geschwister-streiten-ums-erbe: die typischen Streitmuster
// - erbstreit-loesen-ohne-gericht: Verfahren, Dauer, Kosten
// - haus-verkaufen-einer-will-nicht: Blockade beim Haus, Teilungsversteigerung
// - hier: der Weg HINAUS, also Sätze am Tisch, Reihenfolge, Vertrag
//
// Themenanstoß war ein Presse-Interview zu Erbengemeinschaften. Bewusst ohne
// Nennung, Zitat oder Übernahme von Formulierungen; Text eigenständig.
//
// Rechtliches (§§ 2038, 2042, 2046 BGB, Abschichtung, Ausschlagungsfrist
// § 1944 BGB, Ergänzungspfleger, Hinterlegung des Versteigerungserlöses) ist
// allgemein formuliert. Vor Veröffentlichung juristisch gegenlesen.
//
// Preis aus backend/app/pricing.py: erbschaft = 399 € "once".

import type { RatgeberArticle } from "./types";

export const article: RatgeberArticle = {
  slug: "erbengemeinschaft-aufloesen",
  category: "Familie & Erbe",
  title: "Erbengemeinschaft auflösen, ohne die Familie zu verlieren",
  metaTitle: "Erbengemeinschaft auflösen, ohne die Familie zu verlieren",
  description:
    "Raus aus der Erbengemeinschaft: welche Sätze den Streit entfachen, in welcher Reihenfolge Sie teilen und was in den Auseinandersetzungsvertrag gehört.",
  eyebrow: "Ratgeber · Familie & Erbe",
  updated: "2026-12-30",
  published: "2026-12-30",
  intro:
    "Auf dem Küchentisch steht noch die Zuckerdose der Mutter. Drei Geschwister sitzen darum herum, zum ersten Mal seit der Beerdigung. Eigentlich wollten sie nur kurz besprechen, wie es mit dem Haus weitergeht. Dann sagt Jens: „Wenn ihr nicht unterschreibt, lasse ich es versteigern.“ Katrin steht auf und geht. Sie nimmt die Zuckerdose mit.",
  kurz:
    "Eine Erbengemeinschaft endet, wenn der Nachlass verteilt ist. Am besten gelingt das mit einem Vertrag, dem alle Erben zustimmen. Klären Sie zuerst, was da ist und was es wert ist, und verteilen Sie erst danach. Gehört ein Haus dazu, muss der Vertrag in der Regel zum Notar.",
  blocks: [
    {
      type: "paragraph",
      text: "Die Geschichte von Katrin, Jens und Miriam ist erfunden. Wer selbst gerade erbt, wird trotzdem vieles wiedererkennen. Denn kaum jemand wird gefragt, ob er in eine Erbengemeinschaft möchte. Man wacht eines Morgens darin auf, mitten in der Trauer, zusammen mit Menschen, die man seit der Kindheit kennt und vielleicht seit Jahren nicht mehr versteht.",
    },
    { type: "heading", text: "Drei Geschwister, ein Haus und ein Ring" },
    {
      type: "paragraph",
      text: "Katrin wohnt zehn Minuten vom Elternhaus entfernt. Vier Jahre lang hat sie die Mutter gepflegt, Tabletten sortiert, nachts das Telefon neben dem Kissen liegen gehabt. Das Haus herzugeben fühlt sich für sie an, als müsste sie die Mutter ein zweites Mal beerdigen.",
    },
    {
      type: "paragraph",
      text: "Jens lebt mit seiner Familie 500 Kilometer weit weg. Er will verkaufen, und zwar bald. Dass seine Firma gerade Stellen streicht und er nachts über den eigenen Kredit nachdenkt, sagt er am Tisch nicht. Er sagt nur: „Wir müssen jetzt mal vernünftig sein.“",
    },
    {
      type: "paragraph",
      text: "Miriam, die Jüngste, will vor allem keinen Streit. Beim Aufräumen hat sie den Ring der Mutter eingesteckt, damit er nicht verloren geht. Sie hat es niemandem gesagt. Zwei Wochen später fällt Katrin auf, dass er fehlt. Seitdem fragt sich jeder, was sonst noch fehlt.",
    },
    {
      type: "paragraph",
      text: "Abends erzählt Jens seiner Frau davon. „Das würde ich mir nicht gefallen lassen“, sagt sie. Sie meint es gut. Am nächsten Morgen schreibt er die Nachricht mit der Versteigerung noch einmal, diesmal in die Familiengruppe.",
    },
    { type: "heading", text: "Fünf Sätze, die eine Erbengemeinschaft sprengen" },
    {
      type: "paragraph",
      text: "Keiner der drei ist ein schlechter Mensch. Aber jeder hört nur, was der andere fordert, und niemand hört, was dahinter steht. Oft sind es dieselben wenigen Sätze, an denen das Gespräch kippt. Und oft gibt es eine Fassung, die dasselbe sagt und die Tür offen lässt.",
    },
    {
      type: "table",
      caption: "Typische Sätze in der Erbengemeinschaft, was dahinterstecken kann und wie es sich anders sagen lässt",
      headers: ["Was gesagt wird", "Was dahinterstecken kann", "Was die Tür offen lässt"],
      rows: [
        [
          "„Dann lasse ich eben versteigern.“",
          "Ich brauche Klarheit und habe das Gefühl, dass mich niemand ernst nimmt.",
          "„Ich brauche bis zum Sommer eine Lösung. Hier ist der Grund.“",
        ],
        [
          "„Ich habe ja schließlich gepflegt.“",
          "Ich war erschöpft und allein. Keiner hat je danach gefragt.",
          "„Ich möchte, dass wir über diese vier Jahre reden, bevor wir rechnen.“",
        ],
        [
          "„Du warst doch nie da.“",
          "Ich habe dich vermisst, und ich war wütend darüber.",
          "„Es hat mich verletzt, dass ich vieles allein entscheiden musste.“",
        ],
        [
          "„Ich habe den Schmuck schon mal mitgenommen.“",
          "Ich wollte etwas von ihr behalten.",
          "„Der Ring liegt bei mir. Er gehört uns allen, bis wir entschieden haben.“",
        ],
        [
          "„Mein Mann sagt auch, dass das nicht geht.“",
          "Ich traue mich nicht, das als meine eigene Meinung zu sagen.",
          "„Mir ist das zu wenig. Ich erkläre euch, warum.“",
        ],
      ],
    },
    {
      type: "callout",
      text: "Nehmen Sie nichts allein aus dem Nachlass, auch nicht das, was Ihnen versprochen wurde. Bis zur Teilung gehört alles allen gemeinsam. Machen Sie Fotos, schreiben Sie eine Liste und schicken Sie beides an alle. Verlorenes Vertrauen zurückzugewinnen dauert länger als jede Inventur.",
    },
    { type: "heading", text: "Warum es ohne die anderen nicht geht" },
    {
      type: "paragraph",
      text: "Jens gehört nicht ein Drittel der Küche und Katrin nicht ein Drittel des Gartens. Das Haus, das Konto und die Zuckerdose gehören allen dreien zusammen. Über laufende Dinge wie eine fällige Reparatur kann in der Regel die Mehrheit nach Erbquoten entscheiden. Für die Aufteilung selbst braucht es dagegen alle, auch den Miterben mit dem kleinsten Anteil.",
    },
    {
      type: "paragraph",
      text: "Das klingt nach einer Falle, enthält aber auch einen Schutz: Niemand kann über Ihren Kopf hinweg verteilen. Und niemand muss für immer bleiben, denn grundsätzlich kann jeder Miterbe verlangen, dass die Gemeinschaft aufgelöst wird. Ausnahmen gibt es, etwa wenn das Testament die Teilung für eine Zeit ausschließt.",
    },
    { type: "heading", text: "Erbengemeinschaft auflösen: Diese Wege führen hinaus", id: "wege" },
    {
      type: "list",
      items: [
        "Gemeinsam teilen: Alle Erben schließen einen Auseinandersetzungsvertrag. Darin steht, wer was bekommt und wer wem etwas zahlt. Das ist der Weg mit dem größten Spielraum.",
        "Einer steigt aus: Ein Miterbe scheidet gegen eine Abfindung aus, die übrigen machen weiter. Juristen nennen das Abschichtung. Auch dafür braucht es die Zustimmung aller und vorher anwaltlichen Rat, unter anderem wegen der Haftung für Schulden.",
        "Erbteil verkaufen: Das geht ohne Zustimmung der anderen, muss aber zum Notar. Die Miterben haben ein Vorkaufsrecht, und Käufer von außen zahlen meist deutlich weniger, als der Anteil rechnerisch wert ist.",
        "Vor Gericht: Eine Teilungsklage oder die Versteigerung des Hauses bleibt, wenn nichts anderes mehr geht.",
      ],
    },
    { type: "heading", text: "Die Versteigerung beendet den Streit nicht" },
    {
      type: "paragraph",
      text: "Jens glaubt, mit der Versteigerung wäre es endlich vorbei. Tatsächlich wird dabei nur aus einem gemeinsamen Haus gemeinsames Geld. Können sich die [Geschwister](/ratgeber/geschwister-streiten-ums-erbe) danach nicht einigen, wer wie viel davon bekommt, wird der Erlös hinterlegt. Dann liegt das Geld bei der Hinterlegungsstelle, und die drei sitzen wieder an demselben Tisch, nur ohne Haus und ohne ein gutes Wort füreinander.",
    },
    {
      type: "paragraph",
      text: "Dazu kommt, dass bei einer Versteigerung in der Regel weniger herauskommt als bei einem freien Verkauf. Wie das Verfahren abläuft und wie es sich aufhalten lässt, steht unter [Teilungsversteigerung: Ablauf und Dauer](/ratgeber/haus-verkaufen-einer-will-nicht#teilungsversteigerung).",
    },
    { type: "heading", text: "Die richtige Reihenfolge: erst verstehen, dann rechnen, dann teilen" },
    {
      type: "paragraph",
      text: "Viele Familien beginnen mit der schwersten Frage: Wer bekommt das Haus? Leichter wird es, wenn diese Frage weit hinten steht.",
    },
    {
      type: "list",
      items: [
        "Druck herausnehmen: Vereinbaren Sie eine Zeit, in der niemand klagt, versteigern lässt oder etwas abholt. Prüfen Sie vorher, ob Fristen laufen.",
        "Das Dringende regeln: Wer schaut nach der Heizung, wer zahlt Versicherung und Grundsteuer, wer hat einen Schlüssel?",
        "Alles auf eine Liste: Konten, Haus, Auto, Schmuck, Schulden, dazu frühere Schenkungen. Alle bekommen dieselbe Liste.",
        "Jeder sagt, was er sich wünscht, und warum: Erst wenn alle ausgesprochen haben, wird darüber geredet.",
        "Den Wert gemeinsam ermitteln lassen: Einigen Sie sich zuerst auf die Person, die bewertet, und dann auf das Ergebnis.",
        "Schulden begleichen, dann verteilen: Was der Nachlass noch zu zahlen hat, kommt vor der Teilung.",
      ],
    },
    {
      type: "paragraph",
      text: "Der vierte Schritt überrascht am meisten. Wer sich sein Leben längst woanders aufgebaut hat, will das Elternhaus oft gar nicht. Er will, dass jemand sagt: Du gehörst trotzdem dazu.",
    },
    { type: "heading", text: "Was bei Katrin, Jens und Miriam den Knoten gelöst hat" },
    {
      type: "paragraph",
      text: "Miriam schlägt eine [Mediation](/ratgeber/was-ist-mediation) vor. Zuerst schreibt jeder für sich auf, worum es ihm geht. Jens schreibt zum ersten Mal, dass er Angst um seine Stelle hat. Katrin schreibt, dass sie gar nicht in das Haus ziehen will. Sie will nur nicht, dass es in vier Wochen leer geräumt ist, als hätte es ihre Mutter nie gegeben. Und Miriam schreibt von dem Ring.",
    },
    {
      type: "paragraph",
      text: "Als sie das voneinander lesen, ist es eine Weile still. Dann fragt Jens seine Schwester, wie diese vier Jahre eigentlich waren. Er hatte das noch nie gefragt.",
    },
    { type: "paragraph", text: "Am Ende steht eine Vereinbarung, die kein Urteil so hätte schreiben können:" },
    {
      type: "list",
      items: [
        "Das Haus wird frei verkauft, aber erst im Sommer. Bis dahin nehmen alle in Ruhe Abschied.",
        "Für die Pflege bekommt Katrin vorab einen Betrag aus dem Erlös, auf den sich alle drei einigen.",
        "Jens erhält schon jetzt eine Abschlagszahlung vom Konto der Mutter.",
        "Der Ring bleibt bei Miriam. Katrin behält die Zuckerdose.",
        "Im Juni kommen alle noch einmal in den Garten, mit den Kindern.",
      ],
    },
    { type: "heading", text: "Was in den Auseinandersetzungsvertrag gehört", id: "vertrag" },
    {
      type: "paragraph",
      text: "Eine Einigung am Küchentisch hält selten, wenn jeder sie anders in Erinnerung hat. Diese Punkte sollten schriftlich feststehen:",
    },
    {
      type: "list",
      items: [
        "Wer zur Erbengemeinschaft gehört und mit welcher Quote",
        "Was zum Nachlass gehört, mit Werten und Stichtag",
        "Wer welchen Gegenstand übernimmt, auch die Erinnerungsstücke ohne Marktwert",
        "Welche Ausgleichszahlungen fließen, bis wann und was bei Verzug gilt",
        "Wie Pflege, frühere Schenkungen und bereits bezahlte Kosten berücksichtigt sind",
        "Wer offene Schulden, Steuern und laufende Rechnungen trägt",
        "Ob damit alles erledigt ist oder einzelne Punkte offen bleiben",
      ],
    },
    {
      type: "callout",
      text: "Gehört eine Immobilie zum Nachlass, muss der Vertrag in der Regel notariell beurkundet werden. Erben minderjährige Kinder gemeinsam mit einem Elternteil, kann dieser sie bei der Teilung meist nicht selbst vertreten. Dann bestellt das Gericht eine Ergänzungspflegerin oder einen Ergänzungspfleger, und oft muss das Familiengericht zustimmen. Klären Sie das früh.",
    },
    { type: "heading", text: "Wie medipact Sie dabei begleitet" },
    {
      type: "paragraph",
      text: "Vielleicht sitzen Sie gerade selbst vor einer Nachricht, die Sie noch nicht abgeschickt haben. Bei medipact müssen Sie nicht am selben Tisch sitzen, um wieder miteinander zu reden.",
    },
    {
      type: "list",
      items: [
        "Jeder erzählt zuerst für sich: getrennt und schriftlich, im eigenen Tempo. Niemand fällt Ihnen ins Wort.",
        "Eine Einladung statt einer Drohung: Wie Sie den ersten Schritt formulieren, zeigt [Miterben zur Mediation einladen](/andere-seite-einladen).",
        "Ein klarer Weg: Unterlagen, Werte, Wünsche und Verteilung kommen nacheinander dran und nicht alle auf einmal.",
        "Eine neutrale Person: Sie entscheidet nichts und ergreift keine Partei. Sie achtet darauf, dass auch die Leisen gehört werden.",
        "Ein fester Preis: 399 € für den ganzen Fall, gezahlt von der Person, die ihn anlegt. Für die übrigen Erben entstehen bei medipact keine Kosten.",
      ],
    },
    {
      type: "paragraph",
      text: "Wie so etwas ausgehen kann, lesen Sie im Fallbeispiel [Erbstreit um das Elternhaus](/cases/erbstreit-haus-geschwister).",
    },
    { type: "heading", text: "Wann Sie zuerst anwaltlichen Rat brauchen" },
    {
      type: "paragraph",
      text: "Mediation kann viel, aber nicht alles. Verschweigt jemand Vermögen, verweigert jede Auskunft oder ist die Wirksamkeit des Testaments strittig, gehört das in anwaltliche Hände. Dasselbe gilt, wenn der Nachlass überschuldet sein könnte oder Fristen laufen. Und auch eine gute Einigung sollten Sie vor der Unterschrift prüfen lassen. Dieser Artikel gibt einen Überblick und ersetzt keine Rechtsberatung.",
    },
    { type: "heading", text: "Was bleibt, wenn alles verteilt ist" },
    {
      type: "paragraph",
      text: "Kein Betrag macht vier einsame Jahre ungeschehen. Kein Haus ersetzt eine Mutter, und keine Teilung beantwortet die Frage, wen sie lieber hatte. Wer das vom Erbe erwartet, wird enttäuscht, egal wie viel am Ende auf dem Konto liegt.",
    },
    {
      type: "paragraph",
      text: "Aber eines haben Sie in der Hand: ob Sie im nächsten Jahr an ihrem Geburtstag allein am Grab stehen oder zusammen.",
    },
    {
      type: "cta",
      text: "Erbengemeinschaft gemeinsam auflösen – 399 € pro Fall",
      href: "/konflikte/erbschaft",
    },
  ],
  faq: [
    {
      question: "Wie kann man eine Erbengemeinschaft auflösen?",
      answer:
        "Am einfachsten mit einem Auseinandersetzungsvertrag, dem alle Erben zustimmen. Darin steht, wer was übernimmt und welche Ausgleichszahlungen fließen. Ohne Einigung bleiben der Verkauf des eigenen Erbteils, die Teilungsversteigerung einer Immobilie oder eine Klage.",
    },
    {
      question: "Wie komme ich allein aus einer Erbengemeinschaft heraus?",
      answer:
        "Sie können Ihren Erbteil notariell verkaufen, auch ohne Zustimmung der anderen, die allerdings ein Vorkaufsrecht haben. Oder Sie scheiden mit Zustimmung aller gegen eine Abfindung aus. Ausschlagen lässt sich ein Erbe nur kurz nach dem Erbfall, in der Regel innerhalb von sechs Wochen, nachdem Sie davon erfahren haben.",
    },
    {
      question: "Müssen alle Erben der Auflösung zustimmen?",
      answer:
        "Einem Teilungsvertrag müssen alle Erben zustimmen, unabhängig von der Größe ihres Anteils. Verlangen kann die Auflösung aber grundsätzlich jeder Miterbe allein. Kommt keine Einigung zustande, bleibt dafür der Weg über das Gericht.",
    },
    {
      question: "Muss ein Erbauseinandersetzungsvertrag zum Notar?",
      answer:
        "Nur in bestimmten Fällen, vor allem wenn eine Immobilie oder GmbH-Anteile zum Nachlass gehören. Für Konten, Hausrat oder ein Auto reicht in der Regel ein schriftlicher Vertrag. Eine rechtliche Prüfung vor der Unterschrift ist trotzdem sinnvoll.",
    },
    {
      question: "Darf ein Miterbe schon vor der Teilung etwas mitnehmen?",
      answer:
        "Nein, nicht ohne Absprache. Bis zur Teilung gehören alle Gegenstände den Erben gemeinsam, auch Schmuck und Erinnerungsstücke. Wer etwas in Verwahrung nimmt, sollte es sofort allen mitteilen, mit Foto und Datum.",
    },
    {
      question: "Ist nach einer Teilungsversteigerung alles geklärt?",
      answer:
        "Nein. Die Versteigerung macht aus der Immobilie nur Geld, das weiterhin allen Erben gemeinsam zusteht. Einigen sie sich nicht über die Verteilung, wird der Erlös hinterlegt, bis eine Einigung oder ein Urteil vorliegt.",
    },
  ],
  related: [
    { label: "Geschwister streiten ums Erbe – was tun?", href: "/ratgeber/geschwister-streiten-ums-erbe" },
    { label: "Erbstreit ohne Gericht lösen", href: "/ratgeber/erbstreit-loesen-ohne-gericht" },
    { label: "Erbengemeinschaft: Haus verkaufen, wenn einer nicht will", href: "/ratgeber/haus-verkaufen-einer-will-nicht" },
    { label: "Kostenrechner: Was kostet der Erbstreit vor Gericht?", href: "/kostenrechner?art=erbschaft" },
    { label: "Kostenloses Konflikt-Logbuch: Absprachen festhalten", href: "/konflikt-logbuch" },
    { label: "Erbschaft & Familie: Mediation im Überblick", href: "/konflikte/erbschaft" },
  ],
};
