"use client";

import { REGISTRIEREN_URL } from "@/lib/nutzerbereich";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { type StaticImageData } from "next/image";
import { motion, useTransform } from "framer-motion";
import {
  ScrollPinFrame,
  usePinActive,
  useScrollPin,
} from "@/app/components/ui/ScrollPinSection";
import { HeroBackdrop } from "@/app/components/ui/HeroBackdrop";
import { HeroTagline } from "@/app/components/ui/HeroTagline";
import { LocaleLink } from "@/app/components/ui/LocaleLink";
import { TiltLastWord } from "@/app/components/ui/TiltWord";

export function HeroScrollPin({ heroPhoto }: { heroPhoto: StaticImageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const scrollYProgress = useScrollPin(ref);
  const t = useTranslations("home.hero");
  // Die vier Konfliktarten samt Zielseiten kommen aus home.kampagnen, damit
  // Bezeichnungen und Links nur an einer Stelle stehen.
  const konflikte = useTranslations("home.kampagnen").raw("cards") as {
    tag: string;
    href: string;
  }[];
  const badges = [
    { label: t("badgeVertraulich") },
    { label: t("badgeBezahlbar") },
    { label: t("badgeLoesungsorientiert") },
  ];

  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.4], [0, -20]);
  const ctaOpacity = useTransform(scrollYProgress, [0.1, 0.5], [1, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  // Auf dem Handy pinnt der Hero nicht (siehe ScrollPinFrame) — dort darf
  // nichts wegfaden, sonst verschwindet der Text beim Lesen.
  const pinned = usePinActive();

  return (
    <ScrollPinFrame
      ref={ref}
      id="top"
      heightVh={150}
      className="scroll-mt-20 bg-neutral-950"
    >
      {/* Hintergrund (Foto + Gradients + Wirbel) kommt zentral aus HeroBackdrop */}
      <HeroBackdrop
        image={heroPhoto}
        imageAlt={t("imageAlt")}
        scale={imageScale}
      />

      {/* Zusätzliche Abdunklung nur hier: der Text liegt auf der Startseite
          über einem Gesicht (Desktop) bzw. über hellem Fenster (Handy). */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-neutral-950/45 lg:bg-transparent lg:bg-gradient-to-r lg:from-neutral-950/75 lg:via-neutral-950/45 lg:via-40% lg:to-transparent lg:to-65%" />

      {/* Laufschrift wie auf allen Unterseiten (ImagePinHero rendert sie dort
          zentral). Hier haendisch, weil dieser Hero eigene Scroll-Transforms
          hat: sie fadet mit dem uebrigen Text weg statt stehen zu bleiben.
          Im Fluss ueber dem Content, nicht absolut — sonst laeuft sie auf
          niedrigen Screens durch die H1. */}
      {/* Auf niedrigen Laptop-Bildschirmen (gepinnt, unter 820px Hoehe) war
          die Laufschrift vom 01.11. bis 03.11.2026 ganz ausgeblendet - damit
          fehlte sie auf den meisten Laptops (Julian: "war gut"). Jetzt bleibt
          sie und rueckt nur naeher an den Header; Platz fuer die Buttons
          schafft weiter das Ausblenden der Badge-Zeile (pinknapp). */}
      <motion.div
        style={{ opacity: textOpacity }}
        className="pointer-events-none relative z-20 hidden shrink-0 sm:block"
      >
        <div className="pt-10 pineng:pt-4">
          <HeroTagline text={t("tagline")} />
        </div>
      </motion.div>

      {/* Content */}
      {/* sm:pb-24: Die Kennzahlen-Karte unter dem Hero ragt mit -mt-14/-mt-16
          hinein (app/[locale]/page.tsx). Ohne diesen Abstand lag sie ueber den
          Buttons. items-center-safe: Reicht die Hoehe doch nicht, wird unten
          abgeschnitten statt oben unter dem Header. */}
      <div className="relative z-20 flex flex-1 items-center-safe pt-10 pb-12 sm:pt-8 sm:pb-24">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text-Spalte (links) */}
          <div className="max-w-2xl lg:col-span-8">
            <motion.div style={pinned ? { opacity: textOpacity, y: textY } : undefined}>
              {/* Puristischer Micro-Badge - Akzentfarbe leicht verstärkt für Lesbarkeit */}
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-accent-300">
                <span className="text-neutral-400">//</span> {t("badge")}
              </div>

              {/* Klare Typografie */}
              <h1 className="mt-4 text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl pineng:mt-3 pineng:text-5xl">
                {t("titleLine1")}{" "}
                <TiltLastWord className="bg-gradient-to-r from-accent-200 via-accent-300 to-accent-400 bg-clip-text text-transparent">
                  {t("titleLine2")}
                </TiltLastWord>
              </h1>

              {/* Keyword-Subline: trägt "Online-Mediation" für SEO direkt unter der H1 */}
              <p className="mt-4 text-lg font-semibold leading-snug text-neutral-100 sm:text-2xl max-w-xl pineng:mt-3 pineng:text-xl">
                {t("subline")}
              </p>

              {/* Kontrast erhöht: text-neutral-400 -> text-neutral-200 */}
              <p className="mt-5 text-base leading-8 text-neutral-200 sm:text-lg max-w-xl pineng:mt-3 pineng:text-base pineng:leading-7">
                {t("intro")}
              </p>

              {/* Direkter Einstieg über das eigene Thema */}
              <nav aria-label={t("konfliktLabel")} className="mt-6 pineng:mt-4">
                <p className="text-sm font-semibold text-neutral-100">{t("konfliktLabel")}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {konflikte.map(({ tag, href }) => (
                    <li key={href}>
                      <LocaleLink
                        href={href}
                        className="group/thema inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/25 bg-neutral-950/40 px-4 text-sm font-semibold text-white transition hover:border-accent-300 hover:bg-accent-300 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-300"
                      >
                        {tag}
                        <span
                          aria-hidden="true"
                          className="transition-transform group-hover/thema:translate-x-0.5"
                        >
                          →
                        </span>
                      </LocaleLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </motion.div>

            <motion.div style={pinned ? { opacity: ctaOpacity } : undefined}>
              {/* Buttons mit geschärften Kontrasten */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 pineng:mt-5">
                <a
                  href={REGISTRIEREN_URL}
                  className="inline-flex items-center justify-center rounded-full bg-accent-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-800 active:scale-[0.98] sm:px-8 sm:py-3.5"
                >
                  {t("ctaPrimary")}
                </a>
                {/* Sekundärer Button: Sichtbarkeit durch stärkere Border und Opacity erhöht */}
                <a
                  href="/methode"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20 hover:border-white/30 active:scale-[0.98] sm:px-8 sm:py-3.5"
                >
                  {t("ctaSecondary")}
                </a>
              </div>
              {/* Dritter Einstieg: Starterpaket (Sektion direkt unter dem Hero). */}
              <a
                href="#starterpaket"
                className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-300 transition hover:text-accent-200"
              >
                {t("ctaStarter")}
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>

              {/* Footer-Labels: Trennlinie und Text deutlich sichtbarer gemacht */}
              {/* Unter 900px Hoehe (gepinnt) ausgeblendet, siehe Laufschrift und globals.css. */}
              <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-wider text-neutral-400 border-t border-white/10 pt-6 pinknapp:hidden">
                {badges.map(({ label }) => (
                  <span
                    key={label}
                    className="hover:text-neutral-200 transition-colors"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll-Cue unten (Palantir-Stil: „Scroll to Explore") */}
      <motion.div
        style={{ opacity: ctaOpacity }}
        className="pointer-events-none absolute inset-x-0 bottom-6 z-20 hidden items-center sm:bottom-[4.5rem] sm:flex lg:bottom-20 justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400"
      >
        <span>{t("scrollCue")}</span>
        <svg
          className="h-3.5 w-3.5 animate-bounce"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7-7-7M12 3v18" />
        </svg>
      </motion.div>
    </ScrollPinFrame>
  );
}
