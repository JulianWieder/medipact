import type { Metadata } from "next";
import { EinladungsAssistent } from "@/app/components/EinladungsAssistent";
import { SatzTausch } from "@/app/components/ui/InhaltsBilder";
import { JsonLd } from "@/app/components/JsonLd";
import { RatgeberLinks } from "@/app/components/RatgeberLinks";
import { einladungArtikel } from "@/app/content/werkzeugArtikel";
import { VertiefungTemplate } from "@/app/components/templates/VertiefungTemplate";
import { ArrowLink } from "@/app/components/ui/ArrowLink";
import { hilfetelefone } from "@/app/content/eignungscheck";
import nachdenklichPhoto from "@/fotos/medi_einordnen.jpg";
import { pageMetadata } from "@/lib/seo";

// Neu seit 25.12.2026. Die Gegenstelle für Eingeladene ist /eingeladen: Kosten,
// Gültigkeit und Ablauf der Einladung müssen auf beiden Seiten gleich lauten.

export const metadata: Metadata = pageMetadata({
  title: "Andere Seite zur Mediation einladen: Vorlage und Tipps",
  description:
    "Wie Sie die andere Seite für eine Mediation gewinnen: gute und schlechte Sätze, fertige Nachricht zum Kopieren und was Sie bei einem Nein tun können.",
  path: "/andere-seite-einladen",
});

const saetze = [
  {
    statt: "Du bist ja nicht bereit, normal zu reden.",
    besser: "Wir kommen allein gerade nicht weiter. Ich würde es gern mit Unterstützung versuchen.",
  },
  {
    statt: "Entweder Mediation oder ich gehe zum Anwalt.",
    besser: "Ich möchte das ohne Gericht klären, wenn es geht. Schaust du es dir einmal an?",
  },
  {
    statt: "Dann sagt dir mal jemand Neutrales, dass du falschliegst.",
    besser: "Niemand entscheidet über uns. Am Ende gilt nur, was wir beide wollen.",
  },
];

const einwaende = [
  {
    q: "„Die Mediatorin ist doch auf deiner Seite.“",
    a: "Ist sie nicht. Sie ist beiden Seiten gleich verpflichtet, gibt keinen Rechtsrat und entscheidet nichts. Wer den Fall anlegt, hat dadurch keinen Vorteil.",
  },
  {
    q: "„Das kostet nur Geld.“",
    a: "Das Konto und das Ansehen der Einladung sind kostenlos. Kosten entstehen erst, wenn beide Seiten freischalten, und der Festpreis steht vorher fest. Bei Erbschaft und bei geschäftlichen Konflikten zahlt nur, wer den Fall anlegt. Sonst können Sie den Anteil der anderen Seite auch freiwillig übernehmen.",
  },
  {
    q: "„Dann bin ich an etwas gebunden.“",
    a: "Nein. Mediation ist freiwillig, beide können jederzeit aussteigen. Gebunden ist man erst, wenn man eine Vereinbarung unterschreibt.",
  },
  {
    q: "„Ich will erst mit einem Anwalt sprechen.“",
    a: "Das ist in Ordnung und schließt Mediation nicht aus. Beide Seiten können sich vorher und währenddessen anwaltlich beraten lassen.",
  },
];

const beiNein = [
  "Fragen Sie nach dem Grund, ohne zu widersprechen. Oft geht es um Kosten, Zeit oder die Sorge, überrumpelt zu werden.",
  "Lassen Sie Zeit. Ein Nein direkt nach einem Streit ist selten das letzte Wort. Fragen Sie nach einigen Tagen einmal nach, nicht täglich.",
  "Bieten Sie einen kleineren Schritt an: nur ein Thema klären oder nur die Seite für Eingeladene ansehen.",
  "Bleibt es beim Nein, ist Mediation nicht möglich. Dann helfen eine Beratungsstelle, eine Schlichtung oder anwaltlicher Rat.",
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: einwaende.map((e) => ({
    "@type": "Question",
    name: e.q.replace(/[„“]/g, ""),
    acceptedAnswer: { "@type": "Answer", text: e.a },
  })),
};

export default function AndereSeiteEinladenPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <VertiefungTemplate
        bild={nachdenklichPhoto}
        bildAlt="Frau sitzt nachdenklich mit dem Telefon vor ihrem Laptop"
        breadcrumb="Andere Seite einladen"
        eyebrow="Der schwerste Schritt"
        titel="Die andere Seite einladen."
        intro="Mediation geht nur zu zweit. Wie Sie das Thema ansprechen, ohne den Streit neu anzufachen, und was Sie tun können, wenn die Antwort Nein lautet."
        cta="Fall kostenlos anlegen"
        zweiterLink={{ label: "So läuft es ab", href: "/ablauf" }}
        schlussTitel="Sie müssen nicht warten, bis beide so weit sind."
        schlussText="Sie können Ihren Fall zuerst allein anlegen. Die andere Seite wird danach sachlich und ohne Vorwürfe eingeladen."
      >
        <section className="section section-base">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <h2 className="heading-2">Der erste Satz entscheidet viel</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-700">
              Wer sich angegriffen fühlt, sagt Nein, auch zu einem guten Vorschlag. Sprechen Sie
              von sich und von der gemeinsamen Lage, nicht von den Fehlern der anderen Seite.
            </p>
            <dl className="mt-12 divide-y divide-neutral-200 border-y border-neutral-200">
              {saetze.map((satz) => (
                <SatzTausch key={satz.statt} className="grid gap-4 overflow-x-clip py-7 md:grid-cols-[2fr_3fr] md:gap-12">
                  <div>
                    <dt className="text-sm font-semibold text-neutral-600">Lieber nicht</dt>
                    <dd className="mt-1 leading-7 text-neutral-600">
                      <span
                        data-teil="alt"
                        className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1.5px] bg-[position:0_55%] bg-no-repeat"
                      >
                        „{satz.statt}“
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-accent-700">Besser</dt>
                    <dd data-teil="neu" className="mt-1 text-xl font-semibold leading-8 text-neutral-900">
                      „{satz.besser}“
                    </dd>
                  </div>
                </SatzTausch>
              ))}
            </dl>
          </div>
        </section>

        <EinladungsAssistent />

        <section className="section section-base">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <h2 className="heading-2">Was die andere Seite oft einwendet</h2>
            <div className="mt-10 divide-y divide-neutral-200 rounded-3xl border border-neutral-200 bg-white">
              {einwaende.map((e) => (
                <details key={e.q} className="group px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-neutral-900">
                    {e.q}
                    <span className="text-accent-700 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-7 text-neutral-700">{e.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-8">
              <ArrowLink href="/eingeladen">Infoseite für Eingeladene, zum Weiterschicken</ArrowLink>
            </p>
          </div>
        </section>

        <section className="section section-muted border-y border-neutral-200">
          <div className="mx-auto grid max-w-5xl gap-12 px-6 lg:grid-cols-[3fr_2fr] lg:gap-16 lg:px-8">
            <div>
              <h2 className="heading-2">Wenn die Antwort Nein ist</h2>
              <ul className="mt-6 space-y-4 text-neutral-700">
                {beiNein.map((punkt) => (
                  <li key={punkt} className="flex gap-3 leading-7">
                    <span aria-hidden="true" className="font-bold text-accent-700">
                      •
                    </span>
                    {punkt}
                  </li>
                ))}
              </ul>
              <p className="mt-6 leading-7 text-neutral-700">
                Achten Sie auf laufende Fristen: Eine unbeantwortete Einladung hält die Verjährung
                nicht an. Im Zweifel hilft anwaltlicher Rat.
              </p>
            </div>
            <aside className="self-start rounded-2xl border border-red-200 bg-red-50 p-6 text-neutral-800">
              <h2 className="text-lg font-bold text-neutral-900">Wann Sie nicht einladen sollten</h2>
              <p className="mt-3 leading-7">
                Wenn Sie bedroht werden, Gewalt erleben oder Angst vor der anderen Seite haben, ist
                Mediation nicht der richtige Weg. Bei Gefahr rufen Sie die Polizei unter{" "}
                <a href="tel:110" className="font-semibold underline">
                  110
                </a>
                .
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                {hilfetelefone.filter((h) => h.tel !== "110").map((h) => (
                  <li key={h.tel}>
                    {h.label}:{" "}
                    <a href={`tel:${h.tel}`} className="whitespace-nowrap font-semibold underline">
                      {h.nummer}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <RatgeberLinks gruppen={einladungArtikel} />
      </VertiefungTemplate>
    </>
  );
}
