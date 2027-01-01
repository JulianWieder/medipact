"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { LocaleLink } from "@/app/components/ui/LocaleLink";
import { animate, useMotionValue, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useTranslations } from "next-intl";
import { akzent } from "@/app/components/ui/Akzent";
import { TabSwitcher, CrossfadePanel } from "@/app/components/ui/TabSwitcher";
import { useThemaWahl } from "@/app/components/themaWahl";
import { FeatureCard } from "@/app/components/ui/FeatureCard";
import { trennungPageContent } from "@/app/content/trennungPage";
import { nachbarschaftPageContent } from "@/app/content/nachbarschaftPage";
import { erbschaftPageContent } from "@/app/content/erbschaftPage";
import { odrPageContent } from "@/app/content/odrPage";
import { verbraucherPageContent } from "@/app/content/verbraucherPage";
import { arbeitsplatzPageContent } from "@/app/content/arbeitsplatzPage";
import trennungPhoto from "../../fotos/medi_trennung.jpg";
import nachbarnPhoto from "../../fotos/medi_nachbarn.jpg";
import erbschaftPhoto from "../../fotos/medi_Erbe.jpg";
import geschaeftPhoto from "../../fotos/medi_buiness.jpg";
import verbraucherPhoto from "../../fotos/kosten.jpg";
import arbeitsplatzPhoto from "../../fotos/medi_karriere.jpg";

type ThemaContent = {
  eyebrow: string;
  title: string;
  intro: string;
  features: { title: string; text: string }[];
};

type Thema = {
  key: string;
  href: string;
  image: StaticImageData;
  content: ThemaContent;
};

// Tab-Labels stehen in messages/*.json unter home.themen.tabs. Die
// Tab-Inhalte kommen auf Deutsch aus den Content-Dateien der Detailseiten
// (eine Quelle); eine Sprache ohne eigene Detailseiten-Inhalte (en) legt
// eyebrow/title/intro/features direkt im Tab-Eintrag ab und überschreibt so.
type ThemaMessages = { key: string; label: string } & Partial<ThemaContent>;

const themen: Thema[] = [
  {
    key: "trennung",
    href: "/scheidungsmediation",
    image: trennungPhoto,
    content: trennungPageContent,
  },
  {
    key: "nachbarschaft",
    href: "/konflikte/nachbarschaft",
    image: nachbarnPhoto,
    content: nachbarschaftPageContent,
  },
  {
    key: "erbschaft",
    href: "/konflikte/erbschaft",
    image: erbschaftPhoto,
    content: erbschaftPageContent,
  },
  {
    key: "odr",
    href: "/konflikte/odr",
    image: geschaeftPhoto,
    content: odrPageContent,
  },
  {
    key: "verbraucher",
    href: "/konflikte/verbraucher",
    image: verbraucherPhoto,
    content: verbraucherPageContent,
  },
  {
    key: "arbeitsplatz",
    href: "/konflikte/arbeitsplatz",
    image: arbeitsplatzPhoto,
    content: arbeitsplatzPageContent,
  },
];

const begrenzt = (x: number) => Math.max(0, Math.min(1, x));
const sanft = (x: number) => x * x * (3 - 2 * x);

// Schräger Schnitt durchs Foto. Die Hälften überlappen um 0,4 %, sonst bliebe
// im zusammengefügten Bild eine Haarlinie stehen.
const SCHNITT = [
  "polygon(0 0, 58.2% 0, 42.2% 100%, 0 100%)",
  "polygon(57.8% 0, 100% 0, 100% 100%, 41.8% 100%)",
];

/** `weg` = Scrollstand (0 getrennt, 1 ein Bild), `wechsel` = Fortschritt nach
 *  einem Themenwechsel. Nur transform/opacity, direkt am Element. */
function zeichne(wurzel: HTMLElement, thema: string, weg: number, wechsel: number) {
  const bild = Math.min(weg, begrenzt(wechsel / 0.75));
  const r = 1 - sanft(bild);
  wurzel.querySelectorAll<HTMLElement>("[data-haelfte]").forEach((el, i) => {
    const s = i === 0 ? -1 : 1;
    el.style.transform = `translate(${s * 5 * r}%, ${s * 16 * r}%) rotate(${s * 5 * r}deg)`;
    el.style.opacity = String(begrenzt(wechsel * 5));
  });
  wurzel.querySelectorAll<HTMLElement>("[data-schild]").forEach((el) => {
    el.style.opacity = String(begrenzt(r * 4));
  });
  const rahmen = wurzel.querySelector<HTMLElement>("[data-rahmen]");
  if (rahmen) rahmen.style.opacity = String(begrenzt((bild - 0.8) / 0.2));
  const vorher = wurzel.querySelector<HTMLElement>("[data-vorher]");
  if (vorher) vorher.style.opacity = String(weg * (1 - begrenzt(wechsel * 2.5)));

  // Karten fächern sich aus einem Stapel auf. Die alten Karten blenden beim
  // Wechsel noch aus (CrossfadePanel) und bleiben deshalb unberührt.
  const faecher = Math.min(weg, begrenzt((wechsel - 0.35) / 0.65));
  wurzel.querySelectorAll<HTMLElement>(`[data-karte="${thema}"]`).forEach((el, i) => {
    const k = 1 - sanft(begrenzt((faecher - i * 0.1) / 0.8));
    el.style.transform = `translateY(${-i * 88 * k}%) rotate(${[-1.5, 2.5, -3.5][i % 3] * k}deg)`;
  });
}

/**
 * Homepage "Themen" section, built on the standard TabSwitcher +
 * CrossfadePanel pattern (see app/components/ui/TabSwitcher.tsx).
 * Page-specific part is just the tab list/content + the two-panel
 * (image + text) layout.
 *
 * Effekt: Das Foto liegt in zwei Hälften auseinander (Sie / die andere Seite)
 * und fügt sich beim Scrollen und bei jedem Themenwechsel zu einem Bild. Das
 * Markup ist der fertige Zustand; bei reduzierter Bewegung bleibt es dabei.
 */
export function ThemenTabs() {
  const t = useTranslations("home.themen");
  const tabMessages = t.raw("tabs") as ThemaMessages[];
  const seiten = useTranslations("home.kampagnen");
  const [active, setActive] = useState(0);
  const [vorher, setVorher] = useState(0);
  const waehlen = (n: number) => {
    if (n === active) return;
    setVorher(active);
    setActive(n);
  };
  // Folgt der Wahl aus der Themenbühne, eigene Klicks bleiben möglich.
  const wahl = useThemaWahl();
  const [gefolgt, setGefolgt] = useState(wahl);
  if (wahl !== gefolgt) {
    setGefolgt(wahl);
    const n = themen.findIndex((thema) => thema.href === wahl);
    if (n >= 0) waehlen(n);
  }
  const tabs = themen.map((thema) => {
    const m = tabMessages.find((tab) => tab.key === thema.key);
    return {
      ...thema,
      label: m?.label ?? thema.key,
      content: {
        eyebrow: m?.eyebrow ?? thema.content.eyebrow,
        title: m?.title ?? thema.content.title,
        intro: m?.intro ?? thema.content.intro,
        features: m?.features ?? thema.content.features,
      },
    };
  });
  const thema = tabs[active];

  const wurzel = useRef<HTMLDivElement>(null);
  const foto = useRef<HTMLDivElement>(null);
  const bewegt = useRef(false);
  const gezeigt = useRef(thema.key);
  // Wer selbst ein Thema wählt, bekommt das Bild fertig, egal wie weit gescrollt ist.
  const geklickt = useRef(false);
  const { scrollYProgress } = useScroll({ target: foto, offset: ["start 0.72", "start 0.27"] });
  const weg = useSpring(scrollYProgress, { stiffness: 260, damping: 36, mass: 0.6 });
  const wechsel = useMotionValue(1);
  const neu = () => {
    if (bewegt.current && wurzel.current) {
      zeichne(wurzel.current, gezeigt.current, geklickt.current ? 1 : begrenzt(weg.get()), wechsel.get());
    }
  };
  useMotionValueEvent(weg, "change", neu);
  useMotionValueEvent(wechsel, "change", neu);

  useEffect(() => {
    if (!wurzel.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    bewegt.current = true;
    zeichne(wurzel.current, gezeigt.current, begrenzt(weg.get()), wechsel.get());
  }, [weg, wechsel]);

  // Vor dem ersten Bild des neuen Themas zurücksetzen, sonst blitzt es fertig auf.
  useLayoutEffect(() => {
    if (gezeigt.current === thema.key) return;
    gezeigt.current = thema.key;
    if (!bewegt.current) return;
    wechsel.set(0);
    const lauf = animate(wechsel, 1, { duration: 1.2, ease: "linear" });
    return () => lauf.stop();
  }, [thema.key, wechsel]);

  return (
    <section className="section section-muted overflow-x-clip border-y border-neutral-200">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <div className="eyebrow mb-4">{t("eyebrow")}</div>
          <h2 className="heading-2">{t.rich("title", { v: akzent })}</h2>
        </div>

        <TabSwitcher
          ariaLabel={t("ariaLabel")}
          tabs={tabs.map((tab) => ({ key: tab.key, label: tab.label }))}
          activeIndex={active}
          onChange={(n) => {
            geklickt.current = true;
            waehlen(n);
          }}
        />

        <div ref={wurzel} className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div ref={foto} className="relative mx-auto aspect-[4/3] w-full max-w-xl">
            <div
              data-rahmen=""
              aria-hidden="true"
              className="absolute inset-0 rounded-[2rem] shadow-xl shadow-neutral-900/10 ring-1 ring-neutral-200"
            />
            <div data-vorher="" aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[2rem] opacity-0">
              <Image
                src={tabs[vorher].image}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 576px"
                className="object-cover"
              />
            </div>
            {SCHNITT.map((clipPath, i) => (
              <div
                key={clipPath}
                data-haelfte=""
                aria-hidden={i === 1 || undefined}
                className="absolute inset-0 overflow-hidden rounded-[2rem]"
                style={{ clipPath }}
              >
                <Image
                  key={thema.key}
                  src={thema.image}
                  alt={i === 0 ? thema.content.title : ""}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1024px) 100vw, 576px"
                  className="object-cover"
                />
                <span
                  data-schild=""
                  aria-hidden="true"
                  className={`absolute rounded-full px-3.5 py-1 text-sm font-bold opacity-0 ${
                    i === 0
                      ? "left-5 top-5 bg-white text-neutral-900"
                      : "bottom-5 right-5 bg-accent-700 text-white"
                  }`}
                >
                  {seiten(i === 0 ? "seiteA" : "seiteB")}
                </span>
              </div>
            ))}
          </div>

          <div className="relative min-h-[360px]">
            <CrossfadePanel activeKey={thema.key}>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent-700">
                {thema.content.eyebrow}
              </div>
              <h3 className="mt-3 text-xl font-bold text-neutral-900 sm:text-2xl">
                {thema.content.title}
              </h3>
              <p className="mt-4 leading-relaxed text-neutral-600">
                {thema.content.intro}
              </p>

              <div className="mt-6 grid gap-3">
                {/* max. 3 Karten im Tab – die volle Liste steht auf der Detailseite */}
                {thema.content.features.slice(0, 3).map((f, i) => (
                  <div key={f.title} data-karte={thema.key} className="relative" style={{ zIndex: 3 - i }}>
                    <FeatureCard title={f.title} text={f.text} />
                  </div>
                ))}
              </div>

              <LocaleLink
                href={thema.href}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-700 hover:underline"
              >
                {t("moreLink", { label: thema.label })} →
              </LocaleLink>
            </CrossfadePanel>
          </div>
        </div>
      </div>
    </section>
  );
}
