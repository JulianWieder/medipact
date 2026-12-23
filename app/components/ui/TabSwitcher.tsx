"use client";

import { useId, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Standard pattern: tab switcher with crossfade content (ai.gov-style
 * "Executive Orders / Fact Sheets / Remarks / Articles" topic switcher).
 *
 * `TabSwitcher` renders the tab bar (active tab gets the accent box
 * outline). `CrossfadePanel` wraps whatever content belongs to the
 * active tab so it crossfades in/out on change — wrap a panel of text
 * AND a panel of media separately if both should crossfade
 * independently (see ThemenTabs.tsx for the two-panel example).
 *
 * Reuse these two together for any future "pick a topic, see it
 * change" section instead of re-implementing AnimatePresence wiring.
 */
export type Tab = { key: string; label: string };

/**
 * Pfeiltasten, Pos1 und Ende für eine `role="tablist"`: wählt den Tab und
 * setzt den Fokus darauf. Der aktive Tab braucht tabIndex 0, die übrigen -1.
 */
export function handleTabKeys(
  event: KeyboardEvent<HTMLElement>,
  activeIndex: number,
  count: number,
  onChange: (index: number) => void,
) {
  const next = {
    ArrowRight: (activeIndex + 1) % count,
    ArrowLeft: (activeIndex - 1 + count) % count,
    Home: 0,
    End: count - 1,
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  onChange(next);
  event.currentTarget
    .querySelectorAll<HTMLElement>('[role="tab"]')
    [next]?.focus();
}

export function TabSwitcher({
  tabs,
  activeIndex,
  onChange,
  ariaLabel,
}: {
  tabs: Tab[];
  activeIndex: number;
  onChange: (index: number) => void;
  ariaLabel: string;
}) {
  const markerId = useId();
  const reduce = useReducedMotion();
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={(e) => handleTabKeys(e, activeIndex, tabs.length, onChange)}
      className="mb-10 flex flex-wrap gap-2 sm:gap-3"
    >
      {tabs.map((t, i) => {
        const isActive = i === activeIndex;
        return (
          <button
            key={t.key}
            type="button"
            role="tab"
            tabIndex={isActive ? 0 : -1}
            aria-selected={isActive}
            onClick={() => onChange(i)}
            className={`relative rounded-xl border px-5 py-3 text-sm font-semibold uppercase tracking-wide transition ${
              isActive
                ? "border-transparent text-accent-700"
                : "border-neutral-200 bg-white text-neutral-600 hover:border-accent-300 hover:text-accent-700"
            }`}
          >
            {/* Markierung gleitet vom alten zum neuen Tab (layoutId). */}
            {isActive && (
              <motion.span
                layoutId={markerId}
                aria-hidden="true"
                className="absolute -inset-px rounded-xl border border-accent-500 bg-accent-50"
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 36 }
                }
              />
            )}
            <span className="relative">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function CrossfadePanel({
  activeKey,
  className = "",
  children,
}: {
  activeKey: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeKey}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -14 }}
        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
