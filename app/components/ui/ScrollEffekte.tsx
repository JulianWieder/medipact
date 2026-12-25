"use client";

// Kleine Scroll-Effekte für bestehende Texte auf den Marketing-Seiten:
// SatzLicht, VonBeidenSeiten, Hereinschieben und Schrittlinie.
//
// Gemeinsame Regeln: Das Markup ist immer der fertige Zustand (ohne JS und bei
// reduzierter Bewegung steht einfach alles da). Bewegt wird direkt am Element
// und nur per transform/opacity. Nicht im eingeloggten Bereich einsetzen.

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { useScroll, useSpring, useMotionValueEvent, type UseScrollOptions } from "framer-motion";
import clsx from "clsx";

const begrenzt = (x: number) => Math.max(0, Math.min(1, x));
const sanft = (x: number) => 1 - (1 - x) ** 3;

/** Ruft `zeichne` mit dem Scrollstand 0 → 1 auf. `zeichne` außerhalb der
 *  Komponente definieren, damit die Referenz stabil bleibt. */
function useScrollWeg(
  ref: RefObject<HTMLElement | null>,
  offset: UseScrollOptions["offset"],
  zeichne: (wurzel: HTMLElement, stand: number) => void,
) {
  const an = useRef(false);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const stand = useSpring(scrollYProgress, { stiffness: 260, damping: 36, mass: 0.6 });
  useMotionValueEvent(stand, "change", (v) => {
    if (an.current && ref.current) zeichne(ref.current, begrenzt(v));
  });
  useEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    an.current = true;
    zeichne(ref.current, begrenzt(stand.get()));
  }, [ref, stand, zeichne]);
}

function zeichneSatz(wurzel: HTMLElement, stand: number) {
  const worte = wurzel.children;
  for (let i = 0; i < worte.length; i++) {
    const p = begrenzt((stand * (worte.length + 1) - i) / 2);
    (worte[i] as HTMLElement).style.opacity = String(0.18 + 0.82 * p);
  }
}

/** Ein kurzer Kernsatz, der beim Scrollen Wort für Wort aufleuchtet. In die
 *  Überschrift setzen: `<h2><SatzLicht text={…} /></h2>`. Höchstens einmal je
 *  Seite, nicht für Fließtext. */
export function SatzLicht({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useScrollWeg(ref, ["start 0.92", "end 0.62"], zeichneSatz);
  return (
    <span ref={ref} className="relative block">
      {text.split(" ").map((wort, i) => (
        <span key={i}>{i > 0 ? ` ${wort}` : wort}</span>
      ))}
    </span>
  );
}

function zeichneSeiten(wurzel: HTMLElement, stand: number) {
  const r = 1 - sanft(stand);
  [...wurzel.children].forEach((el, i) => {
    const seite = i % 2 === 0 ? -1 : 1;
    // Card bringt transition-all mit, das liefe dem Scrollen hinterher.
    (el as HTMLElement).style.transition = "none";
    (el as HTMLElement).style.transform =
      `translateX(calc(${seite * r} * min(9rem, 14vw))) rotate(${seite * 4 * r}deg)`;
    (el as HTMLElement).style.opacity = String(0.25 + 0.75 * (1 - r));
  });
}

/** Zwei Sichtweisen kommen von links und rechts und stehen am Ende auf
 *  gleicher Höhe. Die Sektion darum braucht `overflow-x-clip`. */
export function VonBeidenSeiten({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollWeg(ref, ["start 0.95", "start 0.45"], zeichneSeiten);
  return (
    <div ref={ref} className={clsx("relative", className)}>
      {children}
    </div>
  );
}

function zeichneSchub(wurzel: HTMLElement, stand: number) {
  const el = wurzel.lastElementChild as HTMLElement;
  const p = sanft(stand);
  el.style.transform = `translateX(${(1 - p) * 100}%)`;
}

/** Zeile aus zwei Teilen: Der erste steht schon da, der letzte schiebt sich
 *  beim Scrollen von rechts herein („Vor Gericht" → „Am Mediationstisch"). */
export function Hereinschieben({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollWeg(ref, ["start 0.85", "start 0.5"], zeichneSchub);
  return (
    <div ref={ref} className={clsx("relative overflow-hidden", className)}>
      {children}
    </div>
  );
}

function zeichneLinie(wurzel: HTMLElement, stand: number) {
  const linie = wurzel.querySelector<HTMLElement>("[data-linie]");
  if (linie) linie.style.transform = `scaleY(${stand})`;
  const hoehe = wurzel.offsetHeight;
  for (const punkt of wurzel.querySelectorAll<HTMLElement>("[data-punkt]")) {
    const oben = (punkt.closest("li")?.offsetTop ?? 0) + punkt.offsetHeight / 2;
    const an = String(stand * hoehe >= oben);
    if (punkt.dataset.an !== an) punkt.dataset.an = an;
  }
}

/** Senkrechter Ablauf: Die Linie wächst beim Scrollen mit und schaltet die
 *  Punkte ein. Kinder sind `li` mit einem `data-punkt`-Element, dessen
 *  Aus-Zustand über `data-[an=false]:` gestaltet wird. `linieClassName`
 *  bestimmt die waagerechte Lage der Linie. */
export function Schrittlinie({
  children,
  className,
  linieClassName,
}: {
  children: ReactNode;
  className?: string;
  linieClassName: string;
}) {
  const ref = useRef<HTMLOListElement>(null);
  useScrollWeg(ref, ["start 0.7", "end 0.7"], zeichneLinie);
  return (
    <ol ref={ref} className={clsx("relative", className)}>
      <li aria-hidden="true" role="presentation" className={clsx("absolute inset-y-0 !m-0 w-0.5 bg-accent-200", linieClassName)}>
        <span data-linie="" className="block h-full w-full origin-top bg-accent-600" />
      </li>
      {children}
    </ol>
  );
}
