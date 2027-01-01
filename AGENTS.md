<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Standard scroll/topic effects (design system)

Two reusable primitives in `app/components/ui/` implement the ai.gov-inspired
effects used on the homepage. Use these instead of re-implementing the
scroll/tab wiring whenever a new marketing page wants the same feel.

- **`ScrollPinSection.tsx`** — scroll-pinned hero/section, exported as a hook
  + frame pair: `useScrollPin(ref)` wires up the scroll listener and returns
  a `scrollYProgress` MotionValue; `ScrollPinFrame` renders the tall
  scroll-through container with the `sticky` inner viewport. Call
  `useScrollPin`/`useTransform` directly in your component body (never
  inside a callback or render-prop — that breaks React's rules-of-hooks).
  See `HeroScrollPin.tsx` for the reference implementation (homepage hero).
- **`TabSwitcher.tsx`** — exports `TabSwitcher` (tab bar, active tab gets the
  accent box outline) and `CrossfadePanel` (AnimatePresence wrapper so the
  content tied to the active tab crossfades in/out). See `ThemenTabs.tsx`
  for the reference implementation (homepage "Themen" section).
- **`ImagePinHero.tsx`** — full-bleed image hero on top of `ScrollPinFrame`/
  `useScrollPin`: background photo + gradient overlay + slow zoom while
  pinned. Used for the standard "photo hero with headline" pattern across
  the site (`/konflikte`, `/preise`, `/karriere`, `/kontakt`, `/cases`,
  `about/page.tsx` and the `/konflikte/*` sub-pages via
  `MarketingPageTemplate.tsx`'s `heroImage` branch). Pass foreground content
  as children; use `overlayStrength="strong"` for centered/short copy like
  `/kontakt`. The homepage hero (`HeroScrollPin.tsx`) calls `useScrollPin`
  directly instead, since it needs per-element staggered fades that
  `ImagePinHero` doesn't expose.

- **`DidYouKnowSection.tsx`** — supremecourt.gov-inspired "Did You Know" fact
  carousel, modernized: dark `section-strong` block, serif headline, one fact
  at a time with a `01 / 0n` counter, prev/next arrows and dot pagination,
  crossfading via `CrossfadePanel` (from `TabSwitcher.tsx`). Exports two
  verified default fact sets — `mediationFacts` (general/history, used on
  `/warum-mediation`) and `mediationsgesetzFacts` (German mediation law specifics, used
  on `/about` via `MarketingPageTemplate`'s optional `didYouKnowFacts` prop).
  Pass a custom `facts` array for other pages; omit `didYouKnowFacts` in
  `MarketingPageTemplate` to skip the section (e.g. the `/konflikte/*`
  sub-pages don't have it). Facts are factual claims (legal dates, statutes,
  history) — verify anything new against a source before adding it, don't
  invent medipact-specific statistics.

Three small, standardized building blocks in `app/components/ui/` — use these
instead of hand-rolling the same markup per call-site:

- **`ArrowLink.tsx`** — text link with the animated "→" (slides right on
  hover). Locale-aware like `Button.tsx` (picks next-intl vs. plain link via
  `isMigratedLocalePath`). `tone="accent" | "light" | "muted"` — use `light`
  in dark `section-strong` blocks. Translation strings must NOT contain a
  trailing "→"; the component renders the arrow itself.
- **`FeatureCard.tsx`** — small feature/benefit card (title + short text,
  optional icon) with the standard hover (accent border, slight lift). Used
  by `ThemenTabs`; use it wherever feature/trust lists render as cards.
- **`NumberedSteps.tsx`** — numbered step row (01/02/03, accent circle,
  connector line on desktop). `tone="dark"` for `section-strong`. Used in the
  homepage "Einstieg" section (steps come from `home.einstieg.steps` in
  `messages/*.json`); reuse for "So funktioniert es" sections elsewhere.

- **`TechnikRaster.tsx`** — technische Variante der Karten-Raster (Haarlinien,
  Nummern in Monospace). Nur `/about`, im `MarketingPageTemplate` per
  `optik="technisch"`; Eintragszahl durch die Spaltenzahl teilbar halten.

- **`StepExplorer.tsx`** — klickbare Variante von `NumberedSteps`
  (Schrittleiste mit Fortschrittslinie, darunter der gewählte Schritt).
  Genutzt auf `/ablauf`. Alle Texte bleiben im HTML (SEO), kein
  automatisches Weiterschalten.
- **`.btn` / `.btn-primary` / `.btn-secondary` / `.btn-ghost`**
  (`globals.css`, `@layer components`) — Klassen-Gegenstück zu `Button.tsx`;
  Optik an beiden Stellen gleich halten.

- **`SectionNav.tsx`** — sticky Unternavigation für lange Seiten (Anker-
  Chips unter dem Header, aktiver Abschnitt markiert, auf dem Handy
  wischbar). Erste Nutzung: `/methode`. Nav + Abschnitte in ein gemeinsames
  Wrapper-`div` legen, sonst klebt sie bis in den Footer; jeder Eintrag
  braucht eine passende `id` auf der Seite.

- **`MobileCtaLeiste.tsx`** — feste CTA-Leiste unten, nur auf dem Handy:
  erscheint nach dem Hero, verschwindet ab dem Schluss-CTA (`#cta`). Im
  `MarketingPageTemplate` per `mobileCta` (an auf `/konflikte/*` und
  `/scheidungsmediation`), auf `/preise` direkt. Nicht auf
  `/mediator-finden` (dort sitzt unten die Merkliste) und nie im
  eingeloggten Bereich.

- **`ThemenBuehne.tsx`** (+ `.module.css`, Startseite direkt unter dem Hero) —
  Gegenstück zur `StartBuehne` von mandexis: Zettel beider Seiten fliegen
  herein und ordnen sich beim Scrollen Thema für Thema; beim Wechsel der
  Konfliktart sortieren sie sich von selbst neu (`anlauf`). Baut auf
  `ScrollPinFrame`/`useScrollPin`; bewegt werden
  nur die Teile des gewählten Themas (`data-teil`), direkt per
  transform/opacity. Keine Scroll-Variable an die Sektion hängen, das
  ruckelt. Texte unter `home.kampagnen`
  (auch Quelle der Hero-Chips): erfundene Sätze, keine Zitate, unter
  `geordnet` nur Themen, keine Lösungen oder Rechtsauskünfte.
- **`ScrollPinFrame` schneidet nichts ab**: klebt unter dem Header (73px),
  `min-h` statt `h`. Nicht auf feste Höhe zurückstellen, sonst verschwinden
  Hero-Buttons auf Laptops. Für niedrige Fenster Abstände mit `pinknapp:`
  (<900px) und `pineng:` (<820px) verkleinern.

- **`ScrollEffekte.tsx`** — Scroll-Effekte für vorhandene Texte: `SatzLicht`
  (Kernsatz leuchtet Wort für Wort auf, höchstens einmal je Seite),
  `VonBeidenSeiten` (zwei Sichtweisen kommen von links und rechts),
  `Hereinschieben` („Vor Gericht" → „Am Mediationstisch") und `Schrittlinie`
  (Ablauflinie wächst mit, Punkte schalten sich ein). Eingebaut in
  `CaseStudyTemplate`, `MarketingPageTemplate` und der Startseite. Das Markup
  ist immer der fertige Zustand, bewegt wird nur per transform/opacity.
  Dazu `Einsortieren` (Logbuch-Vorschau) und `Balken` (Kostenvergleich in
  `KostenrechnerHinweis` und im Rechner; der Betrag steht immer als Text dabei).
- **`InhaltsBilder.tsx`** — bewegte Bilder für einzelne Unterseiten, jedes
  zeigt genau den Satz daneben: `PunkteFeld` und `MethodenBild` (/methode),
  `Faden` (/konflikte), `GeteilterBetrag` (/preise, Beträge müssen zum
  Rechenbeispiel passen), `GedankenOrt` (/konflikt-logbuch), `SatzTausch`
  (/andere-seite-einladen). Nicht auf andere Seiten kopieren: ohne den
  passenden Satz sind sie nur Deko. `WerSiehtWas` (/eingeladen) muss mit
  Grundsätzen und FAQ dort übereinstimmen.
- **`WegeLinien.tsx`** — zwei Linien (Sie / die andere Seite), die über den
  Schritten des `StepExplorer` zusammenfinden; an per Prop `seiten`.
- **`themaWahl.ts`** — die in der `ThemenBuehne` gewählte Konfliktart;
  `ThemenTabs` und `OutcomeReihe` folgen ihr. Schlüssel ist der `href` der
  Themenseite. Nur im Speicher, kein Storage, kein Tracking: so lassen.
- **Zwei Hälften, ein Bild** (`ThemenTabs`): Das Foto liegt schräg geteilt
  auseinander und fügt sich beim Scrollen und bei jedem Themenwechsel
  zusammen, die Karten fächern sich aus einem Stapel auf (`weg`/`wechsel`).
- **Zettel greifen** (`ThemenBuehne`): Loslassen oder Antippen sortiert die
  Zeile ein (`hand`/`zug`). Reines Extra, nichts darf nur darüber erreichbar
  sein. `touch-action: pan-y` lassen, sonst hängt das Scrollen am Handy.
- **View Transition `fall-<slug>`** (`experimental.viewTransition`): Name auf
  `/cases` wächst in die H1 der Fallseite. Jeder Name nur einmal je Seite.

When adding a similar effect to another page, build a small page-specific
component on top of these primitives (don't fork their internals) so
the underlying animation behavior stays consistent across the site.

### Dieselbe Sprache im eingeloggten Bereich (Dashboard/Logbuch/Fall)

Das Produkt soll sich wie die Landing anfühlen, ohne deren Marketing-Tempo
zu übernehmen. Dafür gibt es abgeschwächte Gegenstücke — keine eigenen
Effekte, sondern gedrosselte Varianten derselben Primitives:

- **`Reveal` + `stagger()`** (`app/components/ui/motion.tsx`) — Arbeits-
  Variante von `FadeIn`: 8px statt 24px Versatz, 0.45s statt 0.9s, und sie
  respektiert `prefers-reduced-motion` (rendert dann einen schlichten
  `div`). `stagger(i)` staffelt Listen und deckelt bei 6 Schritten.
- **`CrossfadePanel`** (aus `TabSwitcher.tsx`) — auch im Produkt für
  Filterwechsel: Dashboard-`SegmentedControl` und der Ansichts-Filter der
  Logbuch-Chronologie crossfaden statt hart umzuschalten.
- **`cardSurface` / `cardLift` / `cardHover` / `rowHover` / `Kicker`**
  (`app/components/ui/premium.tsx`) — die Hover- und Kicker-Sprache aus
  `ZweiWelten`/`OutcomeWand`/`FeatureCard` als geteilte Klassen-Konstanten.
  `cardLift` ist bewusst OHNE Randfarbe, damit Aufrufer mit eigener
  Randfarbe (amber, violet) nicht mit einer zweiten `hover:border-*`-Klasse
  kollidieren — welche gewinnt, entscheidet die Stylesheet-Reihenfolge,
  nicht die Reihenfolge im `cn()`-Aufruf. Dieselbe Falle gilt für zwei
  `hover:bg-*` auf einem Element (siehe „Deine Eingabe"-Zeilen im
  Dashboard: entweder-oder statt beide).

Zwei Regeln beim Einsatz:

1. **Bewegung außen, Hover innen.** `Reveal` nie mit einem
   `hover:-translate-y-*` auf demselben Element kombinieren —
   framer-motion schreibt `transform` inline und der Inline-Style schlägt
   die Klasse. Karte als Kind von `Reveal` rendern.
2. **Nur Lese-/Übersichtsflächen bewegen sich.** Formular-Panels
   (`PhaseNotesClient`, `StepBlocks`) bleiben bewusst statisch: ein
   Arbeitsbereich wird täglich benutzt, dort wird ein Fade nach dem
   dritten Mal als Verzögerung wahrgenommen, nicht als Politur.

## Startseite kurz halten

Seit 25.12.2026 führt die Startseite nur noch zum Handeln. Erklärendes steht
auf `/ablauf` (en `/how-it-works`), `/warum-mediation` (en `/why-mediation`)
und `/andere-seite-einladen` (nur Deutsch), alle auf `VertiefungTemplate`;
`MehrErfahren` verlinkt dorthin. Neues Erklärstück: dorthin, nicht auf die
Startseite. Das Starterpaket steht dort nur als `StarterpaketTeaser`,
ausführlich auf `/methode`. `/andere-seite-einladen` und `/eingeladen` müssen bei Kosten und
Freiwilligkeit dasselbe sagen. Button-Texte im Ratgeber höchstens ~45 Zeichen.

## Einladungs-Helfer (/andere-seite-einladen)

`EinladungsAssistent.tsx` setzt die Nachricht aus festen Texten zusammen
(`lib/einladungsvorlagen.ts`, dieselbe Datei liegt in mandexis: immer beide
ändern). Nachfrage, Antwort auf ein Nein und Kostenzeile stehen nur hier in
`lib/einladungsStufen.ts`. WhatsApp/Mail als Button, nie als Link (Analytics
würde die Adresse samt Text mitschreiben). Brief: `EinladungsBrief.tsx`. Hier ohne KI, ohne fetch, ohne Storage. Den einen KI-Satz aus
Stichworten gibt es nur im Fall (kerno, `EinladungsHelfer.tsx`).

## Eignungscheck (/eignungscheck)

Kostenloser Kurz-Check nach Glasl, Einstieg in den Paar-Check (kerno, Typ
`eignungscheck`). Fragen, Ampel-Logik, Preise und Teaser-Texte stehen
zentral in `app/content/eignungscheck.ts`; beworben wird er über
`EignungscheckTeaser` (/preise, nachbarschaft, verbraucher). Auf der
Startseite und /konflikte steht stattdessen nur der `QuickCheck` mit Verweis
auf /eignungscheck; dort bei Drohungen/Angst (auch „Unsicher“) zuerst die
Hilfetelefone, darunter nur ein Textlink zur Anwaltssuche von mandexis, kein
medipact-Angebot. Bei harten Konflikten OHNE Drohungen/Angst
verlinken beide Checks die Anwaltsvermittlung von mandexis
(`lib/mandexis.ts`). Antworten bleiben im Browser — kein fetch, kein Storage,
kein Tracking mit Inhalt; das steht so auf der Seite und in der FAQ. Bei
Gewalt/Angst im Eignungscheck nie ein Angebot (nur Hilfetelefone + Alternativen). Bei Rot
ohne Gewalt/Angst (Stufe 7–8): Alternativen plus Paar-Check als
zurückhaltender Button, immer mit dem Hinweis, dass er weder Erfolg noch
Scheitern sicher vorhersagt; kein Starterpaket-Button bei Rot.
Der Paar-Check ist im Starterpaket enthalten (auch einzeln buchbar) und
führt nie „direkt zur Einigung“: nach dem Check kommt das Starterpaket,
die Einigung erst danach. Auf /preise steht der Teaser direkt unter dem
Logbuch, dort als Paar-Check-Variante (`paarcheckTeaserDe`, Button zum
20-€-Check, der kostenlose Kurz-Check nur als kleiner Link).

## Konflikt-Typen auf den Marketing-Seiten

There are FOUR conflict types (matching the backend `mediation_type`s):
trennung, nachbarschaft, erbschaft, geschaeft ("Wirtschaft"; the URL
`/konflikte/geschaeft` is a 308 redirect to `/konflikte/odr`, which carries
the content — link `/konflikte/odr` directly, never the redirect; where the
`anlass` for registration is derived from the href (`ThemenBuehne`),
the card carries a separate `anlass: "geschaeft"` field in `messages/*.json`). When a
page lists conflict types (Hero, ThemenBuehne, ThemenTabs, Header dropdown,
`/konflikte` overview, sitemap, metadata descriptions), include all four —
geschaeft was added last and is easy to forget.

## Verzeichnis der Mediator:innen (nur über den Kern)

`/mediator-finden`, `/mediator-finden/[slug]` (+ `/foto`), die Ortsseiten
und `/suche` holen alles serverseitig aus kerno-api (`lib/mediatoren.ts`,
`KERNO_API_URL`, `KERNO_MANDANT_HOST`). Umkreis, Entfernung und
Reihenfolge rechnet der Kern — nicht auf der Website nachbauen; was fehlt,
im Kern ergänzen. Kern nicht erreichbar → Hinweis statt Absturz.
Profilseiten bleiben noindex, keine Kontaktdaten. Die Profiladresse
verlinkt der Workspace, nicht umbenennen. Keine Fallbewertung (RDG).

## Für Unternehmen (/fuer-unternehmen)

Ansprache von HR und Geschäftsführung; Texte in `app/content/unternehmenPage.ts`
(dort auch die Abgrenzung zu `/konflikte/odr` und `/konflikte/arbeitsplatz`).
Erstgespräch (Dauer, Link) nur aus `lib/erstgespraech.ts`; das Formular öffnet
eine Mail, gebucht ist nichts automatisch. „HR liest nicht mit“ gilt nur ohne
Firmenkonto: `firm_admin` liest im Kern auch vertrauliche Notizen. Aussagen zur
Sichtbarkeit vor jeder Änderung am Kern prüfen. `SoPruefenWir`
(/mediator-finden) nennt nur Kriterien, die wirklich geprüft werden.

## Ratgeber-Artikel (`app/content/ratgeber/`)

Lesezeit, Anker und Inhaltsverzeichnis („In diesem Artikel“, ab 4 Zwischen-
überschriften; ab xl am Rand, sonst zum Aufklappen) leitet `lesehilfe.ts` aus
den Blöcken ab: nichts davon von Hand pflegen. Eine `id` an einer Überschrift
nur setzen, wenn eine andere Seite darauf verlinkt. Links `[Text](/pfad)`
gehen in `paragraph`, `list` und `callout`, nicht in FAQ und Tabellen.
Rechtsaussagen am Gesetzestext prüfen und in allen Artikeln gleich halten
(z. B. § 203 BGB: Mediation hemmt die Verjährung wie Verhandlungen, eine
unbeantwortete Einladung nicht). `kurz` („Kurz gesagt“) fasst nur zusammen,
was im Artikel steht: bei Änderungen mitpflegen. `updated` nur bei inhaltlicher Änderung.

Werkzeuge ↔ Artikel: `app/content/werkzeugArtikel.ts` legt fest, welche Artikel
unter Kostenrechner, Logbuch, Eignungscheck und `/andere-seite-einladen` stehen
(`RatgeberLinks.tsx`). Neuer Artikel: dort eintragen, wo er passt. Umgekehrt
zeigt das Artikel-Template die Werkzeuge selbst als Karten und lässt sie dafür
unter „Weiterlesen“ weg; bei Machtgefälle/Angst ohne Einladungs-Helfer.

## Seitenaufrufe (eigenes Log, ohne Cookies)

Neben GA4 (nur mit Einwilligung, `Analytics.tsx`) zählt die Website jeden
Seitenwechsel selbst: `Seitenaufrufe.tsx` (im Root-Layout) schickt per
`sendBeacon` nur den Pfad und den vorherigen Pfad bzw. Referrer-Host an
`/api/seitenaufruf`, das eine Zeile pro Aufruf in
`~/medipact-daten/seitenaufrufe/JJJJ-MM-TT.jsonl` schreibt
(`SEITENAUFRUFE_DIR` überschreibt das, Dateien >400 Tage werden gelöscht).
Keine IP, kein User-Agent, keine Query-Strings, keine Kennung — nur deshalb
läuft es ohne Banner (steht so in /datenschutz, Abschnitt 10). Wer Felder
ergänzt, prüft das zuerst. Auswertung: `/intern/seitenaufrufe?k=<STATISTIK_SCHLUESSEL>`
(ohne gesetzte Variable 404).

Startseite: `StartseitenMessung.tsx` meldet gesehene Abschnitte
(`data-abschnitt`) und Klicks auf eigene Links an `/api/startseite`
(`startseite-JJJJ-MM-TT.jsonl`, nur Tag, keine Uhrzeit). Neuer Abschnitt:
Schlüssel in `lib/startseitenMessung.ts` ergänzen. Im Kurz-Check nie Klicks
zählen, das Ziel verriete das Ergebnis.

- **`Akzent.tsx`** — ein Schlüsselwort pro Abschnitts-Überschrift im Teal-
  Verlauf: in `messages/*.json` mit `<v>…</v>` markieren, mit
  `t.rich(key, { v: akzent })` ausgeben (`akzentDunkel` in `section-strong`).
  Sparsam nutzen, nicht in jedem Abschnitt.
- **`SatzBand.tsx`** (`app/components/`) — Foto plus ein einziger Satz als
  Ruhepunkt, höchstens einmal pro Seite. Beide Parteien im Bild gleich hell.
