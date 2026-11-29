import { BEREICHE } from "@/lib/mediatoren";

// Suche auf der Startseite: Schwerpunkt + PLZ/Ort → /suche (Ergebnisse,
// Ratgeber, Wege). Bewusst kein Sprung direkt in die Registrierung.
// Ein GET-Formular, funktioniert ohne JavaScript. Nur Deutsch – /suche und
// das Verzeichnis gibt es nur auf Deutsch.
export function MediatorSuche() {
  return (
    <section className="section section-muted" aria-labelledby="mediator-suche-titel">
      <div className="container max-w-4xl">
        <div className="text-center">
          <div className="eyebrow mb-4 justify-center">Mediator:in finden</div>
          <h2 id="mediator-suche-titel" className="heading-2">
            Lieber mit einer Person vor Ort oder per Video?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-neutral-600">
            Wählen Sie, worum es geht, und wo Sie wohnen. Sie sehen geprüfte Mediator:innen, passende Ratgeber und
            Ihre Wege mit medipact – ohne sich vorher anzumelden.
          </p>
        </div>
        <form
          method="get"
          action="/suche"
          className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 rounded-3xl border border-neutral-200 bg-white p-4 shadow-sm sm:flex-row sm:items-end"
        >
          <label className="flex flex-1 flex-col gap-1.5 text-xs font-semibold text-neutral-600">
            Worum geht es?
            <select
              name="bereich"
              defaultValue=""
              className="h-12 rounded-full border border-neutral-200 bg-white px-4 text-sm font-normal text-neutral-900"
            >
              <option value="">Alle Schwerpunkte</option>
              {BEREICHE.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-1 flex-col gap-1.5 text-xs font-semibold text-neutral-600">
            PLZ oder Ort (optional)
            <input
              name="wo"
              placeholder="z. B. 60311 oder Frankfurt"
              autoComplete="postal-code"
              className="h-12 rounded-full border border-neutral-200 bg-white px-4 text-sm font-normal text-neutral-900"
            />
          </label>
          <button
            type="submit"
            className="h-12 rounded-full bg-accent-600 px-7 text-sm font-semibold text-white transition-colors hover:bg-accent-700"
          >
            Suchen
          </button>
        </form>
      </div>
    </section>
  );
}
