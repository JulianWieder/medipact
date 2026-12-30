import type { Metadata } from "next";
import { CaseStudyTemplate } from "@/app/components/templates/CaseStudyTemplate";
import { caseStudies } from "@/app/content/caseStudies";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Streit um die Grundstücksgrenze beigelegt | medipact",
  description:
    "Ein neuer Zaun, zwei Meinungen zur Grenze: Wie zwei Familien den Streit ohne Vermessung, Anwalt und Gerichtskosten lösten – und weiter miteinander reden.",
  path: "/cases/nachbarschaft-zaun",
  type: "article",
});

export default function Page() {
  return (
    <CaseStudyTemplate
      {...caseStudies["nachbarschaft-zaun"]}
      breadcrumbs={[
        { label: "Fallbeispiele", href: "/cases" },
        { label: "Nachbarschaft", href: "/konflikte/nachbarschaft" },
        { label: "Familien Krüger & Hoffmann" },
      ]}
      relatedCases={[
        { label: "Nächtlicher Lärm", href: "/konflikte/nachbarschaft" },
        { label: "Ratgeber: Wie hoch darf die Hecke sein?", href: "/ratgeber/hecke-nachbar-hoehe" },
        { label: "Ratgeber: Streit um Kaminrauch", href: "/ratgeber/kamin-nachbar-rauch" },
        { label: "Konflikt-Logbuch (kostenlos)", href: "/konflikt-logbuch" },
      ]}
      faq={[
        {
          question: "Wer bestimmt, wo die Grundstücksgrenze wirklich verläuft?",
          answer:
            "Verbindlich nur das Liegenschaftskataster bzw. eine amtliche Vermessung. Die Mediation klärt den wichtigeren Teil: wie beide Seiten fair mit dem Ergebnis umgehen, ohne dass die Beziehung zerbricht.",
        },
        {
          question: "Muss ein Grenzstreit vor Gericht geklärt werden?",
          answer:
            "Nein – in vielen Bundesländern ist vor einer Nachbarschaftsklage sogar erst ein außergerichtlicher Schlichtungsversuch vorgeschrieben. Eine Mediationsvereinbarung ist schriftlich bindend und meist schneller.",
        },
        {
          question: "Was kostet ein Zaunstreit vor Gericht?",
          answer:
            "Vermessung, Anwälte und Verfahren summieren sich schnell auf mehrere tausend Euro. Die Mediation kostet bei medipact ab €49 pro Partei – und beide Familien grüßen sich noch.",
        },
      ]}
    />
  );
}
