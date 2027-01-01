import Image, { type StaticImageData } from "next/image";
import { ArrowLink } from "@/app/components/ui/ArrowLink";

/**
 * Ruhepunkt zwischen Info-Abschnitten: ein Foto, das ins Dunkle ausläuft,
 * daneben ein einziger Satz. Höchstens einmal pro Seite.
 *
 * Bildwahl: Zeigt das Foto beide Konfliktparteien, müssen beide gleich hell
 * bleiben. Deshalb endet der Verlauf am linken Bildrand, statt über eine
 * der Personen zu laufen. Unter lg steht das Foto über dem Text.
 */
export function SatzBand({
  bild,
  bildAlt,
  eyebrow,
  satz,
  link,
}: {
  bild: StaticImageData;
  bildAlt: string;
  eyebrow: string;
  satz: string;
  link: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-neutral-950 lg:flex lg:min-h-[28rem] lg:items-center">
      <div className="relative h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58%]">
        <Image
          src={bild}
          alt={bildAlt}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover object-[50%_25%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent to-35% lg:bg-gradient-to-r lg:to-12%"
        />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-14 pt-6 lg:px-8 lg:py-16">
        <div className="lg:w-[38%]">
          <div className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-accent-300">
            {eyebrow}
          </div>
          <p className="mt-4 border-l-[3px] border-accent-300 pl-5 font-display text-3xl font-semibold leading-[1.2] tracking-tight text-white lg:pl-6 lg:text-4xl xl:text-[2.75rem]">
            {satz}
          </p>
          <div className="mt-6 pl-[23px] lg:pl-[27px]">
            <ArrowLink href={link.href} tone="light">
              {link.label}
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
