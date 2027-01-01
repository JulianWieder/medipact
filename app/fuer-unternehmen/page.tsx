import type { Metadata } from "next";
import { MarketingPageTemplate } from "@/app/components/templates/MarketingPageTemplate";
import { WerSiehtWas, type Blickwinkel, type SichtSchritt } from "@/app/components/WerSiehtWas";
import { JsonLd } from "@/app/components/JsonLd";
import { unternehmenPageContent } from "@/app/content/unternehmenPage";
import { ERSTGESPRAECH_MINUTEN } from "@/lib/erstgespraech";
import { pageMetadata } from "@/lib/seo";
import teamPhoto from "@/fotos/medi_modern.jpg";
import { ErstgespraechFormular } from "./ErstgespraechFormular";

// Abgrenzung zu /konflikte/odr und /konflikte/arbeitsplatz: Kopf von
// app/content/unternehmenPage.ts.
export const metadata: Metadata = pageMetadata({
  title: "Mediation für Unternehmen und HR | medipact",
  description:
    "Konflikte im Team, mit Führungskräften oder Betriebsrat klären lassen: neutral, zum Festpreis und mit klaren Regeln, was HR erfährt. Erstgespräch kostenlos.",
  path: "/fuer-unternehmen",
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://medipact.de/fuer-unternehmen#service",
  name: "Mediation für Unternehmen",
  provider: { "@id": "https://medipact.de/#organization" },
  isRelatedTo: { "@id": "https://medipact.de/#service" },
  serviceType: "Innerbetriebliche Mediation",
  description:
    "Mediation im Auftrag von Personalabteilung oder Geschäftsführung: Team, Führung, Betriebsrat, Gesellschafter und Nachfolge.",
  areaServed: { "@type": "Country", name: "Germany" },
  availableLanguage: "German",
  url: "https://medipact.de/fuer-unternehmen",
  audience: { "@type": "BusinessAudience", audienceType: "Personalabteilungen und Geschäftsführungen" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: unternehmenPageContent.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

// Gilt für den Einzelfall, in dem HR kein Konto im Fall hat. Im Kern liest ein
// Firmen-Admin (firm_admin) die Fälle seines Unternehmens samt vertraulicher
// Notizen (services/access.py, geprüft 01.01.2027). Deshalb der Hinweis unter
// dem Umschalter; erst streichen, wenn der Kern das sperrt.
const BLICKE: Blickwinkel[] = [
  { id: "hr", label: "Personalabteilung" },
  { id: "a", label: "Person A" },
  { id: "b", label: "Person B" },
  { id: "mediator", label: "Mediator:in" },
];

const SCHRITTE: SichtSchritt[] = [
  {
    titel: "Dass es den Fall gibt",
    text: "Wer ist beteiligt, was kostet es?",
    sichtbar: ["hr", "a", "b", "mediator"],
  },
  {
    titel: "Gemeinsame Schritte",
    text: "Welche Themen wollen wir klären?",
    sichtbar: ["a", "b", "mediator"],
  },
  {
    titel: "Vertrauliche Angaben von Person A",
    text: "Was ist mir wirklich wichtig?",
    sichtbar: ["a", "mediator"],
  },
];

export default function FuerUnternehmenPage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <MarketingPageTemplate
        {...unternehmenPageContent}
        heroImage={{ src: teamPhoto, alt: "Zwei Beteiligte im Gespräch mit einer Mediatorin an einem Besprechungstisch" }}
        breadcrumbs={[{ label: "Für Unternehmen" }]}
        showLogbuchHinweis={false}
        afterHero={
          <section key="wer-sieht-was" id="wer-sieht-was" className="section section-base scroll-mt-20">
            <div className="container max-w-4xl">
              <div className="mx-auto max-w-2xl text-center">
                <p className="eyebrow mb-4 justify-center">Vertraulichkeit</p>
                <h2 className="heading-2">HR gibt den Auftrag, liest aber nicht mit</h2>
                <p className="mt-5 text-lg leading-8 text-neutral-600">
                  Offen reden nur Menschen, die wissen, wer mitliest. So ist es im Einzelfall geregelt:
                </p>
              </div>
              <WerSiehtWas blicke={BLICKE} schritte={SCHRITTE} start="hr" />
              <p className="mx-auto mt-6 max-w-2xl text-sm leading-6 text-neutral-600">
                In den Monatstarifen kann ein Firmenkonto dazukommen, mit dem Sie Fälle selbst verwalten. Es hat
                weitergehende Einsicht, auch in Inhalte. Soll niemand im Unternehmen mitlesen, arbeiten wir ohne
                Firmenkonto.
              </p>
            </div>
          </section>
        }
        beforeCta={
          <section key="erstgespraech" id="erstgespraech" className="section section-muted scroll-mt-20 border-t border-neutral-200">
            <div className="container max-w-2xl">
              <div className="text-center">
                <p className="eyebrow mb-4 justify-center">Erstgespräch</p>
                <h2 className="heading-2">{ERSTGESPRAECH_MINUTEN} Minuten, kostenlos</h2>
                <p className="mt-5 text-lg leading-8 text-neutral-600">
                  Schlagen Sie einen Termin vor. Bitte nennen Sie noch keine Namen von Beteiligten, das Thema reicht.
                </p>
              </div>
              <ErstgespraechFormular />
            </div>
          </section>
        }
        relatedCases={[
          { label: "Konflikt am Arbeitsplatz", href: "/konflikte/arbeitsplatz" },
          { label: "Geschäftspartner und Gesellschafter", href: "/konflikte/odr" },
          { label: "Fallbeispiel: Gesellschafter-Patt", href: "/cases/gesellschafter-streit" },
          { label: "Ratgeber: Wirtschaftsmediation", href: "/ratgeber/wirtschaftsmediation" },
        ]}
      />
    </>
  );
}
