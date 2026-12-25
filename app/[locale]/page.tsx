import { REGISTRIEREN_URL } from "@/lib/nutzerbereich";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/app/components/JsonLd";
import { SatzLicht } from "@/app/components/ui/ScrollEffekte";
import { ArrowLink } from "@/app/components/ui/ArrowLink";
import { NumberedSteps, type NumberedStep } from "@/app/components/ui/NumberedSteps";
import { StepExplorer } from "@/app/components/ui/StepExplorer";
import { HeroScrollPin } from "@/app/components/HeroScrollPin";
import { ThemenTabs } from "@/app/components/ThemenTabs";
import { DidYouKnowSection, type DidYouKnowFact } from "@/app/components/ui/DidYouKnowSection";
import { ErsteHilfeBox } from "@/app/components/ErsteHilfeBox";
import NewsletterSignup from "@/app/components/NewsletterSignup";
import QuickCheck from "@/app/components/QuickCheck";
import LogbuchSection from "@/app/components/LogbuchSection";
import { ThemenBuehne } from "@/app/components/ThemenBuehne";
import ZweiWelten from "@/app/components/ZweiWelten";
import OutcomeWand from "@/app/components/OutcomeWand";
import { StarterpaketSection } from "@/app/components/StarterpaketSection";
import { starterpaketInhaltDe, type StarterpaketInhalt } from "@/app/content/starterpaket";
import { FootnoteList, FootnoteRef, type FootnoteItem } from "@/app/components/ui/Footnote";
import type { Metadata } from "next";
import heroPhoto from "../../fotos/medi_main.jpg";
import { pageMetadata } from "@/lib/seo";
import { routing, type AppLocale } from "@/i18n/routing";
import { MediatorSuche } from "@/app/components/MediatorSuche";
import { StartseitenMessung } from "@/app/components/StartseitenMessung";

// Body copy lives in messages/*.json under "home" (see migration-notes.md
// for the lift-into-translations pattern used here and in HeroScrollPin).

// Das Foto, das die Startseite in der Google-Suche repraesentieren soll.
//
// Warum eine eigene Datei in public/ und nicht der Import aus fotos/: Bilder,
// die ueber `next/image` laufen, bekommen eine gehashte, gebaute URL
// (/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmedi_main.<hash>.jpg&…). Die
// laesst sich in JSON-LD nicht stabil hinschreiben. public/ liefert eine feste
// URL, die Build-Wechsel ueberlebt. Inhaltlich ist es dieselbe Aufnahme wie im
// Hero (fotos/medi_main.jpg, 1600x912) — nur eben unter eigener Adresse.
const HERO_IMAGE = "https://medipact.de/startseite-mediation.jpg";

// Muss `generateMetadata` sein und darf kein statisches Objekt bleiben: Diese
// Seite liegt unter app/[locale]/ und wird fuer JEDE Sprache ausgeliefert.
// Canonical und hreflang haengen genau daran (siehe lib/seo.ts). Seit dem
// 25.10.2026 ist /en freigegeben (INDEXED_LOCALE_ROUTES in i18n/routing.ts):
// Self-Canonical, index, hreflang de/en/x-default.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home.meta" });
  return pageMetadata({
    // Title und Description tragen den Prozess-Intent, nicht die H1.
    //
    // Warum hier und nicht in der Überschrift: Google klassifiziert eine Seite
    // über Title, Fließtext und strukturierte Daten deutlich stärker als über
    // die H1. Die sichtbare H1 ("Jeder Konflikt hat einen Ausgang.") bleibt
    // deshalb unangetastet — sie trägt die Marke, während Title, Subline und
    // JSON-LD der Maschine sagen: hier wird ein Verfahren DURCHGEFÜHRT, hier
    // wird nicht über Mediation informiert.
    //
    // "Online-Mediation" steht bewusst weiter vorn — das ist der Head-Term, auf
    // den die Seite heute rankt; verloren geht nur "ohne Gericht", das im
    // Ratgeber-Cluster ohnehin mehrfach abgedeckt ist.
    //
    // Bewusst NICHT im Title/Description: "Fallanalyse". Der Begriff ist ein
    // Analyse-Wort und zieht die Seite genau in die Ecke, aus der wir sie
    // herausholen wollen — Wissen ueber Mediation statt Mediation selbst.
    // Stattdessen tragen ein Handlungsverb ("Konflikt loesen") und die
    // menschliche Begleitung ("zertifizierte Mediatoren") den Intent.
    //
    // Das Wort "KI" faellt seit 30.10.2026 auf der Startseite gar nicht mehr
    // (Entscheidung Julian, gleiche Linie wie /about): Wer im Streit steckt,
    // will nicht von einem Algorithmus beurteilt werden. Transparenz ueber die
    // Technik steht auf /einigung/gleichbehandlung.
    //
    // Text in messages/*.json unter home.meta.
    title: t("title"),
    description: t("description"),
    path: "",
    image: HERO_IMAGE,
    imageWidth: 1600,
    imageHeight: 912,
    locale,
  });
}

const SERVICE_ID = "https://medipact.de/#service";
const APP_ID = "https://medipact.de/#webapp";

// Drei verzahnte Knoten statt eines losen Service-Objekts.
//
// Das Problem, das sie loesen: medipact.de besteht zum groessten Teil aus
// Ratgeber-Texten. Google leitet die Einordnung einer Domain stark aus dieser
// Masse ab und behandelt dann auch die Startseite als Informationsangebot —
// mit der Folge, dass sie zu "Was ist Mediation"-Anfragen ausgespielt wird
// statt zu "Mediation online durchfuehren".
//
//   WebPage        -> mainEntity zeigt auf den Service: Diese Seite HAT ein
//                     Angebot, sie beschreibt nicht bloss ein Thema.
//   Service        -> das Verfahren selbst, mit Ergebnis (serviceOutput) und
//                     einem Kanal, ueber den es beginnt (availableChannel).
//   WebApplication -> die Plattform, in der es laeuft. Dieser Knoten ist der
//                     eigentliche Hebel: Er unterscheidet uns von einer
//                     Kanzlei-Website, die denselben Service beschreiben
//                     wuerde, aber keine Software ist.
//
// Bewusst NICHT verwendet: HowTo. Das waere technisch naheliegend fuer die
// sechs Schritte, signalisiert aber genau das Gegenteil von dem, was wir
// wollen — eine Anleitung zum Selbermachen.
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": SERVICE_ID,
  name: "Geführte Online-Mediation",
  serviceType: "Online-Mediation",
  provider: { "@id": "https://medipact.de/#organization" },
  description:
    "Strukturiertes Mediationsverfahren in sechs Schritten, das vollständig online durchgeführt wird: strukturierte Fallanalyse, gemeinsamer Fall-Workspace und Begleitung durch zertifizierte Mediatorinnen und Mediatoren — bei Trennung, Scheidung, Nachbarschaftsstreit, Erbschaft sowie Team- und Organisationskonflikten.",
  areaServed: {
    "@type": "Country",
    name: "Germany",
  },
  availableLanguage: "German",
  url: "https://medipact.de",
  image: HERO_IMAGE,
  audience: {
    "@type": "Audience",
    audienceType: "Privatpersonen und Unternehmen in Konfliktsituationen",
  },
  // Was am Ende herauskommt. "rechtsverbindlich dokumentiert" statt
  // "rechtssicher": Eine Mediationsvereinbarung ist nicht per se vollstreckbar
  // — die Zusage waere angreifbar. Beschrieben wird, was medipact tatsaechlich
  // liefert, naemlich eine von beiden Seiten unterzeichnete Vereinbarung.
  serviceOutput: {
    "@type": "Thing",
    name: "Schriftliche Abschlussvereinbarung",
    description:
      "Von beiden Parteien unterzeichnete, rechtsverbindlich dokumentierte Vereinbarung am Ende des Verfahrens.",
  },
  availableChannel: {
    "@type": "ServiceChannel",
    name: "medipact Online-Workspace",
    serviceUrl: REGISTRIEREN_URL,
    availableLanguage: "German",
  },
  offers: {
    "@type": "Offer",
    priceCurrency: "EUR",
    price: "49",
    description: "Festpreis je Partei, ab 49 € — kein Stundenhonorar",
    url: "https://medipact.de/preise",
  },
  // 13.11.2026: Die vier Konfliktarten als benannte Teilleistungen mit ihrer
  // eigenen Seite. Vorher standen sie nur als Aufzaehlung in `description`;
  // "Scheidung" kam auf der Startseite genau einmal vor, eine maschinenlesbare
  // Verbindung zu /scheidungsmediation gab es nicht.
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Konfliktarten",
    itemListElement: [
      ["Scheidungsmediation", "https://medipact.de/scheidungsmediation"],
      ["Mediation bei Nachbarschaftsstreit", "https://medipact.de/konflikte/nachbarschaft"],
      ["Mediation bei Erbstreit", "https://medipact.de/konflikte/erbschaft"],
      ["Wirtschaftsmediation", "https://medipact.de/konflikte/odr"],
    ].map(([name, url]) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, url },
    })),
  },
};

const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": APP_ID,
  name: "medipact",
  url: "https://medipact.de",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Online Dispute Resolution",
  operatingSystem: "Web",
  browserRequirements: "Requires JavaScript",
  inLanguage: "de",
  provider: { "@id": "https://medipact.de/#organization" },
  description:
    "Digitaler Workspace für geführte Online-Mediation: strukturierte Fallanalyse, strukturiertes Verfahren in sechs Schritten und Begleitung durch zertifizierte Mediatorinnen und Mediatoren.",
  // Nur Funktionen, die es wirklich gibt — jede Zeile ist im Produkt belegbar.
  featureList: [
    "Strukturierte Fallanalyse",
    "Strukturiertes Mediationsverfahren in sechs Schritten",
    "Gemeinsamer Fall-Workspace für beide Parteien",
    "Begleitung durch zertifizierte Mediatorinnen und Mediatoren",
    "Konflikt-Logbuch zur Dokumentation",
    "Schriftliche Abschlussvereinbarung",
  ],
  offers: {
    "@type": "Offer",
    priceCurrency: "EUR",
    price: "49",
    description: "Festpreis je Partei, ab 49 €",
    url: "https://medipact.de/preise",
  },
  // Kein SearchAction (siehe app/layout.tsx), sondern die Handlung, die diese
  // Seite tatsaechlich anbietet: einen Fall anlegen.
  potentialAction: {
    "@type": "RegisterAction",
    name: "Fall kostenlos anlegen",
    target: {
      "@type": "EntryPoint",
      urlTemplate: REGISTRIEREN_URL,
      actionPlatform: [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform",
      ],
    },
  },
};

// Sagt Google explizit, welches Bild diese Seite repraesentiert.
//
// Ohne diese Angabe sucht Google sich das Vorschaubild selbst aus allen
// Bildern der Seite — und nahm bisher eines der Themen-Kacheln
// (fotos/medi_trennung.jpg), weil das Hero-Foto als ganzflaechiger
// Hintergrund hinter zwei Schwarz-Gradienten liegt und dadurch eher wie
// Dekoration aussieht. `primaryImageOfPage` ist das staerkste Signal, das
// wir dagegen setzen koennen — eine Garantie ist es nicht, die Auswahl
// bleibt Googles Entscheidung.
const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://medipact.de/#webpage",
  url: "https://medipact.de",
  name: "Online-Mediation: Konflikt lösen mit zertifizierten Mediatoren | medipact",
  inLanguage: "de",
  isPartOf: { "@id": "https://medipact.de/#organization" },
  // Der entscheidende Satz fuer die Einordnung: Hauptgegenstand dieser Seite
  // ist ein Dienst, kein Artikel.
  mainEntity: { "@id": SERVICE_ID },
  about: { "@id": APP_ID },
  primaryImageOfPage: {
    "@type": "ImageObject",
    "@id": "https://medipact.de/#primaryimage",
    url: HERO_IMAGE,
    contentUrl: HERO_IMAGE,
    width: 1600,
    height: 912,
    caption:
      "Mediationssitzung: zwei Konfliktparteien im Gespräch mit einer Mediatorin",
  },
};

export default async function MedipactLanding({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("home");

  // Der WebPage-Knoten oben beschreibt die deutsche Startseite. Auf /en
  // wuerde er sonst behaupten, die englische Seite SEI https://medipact.de
  // (gleiche @id, gleiche url, inLanguage "de") — widerspricht dem
  // Self-Canonical. Service-/App-Knoten bleiben geteilt: es ist derselbe Dienst.
  const webPage =
    locale === routing.defaultLocale
      ? webPageSchema
      : {
          ...webPageSchema,
          "@id": `https://medipact.de/${locale}#webpage`,
          url: `https://medipact.de/${locale}`,
          name: t("meta.title"),
          inLanguage: locale,
        };
  const stats = t.raw("stats") as { value: string; label: string; fn?: number }[];
  const bekanntAusTags = t.raw("bekanntAusTags") as { text: string; fn?: number }[];
  const footnotes = t.raw("footnotes") as FootnoteItem[];
  const processSteps = t.raw("processSteps") as NumberedStep[];
  const einstiegSteps = t.raw("einstieg.steps") as NumberedStep[];
  // Nur en hat eigene Fakten; Deutsch nutzt die Standard-Fakten der Komponente.
  // Deutsch aus den Konstanten (app/content/starterpaket.ts), damit Preis und
  // Minuten nur an einer Stelle stehen; andere Sprachen aus messages.
  const starterpaket =
    locale === routing.defaultLocale
      ? starterpaketInhaltDe
      : (t.raw("starter") as StarterpaketInhalt);
  const didYouKnowFacts = t.has("didYouKnowFacts")
    ? (t.raw("didYouKnowFacts") as DidYouKnowFact[])
    : undefined;

  return (
    <>
      <JsonLd data={webPage} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={webApplicationSchema} />
      <main className="app-shell pt-0">
        <StartseitenMessung />
        <div data-abschnitt="hero">
          <HeroScrollPin heroPhoto={heroPhoto} />
        </div>

        <section className="relative z-10 px-6 lg:px-8">
          <div className="relative mx-auto -mt-10 max-w-5xl rounded-[1.75rem] border border-neutral-100 bg-white/95 px-6 py-7 shadow-xl shadow-neutral-900/10 backdrop-blur-sm sm:-mt-14 sm:px-10 sm:py-8 lg:-mt-16">
            <div className="grid grid-cols-2 divide-neutral-100 sm:grid-cols-4 sm:divide-x">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="px-2 py-2 text-center first:pl-0 sm:px-6 sm:first:pl-0 sm:last:pr-0"
                >
                  <div className="bg-gradient-to-br from-neutral-900 to-accent-700 bg-clip-text text-xl font-black text-transparent sm:text-2xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-neutral-600">
                    {s.label}
                    {s.fn && <FootnoteRef n={s.fn} label={t("footnoteRef")} />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Direkt unter dem Hero (23.12.2026): Zettel beider Seiten ordnen
            sich beim Scrollen zu Themen. Ersetzt das KampagnenKarussell. */}
        <div data-abschnitt="themenbuehne" className="mt-14 sm:mt-20">
          <ThemenBuehne />
        </div>

        {/* Einstieg in drei Schritten: Fall anlegen → Starterpaket (optional) →
            Weg wählen. Die Fallanalyse ist seit 01.11.2026 kein eigener Schritt
            mehr, sondern steht als Bestandteil in der Starterpaket-Preiskarte.
            Texte unter home.einstieg in messages/*.json. */}
        <section data-abschnitt="einstieg" className="section section-base text-center">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              <div className="eyebrow mb-4 justify-center">{t("einstieg.eyebrow")}</div>
              <h2 className="heading-2">{t("einstieg.title")}</h2>
              <p className="mt-5 text-lg leading-8 text-neutral-700">{t("einstieg.text")}</p>
            </div>
            <NumberedSteps steps={einstiegSteps} className="mt-12" />
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-x-10">
              <ArrowLink href="#starterpaket" className="text-base">
                {t("einstieg.linkStarter")}
              </ArrowLink>
              <ArrowLink href="/preise" tone="muted" className="text-base">
                {t("einstieg.linkPreise")}
              </ArrowLink>
            </div>
          </div>
        </section>

        {/* Starterpaket direkt unter dem Hero (29.10.2026): der Einstieg für
            alle, die erst verstehen wollen, wie Mediation arbeitet, und
            mehrere Mediator:innen kennenlernen möchten, bevor sie sich
            festlegen (lib/mediatorVermittlung.ts). Hero verlinkt hierher. */}
        <div data-abschnitt="starterpaket">
          <StarterpaketSection inhalt={starterpaket} />
        </div>

        {/* Einziger Check der Startseite (23.12.2026): der Schnell-Check zum
            sofort Ausfüllen, darunter der Weg zum ausführlichen
            Eignungscheck. Vorher standen beide getrennt auf der Seite. */}
        <div data-abschnitt="kurzcheck">
          <QuickCheck />
        </div>

        {/* Suche nach Schwerpunkt + PLZ/Ort → /suche (Ergebnisse statt
            direkt Registrierung). Nur Deutsch, wie Verzeichnis und /suche. */}
        {locale === routing.defaultLocale && (
          <div data-abschnitt="mediatorsuche">
            <MediatorSuche />
          </div>
        )}

        <div data-abschnitt="ersthilfe">
          <ErsteHilfeBox />
        </div>

        {/* Für die eingeladene Seite (01.11.2026): ohne ihr Ja kein Fall, und
            sie landet oft hier statt auf dem Link aus der Mail. */}
        <section data-abschnitt="eingeladen" className="border-t border-neutral-100 bg-white py-4">
          <p className="mx-auto max-w-7xl px-6 text-center text-sm text-neutral-600 lg:px-8">
            {t("eingeladenText")}{" "}
            <ArrowLink href="/eingeladen" className="text-sm">
              {t("eingeladenLink")}
            </ArrowLink>
          </p>
        </section>

        <section className="border-y border-neutral-100 bg-neutral-50 py-5">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-neutral-500 sm:gap-x-10">
              <span className="font-semibold text-neutral-700">
                {t("bekanntAusLabel")}
              </span>
              {/* Kontrast: neutral-400 auf neutral-50 hatte nur 2,5:1 —
                  Vertrauensaussagen müssen lesbar sein (jetzt neutral-600). */}
              {bekanntAusTags.map((tag, index) => (
                <span key={tag.text} className="flex items-center gap-x-6 sm:gap-x-10">
                  {index > 0 && <span className="text-neutral-400">·</span>}
                  <span className="font-semibold tracking-tight text-neutral-600">
                    {tag.text}
                    {tag.fn && <FootnoteRef n={tag.fn} label={t("footnoteRef")} />}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </section>

        <div data-abschnitt="zweiwelten">
          <ZweiWelten />
        </div>

        <div data-abschnitt="themen">
          <ThemenTabs />
        </div>

        <div data-abschnitt="logbuch">
          <LogbuchSection />
        </div>

        <section
          id="process"
          data-abschnitt="ablauf"
          className="section section-muted border-y border-neutral-200 text-center scroll-mt-20"
        >
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              <div className="eyebrow mb-4 justify-center">
                {t("processEyebrow")}
              </div>
              <h2 className="heading-2">{t("processTitle")}</h2>
              <p className="mt-5 text-lg leading-8 text-neutral-700">
                {t("processText")}
              </p>
            </div>
            <StepExplorer
              steps={processSteps}
              ariaLabel={t("processTitle")}
              prevLabel={t("processPrev")}
              nextLabel={t("processNext")}
              seiten={[t("kampagnen.seiteA"), t("kampagnen.seiteB")]}
              className="mt-12"
            />
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-x-10">
              <ArrowLink href="/methode" className="text-base">
                {t("processLink")}
              </ArrowLink>
              {/* Zweiter Ausgang bewusst hierhin: Der Preis-Einwand entsteht
                  direkt nach der Prozessbeschreibung, nicht erst auf /preise. */}
              <ArrowLink href="/einigung" className="text-base">
                {t("processLinkEinigung")}
              </ArrowLink>
              {/* Zweiter Weg: das Starterpaket (Sektion unter dem Hero). */}
              <ArrowLink href="#starterpaket" tone="muted" className="text-base">
                {t("processLinkPersoenlich")}
              </ArrowLink>
            </div>
          </div>
        </section>

        <div data-abschnitt="faelle">
          <OutcomeWand />
        </div>

        {/* Mission-Sektion (Palantir-Stil: Haltung statt Feature) */}
        <section data-abschnitt="mission" className="section section-accent border-y border-accent-100 text-center">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <div className="eyebrow mb-4 justify-center">
              {t("mission.eyebrow")}
            </div>
            <h2 className="text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl leading-[1.15]">
              <SatzLicht text={t("mission.statement")} />
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-neutral-700">
              {t("mission.text")}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <ArrowLink href="/about" className="text-base">
                {t("mission.link")}
              </ArrowLink>
              {/*
                19.09.2026: Der Kostenrechner war nur im Header verlinkt. Er
                beziffert genau das, was die Mission behauptet (Geld, Monate,
                Beziehung) - und ist als Werkzeug-Link ein Plattform-Signal,
                kein Ratgeber-Signal. Siehe intent-verfahren-statt-ratgeber.
              */}
              <ArrowLink href="/kostenrechner" className="text-base">
                {t("mission.linkRechner")}
              </ArrowLink>
            </div>
          </div>
        </section>

        <div data-abschnitt="wussten">
          <DidYouKnowSection facts={didYouKnowFacts} />
        </div>

        <div data-abschnitt="newsletter">
          <NewsletterSignup variant="section" source="landing" />
        </div>

        <section
          id="cta"
          data-abschnitt="cta"
          className="section section-strong border-t border-white/5 text-center"
        >
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-500/30 bg-accent-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-300 mb-8">
              {t("ctaBadge")}
            </div>
            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl leading-[1.1]">
              {t("ctaTitle")}
            </h2>
            <p className="mt-6 text-lg text-neutral-300 leading-8">
              {t("ctaText")}
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={REGISTRIEREN_URL}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-accent-700 px-10 py-4 text-base font-bold text-white shadow-lg shadow-accent-900/40 transition hover:scale-[1.02] hover:bg-accent-800"
              >
                {t("ctaButton")}
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>
              <ArrowLink href="/preise" tone="light" className="px-4 py-4 text-base">
                {t("ctaSecondaryLabel")}
              </ArrowLink>
            </div>

            <p className="mt-6 text-xs text-neutral-400">{t("ctaDisclaimer")}</p>
          </div>
        </section>

        <section aria-label={t("footnotesLabel")} className="border-t border-neutral-100 bg-white py-6">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <FootnoteList items={footnotes} backLabel={t("footnoteBack")} />
          </div>
        </section>
      </main>
    </>
  );
}
