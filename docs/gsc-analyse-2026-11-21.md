# GSC-Analyse 21.11.2026

Export medipact.de, letzte 3 Monate, 94 % Deutschland.

## Zahlen

**30-Tage-Vergleich:** 906 → 2.907 Impressionen, Klicks 15 → 19, Ø-Position 37,5.
Fast der gesamte Zuwachs kommt von `/ratgeber/haus-verkaufen-einer-will-nicht`
(1.070 Impr, Pos 46,5, 0 Klicks).

### Cluster „Haus verkaufen, einer will nicht“

65 Queries, ~970 Impr, Ø-Pos 51, 0 Klicks.

| Query | Impr | Pos |
|---|---:|---:|
| erbengemeinschaft haus verkaufen einer will nicht | 197 | 62 |
| zwei eigentümer einer will nicht verkaufen | 89 | 44 |
| haus verkaufen bei zwei eigentümern einer will nicht | 33 | 49 |
| haus verkaufen bei streit | 33 | 52 |
| scheidung haus verkaufen einer will nicht | 29 | 45 |
| einer will haus verkaufen anderer nicht | 29 | 51 |
| miteigentümer will nicht verkaufen | 27 | 29 |
| 2 eigentümer 1 will nicht verkaufen | 26 | 51 |
| eigentümer will nicht verkaufen | 25 | 36 |
| kann mein mann mich zwingen das haus zu verkaufen | 16 | 77 |
| mann will haus verkaufen frau nicht | 6 | 58 |

Reine Immobilien-Queries (hausanteil / halbes haus / miteigentumsanteil verkaufen) werden nicht gezielt bedient.

### Seite 1 ohne Klicks

| Seite | Pos | Impr |
|---|---:|---:|
| /ratgeber/erbstreit-loesen-ohne-gericht | 8,4 | 81 |
| /ratgeber/5-phasen-der-mediation | 8,3 | 64 |
| /ratgeber/mediation-kosten | 13,8 | 65 |
| /ratgeber/trennungsjahr-nachweisen | 10,1 | 24 |
| /ratgeber/weg-streit-mediation | 9,6 | 21 |
| /ratgeber/akuter-konflikt-was-tun | 6,2 | 20 |
| /konflikte/verbraucher | 9,3 | 19 |
| /ratgeber/was-ist-ein-mediator | 7,8 | 17 |

Erbstreit-Queries: „erbengemeinschaft konfliktlösung ohne gericht“ (Pos 17,5),
„erbengemeinschaft streit schlichten ohne gericht“ (13), „erbstreit ohne gericht“ (12,8).

### Weitere

- `/kostenrechner`: 337 Impr, 0 Klicks, Pos 19 (Sept.) → 51. `/kostenrechner?art=verbraucher` separat: 15 Impr / Pos 73.
- Indexiert, obwohl kein Suchziel: `app.medipact.de/auth/login`, `logbuch.medipact.de/`.
- Nachbarschaft: 283 Impr, Ø-Pos 70,6; `/konflikte/nachbarschaft` Pos 69, `/ratgeber/nachbarschaftsstreit-mediation` Pos 30.
- „konfliktarten“: 110 Impr, Pos 56, landet auf `/konflikte`.
- `/ratgeber/trennung-von-einem-narzissten`: 109 Impr, Pos 70.

## Umgesetzt

### 1. Haus verkaufen, einer will nicht

- metaTitle: „Haus geerbt, einer will nicht verkaufen – was tun?“ → **„Haus verkaufen, einer will nicht: 5 Wege aus der Blockade“**.
  Der alte Title engte die Seite auf den Erbfall ein. Die meisten Impressionen kommen aber über die neutrale Formulierung.
- Description: „Ein Miterbe blockiert den Verkauf? Die drei realistischen Auswege ohne Teilungsversteigerung, mit Ablauf, Kosten und Zeitrahmen.“ →
  **„Haus verkaufen, aber einer will nicht? Was in der Erbengemeinschaft, bei Scheidung und unter zwei Eigentümern gilt – Auszahlung, Anteil, Versteigerung.“**
- Die Abschnitte gab es schon getrennt: Erbengemeinschaft, Scheidung/Trennung, zwei Miteigentümer, Haushälfte verkaufen, Teilungsversteigerung, Mediation als Ausweg. Inhaltlich nichts umgebaut.
- FAQ (FAQPage-JSON-LD erzeugt das Ratgeber-Template automatisch) um zwei Fragen ergänzt: „Einer will das Haus verkaufen, der andere nicht – was tun?“ und „Kann mein Mann mich zwingen, das Haus zu verkaufen?“. Die übrigen Query-Formulierungen standen schon als Fragen drin.
- „Verfahren starten“-Anker: im Erb-Abschnitt auf `/konflikte/erbschaft`, im Scheidungs-Abschnitt auf `/scheidungsmediation`, dazu zwei CTAs am Ende.
- Eingehende Links mit beschreibendem Anker: `/konflikte/erbschaft` (Linkliste), `/scheidungsmediation` (Ratgeber-Liste DE/EN), `haus-bei-scheidung` (Fließtext und Related), `erbengemeinschaft-blockade` (Related), `geschwister-streiten-ums-erbe` (Related). `erbstreit-loesen-ohne-gericht` hatte schon einen Link im Fließtext.

### 2. Snippets (Inhalt unverändert)

| Seite | Title alt | Title neu | Description alt | Description neu |
|---|---|---|---|---|
| erbstreit-loesen-ohne-gericht | Erbstreit ohne Gericht lösen: 5 Wege zur Einigung | Erbstreit ohne Gericht lösen: 5 Wege für Erbengemeinschaften | Teilungsversteigerung vermeiden: So einigen sich Erbengemeinschaften ohne Klage – mit Ablauf, Fristen und was jeder Weg kostet. | Erbengemeinschaft zerstritten? 5 Wege, den Streit ohne Gericht zu schlichten und die Teilungsversteigerung zu vermeiden. Mediation: 399 € pro Fall. |
| 5-phasen-der-mediation | 5 Phasen der Mediation: So läuft eine Mediation ab | 5 Phasen der Mediation: Ablauf mit Tabelle und Beispiel | Wie läuft eine Mediation ab? Die 5 Phasen des Mediationsprozesses von der Einleitung bis zur Vereinbarung – mit Ziel je Phase, Tabelle und Praxisbeispiel. | Wie läuft eine Mediation ab? Die 5 Phasen nach Besemer von der Einleitung bis zur Vereinbarung – Ziel und Leitfrage je Phase, plus das 7-Phasen-Modell. |
| mediation-kosten | Was kostet eine Mediation? Kosten & Stundensätze \| medipact | Was kostet eine Mediation? Stundensätze und Gesamtkosten | Was kostet eine Mediation? Gesamtkosten, übliche Stundensätze von 150–250 € und Pauschalen im Überblick – online bei medipact ab 49 € pro Partei. | Mediation nach Stunden: meist 2.000–5.000 € für beide zusammen, bei 150–250 € pro Stunde. Wer zahlt, was Gericht kostet – Festpreise ab 49 € pro Partei. |
| trennungsjahr-nachweisen | Trennungsjahr nachweisen: So geht es \| medipact | Trennungsjahr nachweisen: Ab wann es zählt und wie es geht | Trennungsjahr nachweisen ohne Behörde: wann es beginnt, wie Sie es belegen und warum das Datum bares Geld wert ist. | Ab wann läuft das Trennungsjahr – und wie belegen Sie den Beginn ohne Behörde? Was bei Versöhnungsversuchen gilt und warum das Datum bares Geld wert ist. |
| weg-streit-mediation | WEG-Streit lösen: Beschluss, Kosten, Verwalter \| medipact | WEG-Streit lösen: Beschluss, Kosten, Verwalter – ab 49 € | WEG-Streit um Beschlüsse, Kosten, Verwalter oder Sondernutzung? Wie Mediation Anfechtungsklagen vermeidet – Ablauf, Kosten, Grenzen. | Streit in der Eigentümergemeinschaft um Beschlüsse, Kosten oder Verwalter? Wie Mediation eine Anfechtungsklage vermeidet – ab 49 € pro Partei. |
| akuter-konflikt-was-tun | Akuter Konflikt: Was tun, wenn es eskaliert? \| medipact | Akuter Konflikt: Was tun in den ersten 48 Stunden? | Akuter Konflikt, der Streit eskaliert gerade? Ruhe bewahren, nichts Unumkehrbares tun, sofort dokumentieren – und die nächsten Schritte klug wählen. | Der Streit eskaliert gerade? 3 Regeln für jetzt: nichts Unumkehrbares tun, sofort dokumentieren, nicht verbreitern – plus Checkliste für 48 Stunden. |
| was-ist-ein-mediator | Was ist ein Mediator? Aufgaben und Rolle \| medipact | Was ist ein Mediator? Aufgaben, Pflichten, Ausbildung | Was macht ein Mediator? Rolle, Aufgaben und Grenzen im Konflikt, der Unterschied zum Richter oder Anwalt und woran Sie einen guten Mediator erkennen. | Was macht ein Mediator – und was nicht? Rolle und Pflichten nach dem Mediationsgesetz, Unterschied zu Richter und Anwalt, 130 Stunden Ausbildung. |
| /konflikte/verbraucher | Handwerker- & Verbraucherstreit lösen \| medipact | Streit mit Handwerker oder Händler lösen – ohne Gericht | Strittige Rechnung, Mängel oder Leistung nicht erbracht? Online-Mediation ab 49 € pro Partei – schneller und günstiger als Gericht. Jetzt klären. | Strittige Rechnung, Mängel, Leistung nicht erbracht? Online-Mediation ab 49 € pro Partei – ohne Klage, mit schriftlicher Vereinbarung am Ende. |

Alle Titles haben höchstens 60 Zeichen, alle Descriptions höchstens 155. Jede Zahl steht so auch im Seitentext (5 Wege, 399 €, 150–250 €, 2.000–5.000 €, 49 €, 3 Regeln, 48-Stunden-Checkliste, 130 Stunden).

### 3. Kostenrechner: geprüft, nichts geändert

- **Canonical:** in Ordnung. `pageMetadata({ path: "/kostenrechner" })` setzt das Canonical statisch auf `https://medipact.de/kostenrechner`, also auch auf `?art=…`. Die Query-Variante entsteht durch die vielen internen Links mit `?art=` (KostenrechnerHinweis, rund ein Dutzend Ratgeber). Google zeigt sie trotz Canonical gelegentlich an; das muss nicht behoben werden.
- **Änderungen seit September** (git log):
  - 19.09. (f83143f): nur Client-Erweiterung (Dauer-Achse); Title und H1 unverändert.
  - 25.10. (e903c67): Title „Prozesskosten-Rechner: Gericht oder Mediation?“ → „Mediation oder Gericht? Kosten im Vergleich“, H1 „Was kostet der Streit? Vor Gericht — und ohne.“ → „Was kostet Ihr Streit? Kosten von Mediation und Gericht im Vergleich.“, dazu ein Antwortblock unter der H1.
  - 15.11. (6e8bf1a): Title „Mediationskosten berechnen: Rechner und Vergleich“.
  - Rendering unverändert: Die Seite ist seit August eine Server-Komponente mit `searchParams` (dynamisch, SSR), der Rechner selbst ein Client-Teil.
- **Bewertung:** Der Einbruch kam vor der Title-Änderung. Am 11.09. stand die Seite bei 30 Impr / Pos 19, am 14.10. schon bei 92 Impr / Pos 46,8, jetzt bei 337 Impr / Pos 51. Dazwischen lag nur die Client-Änderung vom 19.09. Die Impressionen haben sich mehr als verzehnfacht. Die Seite wird also für viel mehr und breitere Queries ausgespielt (Prozesskosten, Mediation kosten), auf denen sie weit hinten steht. Das drückt den Durchschnitt: Die schlechtere Ø-Position kommt eher von einer verdünnten Query-Mischung als von einem echten Rangverlust. Als Nächstes in GSC nach Seite = /kostenrechner filtern und die Queries vergleichen: Hat sie die alte Pos-19-Query verloren, oder ist nur Neues dazugekommen? Vorher nichts Größeres umbauen.

### 4. noindex für App- und Logbuch-Subdomains

- **app.medipact.de** wird von kerno ausgeliefert (Repo `mandexis`, Port 3004, `nginx/mailcow/kerno.conf`), nicht von diesem Repo. Ursache des Index-Eintrags: kernos `app/robots.ts` sperrte `/` komplett. Eine gesperrte URL kann Google über Links indexieren, ohne je ein noindex zu sehen. Umgesetzt im mandexis-Repo (Commit 16d23b37):
  - `next.config.ts`: `X-Robots-Tag: noindex, nofollow` auf allen Antworten der Workspace-App (alle Mandanten-Hosts, also auch app.mandexis.de, wie es robots.ts ohnehin vorsah).
  - `app/robots.ts`: `allow: "/"`, damit Google das noindex sieht.
  - medipact.de (Port 3002) und mandexis.de (Port 3001) sind eigene Apps und davon nicht betroffen.
- **logbuch.medipact.de** ist in keinem der lokalen Repos konfiguriert, weder in einer nginx-Conf noch in einer App. Auf dem Server den Block suchen und dort `add_header X-Robots-Tag "noindex, nofollow" always;` ergänzen. Den Befehl dafür liefert die Antwort zum Commit. Achtung: Setzt eine `location` in diesem Block ein eigenes `add_header`, erbt sie das Server-Header nicht. Falls die Logbuch-robots.txt `/` sperrt, muss die Sperre ebenfalls raus.

### 5. Geprüft, nicht umgebaut

- **Nachbarschaft:** Die Kannibalisierung ist im Code schon aufgelöst. Seit dem 15.11. (6e8bf1a) leiten `/ratgeber/nachbarschaftsstreit-mediation`, `/ratgeber/nachbarschaftsstreit-was-tun` und `/ratgeber/nachbar-laerm-was-tun` per 301 auf `/konflikte/nachbarschaft`. Die Pos 30 des Ratgebers im 3-Monats-Export stammt aus der Zeit vor dem Redirect.
  Der Haken: Die Zielseite rankte deutlich schlechter (69 gegen 30), und der Inhalt, mit dem der Ratgeber rankte, ist nicht mit umgezogen (Muster-Anschreiben, „was tun“-Schritte; `nachbarschaftPage.ts` enthält kein Muster).
  **Vorschlag:** `/konflikte/nachbarschaft` = Verfahrens-Intent („Nachbarschaftsmediation“, „Nachbarschaftsstreit schlichten“, Preis, Ablauf). Der Info-Intent („nachbarschaftsstreit was tun“, „nachbar lärm was tun“) bekommt wieder eine eigene Ratgeber-URL. Dafür `nachbarschaftsstreit-was-tun` reaktivieren (Redirect raus, zurück in Index und Sitemap, Quelldatei liegt noch). `nachbarschaftsstreit-mediation` bleibt auf der Landing. Entscheidungspunkt ist der nächste Export Mitte Dezember: Steht `/konflikte/nachbarschaft` dann nicht spürbar besser als Pos 69, die Reaktivierung umsetzen.
- **konfliktarten:** `/ratgeber/konfliktarten` gibt es seit dem 16.10. (80e8665), ausgebaut am 08.11. `/konflikte` hat den Begriff aus H1 und Title abgegeben und verlinkt den Artikel. Verlinkt wird er außerdem von 5-phasen, mediation-kosten, schwelender-konflikt, wirtschaftsmediation und /eignungscheck. Das Auslagern ist also erledigt. Dass die Query weiter auf `/konflikte` landet, ist Trägheit nach 5 Wochen. Als Nächstes in der URL-Prüfung nachsehen, ob `/ratgeber/konfliktarten` indexiert ist, und nachsehen, ob die Seite überhaupt schon Impressionen bekommt. Kein Aufwand im Code nötig.
- **trennung-von-einem-narzissten:** Title „Trennung von einem Narzissten: Was jetzt hilft | medipact“ (56 Zeichen), Description 150 Zeichen. Beide formal in Ordnung. Pos 70 ist ein Rangproblem, kein Snippet-Problem, deshalb bringt eine Snippet-Änderung dort nichts. Zwei Auffälligkeiten:
  - Title und Description sind sehr allgemein („Was jetzt hilft“). Konkreter wäre etwa „Trennung von einem Narzissten: Gespräche führen, ohne zu zerbrechen“.
  - Die Seite duzt, der Rest der Site siezt.
  Dazu verliert sie mit den offenen lokalen Änderungen ihren Link aus `/scheidungsmediation`.

## Commits

- medipact `3060d78`: Haus verkaufen: Title, FAQ, interne Links
- medipact `53db792`: Snippets für 8 Seiten
- mandexis `16d23b37`: Workspace-App noindex per X-Robots-Tag
- medipact: diese Datei
