"use client";

import { MobileCtaLeiste } from "@/app/components/ui/MobileCtaLeiste";
import { REGISTRIEREN_URL } from "@/lib/nutzerbereich";
import { ArrowLink } from "@/app/components/ui/ArrowLink";
import { Button } from "@/app/components/ui/Button";
import { Card } from "@/app/components/ui/Card";
import { ReactNode } from "react";
import { useTranslations } from "next-intl";
import Image, { type StaticImageData } from "next/image";
import NextLink from "next/link";
import { SatzLicht, Schrittlinie } from "@/app/components/ui/ScrollEffekte";
import { ImagePinHero } from "@/app/components/ui/ImagePinHero";
import {
  DidYouKnowSection,
  type DidYouKnowFact,
} from "@/app/components/ui/DidYouKnowSection";
import { Breadcrumbs, type BreadcrumbItem } from "@/app/components/ui/Breadcrumbs";
import { LogbuchHinweis } from "@/app/components/ui/LogbuchHinweis";
import { KostenrechnerHinweis } from "@/app/components/ui/KostenrechnerHinweis";
import { MediatorVermittlungHinweis } from "@/app/components/ui/MediatorVermittlungHinweis";
import { TechnikRaster } from "@/app/components/ui/TechnikRaster";
import { EinordnungHinweis } from "@/app/components/ui/EinordnungHinweis";
import type { Konfliktart } from "@/lib/kostenrecht";

type PageImage = {
  src: StaticImageData;
  alt: string;
};

type TextLink = { label: string; href: string };

type Feature = {
  title: string;
  text: string;
  /** Optionaler Textlink direkt unter dem Absatz. */
  link?: TextLink;
};

type Step = {
  title: string;
  text: string;
  /** Optionaler Textlink direkt unter dem Absatz. */
  link?: TextLink;
};

type Faq = {
  question: string;
  answer: string;
  /** Optionaler Textlink direkt unter dem Absatz. */
  link?: TextLink;
};

type DeepDive = {
  eyebrow?: string;
  /** Sichtbare H2 – hier gehört die exakte Ziel-Suchphrase hinein. */
  title: string;
  intro?: string;
  /** Unterabschnitte als H3-Karten. */
  items: Feature[];
  /** Optionale Signal-Liste ("typische Anlässe"). */
  bulletsTitle?: string;
  bullets?: string[];
  /** Abschließender Absatz mit interner Verlinkung. */
  note?: string;
  links?: BreadcrumbItem[];
};

type ComparisonPlan = {
  title: string;
  status: string;
  features: string[];
  featured?: boolean;
};

type MarketingPageTemplateProps = {
  eyebrow?: string;
  title: string;
  titleHighlight?: string;
  intro: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  heroAside?: ReactNode;
  heroImage?: PageImage;
  featuresTitle: string;
  featuresIntro?: string;
  features: Feature[];
  /**
   * Optionaler Vertiefungs-Abschnitt direkt unter den Leistungen.
   *
   * Zweck ist SEO: Er gibt einer Seite einen eigenen H2/H3-Block zu genau
   * einem Suchbegriff (z. B. "Mediation bei Geschäftspartnern"), ohne dass
   * dafür eine neue URL nötig wäre, die der bestehenden Seite Ranking-Kraft
   * abziehen würde. Weglassen = Abschnitt entfällt komplett.
   */
  deepDive?: DeepDive;
  processTitle?: string;
  /** Leer lassen, um die Ablauf-Sektion auszublenden (z. B. /about). */
  process?: Step[];
  comparisonTitle?: string;
  comparisonIntro?: string;
  comparisonPlans?: ComparisonPlan[];
  trustTitle?: string;
  trustPoints?: Feature[];
  trustImage?: PageImage;
  faqTitle?: string;
  faqs?: Faq[];
  /** Optional "Wussten Sie schon?" fact carousel, rendered just before the
   * final CTA. Omit to skip the section entirely (e.g. /konflikte/* pages
   * that don't need the extra institutional-trust beat). */
  didYouKnowFacts?: DidYouKnowFact[];
  /** Optional breadcrumb trail (excluding "Start", which is prepended
   * automatically). Adds a visible path back to parent pages plus matching
   * BreadcrumbList JSON-LD, so the page isn't only reachable via the nav. */
  breadcrumbs?: BreadcrumbItem[];
  /** Optional links to related case studies, rendered above the final CTA
   * so crawlers and users always have a next click instead of a dead end. */
  relatedCases?: BreadcrumbItem[];
  /**
   * Konfliktart für den Prozesskostenrechner-Teaser vor dem Schluss-CTA.
   * Weglassen = kein Teaser (z. B. auf Seiten ohne eigene Konfliktart).
   *
   * Der Rechner lag vorher praktisch abseits: verlinkt nur aus fünf
   * Ratgeber-Artikeln und /preise, aber nicht aus den Landingpages, die
   * die meiste Kraft haben und auf denen der Preis-Einwand entsteht.
   */
  kostenrechnerArt?: Konfliktart;
  /** Seiteneigener Abschnitt direkt unter dem Hero, vor den Leistungen –
   * z. B. das Verzeichnis der Mediator:innen auf /mediator-finden. */
  afterHero?: ReactNode;
  /** Seiteneigener Abschnitt vor den Teasern und dem Schluss-CTA. */
  beforeCta?: ReactNode;
  finalCtaTitle: string;
  finalCtaText: string;
  finalCta: {
    label: string;
    href: string;
  };
  /** Primärer Button im Schluss-CTA. Standard ist „Mediation starten"
   * (Online-Verfahren). Seiten mit einem anderen Hauptweg wie /mediator-finden
   * setzen hier ihren eigenen. */
  finalPrimaryCta?: {
    label: string;
    href: string;
  };
  /** Logbuch-Teaser vor dem Schluss-CTA. Standard an; aus auf Seiten, die
   * nicht die Streitpartei ansprechen oder einen anderen Einstieg verkaufen. */
  showLogbuchHinweis?: boolean;
  /** Feste CTA-Leiste unten auf dem Handy (ui/MobileCtaLeiste) mit
   * denselben zwei Buttons wie im Schluss-CTA. Standard aus; an auf den
   * Konflikt-Seiten. */
  mobileCta?: boolean;
  /** Hinweis auf die Vermittlung einer persönlichen Mediatorin
   * (/mediator-finden). Nur auf den Konflikt-Seiten; Standard aus. */
  mediatorHinweis?: boolean;
  /** Einordnung „Was medipact nicht ist" + Kosten + Weg für Eingeladene
   * (EinordnungHinweis), vor den FAQ. Nur auf den Konflikt-Seiten (nicht ODR),
   * nur deutsch (/eingeladen gibt es nur auf Deutsch);
   * Standard aus. */
  einordnung?: boolean;
  /** Satz mit dem Einstiegspreis für „Was es kostet“ in der Einordnung. */
  einordnungPreis?: string;
  /**
   * Standard true: die Highlight-Zeile gehört zur H1 (viele Seiten teilen
   * einen Satz auf title + titleHighlight, /konflikte/odr hat die Zielphrase
   * im Highlight). false, wenn die H1 nur das Keyword tragen soll und das
   * Highlight ein Claim ist (/scheidungsmediation) – optisch unverändert.
   */
  titleHighlightInH1?: boolean;
  /** "technisch": Leistungen, Vertiefung, Vertrauen und FAQ als Raster mit
   * Haarlinien und Nummern (ui/TechnikRaster) statt als Karten. Nur auf
   * /about; Standard bleibt überall sonst unverändert. */
  optik?: "karten" | "technisch";
};

function SectionLead({
  eyebrow,
  title,
  text,
  center = false,
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  /** "dark" in section-strong. Überschrift und Eyebrow färbt dort
   * globals.css (.section-strong …), hier nur der Fließtext. */
  tone?: "light" | "dark";
}) {
  return (
    <div className={center ? "mb-14 text-center" : "mb-14 max-w-3xl"}>
      {eyebrow && (
        <div className={`eyebrow mb-4 ${center ? "justify-center" : ""}`}>{eyebrow}</div>
      )}
      <h2 className="heading-2">{title}</h2>
      {text && (
        <p
          className={`mt-5 text-lg leading-8 ${
            tone === "dark" ? "mx-auto max-w-3xl text-neutral-300" : "text-neutral-600"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}

export function MarketingPageTemplate({
  eyebrow = "medipact",
  title,
  titleHighlight,
  intro,
  primaryCta,
  secondaryCta,
  heroAside,
  heroImage,
  featuresTitle,
  featuresIntro,
  features,
  deepDive,
  processTitle,
  process = [],
  comparisonTitle,
  comparisonIntro,
  comparisonPlans = [],
  trustTitle,
  trustPoints = [],
  trustImage,
  faqTitle,
  faqs = [],
  didYouKnowFacts,
  breadcrumbs,
  relatedCases,
  kostenrechnerArt,
  afterHero,
  beforeCta,
  finalCtaTitle,
  finalCtaText,
  finalCta,
  finalPrimaryCta,
  showLogbuchHinweis = true,
  mobileCta = false,
  mediatorHinweis = false,
  einordnung = false,
  einordnungPreis,
  titleHighlightInH1 = true,
  optik = "karten",
}: MarketingPageTemplateProps) {
  const t = useTranslations("marketingTemplate");
  const technisch = optik === "technisch";
  const primaryFinalCta = finalPrimaryCta ?? { label: t("start"), href: REGISTRIEREN_URL };

  return (
    <>
      <main className="app-shell pt-0">
        {heroImage ? (
          <ImagePinHero image={heroImage.src} imageAlt={heroImage.alt}>
            <div className="container">
              <div className="max-w-2xl">
                {breadcrumbs && <Breadcrumbs items={breadcrumbs} variant="dark" />}
                <div className="eyebrow text-accent-300">{eyebrow}</div>

                {titleHighlightInH1 ? (
                  <h1 className="mt-8 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl pinknapp:mt-4 pinknapp:text-4xl">
                    {title}
                    {titleHighlight && (
                      <span className="mt-2 block bg-gradient-to-r from-accent-300 via-accent-200 to-white bg-clip-text text-transparent pb-2 leading-[1.15]">
                        {titleHighlight}
                      </span>
                    )}
                  </h1>
                ) : (
                  <div className="mt-8 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl pinknapp:mt-4">
                    <h1>{title}</h1>
                    {titleHighlight && (
                      <p className="mt-3 block bg-gradient-to-r from-accent-300 via-accent-200 to-white bg-clip-text pb-2 text-2xl leading-[1.2] text-transparent sm:text-3xl">
                        {titleHighlight}
                      </p>
                    )}
                  </div>
                )}

                <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-200 pinknapp:mt-4 pinknapp:text-base pinknapp:leading-7">
                  {intro}
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row pinknapp:mt-6">
                  <Button href={primaryCta.href} size="lg">
                    {primaryCta.label}
                  </Button>

                  {secondaryCta && (
                    <Button
                      href={secondaryCta.href}
                      variant="secondary"
                      size="lg"
                    >
                      {secondaryCta.label}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </ImagePinHero>
        ) : (
          <section className="relative overflow-hidden section section-base">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute left-[-8rem] top-[-6rem] h-72 w-72 rounded-full bg-accent-100 blur-3xl opacity-60" />
              <div className="absolute right-[-6rem] top-20 h-80 w-80 rounded-full bg-cyan-100 blur-3xl opacity-50" />
            </div>

            <div className="container relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="max-w-3xl">
                {breadcrumbs && <Breadcrumbs items={breadcrumbs} variant="light" />}
                <div className="eyebrow">{eyebrow}</div>

                <h1 className="heading-1 mt-8">
                  {title}
                  {titleHighlight && (
                    <span className="mt-2 block bg-gradient-to-r from-neutral-800 via-accent-700 to-accent-600 bg-clip-text text-transparent pb-2 leading-[1.15]">
                      {titleHighlight}
                    </span>
                  )}
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-700">
                  {intro}
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Button href={primaryCta.href} size="lg">
                    {primaryCta.label}
                  </Button>

                  {secondaryCta && (
                    <Button
                      href={secondaryCta.href}
                      variant="secondary"
                      size="lg"
                    >
                      {secondaryCta.label}
                    </Button>
                  )}
                </div>
              </div>

              <div>
                {heroAside ?? (
                  <Card>
                    <h3 className="heading-3">Produktvorschau</h3>
                    <p className="mt-4 leading-7 text-neutral-700">
                      Hier kann ein Video, ein Mockup oder eine Produktvorschau
                      stehen.
                    </p>
                  </Card>
                )}
              </div>
            </div>
          </section>
        )}

        {afterHero}

        <section className="section section-muted pt-10 lg:pt-14">
          <div className="container">
            <SectionLead
              eyebrow={t("features")}
              title={featuresTitle}
              text={featuresIntro}
            />

            {technisch ? (
              <TechnikRaster items={features} spalten={2} kennung="E" />
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {features.map((feature) => (
                  <Card key={feature.title}>
                    <h3 className="heading-3">{feature.title}</h3>
                    <p className="mt-4 leading-7 text-neutral-700">
                      {feature.text}
                    </p>
                    {feature.link && (
                      <ArrowLink href={feature.link.href} className="mt-4">
                        {feature.link.label}
                      </ArrowLink>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        {deepDive && (
          <section className="section section-base">
            <div className="container">
              <SectionLead
                eyebrow={deepDive.eyebrow ?? t("deepDive")}
                title={deepDive.title}
                text={deepDive.intro}
              />

              {technisch ? (
                <TechnikRaster items={deepDive.items} kennung="S" />
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {deepDive.items.map((item) => (
                    <Card key={item.title}>
                      <h3 className="heading-3">{item.title}</h3>
                      <p className="mt-4 leading-7 text-neutral-700">{item.text}</p>
                    </Card>
                  ))}
                </div>
              )}

              {deepDive.bullets && deepDive.bullets.length > 0 && (
                <div
                  className={`mt-12 grid gap-8 border border-neutral-200 bg-white p-8 lg:grid-cols-[0.9fr_1.1fr] ${
                    technisch ? "rounded-xl" : "rounded-[2rem] shadow-sm"
                  }`}
                >
                  <h3 className="heading-3 text-neutral-900">
                    {deepDive.bulletsTitle ?? t("bullets")}
                  </h3>

                  <ul className="space-y-4 text-neutral-700">
                    {deepDive.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 leading-7">
                        <span className="mt-1 text-accent-700">✓</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {deepDive.note && (
                <div className="mt-8 rounded-2xl bg-neutral-900 p-6 text-white">
                  <p className="leading-7 text-neutral-300">{deepDive.note}</p>

                  {deepDive.links && deepDive.links.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-4">
                      {deepDive.links.map((link) => (
                        <NextLink
                          key={link.href}
                          href={link.href ?? "#"}
                          className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition hover:border-accent-300 hover:text-accent-300"
                        >
                          {link.label} →
                        </NextLink>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {process.length > 0 && (
        <section className="section section-base">
          <div className="container max-w-5xl">
            <SectionLead eyebrow={t("processEyebrow")} title={processTitle ?? t("process")} center />

            <Schrittlinie className="space-y-5" linieClassName="left-[1.4375rem]">
              {process.map((step, index) => (
                <li key={step.title} className="relative flex items-start gap-4 sm:gap-6">
                  <span
                    aria-hidden="true"
                    data-punkt=""
                    className="flex h-12 w-12 flex-none items-center justify-center rounded-full border-2 border-accent-700 bg-accent-700 font-bold text-white transition duration-300 data-[an=false]:scale-90 data-[an=false]:border-accent-200 data-[an=false]:bg-white data-[an=false]:text-accent-700"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Card className="min-w-0 flex-1">
                    <h3 className="heading-3">{step.title}</h3>
                    <p className="mt-3 leading-7 text-neutral-700">{step.text}</p>
                    {step.link && (
                      <ArrowLink href={step.link.href} className="mt-3">
                        {step.link.label}
                      </ArrowLink>
                    )}
                  </Card>
                </li>
              ))}
            </Schrittlinie>
          </div>
        </section>
        )}

        {comparisonPlans.length > 0 && (
          <section className="section section-strong">
            <div className="container">
              <SectionLead
                eyebrow={t("comparisonEyebrow")}
                title={comparisonTitle ?? t("comparison")}
                text={comparisonIntro}
                center
                tone="dark"
              />

              <div className="grid gap-6 md:grid-cols-3">
                {comparisonPlans.map((plan) => (
                  <div
                    key={plan.title}
                    className={`rounded-[2rem] border p-8 ${
                      plan.featured
                        ? "bg-neutral-800/70 border-accent-600/40 shadow-2xl shadow-accent-950/50"
                        : "bg-neutral-800/50 border-neutral-700"
                    }`}
                  >
                    {plan.featured && (
                      <div className="mb-4 inline-block rounded-full bg-accent-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent-300">
                        {t("recommended")}
                      </div>
                    )}
                    <h3 className="text-xl font-bold text-white">{plan.title}</h3>
                    <div
                      className={`mt-1 text-sm font-medium ${
                        plan.featured ? "text-accent-300" : "text-neutral-500"
                      }`}
                    >
                      {plan.status}
                    </div>

                    <div className="my-6 h-px bg-white/10" />

                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-neutral-300"
                        >
                          <span
                            className={`mt-0.5 h-4 w-4 shrink-0 rounded-full flex items-center justify-center text-[10px] font-bold ${
                              plan.featured ? "bg-accent-500 text-white" : "bg-neutral-700 text-neutral-400"
                            }`}
                          >
                            ✓
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {trustPoints.length > 0 && (
          <section className="section section-accent">
            <div className="container">
              <SectionLead
                eyebrow={t("trustEyebrow")}
                title={trustTitle ?? t("trust")}
                center={!trustImage}
              />

              {trustImage ? (
                <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
                  <div
                    className="relative mx-auto w-full max-w-xl overflow-hidden rounded-[2rem] border border-neutral-200 shadow-xl shadow-neutral-900/5"
                    style={{ aspectRatio: "4/3" }}
                  >
                    <Image
                      src={trustImage.src}
                      alt={trustImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 576px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>

                  <div className="grid gap-6">
                    {trustPoints.map((point) => (
                      <Card key={point.title}>
                        <h3 className="heading-3">{point.title}</h3>
                        <p className="mt-4 leading-7 text-neutral-700">
                          {point.text}
                        </p>
                      </Card>
                    ))}
                  </div>
                </div>
              ) : technisch ? (
                <TechnikRaster items={trustPoints} kennung="P" />
              ) : (
                <div className="grid gap-6 md:grid-cols-3">
                  {trustPoints.map((point) => (
                    <Card key={point.title}>
                      <h3 className="heading-3">{point.title}</h3>
                      <p className="mt-4 leading-7 text-neutral-700">
                        {point.text}
                      </p>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {einordnung && <EinordnungHinweis preis={einordnungPreis} />}

        {faqs.length > 0 && (
          <section className="section section-base">
            <div className="container max-w-4xl">
              <SectionLead title={faqTitle ?? t("faq")} center />

              {technisch ? (
                <div className="divide-y divide-neutral-200 border-y border-neutral-200">
                  {faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="grid gap-3 py-7 md:grid-cols-[0.8fr_1.2fr] md:gap-10"
                    >
                      <h3 className="heading-3">{faq.question}</h3>
                      <p className="leading-7 text-neutral-700">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {faqs.map((faq) => (
                    <Card key={faq.question}>
                      <h3 className="heading-3">{faq.question}</h3>
                      <p className="mt-4 leading-7 text-neutral-700">
                        {faq.answer}
                      </p>
                      {faq.link && (
                        <ArrowLink href={faq.link.href} className="mt-4">
                          {faq.link.label}
                        </ArrowLink>
                      )}
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {didYouKnowFacts && <DidYouKnowSection facts={didYouKnowFacts} />}

        {relatedCases && relatedCases.length > 0 && (
          <section className="section section-base border-t border-neutral-100">
            <div className="container max-w-4xl">
              {/* Bewusst neutral: In relatedCases stehen längst nicht nur
                  Fallbeispiele, sondern auch Ratgeber-Artikel und die
                  Preisseite. "Passende Fallbeispiele" war dafür schon vorher
                  zu eng. */}
              <SectionLead eyebrow={t("relatedEyebrow")} title={t("related")} center />
              <div className="flex flex-wrap justify-center gap-4">
                {relatedCases.map((item) => (
                  <NextLink
                    key={item.href}
                    href={item.href ?? "#"}
                    className="rounded-full border border-neutral-200 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:border-accent-300 hover:text-accent-700"
                  >
                    {item.label} →
                  </NextLink>
                ))}
              </div>
            </div>
          </section>
        )}

        {beforeCta}

        {/* Erst die Kostenfrage beantworten, dann der sanfte Einstieg:
            Wer die Gerichtszahl gesehen hat, liest das Logbuch-Angebot
            anders — und beide stehen vor dem harten CTA. */}
        {kostenrechnerArt && <KostenrechnerHinweis art={kostenrechnerArt} />}

        {/* Kostenloses Konflikt-Logbuch: sanfter Einstieg vor dem harten CTA */}
        {showLogbuchHinweis && <LogbuchHinweis />}

        {/* Nach Logbuch, vor dem Schluss-CTA: der Ausgang für alle, die
            statt des Online-Verfahrens ein persönliches Gegenüber wollen. */}
        {mediatorHinweis && <MediatorVermittlungHinweis />}

        <section
          id="cta"
          className={`section section-strong ${didYouKnowFacts ? "border-t border-white/5" : ""}`}
        >
          <div className="container max-w-4xl text-center">
            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              <SatzLicht text={finalCtaTitle} />
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-neutral-300">
              {finalCtaText}
            </p>

            {/* „Mediation starten" ist bewusst der PRIMÄRE Weg und steht
                links. Vorher endeten alle fünf Konflikt-Landingpages
                ausschließlich auf /kontakt — wer sofort loslegen wollte,
                musste erst ein Kontaktformular ausfüllen und auf Antwort
                warten. Der bisherige CTA bleibt als zweite Option für alle,
                die vorher noch eine Frage haben. */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href={primaryFinalCta.href} size="lg">
                {primaryFinalCta.label}
              </Button>

              <NextLink
                href={finalCta.href}
                className="rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition hover:border-accent-300 hover:text-accent-300"
              >
                {finalCta.label}
              </NextLink>
            </div>
          </div>
        </section>
      </main>
      {mobileCta && <MobileCtaLeiste primaer={primaryFinalCta} sekundaer={finalCta} />}
    </>
  );
}
