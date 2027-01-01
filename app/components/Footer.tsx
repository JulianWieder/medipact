"use client";

import { REGISTRIEREN_URL } from "@/lib/nutzerbereich";
import type { ReactNode } from "react";
import UnlocalizedLink from "next/link";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { isMigratedLocalePath, type AppPathname } from "@/i18n/routing";
import { resetCookieConsent } from "@/app/components/CookieConsent";
import NewsletterSignup from "@/app/components/NewsletterSignup";
import { socialProfiles } from "@/app/content/social";
import { KARRIERE_ONLINE } from "@/app/karriere/status";

/**
 * Gleiches Problem wie im Header, gleiche Lösung: Der lokalisierte Link aus
 * @/i18n/navigation darf nur für Pfade benutzt werden, die wirklich unter
 * app/[locale]/ liegen (siehe MIGRATED_LOCALE_ROUTES in i18n/routing.ts).
 * Für alle anderen berechnet next-intl ein Locale-Präfix, das die Zielseite
 * nie wieder abstreift — das war die "/de/en/methode"-Schleife.
 *
 * Der Footer stand bis 10.08.2026 komplett auf dem lokalisierten Link,
 * obwohl KEIN einziger seiner Pfade migriert ist. Sichtbar wurde das nur im
 * /en-Zweig, weil im deutschen Default kein Präfix entsteht.
 */
function FooterLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (isMigratedLocalePath(href.split("#")[0])) {
    return (
      <Link href={href as AppPathname} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <UnlocalizedLink href={href} className={className}>
      {children}
    </UnlocalizedLink>
  );
}

// /konflikte/odr direkt, nicht die Weiterleitung /konflikte/geschaeft.
const KONFLIKT_LINKS = [
  { href: "/scheidungsmediation", key: "conflictsDivorce" },
  { href: "/konflikte/nachbarschaft", key: "conflictsNeighbour" },
  { href: "/konflikte/erbschaft", key: "conflictsInheritance" },
  { href: "/konflikte/odr", key: "conflictsBusiness" },
  { href: "/fuer-unternehmen", key: "conflictsCompanies" },
  { href: "/konflikte", key: "conflictsAll" },
] as const;

interface FooterProps {
  brandName?: string;
  tagline?: string;
  isDark?: boolean;
  email?: string;
  phone?: string;
}

export default function Footer({
  brandName = "medipact",
  tagline,
  isDark = false,
  email = "hallo@medipact.de",
  phone = " +49 1520 9942351",
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const t = useTranslations("footer");
  const resolvedTagline = tagline ?? t("tagline");

  return (
    <footer
      className={`${isDark ? "bg-neutral-950" : "bg-neutral-950"} text-white`}
    >
      {/* Brand statement. Seiten mit eigenem Schluss-CTA (#cta, z. B. alle
          MarketingPageTemplate-Seiten) blenden ihn aus – sonst stehen zwei
          dunkle CTA-Blöcke mit fast gleicher Aussage direkt untereinander.
          Siehe .footer-cta in globals.css. */}
      <div className="footer-cta border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent-400">
            {t("ctaEyebrow")}
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            {t("ctaTitle")}
          </h2>
          <UnlocalizedLink
            href={REGISTRIEREN_URL}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-accent-600 px-7 py-3.5 text-sm font-bold text-white transition hover:scale-[1.02] hover:bg-accent-500"
          >
            {t("ctaButton")}
            <span aria-hidden="true">→</span>
          </UnlocalizedLink>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        {/* Top Section */}
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2 md:gap-8 lg:grid-cols-6">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-bold tracking-tight">{brandName}</h3>
            <p className="mt-3 text-neutral-400">{resolvedTagline}</p>
            <div className="mt-4 space-y-2 text-sm text-neutral-400">
              <p>{email}</p>
              <p>{phone}</p>
            </div>
          </div>

          {/* Konflikte (13.11.2026). Alle vier Konfliktarten mit dem Suchbegriff
              als Linktext, auf jeder Seite: vorher fuehrte von den meisten
              Seiten nur das Header-Dropdown dorthin, und der Linktext auf
              /scheidungsmediation hiess fast ueberall "Mehr erfahren". */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-300">
              {t("conflictsHeading")}
            </h4>
            <ul className="mt-4 space-y-2 text-neutral-400">
              {KONFLIKT_LINKS.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href} className="transition hover:text-white">
                    {t(link.key)}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Produkt */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-300">
              {t("productHeading")}
            </h4>
            <ul className="mt-4 space-y-2 text-neutral-400">
              <li>
                <FooterLink href="/preise" className="transition hover:text-white">
                  {t("productPricing")}
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/methode" className="transition hover:text-white">
                  {t("productMethod")}
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/cases" className="transition hover:text-white">
                  {t("productCases")}
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/ratgeber" className="transition hover:text-white">
                  {t("productGuides")}
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/kostenrechner" className="transition hover:text-white">
                  {t("productCalculator")}
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/konflikt-logbuch" className="transition hover:text-white">
                  {t("productLogbook")}
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/eignungscheck" className="transition hover:text-white">
                  {t("productCheck")}
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/andere-seite-einladen" className="transition hover:text-white">
                  {t("productInvite")}
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/mediator-finden" className="transition hover:text-white">
                  {t("productFindMediator")}
                </FooterLink>
              </li>
            </ul>
          </div>

          {/* Unternehmen */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-300">
              {t("companyHeading")}
            </h4>
            <ul className="mt-4 space-y-2 text-neutral-400">
              <li>
                <FooterLink href="/about" className="transition hover:text-white">
                  {t("companyAbout")}
                </FooterLink>
              </li>
              {KARRIERE_ONLINE && (
                <li>
                  <FooterLink href="/karriere" className="transition hover:text-white">
                    {t("companyCareers")}
                  </FooterLink>
                </li>
              )}
              <li>
                <FooterLink href="/kontakt" className="transition hover:text-white">
                  {t("companyContact")}
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/eingeladen" className="transition hover:text-white">
                  {t("companyInvited")}
                </FooterLink>
              </li>
            </ul>
          </div>

          {/* Rechtlich */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-300">
              {t("legalHeading")}
            </h4>
            <ul className="mt-4 space-y-2 text-neutral-400">
              <li>
                <FooterLink href="/datenschutz" className="transition hover:text-white">
                  {t("legalPrivacy")}
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/agb" className="transition hover:text-white">
                  {t("legalTerms")}
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/impressum" className="transition hover:text-white">
                  {t("legalImprint")}
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/cookies" className="transition hover:text-white">
                  {t("legalCookies")}
                </FooterLink>
              </li>
              <li>
                <button
                  type="button"
                  onClick={resetCookieConsent}
                  className="text-left transition hover:text-white"
                >
                  {t("legalCookieSettings")}
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter: eigene Zeile, seit die Konflikte-Spalte die sechste
              Spalte belegt. */}
          <div className="md:col-span-2 lg:col-span-6 lg:max-w-md">
            <NewsletterSignup variant="footer" source="footer" />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 md:flex-row">
          <p className="text-sm text-neutral-500">
            &copy; {currentYear} {brandName}. {t("copyright")}
          </p>
          {/* Social-Icons nur, wenn ein Profil wirklich existiert — siehe
              app/content/social.ts. Vorher zeigten beide Links auf "#",
              während das Organization-Schema ein Twitter-Profil behauptete. */}
          {socialProfiles.length > 0 && (
            <div className="flex gap-6">
              {socialProfiles.map((profile) => (
                <a
                  key={profile.name}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="text-neutral-500 transition hover:text-white"
                >
                  <span className="sr-only">{profile.name}</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                    {profile.name === "Twitter" ? (
                      <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
                    ) : (
                      <path
                        fillRule="evenodd"
                        d="M16.338 16.338H13.67V12.16c0-.995-.017-2.292-1.393-2.292-1.394 0-1.609 1.088-1.609 2.212v4.258H8.004V9.339h2.52v1.104h.036c.351-.665 1.209-1.393 2.487-1.393 2.659 0 3.15 1.75 3.15 4.02v4.668zM4.446 8.119c-.895 0-1.622-.721-1.622-1.607a1.624 1.624 0 113.243 0c0 .886-.727 1.607-1.622 1.607zm13.52 0H15.03V16.338h2.936V8.119zM2.558 0h13.862c1.265 0 2.293 1.028 2.293 2.29v13.42c0 1.262-1.028 2.29-2.293 2.29H2.558c-1.264 0-2.29-1.028-2.29-2.29V2.29C.268 1.028 1.294 0 2.558 0z"
                        clipRule="evenodd"
                      />
                    )}
                  </svg>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Brand banner */}
        <div className="mt-10 flex justify-center border-t border-white/10 pt-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/og-image.png"
            alt="medipact – Mediation online"
            className="h-auto w-full max-w-2xl rounded-2xl"
          />
        </div>
      </div>
    </footer>
  );
}
