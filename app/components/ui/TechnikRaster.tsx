import clsx from "clsx";

type TechnikRasterProps = {
  items: { title: string; text: string }[];
  /** Spalten ab Desktop. Die Anzahl der Einträge sollte durch die
   * Spaltenzahl teilbar sein, sonst bleibt ein graues Restfeld stehen. */
  spalten?: 2 | 3;
  /** Kennbuchstabe vor der Nummer ("E" → E.01), einer je Abschnitt. */
  kennung: string;
};

/**
 * Technische Variante der Karten-Raster: ein zusammenhängendes Feld mit
 * Haarlinien statt einzelner Karten mit Schatten, dazu eine laufende Nummer
 * in Monospace. Genutzt auf /about, im MarketingPageTemplate über
 * `optik="technisch"`.
 *
 * Die Linien sind der graue Hintergrund, der durch `gap-px` scheint.
 * Die Nummern sind reine Gestaltung (aria-hidden).
 */
export function TechnikRaster({ items, spalten = 3, kennung }: TechnikRasterProps) {
  return (
    <ul
      className={clsx(
        "grid gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200",
        spalten === 2 ? "md:grid-cols-2" : "md:grid-cols-3",
      )}
    >
      {items.map((item, index) => (
        <li key={item.title} className="bg-white p-6 sm:p-8">
          <span aria-hidden="true" className="block font-mono text-xs text-accent-700">
            {kennung}.{String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="heading-3 mt-4">{item.title}</h3>
          <p className="mt-3 leading-7 text-neutral-700">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
