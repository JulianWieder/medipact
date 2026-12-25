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

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import clsx from "clsx";
import { animate, useInView, useMotionValue, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowLink } from "@/app/components/ui/ArrowLink";
import { ScrollPinFrame, usePinActive, useScrollPin } from "@/app/components/ui/ScrollPinSection";
import { themaWaehlen } from "@/app/components/themaWahl";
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
  a: [[16, -1.5, -9], [3, 1.25, 7], [19, 2.25, 10]],
  b: [[-5, 2, 8], [-18, 2.5, -10], [-3, -0.5, -6]],
} as const;

/** Anteil 0 → 1 des Abschnitts von..bis am Stand e */
const teilweg = (e: number, von: number, bis: number) =>
  Math.max(0, Math.min(1, (e - von) / (bis - von)));

/** Läuft leicht über das Ziel hinaus und rastet dann ein */
const einrasten = (p: number) => 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2;

/** Setzt ein Teil auf den Stand e (0 lose, 1 geordnet). Erst kommt das Blatt,
 *  dann ein Thema nach dem anderen: Zettel rasten ein, das Thema springt auf,
 *  die Klammer verbindet beide Seiten, darunter steht, worum es geht.
 *  `hand` ist der Stand der Zeilen, die jemand selbst einsortiert hat, `zug`
 *  der Versatz eines gerade gezogenen Zettels in px.
 *  `anlauf` hält nur die Zeilen zurück (Themenwechsel), nicht das Blatt.
 *  Bewusst direkt am Element und nur transform/opacity: Als CSS-Variable an
 *  der Sektion musste der Browser je Bild die Stile aller vier Themen neu
 *  rechnen, das ruckelte (23.12.2026). */
type Zug = { el: HTMLElement; x: number; y: number };
function bewegen(el: HTMLElement, e: number, anlauf: number, hand: number[], zug: Zug | null) {
  const { teil, seite, zeile } = el.dataset;
  if (zeile === undefined) {
    el.style.opacity = String(Math.max(teilweg(e, 0, 0.22), Math.min(1, Math.max(...hand) * 4)));
    return;
  }
  const n = Number(zeile);
  const z = Math.max(hand[n] ?? 0, teilweg(Math.min(e, anlauf), 0.1 + n * 0.25, 0.5 + n * 0.25));
  if (teil === "zettel") {
    const [x, y, d] = LOSE[seite as "a" | "b"][n % 3];
    const r = 1 - einrasten(teilweg(z, 0, 0.7));
    const [zx, zy] = zug?.el === el ? [zug.x, zug.y] : [0, 0];
    el.style.transform = `translate(${zx}px, ${zy}px) translate(${x * r}cqw, ${y * r}rem) rotate(${d * r}deg)`;
  } else if (teil === "thema") {
    const p = teilweg(z, 0.45, 0.8);
    el.style.opacity = String(Math.min(1, p * 2));
    el.style.transform = `scale(${0.5 + 0.5 * einrasten(p)})`;
  } else if (teil === "arm") {
    el.style.transform = `scaleX(${teilweg(z, 0.65, 0.95)})`;
  } else {
    const p = teilweg(z, 0.75, 1);
    el.style.opacity = String(p);
    el.style.transform = `translateY(${(1 - p) * 0.5}rem)`;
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
    offset: ["start 0.6", "start 0.05"],
  });
  const stand = useCallback(() => {
    const roh = pinned ? (pinWeg.get() - 0.04) / 0.48 : akteWeg.get();
    return Math.max(0, Math.min(1, roh));
  }, [pinned, pinWeg, akteWeg]);
  const e = useSpring(0, { stiffness: 260, damping: 36, mass: 0.6 });
  const teile = useRef<HTMLElement[]>([]);

  // Themenwechsel: Zettel fliegen lose herein und sortieren sich dann von
  // selbst bis zum aktuellen Scrollstand. 1 = kein Anlauf, nur Scrollen.
  const anlauf = useMotionValue(1);

  // Zettel selbst greifen: Loslassen (oder Antippen) sortiert die ganze Zeile
  // ein. Reines Extra, alle Texte erreicht man auch nur mit Scrollen.
  const hand = useRef([0, 0, 0]);
  const zug = useRef<Zug | null>(null);
  const griff = useRef<{ x: number; y: number } | null>(null);
  const handLauf = useRef<{ stop: () => void } | null>(null);
  const waehlen = (n: number) => {
    setAktiv(n);
    themaWaehlen(lagen[n].href);
    handLauf.current?.stop();
    hand.current = [0, 0, 0];
    zug.current = null;
    anlauf.jump(0);
    animate(anlauf, 1, { delay: 0.6, duration: 1.6, ease: "linear" });
  };

  const zeichnen = useCallback(() => {
    for (const el of teile.current) bewegen(el, e.get(), anlauf.get(), hand.current, zug.current);
  }, [e, anlauf]);
  const folgen = () => {
    if (teile.current.length) e.set(stand());
  };
  const greifen = (ev: PointerEvent<HTMLElement>) => {
    const el = (ev.target as HTMLElement).closest<HTMLElement>('[data-teil="zettel"]');
    if (!el || ev.button !== 0 || !teile.current.includes(el)) return;
    if (zug.current) zug.current.el.style.zIndex = "";
    // Lief noch eine Zeile, ist sie jetzt sofort fertig.
    handLauf.current?.stop();
    hand.current = hand.current.map((h) => (h > 0 ? 1 : 0));
    el.setPointerCapture(ev.pointerId);
    el.style.zIndex = "5";
    griff.current = { x: ev.clientX, y: ev.clientY };
    zug.current = { el, x: 0, y: 0 };
    zeichnen();
  };
  const ziehen = (ev: PointerEvent<HTMLElement>) => {
    if (!griff.current || !zug.current) return;
    zug.current.x = ev.clientX - griff.current.x;
    zug.current.y = ev.clientY - griff.current.y;
    zeichnen();
  };
  // pointercancel heißt auf dem Handy: Es wurde doch gescrollt. Dann springt
  // der Zettel nur zurück.
  const loslassen = (ev: PointerEvent<HTMLElement>) => {
    const z = zug.current;
    if (!griff.current || !z) return;
    griff.current = null;
    const { x, y } = z;
    const zeile = Number(z.el.dataset.zeile);
    const sortieren = ev.type === "pointerup";
    handLauf.current = animate(0, 1, {
      duration: sortieren ? 0.9 : 0.3,
      ease: "linear",
      onUpdate: (v) => {
        const rest = (1 - Math.min(1, v * 1.6)) ** 3;
        z.x = x * rest;
        z.y = y * rest;
        if (sortieren) hand.current[zeile] = Math.max(hand.current[zeile], v);
        zeichnen();
      },
      onComplete: () => {
        z.el.style.zIndex = "";
        if (zug.current === z) zug.current = null;
      },
    });
  };
  useMotionValueEvent(pinWeg, "change", folgen);
  useMotionValueEvent(akteWeg, "change", folgen);
  useMotionValueEvent(e, "change", zeichnen);
  useMotionValueEvent(anlauf, "change", zeichnen);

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
    zeichnen();
  }, [aktiv, e, stand, zeichnen]);

  return (
    <ScrollPinFrame
      ref={akt}
      id="themen"
      heightVh={260}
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
                onClick={() => waehlen(n)}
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

        <div
          ref={akte}
          className={stil.akte}
          onPointerDown={greifen}
          onPointerMove={ziehen}
          onPointerUp={loslassen}
          onPointerCancel={loslassen}
        >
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
                    <div className="grid grid-cols-[1fr_auto_1fr]">
                      <span aria-hidden="true" data-teil="arm" data-zeile={zeile} className={clsx(stil.arm, stil.armLinks)} />
                      <h4
                        data-teil="thema"
                        data-zeile={zeile}
                        className="rounded-full bg-accent-700 px-3.5 py-0.5 text-base font-bold text-white"
                      >
                        {z.thema}
                      </h4>
                      <span aria-hidden="true" data-teil="arm" data-zeile={zeile} className={clsx(stil.arm, stil.armRechts)} />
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
                    <p data-teil="ordnung" data-zeile={zeile} className="mt-1.5 text-center text-sm font-medium text-neutral-800">{z.geordnet}</p>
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
