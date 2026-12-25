"use client";

import { useId, useState } from "react";
import clsx from "clsx";
import type { NumberedStep } from "@/app/components/ui/NumberedSteps";
import { WegeLinien } from "@/app/components/ui/WegeLinien";
import { handleTabKeys } from "@/app/components/ui/TabSwitcher";

/**
 * Klickbare Variante von `NumberedSteps`: Schrittleiste mit mitlaufender
 * Fortschrittslinie, darunter der gewählte Schritt. Für Abläufe, die man
 * erkunden soll (Startseite, "So funktioniert es").
 *
 * Alle Schritt-Texte liegen immer im HTML und übereinander in einer
 * Rasterzelle: Suchmaschinen sehen alles, und beim Wechsel springt die Höhe
 * nicht. Bewusst kein automatisches Weiterschalten.
 */
export function StepExplorer({
  steps,
  ariaLabel,
  prevLabel,
  nextLabel,
  className,
  seiten,
}: {
  steps: NumberedStep[];
  ariaLabel: string;
  prevLabel: string;
  nextLabel: string;
  className?: string;
  /** Namen beider Seiten: zeichnet darüber zwei Linien, die bis zum letzten
   *  Schritt zusammenfinden (WegeLinien). */
  seiten?: [string, string];
}) {
  const id = useId();
  const [active, setActive] = useState(0);
  const last = steps.length - 1;
  const columns = { gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` };
  const inset = `${50 / steps.length}%`;

  return (
    <div className={className}>
      {seiten && <WegeLinien anzahl={steps.length} aktiv={active} seiten={seiten} />}
      <div className="relative">
        {/* Linie von Mitte des ersten bis Mitte des letzten Kreises */}
        <div
          aria-hidden="true"
          className="absolute top-[1.375rem] h-0.5 -translate-y-1/2 bg-neutral-200"
          style={{ left: inset, right: inset }}
        >
          <div
            className="h-full origin-left bg-accent-600 transition-transform duration-500 motion-reduce:transition-none"
            style={{ transform: `scaleX(${last > 0 ? active / last : 0})` }}
          />
        </div>

        <div
          role="tablist"
          aria-label={ariaLabel}
          className="relative grid"
          style={columns}
          onKeyDown={(e) => handleTabKeys(e, active, steps.length, setActive)}
        >
          {steps.map((step, i) => (
            <button
              key={step.title}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-controls={`${id}-panel-${i}`}
              aria-selected={i === active}
              aria-label={step.title}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className="group flex cursor-pointer flex-col items-center gap-3 rounded-xl px-1 pb-2 focus:outline-none"
            >
              <span
                className={clsx(
                  "flex h-11 w-11 items-center justify-center rounded-full border text-sm font-black transition duration-300 group-focus-visible:ring-2 group-focus-visible:ring-accent-500 group-focus-visible:ring-offset-2",
                  i === active
                    ? "border-accent-700 bg-accent-700 text-white shadow-lg shadow-accent-700/30 sm:scale-110"
                    : i < active
                      ? "border-accent-600 bg-accent-50 text-accent-700"
                      : "border-neutral-300 bg-white text-neutral-600 group-hover:border-accent-500 group-hover:text-accent-700",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={clsx(
                  "hidden text-sm font-semibold leading-snug transition-colors sm:block",
                  i === active
                    ? "text-accent-700"
                    : "text-neutral-600 group-hover:text-accent-700",
                )}
              >
                {step.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-[2rem] border border-neutral-200 bg-neutral-50 p-6 text-left sm:p-10">
        <div className="grid">
          {steps.map((step, i) => (
            <div
              key={step.title}
              role="tabpanel"
              id={`${id}-panel-${i}`}
              aria-labelledby={`${id}-tab-${i}`}
              className={clsx(
                "col-start-1 row-start-1 flex gap-8 motion-reduce:transition-none",
                i === active
                  ? "translate-y-0 opacity-100 transition duration-500"
                  : "invisible translate-y-3 opacity-0",
              )}
            >
              <span
                aria-hidden="true"
                className="hidden font-display text-7xl font-semibold leading-none text-accent-600 sm:block"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 sm:text-2xl">{step.title}</h3>
                <p className="mt-3 max-w-2xl text-base leading-7 text-neutral-700 sm:text-lg sm:leading-8">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-between gap-3 border-t border-neutral-200 pt-5">
          <button
            type="button"
            className="btn btn-ghost"
            disabled={active === 0}
            onClick={() => setActive(active - 1)}
          >
            <span aria-hidden="true">←</span> {prevLabel}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={active === last}
            onClick={() => setActive(active + 1)}
          >
            {nextLabel} <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
