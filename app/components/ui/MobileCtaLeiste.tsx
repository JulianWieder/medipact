"use client";

// Feste CTA-Leiste unten, NUR auf dem Handy (unter md). Erscheint, sobald
// der Hero aus dem Bild gescrollt ist, und verschwindet, sobald der
// Schluss-CTA (#cta) erreicht ist – dort stehen dieselben Buttons groß, und
// über dem Footer soll nichts kleben.
//
// Nur für Marketing-Seiten mit klarem Schluss-CTA (MarketingPageTemplate
// mit `mobileCta`, /preise). Nicht im eingeloggten Bereich und nicht auf
// /mediator-finden – dort sitzt unten schon die Merkliste.

import { useEffect, useState } from "react";
import NextLink from "next/link";
import clsx from "clsx";
import { Button } from "./Button";

type Cta = { label: string; href: string };

export function MobileCtaLeiste({
  primaer,
  sekundaer,
  zielId = "cta",
  abPx = 600,
}: {
  primaer: Cta;
  sekundaer?: Cta;
  /** id des Schluss-CTA; ab dort blendet die Leiste aus. */
  zielId?: string;
  /** Scrollweg, ab dem die Leiste erscheint. */
  abPx?: number;
}) {
  const [sichtbar, setSichtbar] = useState(false);

  useEffect(() => {
    const pruefen = () => {
      const ziel = document.getElementById(zielId);
      const zielErreicht = ziel ? ziel.getBoundingClientRect().top < window.innerHeight : false;
      setSichtbar(window.scrollY > abPx && !zielErreicht);
    };
    pruefen();
    window.addEventListener("scroll", pruefen, { passive: true });
    window.addEventListener("resize", pruefen);
    return () => {
      window.removeEventListener("scroll", pruefen);
      window.removeEventListener("resize", pruefen);
    };
  }, [zielId, abPx]);

  return (
    <div
      // Ausgeblendet: weder fokussierbar noch für Screenreader da.
      inert={!sichtbar}
      className={clsx(
        "fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_30px_-18px_rgba(15,23,42,0.35)] backdrop-blur transition-transform duration-300 md:hidden",
        sichtbar ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
    >
      <div className="flex items-center gap-3">
        <Button href={primaer.href} size="sm" className="flex-1 justify-center">
          {primaer.label}
        </Button>
        {sekundaer && (
          <NextLink
            href={sekundaer.href}
            className="shrink-0 text-sm font-semibold text-accent-700"
          >
            {sekundaer.label}
          </NextLink>
        )}
      </div>
    </div>
  );
}
