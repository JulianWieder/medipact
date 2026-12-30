// ── Ratgeber-Artikel: Index ────────────────────────────────────────────────
//
// Eine Datei pro Artikel in diesem Ordner. NEUEN ARTIKEL ANLEGEN:
//
//   1. Bestehende Artikel-Datei kopieren (z. B. wirtschaftsmediation.ts),
//      umbenennen nach dem gewünschten Slug und Inhalte anpassen.
//      Wichtig: `slug` muss dem Dateinamen entsprechen.
//   2. Unten importieren und in ratgeberArticles eintragen.
//
// Das war's — Übersichtsseite (/ratgeber), Artikelseite, Sitemap und
// Schema.org-Daten entstehen automatisch daraus. Ein neuer `category`-Wert
// erzeugt automatisch einen neuen Abschnitt auf der Übersichtsseite
// (Reihenfolge = erste Nennung in ratgeberArticles).
//
// Original verfasste Artikel (SEO-Content). NICHTS aus fremden Quellen
// kopieren — jeder Text ist eigenständig formuliert und auf medipact
// zugeschnitten. Keine erfundenen Statistiken; rechtliche Angaben vor
// Veröffentlichung gegenlesen.

import type { RatgeberArticle } from "./types";
import { article as mediationAlsKonfliktloesung } from "./mediation-als-konfliktloesung";
import { article as konfliktDokumentieren } from "./konflikt-dokumentieren";
// 15.10.2026 - erste Anleitung der Reihe "pro Konfliktart dokumentieren + Vorlage"
// mit Verweis aufs Konflikt-Logbuch.
import { article as mobbingTagebuchFuehren } from "./mobbing-tagebuch-fuehren";
import { article as akuterKonfliktWasTun } from "./akuter-konflikt-was-tun";
import { article as schwelenderKonflikt } from "./schwelender-konflikt";
// 16.10.2026 – Lexikon-Teil von /konflikte, siehe Kopf der Datei.
import { article as konfliktarten } from "./konfliktarten";
import { article as fuenfPhasenDerMediation } from "./5-phasen-der-mediation";
import { article as wasIstMediation } from "./was-ist-mediation";
import { article as wasIstEinMediator } from "./was-ist-ein-mediator";
import { article as mediationKosten } from "./mediation-kosten";
import { article as gerichtOderMediation } from "./gericht-oder-mediation";
// 03.09.2026 - emotionaler Einstiegstext fuer den Trennungs-Cluster:
// erst wie Naehe verloren geht, dann wie man in Wuerde auseinandergeht.
import { article as trennungInWuerde } from "./trennung-in-wuerde";
import { article as scheidungMediatorKosten } from "./scheidung-mediator-kosten";
import { article as sorgerechtUndUmgangsrecht } from "./sorgerecht-und-umgangsrecht";
import { article as sorgerechtVerlorenWasTun } from "./sorgerecht-verloren-was-tun";
import { article as ichWillMichTrennen } from "./ich-will-mich-trennen";
import { article as trennungVonEinemNarzissten } from "./trennung-von-einem-narzissten";
import { article as onlineDisputeResolution } from "./online-dispute-resolution";
import { article as wirtschaftsmediation } from "./wirtschaftsmediation";
// 19.12.2026 – Fallgeschichte Auftrag/Anzahlung (Verein vs. Schneiderin).
import { article as auftragSchiefgelaufenAnzahlung } from "./auftrag-schiefgelaufen-anzahlung";
import { article as kuendigungOhneGericht } from "./kuendigung-ohne-gericht";
import { article as erbstreitLoesenOhneGericht } from "./erbstreit-loesen-ohne-gericht";
import { article as pflichtteilEinfordern } from "./pflichtteil-einfordern";
import { article as wegStreitMediation } from "./weg-streit-mediation";
// Suchsprache-Artikel (31.07.2026): Titel = die Frage, die Betroffene
// eingeben. "Mediation" kommt darin bewusst nicht vor – wer so sucht, kennt
// das Wort nicht. Hintergrund in docs/ratgeber-suchsprache.md.
import { article as wasStehtMirBeiDerScheidungZu } from "./was-steht-mir-bei-der-scheidung-zu";
// 16.10.2026 – Blockade-Fall "einer will verkaufen, der andere nicht" (Trennung + Erbe).
import { article as hausVerkaufenEinerWillNicht } from "./haus-verkaufen-einer-will-nicht";
// 12.08.2026 – der Vertrag, den der medipact-Prozess inhaltlich produziert.
// Transaktionale Suchintention, siehe docs/kaufabsicht-scheidung.md.
import { article as scheidungsfolgenvereinbarung } from "./scheidungsfolgenvereinbarung";
import { article as trennungsvereinbarung } from "./trennungsvereinbarung";
import { article as werMussAusDerWohnung } from "./wer-muss-aus-der-wohnung";
import { article as trennungsjahrNachweisen } from "./trennungsjahr-nachweisen";
import { article as geschwisterStreitenUmsErbe } from "./geschwister-streiten-ums-erbe";
// 30.12.2026 – Fallgeschichte + Weg hinaus (Keywordplan E3).
import { article as erbengemeinschaftAufloesen } from "./erbengemeinschaft-aufloesen";
import { article as heckeNachbarHoehe } from "./hecke-nachbar-hoehe";
import { article as kaminNachbarRauch } from "./kamin-nachbar-rauch";

// 14.11.2026 – SEO-Konsolidierung: konflikt-journal, nachbar-laerm-was-tun,
// nachbarschaftsstreit-was-tun, einvernehmliche-scheidung, scheidung-ohne-
// anwalt, haus-bei-scheidung, scheidung-ohne-rosenkrieg, vermoegens-
// auseinandersetzung, mediation-im-unternehmen, mediation-am-arbeitsplatz und
// erbengemeinschaft-blockade sind hier ausgetragen und leiten per 301 weiter
// (next.config.ts). Die Dateien bleiben liegen, bis entschieden ist, was von
// ihrem Inhalt in die Zielseiten wandert.

export type { RatgeberArticle, RatgeberBlock, RatgeberFaq } from "./types";

/** Alle Artikel; Reihenfolge bestimmt die Sortierung innerhalb der Kategorien. */
export const ratgeberArticles: RatgeberArticle[] = [
  // 14.12.2026: Kategorie "Mediation" steht auf /ratgeber jetzt vorn. Darin
  // zuerst die allgemeinen Artikel (was, wie, wer, was kostet es), dann die
  // Werkzeuge für den eigenen Konflikt.
  wasIstMediation,
  fuenfPhasenDerMediation,
  wasIstEinMediator,
  mediationKosten,
  gerichtOderMediation,
  mediationAlsKonfliktloesung,
  konfliktarten,
  akuterKonfliktWasTun,
  schwelenderKonflikt,
  konfliktDokumentieren,
  mobbingTagebuchFuehren,
  // Die Suchsprache-Artikel stehen bewusst VORNE in ihrer Kategorie: Sie
  // sind der Einstieg für Betroffene, die den Begriff "Mediation" noch gar
  // nicht kennen. Die Verfahrens-Artikel folgen dahinter.
  wasStehtMirBeiDerScheidungZu,
  // Die drei Vertrags- und Verfahrensartikel (12.08.2026) stehen in der
  // Reihenfolge, in der Betroffene sie brauchen: erst die Trennungszeit, dann
  // die Regelung der Folgen, dann die Frage nach dem Anwalt.
  trennungsvereinbarung,
  scheidungsfolgenvereinbarung,
  hausVerkaufenEinerWillNicht,
  werMussAusDerWohnung,
  trennungsjahrNachweisen,
  trennungInWuerde,
  scheidungMediatorKosten,
  sorgerechtUndUmgangsrecht,
  sorgerechtVerlorenWasTun,
  ichWillMichTrennen,
  trennungVonEinemNarzissten,
  geschwisterStreitenUmsErbe,
  erbengemeinschaftAufloesen,
  erbstreitLoesenOhneGericht,
  pflichtteilEinfordern,
  heckeNachbarHoehe,
  kaminNachbarRauch,
  wegStreitMediation,
  onlineDisputeResolution,
  wirtschaftsmediation,
  auftragSchiefgelaufenAnzahlung,
  kuendigungOhneGericht,
];

export const ratgeberBySlug: Record<string, RatgeberArticle> = Object.fromEntries(
  ratgeberArticles.map((a) => [a.slug, a]),
);

/** Artikel nach Kategorie gruppiert (Reihenfolge = erste Nennung im Array). */
export const ratgeberCategories: { category: string; articles: RatgeberArticle[] }[] = (() => {
  const order: string[] = [];
  const byCategory = new Map<string, RatgeberArticle[]>();
  for (const a of ratgeberArticles) {
    if (!byCategory.has(a.category)) {
      order.push(a.category);
      byCategory.set(a.category, []);
    }
    byCategory.get(a.category)!.push(a);
  }
  return order.map((category) => ({ category, articles: byCategory.get(category)! }));
})();
