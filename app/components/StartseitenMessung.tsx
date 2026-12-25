"use client";

import { useEffect } from "react";
import { NUTZERBEREICH } from "@/lib/nutzerbereich";
import { OHNE_KLICKS } from "@/lib/startseitenMessung";

/** Zaehlt auf der Startseite, welche Abschnitte gesehen und wo Links
 *  angeklickt werden. Wie Seitenaufrufe.tsx: kein Cookie, kein Storage, keine
 *  Kennung, keine Query. Nicht gezaehlt werden Telefon- und fremde Links. */
function melden(abschnitt: string, ziel?: string) {
  const daten = JSON.stringify({ abschnitt, ziel });
  if (!navigator.sendBeacon?.("/api/startseite", daten)) {
    fetch("/api/startseite", { method: "POST", body: daten, keepalive: true }).catch(() => {});
  }
}

function abschnittVon(el: Element): string | undefined {
  const eigener = el.closest<HTMLElement>("[data-abschnitt]")?.dataset.abschnitt;
  if (eigener) return eigener;
  if (el.closest("main")) return undefined;
  if (el.closest("header")) return "kopfzeile";
  return el.closest("footer") ? "fusszeile" : undefined;
}

export function StartseitenMessung() {
  useEffect(() => {
    // Gesehen = eine Sekunde lang ueber der Mittellinie des Fensters.
    const warten = new Map<Element, number>();
    const beobachter = new IntersectionObserver(
      (eintraege) => {
        for (const { target, isIntersecting } of eintraege) {
          window.clearTimeout(warten.get(target));
          if (!isIntersecting) continue;
          warten.set(
            target,
            window.setTimeout(() => {
              beobachter.unobserve(target);
              melden((target as HTMLElement).dataset.abschnitt ?? "");
            }, 1000),
          );
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-abschnitt]").forEach((el) => beobachter.observe(el));

    const klick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const abschnitt = abschnittVon(link);
      if (!abschnitt || OHNE_KLICKS.includes(abschnitt)) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin && url.origin !== NUTZERBEREICH) return;
      // Sprungmarken auf der Startseite selbst sind kein Ziel.
      if (url.origin === window.location.origin && url.pathname === window.location.pathname) return;
      melden(abschnitt, url.pathname);
    };
    document.addEventListener("click", klick, true);

    return () => {
      warten.forEach((id) => window.clearTimeout(id));
      beobachter.disconnect();
      document.removeEventListener("click", klick, true);
    };
  }, []);

  return null;
}
