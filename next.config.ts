import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  // deploy.sh baut nach .next-build und benennt erst nach erfolgreichem Build
  // in .next um. Vorher baute es direkt in .next: ein abgebrochener Build
  // (OOM-Kill am 04.11.2026) hinterließ ein leeres .next, der laufende Server
  // lieferte HTML ohne CSS/JS aus. `next start` läuft weiter auf .next.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // 08.11.2026: Build auf dem VPS erneut per SIGKILL (OOM) beendet, diesmal
  // NACH "Compiled successfully" – also beim Typcheck/Prerendern. Dort startet
  // Next standardmaessig (Kerne - 1) Worker-Prozesse mit je eigenem Heap.
  // Ein Worker kostet ein paar Sekunden Build-Zeit, spart aber den Speicher
  // der uebrigen. Lokal unerheblich.
  experimental: {
    cpus: 1,
    // Fallkarte auf /cases wächst in die Überschrift der Fallseite
    // (<ViewTransition name="fall-…">). Browser ohne Unterstützung wechseln
    // einfach normal.
    viewTransition: true,
  },
  // Image optimization: Next.js liefert Bilder automatisch als AVIF/WebP
  // und in der zur Viewport-Größe passenden Auflösung aus (die `sizes`-Props
  // in den Komponenten greifen erst dadurch). `unoptimized: true` hatte das
  // komplett deaktiviert — 2-3 MB große Original-JPGs gingen 1:1 ans Handy.
  images: {
    formats: ['image/avif', 'image/webp'],

    // Seit Next 16 ist `qualities` eine Allowlist mit Default `[75]` — ein
    // `quality`-Prop, das hier nicht steht, wird stillschweigend auf den
    // nächsten erlaubten Wert gerundet. 55 ist für die Hero-Fotos gedacht
    // (HeroBackdrop): die liegen hinter kräftigen Schwarz-Gradienten, dort
    // sieht man den Unterschied zu 75 nicht, spart auf dem Handy aber Bytes.
    // 75 bleibt der Default für alle übrigen Bilder.
    qualities: [55, 75],

    // Ein Jahr statt der 4 Stunden Default. Die Quellbilder sind alle statische
    // Imports aus fotos/ — ihr Dateiname enthält einen Inhalts-Hash, ändert
    // sich der Inhalt, ändert sich die URL. Ein kurzes TTL bringt hier also
    // nichts und kostet nur: nach jedem Ablauf transkodiert der VPS dieselbe
    // Variante neu, und AVIF-Encoding eines 1600px-Fotos dauert auf einem
    // geteilten Kern rund eine Sekunde. Genau das trifft das LCP-Bild.
    minimumCacheTTL: 31536000,
  },
  /**
   * Dauerhafte Weiterleitungen (301).
   *
   * Wird gebraucht, sobald ein Ratgeber-Slug umzieht: Die alte URL ist dann
   * sofort tot, und daran hängen Rankings, externe Links und Lesezeichen.
   * Eine 301 überträgt die aufgebaute Bewertung auf die neue Adresse.
   *
   * REGEL BEIM UMBENENNEN EINES SLUGS:
   *   1. Datei in app/content/ratgeber/ umbenennen und das Feld `slug` anpassen
   *      (Dateiname und slug MÜSSEN übereinstimmen).
   *   2. Interne Verweise auf die alte URL suchen und anpassen.
   *   3. Hier einen Eintrag ergänzen — und ihn NIE wieder entfernen.
   *
   * Zu Punkt 3: Alte Einträge kosten nichts und werden nur dann noch
   * gebraucht, wenn irgendwo im Netz ein Link auf die alte Adresse steht.
   * Genau das lässt sich nicht überblicken. Also stehen lassen.
   *
   * `permanent: true` = 308 (von Google wie 301 behandelt); `statusCode: 301`
   * erzwingt eine echte 301. Für zeitlich begrenzte Umleitungen `false`
   * (307) nehmen, sonst cachen Browser die Weiterleitung dauerhaft.
   */
  async redirects() {
    return [
      // 03.11.2026 – /fuer-berater entfernt: versprach, medipact führe das
      // Verfahren selbst, mit Festpreisen von 1.900 €. Passt nicht zum
      // Konzept (Starterpaket + Vermittlung). Einbettungscode für den
      // Kostenrechner steht jetzt unten auf /kostenrechner.
      {
        source: '/fuer-berater',
        destination: '/methode',
        permanent: true,
      },
      // 03.11.2026 – /fuer-mediatoren (Werbung für den Mediatorenpool)
      // entfernt; Mediator:innen werden direkt angesprochen.
      {
        source: '/fuer-mediatoren',
        destination: '/mediator-finden',
        permanent: true,
      },
      // 31.07.2026 – Umstellung auf Suchsprache. Die alten Slugs trugen den
      // Fachbegriff "Mediation", nach dem Betroffene nicht suchen.
      // Hintergrund: docs/ratgeber-suchsprache.md
      // Ziel seit 08.11.2026 direkt erbstreit-loesen-ohne-gericht (vorher
      // streit-ums-erbe-in-der-familie, siehe unten) – keine Kette aus zwei
      // Weiterleitungen.
      {
        source: '/ratgeber/familien-und-erbmediation',
        destination: '/ratgeber/erbstreit-loesen-ohne-gericht',
        permanent: true,
      },
      // 08.11.2026 – Kannibalisierung im Erb-Cluster: streit-ums-erbe-in-der-
      // familie war inhaltlich fast eine Teilmenge der Zielseite. Was nur dort
      // stand (Erbmediation zu Lebzeiten, Unternehmensnachfolge), ist in
      // erbstreit-loesen-ohne-gericht aufgegangen.
      {
        source: '/ratgeber/streit-ums-erbe-in-der-familie',
        destination: '/ratgeber/erbstreit-loesen-ohne-gericht',
        statusCode: 301, // seit 14.11.2026 echte 301 statt 308
      },
      {
        source: '/ratgeber/pflichtteil-mediation',
        destination: '/ratgeber/pflichtteil-einfordern',
        permanent: true,
      },
      {
        source: '/ratgeber/sorgerecht-umgang-mediation',
        destination: '/ratgeber/sorgerecht-und-umgangsrecht',
        permanent: true,
      },
      {
        source: '/ratgeber/nachbarschaftsstreit-mediation',
        // Ziel seit 14.11.2026 direkt /konflikte/nachbarschaft (vorher
        // nachbarschaftsstreit-was-tun, das jetzt selbst weiterleitet).
        destination: '/konflikte/nachbarschaft',
        statusCode: 301,
      },
      // 01.08.2026 – Fallbeispiel-URLs von Namen auf Problem/Lösung umgestellt.
      // "maria-thomas" sagt niemandem etwas, "trennung-mit-kindern" ist das,
      // wonach gesucht wird.
      {
        source: '/cases/maria-thomas',
        // Ziel seit 14.11.2026 direkt (vorher /cases/trennung-mit-kindern, s. u.).
        destination: '/scheidungsmediation',
        statusCode: 301,
      },
      {
        source: '/cases/alexa-david',
        destination: '/cases/trennung-patchwork-familie',
        permanent: true,
      },
      {
        source: '/cases/peter-sarah',
        // Ziel seit 14.11.2026 direkt (vorher /cases/trennung-vermoegen-aufteilen, s. u.).
        destination: '/scheidungsmediation',
        statusCode: 301,
      },
      {
        source: '/cases/rolf-helga',
        // Ziel seit 14.11.2026 direkt (vorher /cases/trennung-nach-langer-ehe, s. u.).
        destination: '/scheidungsmediation',
        statusCode: 301,
      },
      {
        source: '/cases/carla-marco',
        destination: '/cases/trennung-gemeinsame-firma',
        permanent: true,
      },
      {
        source: '/cases/jens-katarina',
        destination: '/cases/internationale-trennung',
        permanent: true,
      },
      {
        source: '/cases/anna-klaus',
        destination: '/cases/erbstreit-haus-geschwister',
        permanent: true,
      },
      {
        source: '/cases/marie-sophie',
        destination: '/cases/streit-ums-testament',
        permanent: true,
      },
      {
        source: '/cases/familie-weber',
        destination: '/cases/unternehmen-geerbt',
        permanent: true,
      },
      // 15.08.2026 – Die Angebotsseite fuer Trennung/Scheidung traegt das
      // Keyword-Kompositum jetzt auch in der URL. "trennung" war der Begriff
      // aus der eigenen Angebotslogik, gesucht wird nach "Scheidungsmediation"
      // (beste Position der Domain im Cluster: "scheidungsmediation kosten",
      // Pos. 5,5). Die alte URL hatte in drei Monaten 6 Impressionen, es ging
      // also keine Historie verloren – anders als bei /konflikte und
      // /konflikte/odr, weshalb der Umzug am 27.07. noch abgelehnt wurde.
      // Hintergrund: docs/kaufabsicht-scheidung.md
      {
        source: '/konflikte/trennung',
        destination: '/scheidungsmediation',
        statusCode: 301, // seit 14.11.2026 echte 301 statt 308
      },
      {
        source: '/en/konflikte/trennung',
        destination: '/en/divorce-mediation',
        permanent: true,
      },
      // ── 14.11.2026 – SEO-Konsolidierung ─────────────────────────────────
      // GSC 14.08.–11.11.2026: 73 indexierte Seiten, 3 ranken. Duenne und
      // sich gegenseitig kannibalisierende Seiten werden auf je eine starke
      // Zielseite zusammengelegt. Alle in EINEM Deploy ausrollen.
      // Bewusst `statusCode: 301` statt `permanent: true` (das waere 308).
      // Nicht in diesem Block, weil schon vorhanden: /konflikte/trennung
      // (oben), /ratgeber/streit-ums-erbe-in-der-familie (Ziel bleibt
      // erbstreit-loesen-ohne-gericht), /ratgeber/nachbarschaftsstreit-
      // mediation (oben, Ziel umgestellt). Die Seitendateien der Quellen
      // liegen noch im Repo, sind aber nicht mehr erreichbar: redirects()
      // greift vor den Seiten.
      // -> /konflikt-logbuch
      { source: '/ratgeber/konflikt-journal', destination: '/konflikt-logbuch', statusCode: 301 },
      // -> /konflikte/nachbarschaft
      { source: '/konflikte/mietverhaeltnis', destination: '/konflikte/nachbarschaft', statusCode: 301 },
      { source: '/ratgeber/nachbar-laerm-was-tun', destination: '/konflikte/nachbarschaft', statusCode: 301 },
      { source: '/ratgeber/nachbarschaftsstreit-was-tun', destination: '/konflikte/nachbarschaft', statusCode: 301 },
      { source: '/cases/nachbarschaft-laerm', destination: '/konflikte/nachbarschaft', statusCode: 301 },
      { source: '/cases/nachbarschaft-parken', destination: '/konflikte/nachbarschaft', statusCode: 301 },
      // -> /scheidungsmediation
      { source: '/ratgeber/einvernehmliche-scheidung', destination: '/scheidungsmediation', statusCode: 301 },
      { source: '/ratgeber/scheidung-ohne-anwalt', destination: '/scheidungsmediation', statusCode: 301 },
      { source: '/ratgeber/haus-bei-scheidung', destination: '/scheidungsmediation', statusCode: 301 },
      { source: '/ratgeber/scheidung-ohne-rosenkrieg', destination: '/scheidungsmediation', statusCode: 301 },
      { source: '/ratgeber/vermoegensauseinandersetzung', destination: '/scheidungsmediation', statusCode: 301 },
      { source: '/cases/trennung-vermoegen-aufteilen', destination: '/scheidungsmediation', statusCode: 301 },
      { source: '/cases/trennung-mit-kindern', destination: '/scheidungsmediation', statusCode: 301 },
      { source: '/cases/trennung-nach-langer-ehe', destination: '/scheidungsmediation', statusCode: 301 },
      // -> /ratgeber/wirtschaftsmediation
      { source: '/ratgeber/mediation-im-unternehmen', destination: '/ratgeber/wirtschaftsmediation', statusCode: 301 },
      { source: '/ratgeber/mediation-am-arbeitsplatz', destination: '/ratgeber/wirtschaftsmediation', statusCode: 301 },
      { source: '/cases/team-konflikt', destination: '/ratgeber/wirtschaftsmediation', statusCode: 301 },
      // -> /ratgeber/geschwister-streiten-ums-erbe
      { source: '/ratgeber/erbengemeinschaft-blockade', destination: '/ratgeber/geschwister-streiten-ums-erbe', statusCode: 301 },
      // -> /einigung
      { source: '/einigung/abgleich', destination: '/einigung', statusCode: 301 },
      { source: '/einigung/gleichbehandlung', destination: '/einigung', statusCode: 301 },
      // 31.10.2026 – /en/scheidungsmediation -> /en/divorce-mediation stand
      // hier, ist aber am 08.11.2026 nach proxy.ts umgezogen: redirects()
      // greift in Next 16 auch auf den von next-intl UMGESCHRIEBENEN Pfad.
      // /en/divorce-mediation wird intern zu /en/scheidungsmediation, passte
      // damit auf diese Regel und leitete auf sich selbst um (308-Schleife,
      // die URL steht in der Sitemap). Nicht wieder hier eintragen.
    ];
  },

  // Security headers
  //
  // Einbettbar ist NUR das Kostenrechner-Widget (/kostenrechner/embed, mit
  // ?art= als Query, die der Pfadabgleich nicht sieht). Darum zwei Eintraege
  // statt einem: alle anderen Pfade behalten X-Frame-Options SAMEORIGIN, das
  // Widget bekommt stattdessen frame-ancestors *. Ueberschreiben ginge nicht:
  // passen zwei Eintraege, sendet Next beide Header, und ein X-Frame-Options
  // laesst sich nicht "leer" setzen. nginx (nginx/mailcow/medipact.conf)
  // setzt keinen dieser Header.
  async headers() {
    const basis = [
      {
        key: 'X-Content-Type-Options',
        value: 'nosniff',
      },
      // X-XSS-Protection stand hier bis 13.11.2026: veraltet, aktuelle
      // Browser ignorieren den Header.
      {
        key: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin',
      },
      // Kamera/Mikrofon nur fuer die eigene Seite (Video-Einladung im
      // Nutzerbereich, InviteVideoRecorder), Standort gar nicht.
      {
        key: 'Permissions-Policy',
        value: 'camera=(self), microphone=(self), geolocation=()',
      },
      // Ein Jahr HTTPS erzwingen. Bewusst OHNE includeSubDomains und ohne
      // preload: das wuerde auch app.medipact.de und die Mail-Hosts binden
      // und laesst sich nicht kurzfristig zuruecknehmen.
      {
        key: 'Strict-Transport-Security',
        value: 'max-age=31536000',
      },
    ];
    return [
      {
        source: '/:path((?!kostenrechner/embed$).*)',
        headers: [
          ...basis,
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
        ],
      },
      {
        source: '/kostenrechner/embed',
        headers: [
          ...basis,
          {
            key: 'Content-Security-Policy',
            value: 'frame-ancestors *',
          },
        ],
      },
      // Der Service Worker darf NIE aus dem Browser-Cache kommen. Er ist die
      // einzige Datei, die sich selbst ersetzt: liefert ein Zwischenspeicher
      // die alte Fassung aus, bleibt ein fehlerhafter Worker beliebig lange
      // aktiv, und niemand kann ihn per Deploy loswerden.
      {
        source: '/sw.js',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/javascript; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate',
          },
        ],
      },
      {
        source: '/kalender.webmanifest',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/manifest+json; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600',
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
