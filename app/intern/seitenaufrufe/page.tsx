import { timingSafeEqual } from "crypto";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  seitenaufrufeLesen,
  startseiteLesen,
  type Seitenaufruf,
  type StartseitenEreignis,
} from "@/lib/seitenaufrufe";
import { ABSCHNITTE } from "@/lib/startseitenMessung";

export const metadata: Metadata = {
  title: "Seitenaufrufe",
  robots: { index: false, follow: false },
};

/**
 * Auswertung des eigenen Seitenaufruf-Logs (lib/seitenaufrufe.ts).
 *
 * Kein Login: der Nutzerbereich liegt auf kerno. Stattdessen ein Schluessel
 * aus der .env (STATISTIK_SCHLUESSEL), aufgerufen als
 * /intern/seitenaufrufe?k=<schluessel>&tage=30. Ohne gesetzten Schluessel
 * oder mit falschem gibt es ein 404 - die Seite existiert nach aussen nicht.
 */
function schluesselPasst(k: string | undefined): boolean {
  const soll = process.env.STATISTIK_SCHLUESSEL?.trim();
  if (!soll || !k) return false;
  const a = Buffer.from(k);
  const b = Buffer.from(soll);
  return a.length === b.length && timingSafeEqual(a, b);
}

function zaehlen<T>(liste: T[], schluessel: (x: T) => string | null): [string, number][] {
  const z = new Map<string, number>();
  for (const x of liste) {
    const s = schluessel(x);
    if (s !== null) z.set(s, (z.get(s) ?? 0) + 1);
  }
  return [...z.entries()].sort((a, b) => b[1] - a[1]);
}

function Tabelle({
  titel,
  zeilen,
  max = 30,
}: {
  titel: string;
  zeilen: [string, number][];
  max?: number;
}) {
  const hoechster = zeilen[0]?.[1] ?? 1;
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-5">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
        {titel}
      </h2>
      {zeilen.length === 0 ? (
        <p className="text-sm text-neutral-500">Noch keine Daten.</p>
      ) : (
        <ul className="space-y-1.5">
          {zeilen.slice(0, max).map(([name, anzahl]) => (
            <li key={name} className="relative text-sm">
              <div
                className="absolute inset-y-0 left-0 rounded bg-accent-100"
                style={{ width: `${(anzahl / hoechster) * 100}%` }}
              />
              <div className="relative flex justify-between gap-4 px-2 py-0.5">
                <span className="truncate text-neutral-800">{name}</span>
                <span className="tabular-nums text-neutral-600">{anzahl}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Je Abschnitt der Startseite: wie viele kommen an, wie viele klicken? */
function StartseitenTabelle({ ereignisse }: { ereignisse: StartseitenEreignis[] }) {
  const zeilen = Object.entries(ABSCHNITTE).map(([key, name]) => {
    const eigene = ereignisse.filter((e) => e.abschnitt === key);
    const klicks = eigene.filter((e) => e.ziel !== null);
    return {
      key,
      name,
      gesehen: eigene.length - klicks.length,
      klicks: klicks.length,
      registrieren: klicks.filter((e) => e.ziel === "/auth/register").length,
      ziele: zaehlen(klicks, (e) => e.ziel).slice(0, 3),
    };
  });
  const start = zeilen.find((z) => z.key === "hero")?.gesehen ?? 0;
  const prozent = (teil: number, ganz: number) =>
    ganz > 0 ? `${Math.round((teil / ganz) * 100)} %` : "–";

  return (
    <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5">
      <h2 className="text-lg font-semibold text-neutral-900">Was die Startseite bringt</h2>
      <p className="mt-1 max-w-3xl text-sm text-neutral-600">
        Gesehen: Der Abschnitt stand mindestens eine Sekunde in der Mitte des Fensters, höchstens
        einmal je Aufruf. „Angekommen“ rechnet gegen den Hero, „Klickrate“ gegen „Gesehen“. Klicks
        im Kurz-Check werden bewusst nicht gezählt.
      </p>
      {ereignisse.length === 0 ? (
        <p className="mt-4 text-sm text-neutral-600">Noch keine Daten.</p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-200 text-neutral-600">
                {["Abschnitt", "Gesehen", "Angekommen", "Klicks", "Klickrate", "Zur Registrierung", "Häufigste Ziele"].map((h) => (
                  <th key={h} scope="col" className="py-2 pr-4 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="tabular-nums text-neutral-800">
              {zeilen.map((z) => (
                <tr key={z.key} className="border-b border-neutral-100 last:border-0">
                  <th scope="row" className="py-2 pr-4 font-medium">{z.name}</th>
                  <td className="py-2 pr-4">{z.gesehen || "–"}</td>
                  <td className="py-2 pr-4">{z.gesehen ? prozent(z.gesehen, start) : "–"}</td>
                  <td className="py-2 pr-4">{z.klicks}</td>
                  <td className="py-2 pr-4">{prozent(z.klicks, z.gesehen)}</td>
                  <td className="py-2 pr-4 font-semibold">{z.registrieren}</td>
                  <td className="py-2 pr-4 text-neutral-600">
                    {z.ziele.map(([ziel, n]) => `${ziel} (${n})`).join(", ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default async function SeitenaufrufePage({
  searchParams,
}: {
  searchParams: Promise<{ k?: string; tage?: string }>;
}) {
  const { k, tage: tageRoh } = await searchParams;
  if (!schluesselPasst(k)) notFound();

  const tage = Math.min(Math.max(Number(tageRoh) || 30, 1), 400);
  const [aufrufe, startseite] = await Promise.all([
    seitenaufrufeLesen(tage),
    startseiteLesen(tage),
  ]);

  const einstiege = aufrufe.filter((a) => a.von === null || !a.von.startsWith("/"));
  const wege = aufrufe.filter((a) => a.von?.startsWith("/"));
  const mobilAnteil = aufrufe.length
    ? Math.round((aufrufe.filter((a) => a.mobil).length / aufrufe.length) * 100)
    : 0;

  const proTag = zaehlen(aufrufe, (a: Seitenaufruf) => a.t.slice(0, 10)).sort((a, b) =>
    b[0].localeCompare(a[0]),
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <h1 className="text-2xl font-semibold text-neutral-900">Seitenaufrufe</h1>
      <p className="mt-1 text-sm text-neutral-600">
        Letzte {tage} Tage · {aufrufe.length} Aufrufe · {einstiege.length} Einstiege ·{" "}
        {mobilAnteil}% mobil
      </p>
      <nav className="mt-3 flex gap-3 text-sm">
        {[7, 30, 90, 365].map((t) => (
          <a
            key={t}
            href={`?k=${encodeURIComponent(k ?? "")}&tage=${t}`}
            className={t === tage ? "font-semibold text-accent-700" : "text-neutral-600 hover:underline"}
          >
            {t} Tage
          </a>
        ))}
      </nav>

      <StartseitenTabelle ereignisse={startseite} />

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Tabelle titel="Meistbesuchte Seiten" zeilen={zaehlen(aufrufe, (a) => a.pfad)} max={50} />
        <Tabelle titel="Einstiegsseiten" zeilen={zaehlen(einstiege, (a) => a.pfad)} />
        <Tabelle titel="Herkunft beim Einstieg" zeilen={zaehlen(einstiege, (a) => a.von ?? "direkt")} />
        <Tabelle
          titel="Klickwege auf der Website"
          zeilen={zaehlen(wege, (a) => `${a.von} → ${a.pfad}`)}
        />
        <Tabelle titel="Aufrufe pro Tag" zeilen={proTag} max={tage} />
      </div>
    </main>
  );
}
