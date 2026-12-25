import type { RatgeberArticle } from "./types";

// Lesezeit und Inhaltsverzeichnis werden aus den Blöcken abgeleitet, damit
// kein Artikel sie von Hand pflegen muss (die alten Handwerte lagen teils
// doppelt so hoch wie der Text).

const WOERTER_PRO_MINUTE = 200;

/** Lesezeit von Einleitung und Artikel, ohne FAQ und Buttons. */
export function leseMinuten(article: RatgeberArticle): number {
  const texte = [article.intro];
  for (const block of article.blocks) {
    if (block.type === "list") texte.push(...block.items);
    else if (block.type === "table") texte.push(...block.headers, ...block.rows.flat());
    else if (block.type !== "cta") texte.push(block.text);
  }
  const woerter = texte.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(woerter / WOERTER_PRO_MINUTE));
}

export function ankerId(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Steht der einzige Button erst am Ende, zeigt das Template ihn zusätzlich
 * etwa in der Mitte: vor welcher Überschrift, steht hier (sonst null).
 */
export function buttonMitte(article: RatgeberArticle) {
  const { blocks } = article;
  const ctas = blocks.flatMap((b, i) => (b.type === "cta" ? [{ b, i }] : []));
  if (ctas.length === 0 || ctas[0].i < blocks.length * 0.6) return null;
  const vor = blocks.findIndex((b, i) => b.type === "heading" && i >= blocks.length * 0.45);
  if (vor < 0 || ctas[0].i - vor < 4) return null;
  return { vor, text: ctas[0].b.text, href: ctas[0].b.href };
}

export type Abschnitt = { index: number; id: string; text: string };

/**
 * Alle Zwischenüberschriften mit eindeutiger id. Eine im Artikel gesetzte
 * `id` hat Vorrang, weil andere Seiten darauf verlinken können.
 */
export function abschnitte(article: RatgeberArticle): Abschnitt[] {
  const vergeben = new Set(
    article.blocks.flatMap((b) => (b.type === "heading" && b.id ? [b.id] : [])),
  );
  return article.blocks.flatMap((block, index) => {
    if (block.type !== "heading") return [];
    if (block.id) return [{ index, id: block.id, text: block.text }];
    const basis = ankerId(block.text) || "abschnitt";
    let id = basis;
    for (let n = 2; vergeben.has(id); n++) id = `${basis}-${n}`;
    vergeben.add(id);
    return [{ index, id, text: block.text }];
  });
}
