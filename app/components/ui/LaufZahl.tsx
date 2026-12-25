"use client";

import { useLayoutEffect, useRef } from "react";
import { animate } from "framer-motion";

/**
 * Betrag, der bei einer Änderung zum neuen Wert läuft statt zu springen. Im
 * Markup steht immer der richtige Endwert; bei reduzierter Bewegung und beim
 * ersten Anzeigen läuft nichts. `format` außerhalb der Komponente definieren.
 */
export function LaufZahl({
  wert,
  format,
  className,
}: {
  wert: number;
  format: (wert: number) => string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const gezeigt = useRef(wert);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || gezeigt.current === wert) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gezeigt.current = wert;
      return;
    }
    // Startet beim gerade sichtbaren Stand, damit Ziehen am Regler nicht hakt.
    el.textContent = format(gezeigt.current);
    const lauf = animate(gezeigt.current, wert, {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        gezeigt.current = v;
        el.textContent = format(v);
      },
      onComplete: () => {
        gezeigt.current = wert;
        el.textContent = format(wert);
      },
    });
    return () => lauf.stop();
  }, [wert, format]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {format(wert)}
    </span>
  );
}
