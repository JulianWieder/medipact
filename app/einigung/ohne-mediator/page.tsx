import type { Metadata } from "next";
import { MarketingPageTemplate } from "@/app/components/templates/MarketingPageTemplate";
import { einigungOhneMediatorPageContent } from "@/app/content/einigungOhneMediatorPage";
import { JsonLd } from "@/app/components/JsonLd";
import gespraechPhoto from "@/fotos/medi_gespraech.jpg";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  // 14.11.2026: Title + Description aus dem SEO-Audit (GSC 14.08.–11.11.2026) wortgleich uebernommen.
  title: "Einigung ohne Mediator: selbst strukturiert verhandeln",
  description:
    "Kein Mediator, kein Gericht: ein geführter Ablauf, mit dem zwei Parteien allein zu einer belastbaren Vereinbarung kommen.",
  path: "/einigung/ohne-mediator",
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: einigungOhneMediatorPageContent.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function OhneMediatorPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <MarketingPageTemplate
        {...einigungOhneMediatorPageContent}
        heroImage={{
          src: gespraechPhoto,
          alt: "Gespräch zwischen zwei Konfliktparteien",
        }}
        breadcrumbs={[
          { label: "Einigungsprozess", href: "/einigung" },
          { label: "Ohne Mediator" },
        ]}
        relatedCases={[
          { label: "Nachbarschaft: Lärm", href: "/konflikte/nachbarschaft" },
          { label: "Trennung mit Kindern", href: "/scheidungsmediation" },
          { label: "Streit ums Testament", href: "/cases/streit-ums-testament" },
        ]}
      />
    </>
  );
}
