import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ErsteHilfeBox } from "@/app/components/ErsteHilfeBox";
import LogbuchSection from "@/app/components/LogbuchSection";
import { VertiefungTemplate } from "@/app/components/templates/VertiefungTemplate";
import { ArrowLink } from "@/app/components/ui/ArrowLink";
import type { NumberedStep } from "@/app/components/ui/NumberedSteps";
import { StepExplorer } from "@/app/components/ui/StepExplorer";
import whiteboardPhoto from "@/fotos/whiteboard-erklaerung.jpg";
import { routing, type AppLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

// Seit 25.12.2026: Diese Abschnitte standen vorher auf der Startseite. Ihre
// Texte liegen weiter unter "home" in messages/*.json. Abgrenzung: hier der
// Ablauf bei medipact, /methode erklärt Mediation und die Wege im Vergleich.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "vertiefung.ablauf" });
  return pageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/ablauf",
    locale,
  });
}

export default async function AblaufPage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  const s = await getTranslations("vertiefung.ablauf");
  const t = await getTranslations("home");
  const processSteps = t.raw("processSteps") as NumberedStep[];

  return (
    <VertiefungTemplate
      bild={whiteboardPhoto}
      bildAlt={s("imageAlt")}
      breadcrumb={s("breadcrumb")}
      eyebrow={s("eyebrow")}
      titel={s("title")}
      intro={s("intro")}
      cta={s("cta")}
      zweiterLink={{ label: s("second"), href: "/preise" }}
      schlussTitel={t("ctaTitle")}
      schlussText={t("ctaText")}
    >
      <ErsteHilfeBox />

      <section
        id="process"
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
            {/* Zweiter Weg: das Starterpaket. Ausführlich auf /methode (nur
                Deutsch), andere Sprachen zum Teaser der Startseite. */}
            <ArrowLink href={locale === routing.defaultLocale ? "/methode#starterpaket" : `/${locale}#starterpaket`} tone="muted" className="text-base">
              {t("processLinkPersoenlich")}
            </ArrowLink>
          </div>
        </div>
      </section>

      <LogbuchSection />
    </VertiefungTemplate>
  );
}
