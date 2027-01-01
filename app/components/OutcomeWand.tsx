import { getTranslations } from "next-intl/server";
import { OutcomeReihe } from "@/app/components/OutcomeReihe";
import { akzentDunkel } from "@/app/components/ui/Akzent";
import { Reveal } from "@/app/components/ui/motion";
import { caseStudies, fallIstOnline } from "@/app/content/caseStudies";

// Outcome-Wand (Palantir-Stil): Beweis durch viele Stimmen mit Ergebnis,
// gespeist aus den bestehenden Fallbeispielen (app/content/caseStudies.tsx).
// Wichtig: Als anonymisierte, exemplarische Fälle gekennzeichnet – keine
// echten Kundenzitate, bis welche vorliegen (dann hier ersetzen).
//
// Auswahl + Labels stehen in messages/*.json unter home.outcomes.wall. Das
// Zitat kommt auf Deutsch aus caseStudies (eine Quelle); eine Sprache ohne
// eigene Fallbeispiele (en) gibt quote/author im Wall-Eintrag mit.
type WallEntry = { slug: string; label: string; quote?: string; author?: string };

/** Themenseite zum Fall, derselbe Schlüssel wie in themaWahl.ts */
const themaZu = (slug: string) =>
  slug.startsWith("trennung")
    ? "/scheidungsmediation"
    : slug.startsWith("nachbarschaft")
      ? "/konflikte/nachbarschaft"
      : /erb|testament/.test(slug)
        ? "/konflikte/erbschaft"
        : "/konflikte/odr";

export default async function OutcomeWand() {
  const t = await getTranslations("home.outcomes");
  const wall = t.raw("wall") as WallEntry[];

  const cards = wall.flatMap(({ slug, label, quote: text, author }) => {
    const cs = fallIstOnline(slug) ? caseStudies[slug] : undefined;
    const fallback = cs?.quotes?.[0];
    const quote = text && author ? { text, author } : fallback;
    return cs && quote ? [{ slug, label, quote }] : [];
  });

  return (
    <section className="section section-strong border-y border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="eyebrow mb-4 justify-center text-accent-300">
            {t("eyebrow")}
          </div>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            {t.rich("title", { v: akzentDunkel })}
          </h2>
          <p className="mt-4 text-lg leading-8 text-neutral-300">{t("intro")}</p>
        </div>

        <OutcomeReihe
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          karten={cards.map(({ slug, label, quote }, i) => ({
            key: slug,
            thema: themaZu(slug),
            inhalt: (
            <Reveal className="h-full" delay={(i % 3) * 0.05}>
            <a
              href={`/cases/${slug}`}
              className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-accent-500/40 hover:bg-white/[0.07]"
            >
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-300">
                  {label}
                </div>
                <blockquote className="mt-4 text-sm leading-6 text-neutral-200 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:6] overflow-hidden">
                  {t("quote", { text: quote.text })}
                </blockquote>
              </div>
              <footer className="mt-5 flex items-center justify-between text-xs">
                <span className="font-semibold text-neutral-400">
                  {quote.author}
                </span>
                <span className="text-accent-300 transition duration-300 group-hover:translate-x-1">
                  {t("toCase")} →
                </span>
              </footer>
            </a>
            </Reveal>
            ),
          }))}
        />

        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <a
            href="/cases"
            className="text-sm font-semibold text-accent-300 transition hover:text-accent-200"
          >
            {t("link")} →
          </a>
          <p className="max-w-xl text-xs leading-5 text-neutral-500">
            {t("disclaimer")}
          </p>
        </div>
      </div>
    </section>
  );
}
