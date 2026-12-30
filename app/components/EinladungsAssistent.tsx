"use client";

import { REGISTRIEREN_URL } from "@/lib/nutzerbereich";
import { useState } from "react";
import { EINLADUNGSVORLAGEN, type EmpfaengerAnrede, type VorlagenArt } from "@/lib/einladungsvorlagen";
import { STUFEN, nurEinladendeZahlt, stufenAbsaetze, stufenBetreff, type Stufe } from "@/lib/einladungsStufen";
import { EinladungsBrief } from "@/app/components/EinladungsBrief";
import Link from "next/link";

// ── Einladungs-Helfer ────────────────────────────────────────────────────────
//
// Löst den größten Pain-Point beim Start einer Mediation: "Wie bringe ich meinen
// Konfliktpartner dazu mitzumachen?" Zwei Hebel:
//  1. Eine vorwurfsfreie Nachricht, aus festen Bausteinen zusammengeklickt
//     (lib/einladungsvorlagen.ts, dieselbe Datei wie in kerno). Nachfrage,
//     Antwort auf ein Nein und Kostenzeile: lib/einladungsStufen.ts.
//  2. Der Hinweis, dass die Einladung neutral über medipact laufen kann.
// Alles bleibt im Browser: kein fetch, kein Storage, kein Tracking der Auswahl.
// Den Satz aus eigenen Stichworten gibt es nur im angelegten Fall (kerno).
// Die H2 ist bewusst als W-Frage formuliert (Featured-Snippet / KI-Antworten).

const ARTEN: VorlagenArt[] = ["trennung", "nachbarschaft", "erbschaft", "geschaeft"];

// Erster Eindruck für die andere Seite: die Methode, nicht /eingeladen.
const INFO_URL = "https://medipact.de/methode";

type Kanal = "mail" | "kurz" | "brief";

function Auswahl<T extends string>({
  titel,
  optionen,
  aktiv,
  onWahl,
}: {
  titel: string;
  optionen: { wert: T; label: string }[];
  aktiv: T[];
  onWahl: (wert: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-neutral-900">{titel}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {optionen.map(({ wert, label }) => (
          <button
            key={wert}
            type="button"
            aria-pressed={aktiv.includes(wert)}
            onClick={() => onWahl(wert)}
            className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition ${
              aktiv.includes(wert)
                ? "border-accent-500 bg-accent-50 text-accent-800"
                : "border-neutral-300 bg-white text-neutral-700 hover:border-accent-300"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function NamensFeld({
  label,
  wert,
  onWert,
  platzhalter,
  autoComplete = "off",
}: {
  label: string;
  wert: string;
  onWert: (wert: string) => void;
  platzhalter?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm font-semibold text-neutral-900">
      {label}
      <input
        type="text"
        value={wert}
        onChange={(e) => onWert(e.target.value)}
        placeholder={platzhalter}
        autoComplete={autoComplete}
        maxLength={80}
        className="mt-2 block min-h-11 w-full rounded-xl border border-neutral-300 bg-white px-4 py-2 text-base font-normal text-neutral-900 placeholder:text-neutral-400 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-200"
      />
    </label>
  );
}

export function EinladungsAssistent() {
  const [stufe, setStufe] = useState<Stufe>("erste");
  const [uebernahme, setUebernahme] = useState(false);
  const [druckt, setDruckt] = useState(false);
  const [art, setArt] = useState<VorlagenArt>("trennung");
  const [anrede, setAnrede] = useState<EmpfaengerAnrede>("du");
  const [kanal, setKanal] = useState<Kanal>("mail");
  const [themen, setThemen] = useState<string[]>([]);
  const [vorname, setVorname] = useState("");
  const [nachname, setNachname] = useState("");
  const [empfaenger, setEmpfaenger] = useState("");
  const [copied, setCopied] = useState(false);

  const vorlage = EINLADUNGSVORLAGEN[art];
  const absaetze = stufenAbsaetze({
    stufe,
    art,
    anrede,
    themen: vorlage.themen.filter((t) => themen.includes(t)),
    uebernahme,
    // In Kurznachricht und Brief steht die Adresse schon am Ende.
    ueber: kanal === "mail" ? "medipact (https://medipact.de)" : "medipact",
  });
  const betreff = stufenBetreff({ stufe, art, anrede });
  const ohneKosten = nurEinladendeZahlt(art) || uebernahme;
  const kostenHinweis =
    "Das Konto und das Ansehen der Einladung sind kostenlos. Kosten entstehen erst, wenn wir beide freischalten.";
  const eigenerName = [vorname.trim(), nachname.trim()].filter(Boolean).join(" ");
  // Ohne Eingabe bleibt der Name weg: nie einen Platzhalter mitkopieren.
  const gruss = `${[anrede === "du" ? "Hallo" : "Guten Tag", empfaenger.trim()].filter(Boolean).join(" ")},`;
  const schluss = anrede === "du" ? "Viele Grüße" : "Mit freundlichen Grüßen";
  const abschied = [schluss, eigenerName].filter(Boolean).join("\n");
  // Nur bei der ersten Einladung und nur, wenn die andere Seite selbst zahlt.
  const langeAbsaetze = stufe === "erste" && !ohneKosten ? [...absaetze, kostenHinweis] : absaetze;
  const nachricht =
    kanal === "kurz"
      ? `${gruss} ${absaetze.join(" ")} So läuft es ab: ${INFO_URL}\n\n${abschied}`
      : [gruss, ...langeAbsaetze, `So läuft eine Mediation dort ab: ${INFO_URL}`, abschied].join("\n\n");
  const text = kanal === "kurz" ? nachricht : `Betreff: ${betreff}\n\n${nachricht}`;

  function artWaehlen(neu: VorlagenArt) {
    setArt(neu);
    setThemen([]);
    setUebernahme(false);
    // Geschäftlich ist Sie üblich; änderbar bleibt es.
    setAnrede(neu === "geschaeft" ? "sie" : "du");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard nicht verfügbar – Nutzer kann den Text manuell markieren.
    }
  }

  // Bewusst Buttons statt Links: Die Adresse enthält Namen und Nachricht, und
  // Analytics protokolliert Klicks auf ausgehende Links samt Adresse.
  function oeffnen() {
    if (kanal === "brief") {
      setDruckt(true);
    } else if (kanal === "kurz") {
      window.open(`https://wa.me/?text=${encodeURIComponent(nachricht)}`, "_blank", "noopener,noreferrer");
    } else {
      const inhalt = nachricht.replace(/\n/g, "\r\n");
      window.location.href = `mailto:?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(inhalt)}`;
    }
  }

  return (
    <section className="section section-muted border-y border-neutral-200 scroll-mt-20" id="gegenseite-einladen">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <div className="eyebrow mb-4">Der erste Schritt</div>
          <h2 className="heading-2">Wie überzeuge ich die Gegenseite von einer Mediation?</h2>
          <p className="mt-5 text-lg leading-8 text-neutral-600">
            Die größte Hürde ist fast immer dieselbe Frage: „Wie bringe ich die andere Seite dazu,
            mitzumachen?“ Zwei Dinge nehmen Ihnen diese Sorge ab.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* E-Mail-Vorlage */}
          <div className="flex flex-col rounded-3xl border border-neutral-200 bg-white p-7">
            <h3 className="text-lg font-bold text-neutral-900">Einladungs-Helfer</h3>
            <p className="mt-2 text-sm text-neutral-500">
              Namen eintragen, auswählen, abschicken. Ihre Angaben bleiben in Ihrem Browser und
              werden nicht gespeichert. Erst wenn Sie WhatsApp oder Ihr E-Mail-Programm öffnen, geht
              der Text dorthin.
            </p>
            <div className="mt-5 space-y-5">
              <Auswahl titel="Wofür ist die Nachricht?" optionen={STUFEN} aktiv={[stufe]} onWahl={setStufe} />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <NamensFeld
                    label="Wen laden Sie ein?"
                    wert={empfaenger}
                    onWert={setEmpfaenger}
                    platzhalter={anrede === "du" ? "Name, z. B. Alex" : "Name, z. B. Frau Muster"}
                  />
                </div>
                <NamensFeld label="Ihr Vorname" wert={vorname} onWert={setVorname} autoComplete="given-name" />
                <NamensFeld label="Ihr Nachname" wert={nachname} onWert={setNachname} autoComplete="family-name" />
              </div>
              <Auswahl
                titel="Worum geht es?"
                optionen={ARTEN.map((a) => ({ wert: a, label: EINLADUNGSVORLAGEN[a].label }))}
                aktiv={[art]}
                onWahl={artWaehlen}
              />
              {stufe !== "nachfrage" && (
                <Auswahl
                  titel="Was möchten Sie besprechen? (optional)"
                  optionen={vorlage.themen.map((t) => ({ wert: t, label: t }))}
                  aktiv={themen}
                  onWahl={(t) => setThemen(themen.includes(t) ? themen.filter((x) => x !== t) : [...themen, t])}
                />
              )}
              {nurEinladendeZahlt(art) ? (
                <p className="text-sm leading-6 text-neutral-600">
                  Hier zahlt nur, wer den Fall anlegt. Für die andere Seite ist das Verfahren kostenlos,
                  das steht auch in der Nachricht.
                </p>
              ) : (
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-neutral-700">
                  <input
                    type="checkbox"
                    checked={uebernahme}
                    onChange={(e) => setUebernahme(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-accent-600"
                  />
                  <span>
                    <span className="font-semibold text-neutral-900">
                      Ich übernehme den Kostenanteil der anderen Seite.
                    </span>{" "}
                    Freiwillig, kann aber ein Ja erleichtern.
                  </span>
                </label>
              )}
              <div className="flex flex-wrap gap-x-8 gap-y-5">
                <Auswahl
                  titel="Anrede"
                  optionen={[
                    { wert: "du", label: "Du" },
                    { wert: "sie", label: "Sie" },
                  ]}
                  aktiv={[anrede]}
                  onWahl={setAnrede}
                />
                <Auswahl
                  titel="Versand per"
                  optionen={[
                    { wert: "mail", label: "E-Mail" },
                    { wert: "kurz", label: "Kurznachricht" },
                    { wert: "brief", label: "Brief" },
                  ]}
                  aktiv={[kanal]}
                  onWahl={setKanal}
                />
              </div>
            </div>
            <pre className="mt-4 flex-1 whitespace-pre-wrap break-words rounded-2xl bg-neutral-50 p-5 font-sans text-sm leading-relaxed text-neutral-700">
              {text}
            </pre>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={oeffnen}
                className="min-h-11 rounded-full bg-accent-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-accent-700"
              >
                {kanal === "mail" ? "Im E-Mail-Programm öffnen" : kanal === "kurz" ? "In WhatsApp öffnen" : "Brief drucken"}
              </button>
              <button
                type="button"
                onClick={copy}
                className="min-h-11 rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm font-semibold text-neutral-800 transition hover:border-accent-300"
              >
                {copied ? "Kopiert ✓" : "Text kopieren"}
              </button>
            </div>
            {druckt && (
              <EinladungsBrief
                betreff={betreff}
                gruss={gruss}
                absaetze={langeAbsaetze}
                abschied={schluss}
                name={eigenerName}
                onFertig={() => setDruckt(false)}
              />
            )}
          </div>

          {/* Neutrale Kontaktaufnahme */}
          <div className="flex flex-col rounded-3xl border border-neutral-200 bg-white p-7">
            <h3 className="text-lg font-bold text-neutral-900">
              Oder: die Einladung neutral über medipact
            </h3>
            <p className="mt-3 leading-7 text-neutral-600">
              Sie müssen das unangenehme Gespräch nicht selbst führen. Wenn Sie Ihren Fall
              angelegt haben, wird die andere Seite über medipact eingeladen – sachlich und
              neutral, nicht als Konfrontation, sondern als Angebot zur gemeinsamen Klärung.
            </p>
            <p className="mt-3 leading-7 text-neutral-600">
              Den Einladungs-Helfer finden Sie auch dort. Im Fall können Sie sich zusätzlich aus
              eigenen Stichworten einen passenden Satz vorschlagen lassen.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-neutral-700">
              <li className="flex gap-3">
                <span className="mt-0.5 font-bold text-accent-600">✓</span>
                <span>Kein öffentlicher Druck, keine bloßstellende Konfrontation.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 font-bold text-accent-600">✓</span>
                <span>Die andere Seite entscheidet in Ruhe und freiwillig.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 font-bold text-accent-600">✓</span>
                <span>Vertraulich – nichts wird ohne Zustimmung weitergegeben.</span>
              </li>
            </ul>
            <div className="mt-auto pt-6">
              <Link href={REGISTRIEREN_URL} className="btn btn-primary">
                Fall anlegen &amp; einladen
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
