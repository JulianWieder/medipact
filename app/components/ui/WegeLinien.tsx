"use client";

import { useRef } from "react";
import { useScrollWeg } from "@/app/components/ui/ScrollEffekte";

// Zwei Linien, eine je Seite: starten weit auseinander und finden bis zum
// letzten Schritt zusammen. Reine Dekoration über der Schrittleiste von
// StepExplorer (Prop `seiten`). Blass gezeichnet beim Scrollen, kräftig bis
// zum gewählten Schritt.
const HOEHE = 120;
const MITTE = 60;

/** Abstand zur Mitte am Schritt-Anteil t (0 → 1) */
const abstand = (t: number) => {
  const p = Math.min(1, t);
  return 50 * (1 - p * p * (3 - 2 * p));
};

function pfad(anzahl: number, vorzeichen: 1 | -1) {
  const start = 50 / anzahl;
  const punkte = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    const x = start + t * (100 - 2 * start);
    return `${x.toFixed(2)},${(MITTE + vorzeichen * abstand(t)).toFixed(2)}`;
  });
  return `M${punkte.join(" L")}`;
}

function zeichneGrund(wurzel: HTMLElement, stand: number) {
  const grund = wurzel.querySelector<SVGElement>("[data-grund]");
  if (grund) grund.style.clipPath = `inset(0 ${(1 - stand) * 100}% 0 0)`;
}

export function WegeLinien({
  anzahl,
  aktiv,
  seiten,
}: {
  anzahl: number;
  aktiv: number;
  seiten: [string, string];
}) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollWeg(ref, ["start 0.9", "start 0.45"], zeichneGrund);
  const t = aktiv / (anzahl - 1);
  const x = ((aktiv + 0.5) / anzahl) * 100;
  const linien = (farben: [string, string], breite: number) =>
    ([-1, 1] as const).map((v, i) => (
      <path
        key={v}
        d={pfad(anzahl, v)}
        className={farben[i]}
        fill="none"
        strokeWidth={breite}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    ));
  const svg = {
    viewBox: `0 0 100 ${HOEHE}`,
    preserveAspectRatio: "none",
    className: "absolute inset-0 h-full w-full",
  };

  return (
    <div ref={ref} aria-hidden="true" className="relative mb-3" style={{ height: HOEHE }}>
      <svg {...svg} data-grund="">
        {linien(["stroke-neutral-300", "stroke-accent-200"], 2)}
      </svg>
      <svg
        {...svg}
        className={`${svg.className} transition-[clip-path] duration-500 motion-reduce:transition-none`}
        style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}
      >
        {linien(["stroke-neutral-700", "stroke-accent-600"], 3)}
      </svg>
      {([-1, 1] as const).map((v) => (
        <span
          key={v}
          className={`absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-white transition-[left,top] duration-500 motion-reduce:transition-none ${
            v < 0 ? "bg-neutral-700" : "bg-accent-600"
          }`}
          style={{ left: `${x}%`, top: MITTE + v * abstand(t) }}
        />
      ))}
      <span className="absolute left-0 top-6 text-xs font-semibold text-neutral-700 sm:left-[4%]">
        {seiten[0]}
      </span>
      <span className="absolute bottom-6 left-0 text-xs font-semibold text-accent-700 sm:left-[4%]">
        {seiten[1]}
      </span>
    </div>
  );
}
