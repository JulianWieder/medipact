"use client";

import { useSyncExternalStore } from "react";

// Welche Konfliktart jemand auf der Startseite in der Themenbühne gewählt hat.
// ThemenTabs und OutcomeReihe richten sich danach. Schlüssel ist der href der
// Themenseite, den alle drei schon kennen. Lebt nur im Speicher dieser Seite:
// kein Storage, kein Cookie, kein Tracking.
let wahl: string | null = null;
const hoerer = new Set<() => void>();

export function themaWaehlen(href: string) {
  wahl = href;
  hoerer.forEach((h) => h());
}

const abonnieren = (h: () => void) => {
  hoerer.add(h);
  return () => {
    hoerer.delete(h);
    // Letzte Sektion weg (Seite verlassen): nächster Besuch beginnt neutral.
    if (hoerer.size === 0) wahl = null;
  };
};

export const useThemaWahl = () =>
  useSyncExternalStore(abonnieren, () => wahl, () => null);
