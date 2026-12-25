import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import ZweiWelten from "@/app/components/ZweiWelten";
import { VertiefungTemplate } from "@/app/components/templates/VertiefungTemplate";
import { ArrowLink } from "@/app/components/ui/ArrowLink";
import { DidYouKnowSection, type DidYouKnowFact } from "@/app/components/ui/DidYouKnowSection";
import { KostenrechnerHinweis } from "@/app/components/ui/KostenrechnerHinweis";
import { SatzLicht } from "@/app/components/ui/ScrollEffekte";
import gespraechPhoto from "@/fotos/medi_gespraech.jpg";
import type { AppLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

// Seit 25.12.2026: Mission, Zwei Welten und Fakten standen vorher auf der
// Startseite, ihre Texte liegen weiter unter "home" in messages/*.json.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "vertiefung.warum" });
  return pageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/warum-mediation",
    locale,
  });
}

export default async function WarumMediationPage() {
  const s = await getTranslations("vertiefung.warum");
  const t = await getTranslations("home");
  // Nur en hat eigene Fakten; Deutsch nutzt die Standard-Fakten der Komponente.
  const fakten = t.has("didYouKnowFacts")
    ? (t.raw("didYouKnowFacts") as DidYouKnowFact[])
    : undefined;

  return (
    <VertiefungTemplate
      bild={gespraechPhoto}
      bildAlt={s("imageAlt")}
      breadcrumb={s("breadcrumb")}
      eyebrow={s("eyebrow")}
      titel={s("title")}
      intro={s("intro")}
      cta={s("cta")}
      zweiterLink={{ label: s("second"), href: "/ablauf" }}
      schlussTitel={t("ctaTitle")}
      schlussText={t("ctaText")}
    >
      <section className="section section-accent border-y border-accent-100 text-center">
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

      <ZweiWelten />

      <DidYouKnowSection facts={fakten} />

      <KostenrechnerHinweis art="trennung" />
    </VertiefungTemplate>
  );
}
