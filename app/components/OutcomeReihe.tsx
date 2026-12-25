"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";
import { useThemaWahl } from "@/app/components/themaWahl";

/** Fallkarten der Startseite: Wer in der Themenbühne eine Konfliktart wählt,
 *  sieht die passenden Fälle zuerst. Sortiert wird das DOM, nicht per CSS
 *  `order`, damit die Tab-Reihenfolge zur Anzeige passt. */
export function OutcomeReihe({
  karten,
  className,
}: {
  karten: { key: string; thema: string; inhalt: ReactNode }[];
  className?: string;
}) {
  const wahl = useThemaWahl();
  const sortiert = wahl
    ? [...karten].sort((a, b) => Number(b.thema === wahl) - Number(a.thema === wahl))
    : karten;
  return (
    <MotionConfig reducedMotion="user">
      <div className={className}>
        {sortiert.map((k) => (
          <motion.div key={k.key} layout="position" transition={{ duration: 0.5 }}>
            {k.inhalt}
          </motion.div>
        ))}
      </div>
    </MotionConfig>
  );
}
