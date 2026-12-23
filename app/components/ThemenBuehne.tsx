"use client";

// Themenbühne der Startseite (23.12.2026), Gegenstück zur Startbühne von
// mandexis.de: Zettel fliegen herein und ordnen sich beim Scrollen. Hier
// kommen sie von BEIDEN Seiten und verbinden sich zu gemeinsamen Themen.
//
// Texte, Ziele und `anlass` stehen in messages/*.json unter home.kampagnen
// (dieselbe Quelle wie die Themen-Chips im Hero). Bei den vier Konfliktarten
// bleiben. „Wirtschaft" verlinkt direkt auf /konflikte/odr und trägt deshalb
// ein eigenes `anlass`; sonst kommt es aus dem letzten Teil des href.
//
// Die Sätze sind selbst geschrieben, keine Kundenzitate: ohne Namen und ohne
// Anführungszeichen lassen. Unter „geordnet" stehen nur Themen, keine
// Lösungen oder Rechtsauskünfte (RDG).

import { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useInView, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowLink } from "@/app/components/ui/ArrowLink";
import { ScrollPinFrame, usePinActive, useScrollPin } from "@/app/components/ui/ScrollPinSection";
import { REGISTRIEREN_URL } from "@/lib/nutzerbereich";
import stil from "./ThemenBuehne.module.css";

type Zeile = { thema: string; a: string; b: string; geordnet: string };
type Lage = {
  tag: string;
  satz: string;
  title: string;
  text: string;
  href: string;
  anlass?: string;
  cta: string;
  zeilen: Zeile[];
};

// Lose Lage je Zeile: x in cqw (Breite der Akte), y in rem, Drehung in Grad.
// Nach innen verschoben, damit nichts über den Rand läuft.
const LOSE = {
  a: [[14, -1.75, -6], [2, 1, 5], [18, 2.25, 7]],
  b: [[-3, 1.75, 5], [-16, 2.25, -7], [-2, -0.75, -4]],
} as const;

/** Setzt ein Teil auf den Stand e. Bewusst direkt am Element und nur
 *  transform/opacity: Als CSS-Variable an der Sektion musste der Browser je
 *  Bild die Stile aller vier Themen neu rechnen, das ruckelte (23.12.2026). */
function bewegen(el: HTMLElement, e: number) {
  const { teil, seite, zeile } = el.dataset;
  if (teil === "zettel") {
    const [x, y, d] = LOSE[seite as "a" | "b"][Number(zeile) % 3];
    const r = 1 - e;
    el.style.transform = `translate(${x * r}cqw, ${y * r}rem) rotate(${d * r}deg)`;
  } else if (teil === "arm") {
    el.style.transform = `scaleX(${Math.max(0, (e - 0.5) / 0.5)})`;
  } else {
    el.style.opacity = String(Math.max(0, (e - 0.45) / 0.55));
  }
}

export function ThemenBuehne() {
  const t = useTranslations("home.kampagnen");
  const lagen = t.raw("cards") as Lage[];
  const [aktiv, setAktiv] = useState(0);

  const akt = useRef<HTMLDivElement>(null);
  const akte = useRef<HTMLDivElement>(null);
  const gesehen = useInView(akte, { once: true, amount: 0.25 });

  // Scrollstand 0 (lose) → 1 (geordnet). Gepinnt zählt der Weg der Bühne,
  // sonst (Handy, niedrige Fenster) die Lage der Akte im Fenster. Die Feder
  // glättet die Sprünge des Mausrads.
  const pinned = usePinActive();
  const pinWeg = useScrollPin(akt);
  const { scrollYProgress: akteWeg } = useScroll({
    target: akte,
    offset: ["start 0.55", "start 0.1"],
  });
  const stand = useCallback(() => {
    const roh = pinned ? (pinWeg.get() - 0.05) / 0.35 : akteWeg.get();
    const p = Math.max(0, Math.min(1, roh));
    return p * p * (3 - 2 * p);
  }, [pinned, pinWeg, akteWeg]);
  const e = useSpring(0, { stiffness: 260, damping: 36, mass: 0.6 });
  const teile = useRef<HTMLElement[]>([]);

  const zeichnen = useCallback((wert: number) => {
    for (const el of teile.current) bewegen(el, wert);
  }, []);
  const folgen = () => {
    if (teile.current.length) e.set(stand());
  };
  useMotionValueEvent(pinWeg, "change", folgen);
  useMotionValueEvent(akteWeg, "change", folgen);
  useMotionValueEvent(e, "change", zeichnen);

  // Nur die Teile des gewählten Themas. Reduzierte Bewegung: keine Teile,
  // dann bleibt der geordnete Grundzustand aus dem Markup stehen.
  useEffect(() => {
    if (!akte.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    teile.current = [
      ...akte.current.querySelectorAll<HTMLElement>(
        ':scope > [data-teil], [data-aktiv="true"] [data-teil]',
      ),
    ];
    e.jump(stand());
    zeichnen(e.get());
  }, [aktiv, e, stand, zeichnen]);

  return (
    <ScrollPinFrame
      ref={akt}
      id="themen"
      heightVh={200}
      data-gesehen={gesehen}
      className={clsx(stil.akt, "bg-accent-800 text-white")}
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 content-center items-center gap-12 px-6 py-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-8 lg:py-6">
        <div>
          <h2 className="text-base font-semibold text-accent-100 sm:text-lg">{t("title")}</h2>
          <div role="group" aria-label={t("waehlen")} className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
            {lagen.map((l, n) => (
              <button
                key={l.tag}
                type="button"
                aria-pressed={n === aktiv}
                onClick={() => setAktiv(n)}
                className={clsx(
                  "min-h-11 border-b-2 text-base font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                  n === aktiv
                    ? "border-accent-300 text-white"
                    : "border-transparent text-accent-100 hover:border-white/50",
                )}
              >
                {l.tag}
              </button>
            ))}
          </div>

          <div className={clsx(stil.stapel, "mt-6")}>
            {lagen.map((l, n) => (
              <div key={l.tag} data-aktiv={n === aktiv} className={stil.lage}>
                <p
                  className={clsx(
                    stil.satz,
                    "font-display text-[clamp(2.5rem,11vw,4rem)] font-semibold leading-[1.02] tracking-tight lg:text-[clamp(3rem,min(5.2vw,10vh),5rem)]",
                  )}
                >
                  {l.satz}
                  <span className="text-accent-300">.</span>
                </p>
                <p className="mt-6 max-w-lg text-base leading-7 text-accent-50 sm:text-lg">{l.text}</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <a
                    href={`${REGISTRIEREN_URL}?anlass=${l.anlass ?? l.href.split("/").pop()}`}
                    className="inline-flex min-h-12 items-center rounded-full bg-white px-7 text-base font-semibold text-accent-900 transition hover:bg-accent-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-accent-800"
                  >
                    {t("startCta")}
                  </a>
                  <ArrowLink href={l.href} tone="light" className="text-base">
                    {l.cta}
                  </ArrowLink>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div ref={akte} className={stil.akte}>
          <div data-teil="ordnung" className={clsx("absolute inset-0 rounded-2xl bg-white shadow-2xl")} />
          <div className={stil.stapel}>
            {lagen.map((l, n) => (
              <div key={l.tag} data-aktiv={n === aktiv} className={clsx(stil.lage, "relative flex flex-col p-4 sm:p-6")}>
                <h3
                  data-teil="ordnung"
                  className={clsx(
                    "font-display text-xl font-semibold leading-snug tracking-tight text-neutral-900 sm:text-2xl",
                  )}
                >
                  {l.title}
                </h3>
                <div
                  aria-hidden="true"
                  data-teil="ordnung"
                  className={clsx("mt-2 flex justify-between text-xs font-semibold text-neutral-600")}
                >
                  <span>{t("seiteA")}</span>
                  <span>{t("seiteB")}</span>
                </div>
                {l.zeilen.map((z, zeile) => (
                  <section key={z.thema} className={clsx(stil.zeile, "mt-3")}>
                    <div className="grid grid-cols-[1fr_auto_1fr] gap-x-3">
                      <span aria-hidden="true" data-teil="arm" className={clsx(stil.arm, stil.armLinks)} />
                      <h4 data-teil="ordnung" className="text-base font-bold text-accent-700">{z.thema}</h4>
                      <span aria-hidden="true" data-teil="arm" className={clsx(stil.arm, stil.armRechts)} />
                    </div>
                    <div className="grid grid-cols-2 items-start gap-x-4 sm:gap-x-10">
                      <p data-teil="zettel" data-seite="a" data-zeile={zeile} className={clsx(stil.zettel, stil.a)}>
                        <span className="sr-only">{t("seiteA")}: </span>
                        {z.a}
                      </p>
                      <p data-teil="zettel" data-seite="b" data-zeile={zeile} className={clsx(stil.zettel, stil.b)}>
                        <span className="sr-only">{t("seiteB")}: </span>
                        {z.b}
                      </p>
                    </div>
                    <p data-teil="ordnung" className="mt-1.5 text-center text-sm text-neutral-700">{z.geordnet}</p>
                  </section>
                ))}
                <p data-teil="ordnung" className="mt-auto pt-3 text-xs text-neutral-600">{t("beispiel")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ScrollPinFrame>
  );
}
