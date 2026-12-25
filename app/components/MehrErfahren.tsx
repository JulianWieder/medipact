import { useTranslations } from "next-intl";
import { LocaleLink } from "@/app/components/ui/LocaleLink";

type Karte = { title: string; text: string; href: string };

/** Startseite: Wege zu den Seiten, auf denen die Themen ausführlich stehen.
 *  Texte in messages/*.json unter home.mehr. */
export function MehrErfahren() {
  const t = useTranslations("home.mehr");
  const karten = t.raw("cards") as Karte[];

  return (
    <section data-abschnitt="mehr" className="section section-muted border-y border-neutral-200">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="eyebrow mb-4">{t("eyebrow")}</div>
        <h2 className="heading-2">{t("title")}</h2>
        <ul className="mt-10 grid gap-x-12 border-t border-neutral-200 md:grid-cols-2">
          {karten.map((k) => (
            <li key={k.href} className="border-b border-neutral-200">
              <LocaleLink href={k.href} className="group flex items-center justify-between gap-6 py-6">
                <span>
                  <span className="block text-xl font-bold text-neutral-900 transition group-hover:text-accent-700">
                    {k.title}
                  </span>
                  <span className="mt-1 block leading-7 text-neutral-600">{k.text}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-2xl text-accent-700 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                >
                  →
                </span>
              </LocaleLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
