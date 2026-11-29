import type { SchemaKnoten } from "@/lib/mediatoren";

// Ein freigegebenes Prüfschema aus dem Kern als verschachtelte Liste: welche
// Punkte allgemein eine Rolle spielen, mit Quelle und Ausnahmen – ohne Werte
// und ohne Ergebnis für einen Fall (RDG). Vorbild:
// projekte/mandexis/frontend/components/landing/SchemaBaum.tsx.

const VERKNUEPFUNG: Record<string, string> = {
  UND: "Alle diese Punkte:",
  ODER: "Mindestens einer dieser Punkte:",
  XODER: "Genau einer dieser Punkte:",
  NICHT: "Dieser Punkt darf nicht vorliegen:",
};

function Knoten({ k, tiefe }: { k: SchemaKnoten; tiefe: number }) {
  return (
    <li className={tiefe > 0 ? "mt-2" : undefined}>
      <div className="flex flex-wrap items-baseline gap-x-2">
        {k.schicht === "ausnahme" && (
          <span className="text-xs font-semibold uppercase tracking-wide text-amber-700">Ausnahme</span>
        )}
        <span className={tiefe === 0 ? "font-semibold text-neutral-900" : "text-neutral-800"}>
          {k.titel ?? "Prüfpunkt"}
        </span>
        {k.quelle && <span className="font-mono text-xs text-neutral-500">{k.quelle}</span>}
      </div>
      {k.kinder && k.kinder.length > 0 && (
        <div className="mt-1 border-l border-neutral-200 pl-4">
          {k.op && VERKNUEPFUNG[k.op] && <p className="text-xs text-neutral-500">{VERKNUEPFUNG[k.op]}</p>}
          <ul>
            {k.kinder.map((c, i) => (
              <Knoten key={i} k={c} tiefe={tiefe + 1} />
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

export function SchemaBaum({ baum }: { baum: SchemaKnoten }) {
  return (
    <ul className="text-sm leading-6">
      <Knoten k={baum} tiefe={0} />
    </ul>
  );
}
