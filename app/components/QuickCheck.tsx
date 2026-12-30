"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowLink } from "@/app/components/ui/ArrowLink";
import { MANDEXIS_ANWALT_URL } from "@/lib/mandexis";
import { hilfetelefone } from "@/app/content/eignungscheck";

type Answer = "yes" | "maybe" | "no";

type Question = {
  text: string;
  hint?: string;
};

// Fragentexte liegen in messages/*.json unter quickCheck.questions (die
// psychologische Begründung je Frage steht dort nicht, nur hier):
//   1. Foot-in-the-door: konkretes Verhalten statt abstrakter Bereitschaft.
//   2. Perspective-Taking: prüft Empathie- statt Schuldfrage.
//   3. Miracle Question (lösungsfokussierte Mediation): macht Motivation spürbar.
//   4. Psychologische Sicherheit statt reiner Gefühlsfrage.
//   5. Sunk-Cost / Konsistenz: macht investierte Energie bewusst.
//   6. Red-Flag-Frage, direkt gestellt statt verharmlost.
//
// Bei Red-Flag-Fragen ist "Ja" das negative Signal – wird intern umgedreht.
const GEFAHR_FRAGE = 5;
const INVERTED_QUESTIONS = new Set([GEFAHR_FRAGE]);

/**
 * Schnell-Check auf der Startseite und /konflikte, darunter der Verweis auf
 * den ausführlichen Check (/eignungscheck). Auf diesen Seiten keinen
 * EignungscheckTeaser daneben setzen.
 *
 * Bei Drohungen/Angst: zuerst die Hilfetelefone, darunter nur ein
 * zurückhaltender Textlink zur Anwaltssuche bei mandexis, kein Angebot von
 * medipact. Auch "Unsicher" zählt hier als Warnzeichen.
 */
export default function QuickCheck() {
  const t = useTranslations("quickCheck");
  const questions = t.raw("questions") as Question[];
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);

  // Rohantworten speichern, erst bei der Auswertung umdrehen: so zeigt
  // "Zurück" die Antwort, die wirklich angeklickt wurde.
  function answer(value: Answer) {
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = value;
      return next;
    });
    setStep(step + 1);
  }

  function restart() {
    setAnswers([]);
    setStep(0);
  }

  function getResult() {
    const normalized = answers.map((a, i) =>
      INVERTED_QUESTIONS.has(i) && a !== "maybe" ? (a === "yes" ? "no" : "yes") : a,
    );
    const yes = normalized.filter((a) => a === "yes").length;
    const no = normalized.filter((a) => a === "no").length;

    // Erst ab zwei Nein: ein einzelnes heißt nur "noch unklar", sonst
    // schickt der Check Mediationsfälle zu früh zum Anwalt.
    if (no >= 2) return "not_suitable";
    if (no === 0 && yes >= 4) return "suitable";
    return "unclear";
  }

  const result = getResult();
  const currentQuestion = questions[step];

  const done = step >= questions.length;
  const gefahr = done && answers[GEFAHR_FRAGE] !== "no";
  const options: { value: Answer; label: string }[] = [
    { value: "yes", label: t("yes") },
    { value: "maybe", label: t("maybe") },
    { value: "no", label: t("no") },
  ];
  const outcome = {
    suitable: { key: "suitable", tone: "text-accent-700", button: "btn-primary" },
    unclear: { key: "unclear", tone: "text-neutral-800", button: "btn-primary" },
    not_suitable: { key: "notSuitable", tone: "text-red-700", button: "btn-secondary" },
  }[result];
  // Nur einblenden, kein Ausblenden: sonst stünde die alte Frage noch da,
  // während die Buttons schon die nächste beantworten.
  const enter = {
    // Vor der ersten Antwort nie: das Server-HTML soll sofort lesbar sein.
    initial: reduce || answers.length === 0 ? false : { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
  };

  return (
    <section id="schnellcheck" className="section section-base">
      <div className="container max-w-3xl text-center">
        <p className="eyebrow mb-4 justify-center">{t("eyebrow")}</p>
        <h2 className="heading-2">{t("title")}</h2>

        <div className="mt-10 overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-xl shadow-neutral-900/5">
          <div className="h-1.5 bg-neutral-100" aria-hidden="true">
            <div
              className="h-full origin-left bg-accent-500 transition-transform duration-500 motion-reduce:transition-none"
              style={{ transform: `scaleX(${step / questions.length})` }}
            />
          </div>

          <div className="flex min-h-[25rem] flex-col p-6 sm:min-h-[21rem] sm:p-10">
            <div
              aria-live="polite"
              className="flex flex-1 flex-col items-center justify-center"
            >
              {gefahr ? (
                <motion.div key="gefahr" {...enter} className="w-full">
                  <p className="text-xl font-semibold leading-8 text-neutral-900 sm:text-2xl">
                    {t("danger.title")}
                  </p>
                  <p className="mx-auto mt-3 max-w-xl leading-7 text-neutral-700">
                    {t("danger.text")}
                  </p>
                  <ul className="mt-6 grid gap-3 text-left sm:grid-cols-3">
                    {hilfetelefone.map(({ tel, nummer }) => (
                      <li key={tel} className="rounded-2xl bg-red-50 p-4">
                        <div className="text-sm font-semibold text-neutral-700">
                          {t(`danger.phones.${tel}.label`)}
                        </div>
                        <a
                          href={`tel:${tel}`}
                          className="mt-1 block whitespace-nowrap text-xl font-black text-red-800 hover:underline"
                        >
                          {nummer}
                        </a>
                        <div className="mt-1 text-sm text-neutral-600">
                          {t(`danger.phones.${tel}.text`)}
                        </div>
                      </li>
                    ))}
                  </ul>
                  <p className="mx-auto mt-6 max-w-xl leading-7 text-neutral-700">
                    {t("danger.lawyer")}
                  </p>
                  <ArrowLink href={MANDEXIS_ANWALT_URL} className="mt-2">
                    {t("lawyer.cta")}
                  </ArrowLink>
                </motion.div>
              ) : done ? (
                <motion.p
                  key="result"
                  {...enter}
                  className={`text-xl font-semibold leading-8 sm:text-2xl ${outcome.tone}`}
                >
                  {t(`${outcome.key}.text`)}
                </motion.p>
              ) : (
                <motion.div key={step} {...enter}>
                  <p className="text-sm font-semibold text-accent-700">
                    {t("progress", { current: step + 1, total: questions.length })}
                  </p>
                  <p className="mt-4 text-lg leading-8 text-neutral-900 sm:text-xl">
                    {currentQuestion.text}
                  </p>
                  {currentQuestion.hint && (
                    <p className="mt-3 text-sm text-neutral-600">{currentQuestion.hint}</p>
                  )}
                </motion.div>
              )}
            </div>

            {gefahr ? null : done ? (
              <div className="mt-8">
                {result === "not_suitable" && (
                  <p className="mx-auto mb-6 max-w-xl leading-7 text-neutral-700">
                    {t("lawyer.text")}
                  </p>
                )}
                <div className="flex flex-wrap justify-center gap-3">
                  {result === "not_suitable" && (
                    <a href={MANDEXIS_ANWALT_URL} className="btn btn-primary">
                      {t("lawyer.cta")}
                    </a>
                  )}
                  <Link href="/kontakt" className={`btn ${outcome.button}`}>
                    {t(`${outcome.key}.cta`)}
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
                {options.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    // detail > 1 = Doppelklick: nicht gleich die nächste Frage mitbeantworten
                    onClick={(e) => e.detail <= 1 && answer(value)}
                    className={`btn btn-secondary px-2 py-4 sm:text-base ${
                      answers[step] === value ? "ring-2 ring-accent-500" : ""
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4 flex h-10 items-center justify-center gap-2">
              {step > 0 && (
                <button type="button" onClick={() => setStep(step - 1)} className="btn btn-ghost">
                  <span aria-hidden="true">←</span> {t("back")}
                </button>
              )}
              {done && (
                <button type="button" onClick={restart} className="btn btn-ghost">
                  {t("restart")}
                </button>
              )}
            </div>
          </div>
        </div>

        {!gefahr && (
          <div className="mt-8">
            <p className="mx-auto max-w-xl leading-7 text-neutral-700">{t("more.text")}</p>
            <ArrowLink href="/eignungscheck" className="mt-3">
              {t("more.cta")}
            </ArrowLink>
          </div>
        )}
      </div>
    </section>
  );
}
