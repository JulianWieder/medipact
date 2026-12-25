"use client";

// Bewegte Bilder für einzelne Unterseiten (nicht Startseite). Jedes zeigt
// genau das, was der Text daneben sagt. Regeln wie in ScrollEffekte.tsx: Das
// Markup ist der fertige Zustand, bewegt wird beim Scrollen direkt am Element.

import { useRef, type ReactNode } from "react";
import { useScrollWeg } from "@/app/components/ui/ScrollEffekte";

const begrenzt = (x: number) => Math.max(0, Math.min(1, x));
const sanft = (x: number) => 1 - (1 - x) ** 3;
const teile = (wurzel: HTMLElement, name: string) =>
  [...wurzel.querySelectorAll<HTMLElement>(`[data-teil="${name}"]`)];

/* ── PunkteFeld (/methode) ─────────────────────────────────────────────── */

// „Zwei Punkte entscheiden. Dreißig halten auf.“: genau 32 Punkte.
const HAUPTPUNKTE = [10, 21];

function zeichnePunkte(wurzel: HTMLElement, stand: number) {
  const p = sanft(stand);
  for (const el of teile(wurzel, "rest")) {
    el.style.transform = `scale(${1 - 0.55 * p})`;
    el.style.opacity = String(1 - 0.65 * p);
  }
  for (const el of teile(wurzel, "haupt")) el.style.transform = `scale(${1 + 0.7 * p})`;
  for (const el of teile(wurzel, "farbe")) el.style.opacity = String(p);
}

export function PunkteFeld() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollWeg(ref, ["start 0.8", "start 0.35"], zeichnePunkte);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="mt-8 grid max-w-2xl grid-cols-8 justify-items-center gap-y-5 py-3 sm:grid-cols-16"
    >
      {Array.from({ length: 32 }, (_, i) =>
        HAUPTPUNKTE.includes(i) ? (
          <span key={i} data-teil="haupt" className="relative h-5 w-5 rounded-full bg-neutral-400" style={{ transform: "scale(1.7)" }}>
            <span data-teil="farbe" className="absolute inset-0 rounded-full bg-accent-600" />
          </span>
        ) : (
          <span
            key={i}
            data-teil="rest"
            className="h-5 w-5 rounded-full bg-neutral-400"
            style={{ transform: "scale(0.45)", opacity: 0.35 }}
          />
        ),
      )}
    </div>
  );
}

/* ── MethodenBild (/methode) ───────────────────────────────────────────── */

export type MethodenArt = "harvard" | "shuttle" | "transformativ" | "evaluativ";

// Bogen des Shuttles zwischen beiden Seiten, t = 0 links, 1 rechts.
const bogen = (t: number) => ({ x: 62 + 116 * t, y: 60 - 4 * 38 * t * (1 - t) });

function zeichneMethode(wurzel: HTMLElement, stand: number) {
  const p = sanft(stand);
  const setze = (name: string, transform: string) => {
    for (const el of teile(wurzel, name)) el.style.transform = transform;
  };
  switch (wurzel.dataset.art) {
    case "harvard":
      setze("links", `translateX(${-46 * (1 - p)}px)`);
      setze("rechts", `translateX(${46 * (1 - p)}px)`);
      for (const el of teile(wurzel, "mitte")) el.style.opacity = String(begrenzt((stand - 0.6) / 0.4));
      break;
    case "shuttle": {
      // Drei Wege hin und her, am Ende steht der Punkt in der Mitte.
      const o = bogen(0.5 - 0.5 * Math.cos(stand * Math.PI * 3.5));
      setze("bote", `translate(${o.x - 120}px, ${o.y - 22}px)`);
      break;
    }
    case "transformativ":
      setze("links", `translateX(${-34 * (1 - p)}px) rotate(${-180 * (1 - p)}deg)`);
      setze("rechts", `translateX(${34 * (1 - p)}px) rotate(${180 * (1 - p)}deg)`);
      break;
    case "evaluativ":
      setze("links", `translateX(${-62 * (1 - p)}px)`);
      setze("rechts", `translateX(${62 * (1 - p)}px)`);
      setze("zone", `scaleX(${begrenzt((stand - 0.45) / 0.55)})`);
      break;
  }
}

const eigeneMitte = { transformBox: "fill-box", transformOrigin: "center" } as const;

const SZENEN: Record<MethodenArt, ReactNode> = {
  // Zwei Interessenkreise finden ihre Schnittmenge.
  harvard: (
    <>
      <path data-teil="mitte" d="M120 19.3 A30 30 0 0 1 120 70.7 A30 30 0 0 1 120 19.3Z" className="fill-accent-300" />
      <circle data-teil="links" cx="104.5" cy="45" r="30" className="fill-none stroke-neutral-700" strokeWidth="3" />
      <circle data-teil="rechts" cx="135.5" cy="45" r="30" className="fill-none stroke-accent-600" strokeWidth="3" />
    </>
  ),
  // Beide Seiten bleiben, wo sie sind; nur der Mediator pendelt.
  shuttle: (
    <>
      <path d="M62 60 Q120 -16 178 60" className="fill-none stroke-neutral-300" strokeWidth="2" strokeDasharray="3 5" />
      <path d="M120 44 V84" className="stroke-neutral-300" strokeWidth="3" strokeLinecap="round" />
      <circle cx="48" cy="66" r="13" className="fill-neutral-700" />
      <circle cx="192" cy="66" r="13" className="fill-accent-600" />
      <circle data-teil="bote" cx="120" cy="22" r="7" className="fill-white stroke-accent-700" strokeWidth="3" />
    </>
  ),
  // Zwei Hälften stehen Rücken an Rücken und drehen sich zueinander.
  transformativ: (
    <>
      <path data-teil="links" d="M117 15 A30 30 0 0 0 117 75Z" className="fill-neutral-700" style={eigeneMitte} />
      <path data-teil="rechts" d="M123 15 A30 30 0 0 1 123 75Z" className="fill-accent-600" style={eigeneMitte} />
    </>
  ),
  // Zwei Erwartungen rücken an die Zahlen heran, dazwischen liegt die Zone.
  evaluativ: (
    <>
      <path d="M20 58 H220" className="stroke-neutral-300" strokeWidth="3" strokeLinecap="round" />
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={`M${20 + i * 20} 64 V${i % 5 ? 69 : 74}`} className="stroke-neutral-300" strokeWidth="2" />
      ))}
      <rect data-teil="zone" x="92" y="52" width="56" height="12" className="fill-accent-300" style={eigeneMitte} />
      <path data-teil="links" d="M92 50 l-9 -18 h18Z" className="fill-neutral-700" />
      <path data-teil="rechts" d="M148 50 l-9 -18 h18Z" className="fill-accent-600" />
    </>
  ),
};

/** Kleines Bild je Mediationsmethode. Nur Dekoration, der Text steht daneben. */
export function MethodenBild({ art }: { art: MethodenArt }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollWeg(ref, ["start 0.9", "start 0.35"], zeichneMethode);
  return (
    <div ref={ref} data-art={art} aria-hidden="true" className="mb-6 rounded-2xl bg-neutral-50 px-4 py-5">
      <svg viewBox="0 0 240 90" className="mx-auto block h-28 w-full overflow-visible">
        {SZENEN[art]}
      </svg>
    </div>
  );
}

/* ── Faden (/konflikte) ────────────────────────────────────────────────── */

/** Zwei Fäden, eine Seite je Farbe. knoten: 1 = verheddert, 0 = geordnet. */
function fadenPfad(seite: 0 | 1, knoten: number) {
  const punkte = Array.from({ length: 141 }, (_, i) => {
    const t = i / 140;
    const w = Math.sin(Math.PI * t) ** 2 * knoten;
    const phase = seite * 2.1;
    const x = 600 * t + w * 74 * Math.sin(2 * Math.PI * (seite ? 4 : 5) * t + phase);
    const y = 75 + (seite ? 9 : -9) + w * 52 * Math.cos(2 * Math.PI * (seite ? 5 : 4) * t + phase);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return `M${punkte.join("L")}`;
}

function zeichneFaden(wurzel: HTMLElement, stand: number) {
  teile(wurzel, "faden").forEach((el, i) =>
    el.setAttribute("d", fadenPfad(i as 0 | 1, 1 - stand * stand * (3 - 2 * stand))),
  );
}

/** Ein verhedderter Knoten aus zwei Fäden löst sich beim Scrollen. */
export function Faden() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollWeg(ref, ["start 0.7", "start 0.15"], zeichneFaden);
  return (
    <div ref={ref} aria-hidden="true">
      <svg viewBox="0 0 600 150" className="block w-full overflow-visible" fill="none" strokeWidth="4" strokeLinecap="round">
        <path data-teil="faden" d={fadenPfad(0, 0)} className="stroke-neutral-700" />
        <path data-teil="faden" d={fadenPfad(1, 0)} className="stroke-accent-600" />
      </svg>
    </div>
  );
}

/* ── GeteilterBetrag (/preise) ─────────────────────────────────────────── */

function zeichneTeilung(wurzel: HTMLElement, stand: number) {
  const p = sanft(begrenzt((stand - 0.25) / 0.75));
  teile(wurzel, "haelfte").forEach((el, i) => {
    el.style.transform = `translateX(${(i ? -4 : 4) * (1 - p)}px)`;
  });
  for (const el of teile(wurzel, "farbe")) el.style.opacity = String(p);
  for (const el of teile(wurzel, "summe")) el.style.opacity = String(begrenzt(1 - p * 2.5));
  for (const el of teile(wurzel, "anteil")) el.style.opacity = String(begrenzt((p - 0.4) / 0.6));
}

/** Der Gesamtbetrag teilt sich in zwei gleiche Hälften. Die Zahlen stehen im
 *  Rechenbeispiel daneben als Text und müssen dort gleich lauten. */
export function GeteilterBetrag({ summe, anteil }: { summe: string; anteil: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollWeg(ref, ["start 0.85", "start 0.5"], zeichneTeilung);
  return (
    <div ref={ref} aria-hidden="true" className="relative mb-4 flex gap-2 text-center text-white">
      <div data-teil="haelfte" className="flex-1 rounded-l-xl bg-accent-700 py-3">
        <div data-teil="anteil">
          <div className="text-xs">Sie</div>
          <div className="text-lg font-bold">{anteil}</div>
        </div>
      </div>
      <div data-teil="haelfte" className="relative flex-1 overflow-hidden rounded-r-xl bg-accent-700 py-3">
        <div data-teil="farbe" className="absolute inset-0 bg-neutral-800" />
        <div data-teil="anteil" className="relative">
          <div className="text-xs">Andere Seite</div>
          <div className="text-lg font-bold">{anteil}</div>
        </div>
      </div>
      <div data-teil="summe" className="absolute inset-0 grid place-items-center text-xl font-bold opacity-0">
        {summe}
      </div>
    </div>
  );
}

/* ── GedankenOrt (/konflikt-logbuch) ───────────────────────────────────── */

const GEDANKEN = [
  { wo: "Beim Abendessen", was: "Der Satz von gestern" },
  { wo: "Im Auto", was: "Das Datum" },
  { wo: "Nachts um halb vier", was: "Der genaue Wortlaut" },
];

// Verstreute Lage je Zettel: x in vw, y in px, Drehung in Grad.
const VERSTREUT = [[-27, -70, -9], [28, -40, 7], [-20, 95, 6]] as const;

function zeichneGedanken(wurzel: HTMLElement, stand: number) {
  teile(wurzel, "zettel").forEach((el, i) => {
    const [x, y, d] = VERSTREUT[i];
    const r = 1 - sanft(begrenzt((stand - i * 0.18) / 0.6));
    el.style.transform = `translate(calc(${Math.sign(x) * r} * min(${Math.abs(x)}vw, 24rem)), ${y * r}px) rotate(${d * r}deg)`;
  });
  for (const el of teile(wurzel, "buch")) el.style.opacity = String(0.3 + 0.7 * stand);
}

/** Was überall im Kopf mitläuft, landet beim Scrollen im Logbuch. Die Sektion
 *  darum braucht `overflow-x-clip`. */
export function GedankenOrt() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollWeg(ref, ["start 0.8", "start 0.25"], zeichneGedanken);
  return (
    <div ref={ref} aria-hidden="true" className="relative mx-auto mt-14 max-w-md p-5 pt-14">
      <div data-teil="buch" className="absolute inset-0 rounded-3xl border border-accent-300/40 bg-white/5">
        <span className="absolute left-6 top-5 text-sm font-semibold text-accent-300">Ihr Logbuch</span>
      </div>
      <div className="relative space-y-3">
        {GEDANKEN.map((g) => (
          <div key={g.was} data-teil="zettel" className="rounded-xl bg-white px-5 py-3 shadow-lg shadow-black/20">
            <div className="text-xs text-neutral-600">{g.wo}</div>
            <div className="font-semibold text-neutral-900">{g.was}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── SatzTausch (/andere-seite-einladen) ───────────────────────────────── */

function zeichneTausch(wurzel: HTMLElement, stand: number) {
  const strich = begrenzt(stand / 0.55);
  const neu = sanft(begrenzt((stand - 0.4) / 0.6));
  for (const el of teile(wurzel, "alt")) el.style.backgroundSize = `${strich * 100}% 1.5px`;
  for (const el of teile(wurzel, "neu")) {
    el.style.opacity = String(0.15 + 0.85 * neu);
    el.style.transform = `translateX(${(1 - neu) * 28}px)`;
  }
}

/** Zeile aus zwei Sätzen: Der alte (`data-teil="alt"`, Strich
 *  als Hintergrund) wird durchgestrichen, dann rückt der neue
 *  (`data-teil="neu"`) nach. */
export function SatzTausch({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollWeg(ref, ["start 0.85", "start 0.5"], zeichneTausch);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
