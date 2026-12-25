import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import { Breadcrumbs } from "@/app/components/ui/Breadcrumbs";
import { Button } from "@/app/components/ui/Button";
import { ArrowLink } from "@/app/components/ui/ArrowLink";
import { ImagePinHero } from "@/app/components/ui/ImagePinHero";
import { REGISTRIEREN_URL } from "@/lib/nutzerbereich";

/** Rahmen für Seiten, die ein Thema der Startseite vertiefen (/ablauf,
 *  /warum-mediation, /andere-seite-einladen): Foto-Hero, Abschnitte,
 *  Schluss-CTA mit id="cta". */
export function VertiefungTemplate({
  bild,
  bildAlt,
  breadcrumb,
  eyebrow,
  titel,
  intro,
  cta,
  zweiterLink,
  schlussTitel,
  schlussText,
  children,
}: {
  bild: StaticImageData;
  bildAlt: string;
  breadcrumb: string;
  eyebrow: string;
  titel: string;
  intro: string;
  cta: string;
  zweiterLink: { label: string; href: string };
  schlussTitel: string;
  schlussText: string;
  children: ReactNode;
}) {
  return (
    <main className="app-shell pt-0">
      <ImagePinHero image={bild} imageAlt={bildAlt} heightVh={115}>
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumbs items={[{ label: breadcrumb }]} />
            <p className="mb-3 text-sm font-semibold text-accent-300">{eyebrow}</p>
            <h1 className="text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl pineng:text-5xl">
              {titel}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-200">{intro}</p>
            <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
              <Button href={REGISTRIEREN_URL} external size="lg">
                {cta}
              </Button>
              <ArrowLink href={zweiterLink.href} tone="light" className="text-base">
                {zweiterLink.label}
              </ArrowLink>
            </div>
          </div>
        </div>
      </ImagePinHero>

      {children}

      <section id="cta" className="section section-strong text-center">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            {schlussTitel}
          </h2>
          <p className="mt-6 text-lg leading-8 text-neutral-300">{schlussText}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
            <Button href={REGISTRIEREN_URL} external size="lg">
              {cta}
            </Button>
            <ArrowLink href={zweiterLink.href} tone="light" className="text-base">
              {zweiterLink.label}
            </ArrowLink>
          </div>
        </div>
      </section>
    </main>
  );
}
