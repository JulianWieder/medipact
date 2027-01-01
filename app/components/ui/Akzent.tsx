import type { ReactNode } from "react";

/**
 * Hebt ein Schlüsselwort einer Abschnitts-Überschrift im Teal-Verlauf hervor.
 * Sparsam einsetzen: höchstens ein Wort oder eine kurze Wortgruppe pro
 * Überschrift, nicht in jedem Abschnitt. `dunkel` für section-strong.
 *
 * In messages/*.json das Wort in <v>…</v> setzen und mit
 * `t.rich("title", { v: akzent })` ausgeben. Ein einfaches `t("title")`
 * funktioniert für solche Texte nicht mehr.
 */
export function Akzent({ children, dunkel = false }: { children: ReactNode; dunkel?: boolean }) {
  return (
    <span
      className={`bg-gradient-to-r bg-clip-text box-decoration-clone pb-[0.08em] text-transparent ${
        dunkel ? "from-accent-200 to-accent-400" : "from-accent-800 to-accent-600"
      }`}
    >
      {children}
    </span>
  );
}

export const akzent = (chunks: ReactNode) => <Akzent>{chunks}</Akzent>;
export const akzentDunkel = (chunks: ReactNode) => <Akzent dunkel>{chunks}</Akzent>;
