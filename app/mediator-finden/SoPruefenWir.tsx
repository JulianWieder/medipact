import { FeatureCard } from "@/app/components/ui/FeatureCard";

// Auswahlkriterien für das Verzeichnis. Hier steht nur, was vor der Freigabe
// eines Profils wirklich geprüft wird (Felder und Freigabe im Kern:
// models/verzeichnis.py). Keine Mindestzahlen (Fälle, Jahre) nennen, solange
// wir keine verlangen; „zertifiziert" nur wie im Kopf von
// mediatorFindenPage.ts beschrieben.
const PRUEFUNG = [
  {
    title: "Abgeschlossene Ausbildung",
    text: "Ohne abgeschlossene Mediationsausbildung nehmen wir niemanden auf.",
  },
  {
    title: "Geprüfte Angaben",
    text: "Ausbildung, Verbände und Titel prüfen wir, bevor ein Profil erscheint. Anwaltliche Zulassungen gleichen wir mit dem amtlichen Anwaltsverzeichnis ab.",
  },
  {
    title: "Persönlich kennengelernt",
    text: "Wir sprechen mit jeder Person, bevor wir sie vermitteln.",
  },
  {
    title: "Zertifiziert nur mit Nachweis",
    text: "„Zertifizierter Mediator“ ist eine geschützte Bezeichnung. Im Profil steht sie nur, wenn wir sie geprüft haben.",
  },
];

export function SoPruefenWir() {
  return (
    <section id="pruefung" className="section section-accent scroll-mt-20">
      <div className="container">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Auswahl</p>
          <h2 className="heading-2">So prüfen wir, wer ins Verzeichnis kommt</h2>
          <p className="mt-5 text-lg leading-8 text-neutral-600">
            Eine feste Mindestzahl an Fällen verlangen wir nicht. Wie viel Erfahrung jemand mitbringt, sehen Sie am
            Werdegang im Profil und merken es im Kennenlerngespräch.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRUEFUNG.map((p) => (
            <FeatureCard key={p.title} title={p.title} text={p.text} />
          ))}
        </div>
      </div>
    </section>
  );
}
