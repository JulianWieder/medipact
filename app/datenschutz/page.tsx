import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutzerklärung – medipact",
  description: "Datenschutzerklärung der medipact Plattform für strukturierte Online-Mediation.",
  robots: "noindex",
};

function Section({
  title,
  id,
  children,
}: {
  title: string;
  /** Anker, z. B. "logbuch" für medipact.de/datenschutz#logbuch. */
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={id ? "scroll-mt-28" : undefined}>
      <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-neutral-400">
        {title}
      </h2>
      <div className="space-y-3 text-base leading-7 text-neutral-600">{children}</div>
    </section>
  );
}

export default function DatenschutzPage() {
  return (
    <main className="app-shell pt-[73px]">
      <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
        <h1 className="heading-1 mb-2">Datenschutzerklärung</h1>
        <p className="mb-12 text-sm text-neutral-500">Stand: Dezember 2026</p>

        <div className="space-y-10">

          <Section title="1. Verantwortlicher">
            <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
            <p className="font-medium text-neutral-900">
              medipact · Julian Wieder
              <br />
              Ernst-Ludwig-Allee 14
              <br />
              63303 Dreieich
              <br />
              Deutschland
            </p>
            <p>
              E-Mail:{" "}
              <a
                href="mailto:hallo@medipact.de"
                className="text-accent-700 hover:underline"
              >
                hallo@medipact.de
              </a>
            </p>
          </Section>

          <Section title="2. Allgemeine Hinweise">
            <p>
              Der Schutz Ihrer personenbezogenen Daten ist uns ein wichtiges
              Anliegen. Wir verarbeiten Ihre Daten ausschließlich auf Grundlage
              der gesetzlichen Bestimmungen, insbesondere der
              Datenschutz-Grundverordnung (DSGVO) und des
              Bundesdatenschutzgesetzes (BDSG).
            </p>
            <p>
              Diese Datenschutzerklärung erläutert, welche Daten wir bei der
              Nutzung von medipact.de erheben, wie wir sie verwenden und welche
              Rechte Ihnen in diesem Zusammenhang zustehen.
            </p>
          </Section>

          <Section title="3. Erhebung und Verarbeitung personenbezogener Daten">
            <p>
              Wir erheben personenbezogene Daten, wenn Sie unsere Plattform
              nutzen, sich registrieren oder mit uns in Kontakt treten.
              Insbesondere verarbeiten wir:
            </p>
            <ul className="ml-5 list-disc space-y-1">
              <li>Kontaktdaten (Name, E-Mail-Adresse, Telefonnummer)</li>
              <li>
                Inhalte, die im Rahmen eines Mediationsfalls eingegeben oder
                ausgetauscht werden
              </li>
              <li>
                technische Zugriffsdaten in den Protokollen unseres Webservers
                (IP-Adresse, Zeitpunkt, aufgerufene Adresse, Browsertyp – siehe
                Abschnitt 7)
              </li>
              <li>
                Zahlungsdaten, sofern eine kostenpflichtige Leistung gebucht
                wird
              </li>
            </ul>
          </Section>

          <Section title="4. Zweck und Rechtsgrundlage der Verarbeitung">
            <p>
              Die Verarbeitung erfolgt zur Erbringung der vertraglich
              vereinbarten Mediationsleistungen (Art. 6 Abs. 1 lit. b DSGVO),
              zur Erfüllung rechtlicher Verpflichtungen (Art. 6 Abs. 1 lit. c
              DSGVO) sowie, soweit Sie eingewilligt haben, auf Grundlage Ihrer
              Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).
            </p>
          </Section>

          <Section title="5. Vertraulichkeit der Mediationsinhalte">
            <p>
              Inhalte, die im Rahmen eines Mediationsprozesses ausgetauscht
              werden, behandeln wir streng vertraulich. Eine Weitergabe an
              Dritte erfolgt nicht, es sei denn, es besteht eine gesetzliche
              Verpflichtung oder Sie haben ausdrücklich zugestimmt.
            </p>
            <p>
              Technische Dienstleister, die wir als Auftragsverarbeiter
              einsetzen (Abschnitte 7 bis 7d), sind keine Dritten in diesem
              Sinn: Sie dürfen die Inhalte nur in unserem Auftrag und nach
              unseren Weisungen verarbeiten. Welche das sind und welche
              Inhalte sie erhalten, steht dort.
            </p>
          </Section>

          <Section title="6. Weitergabe von Daten">
            <p>
              Eine Übermittlung Ihrer Daten an Dritte erfolgt nur, soweit dies
              zur Vertragserfüllung notwendig ist (z. B. an eingebundene
              menschliche Mediatoren oder Zahlungsdienstleister), gesetzlich
              vorgeschrieben ist oder Sie eingewilligt haben.
            </p>
          </Section>

          {/* 29.10.2026: Starterpaket / Vermittlung. Entwurf – vor der
              Veröffentlichung datenschutzrechtlich prüfen lassen. Technik
              dazu: kerno backend/app/services/starter.py (Einwilligung). */}
          <Section title="6a. Digitales Starterpaket und Vermittlung an Mediator:innen">
            <p>
              <strong className="text-neutral-800">Merkliste.</strong> Profile, die Sie auf
              „Mediator finden“ vormerken, speichern wir nur in Ihrem Browser (Local Storage).
              Sie werden erst übertragen, wenn Sie das Starterpaket buchen. Das ist für die
              von Ihnen gewünschte Funktion erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG); Sie
              können die Liste jederzeit leeren.
            </p>
            <p>
              <strong className="text-neutral-800">Übergabe nur mit Zustimmung beider Seiten.</strong>{" "}
              Nach der Interessenphase stimmt jede Partei selbst zu, bevor Daten an
              Mediator:innen gehen (Art. 6 Abs. 1 lit. a DSGVO; soweit Ihre Angaben
              besondere Kategorien wie Gesundheitsdaten enthalten, Art. 9 Abs. 2 lit. a
              DSGVO). Weitergegeben wird gestuft:
            </p>
            <ul className="ml-5 list-disc space-y-1">
              <li>
                eine anonyme Kurzfassung (Konfliktart, Region, Kurzbeschreibung ohne Namen)
                an die Mediator:innen der Plattform, damit sie ein Angebot abgeben können;
              </li>
              <li>
                Ihr Name und der der anderen Seite nur an die bis zu drei Mediator:innen,
                die Sie auswählen – zur Prüfung, ob sie befangen sind;
              </li>
              <li>
                Einleitung, Themen und Interessen beider Seiten (ohne vertrauliche Notizen)
                an die Mediatorin, die Sie mandatieren.
              </li>
            </ul>
            <p>
              Die mandatierte Mediatorin ist für die weitere Verarbeitung selbst
              verantwortlich und nach § 4 Mediationsgesetz zur Verschwiegenheit verpflichtet.
              Ihre Zustimmung können Sie bis zum Mandat in der Übergabe widerrufen, danach
              über{" "}
              <a href="mailto:hallo@medipact.de" className="text-accent-700 hover:underline">
                hallo@medipact.de
              </a>
              ; der Widerruf wirkt für die Zukunft.
            </p>
            <p>
              <strong className="text-neutral-800">Abrechnung nach der Übergabe.</strong> Machen
              Sie über medipact weiter, verarbeiten wir zu jeder Sitzung Datum, Dauer und
              Betrag sowie Ihre Zahlung über PayPal (Art. 6 Abs. 1 lit. b DSGVO). Rechnen
              Sie direkt mit der Mediatorin ab, erhält sie Ihre Ergebnisse; Abrechnungsdaten
              zu den Sitzungen liegen dann nicht bei uns.
            </p>
          </Section>

          {/* TODO vor Veröffentlichung: Hoster + Serverstandort namentlich
              nennen und die tatsächliche Löschfrist der nginx-Logs (logrotate
              auf dem VPS) eintragen. */}
          <Section title="7. Hosting, Server-Protokolle und E-Mail-Versand">
            <p>
              Website und Plattform laufen auf einem gemieteten Server eines
              Hosting-Anbieters, mit dem ein Vertrag zur Auftragsverarbeitung
              nach Art. 28 DSGVO besteht. Dort liegen auch Ihr Nutzerkonto,
              die Inhalte Ihres Falls und hochgeladene Dateien wie eine
              Video-Botschaft zur Einladung.
            </p>
            <p>
              Bei jedem Aufruf speichert unser Webserver automatisch ein
              Protokoll: IP-Adresse, Zeitpunkt, aufgerufene Adresse,
              Statuscode, verweisende Seite und Browserkennung. Wir brauchen
              diese Daten, um die Seite auszuliefern, Fehler zu finden und
              Angriffe abzuwehren (Art. 6 Abs. 1 lit. f DSGVO). Die Protokolle
              werden nicht mit anderen Daten zusammengeführt und nach kurzer
              Zeit automatisch gelöscht.
            </p>
            <p>
              E-Mails der Plattform (etwa Einladungen, Bestätigungen,
              Erinnerungen) versenden wir über einen eigenen Mailserver; ein
              externer Versanddienst ist nicht eingebunden.
            </p>
          </Section>

          {/* Stand Code 12/2026, maßgeblich ist das Live-Backend (kerno, Repo
              mandexis): backend/app/services/llm.py (Anthropic oder Gemini,
              umschaltbar per AI_PROVIDER), Platzhalter in services/pseudonym.py
              (Live-Sitzung, Fallaufnahme, Entwürfe – nicht bei Einladung und
              Reflexion), Transkription über OpenAI in routers/invites.py.
              Entwurf dazu: mandexis docs/rechtstexte-entwurf.md, Abschnitt 2.
              Offen, rechtlich prüfen lassen: ob für
              Inhalte mit besonderen Kategorien (Art. 9 DSGVO) eine
              ausdrückliche Einwilligung vor der KI-Funktion nötig ist, und
              ob mit allen drei Anbietern ein AV-Vertrag abgeschlossen ist. */}
          <Section title="7a. Textfunktionen mit Sprachmodellen">
            <p>
              Einige Funktionen der Plattform erstellen oder überarbeiten Texte
              automatisch mit einem Sprachmodell – zum Beispiel der Vorschlag
              für Ihren Einladungstext, Fall-Titel, Zusammenfassungen von
              Ergebnissen, Reflexionsfragen, Auswertungen im Logbuch, die
              Fallaufnahme im Gespräch und die Moderation der Live-Sitzung
              durch einen KI-Mediator. Dafür wird der Text, den die jeweilige
              Funktion bearbeiten soll, an den Anbieter des Modells
              übermittelt. Das können Inhalte Ihres Konflikts sein.
              Zahlungsdaten und Zugangsdaten werden dabei nicht übermittelt.
            </p>
            <p>
              Bei der Live-Sitzung, der Fallaufnahme und bei Entwürfen ersetzen
              wir die Namen der Beteiligten vor der Übermittlung durch
              Platzhalter (etwa „Partei A“). Bei kurzen Formulierungshilfen
              wie dem Einladungstext geschieht das nicht; dort geht der Text so
              an den Anbieter, wie Sie ihn eingeben.
            </p>
            <p>Eingesetzt werden, je nach Funktion:</p>
            <ul className="ml-5 list-disc space-y-1">
              <li>
                Anthropic (Anthropic PBC, San Francisco, USA, bzw. Anthropic
                Ireland Limited, Dublin) für die Textfunktionen,
              </li>
              <li>
                ersatzweise Google Gemini (Google Ireland Limited, Dublin), falls
                wir den Anbieter umstellen,
              </li>
              <li>
                OpenAI (OpenAI Ireland Ltd., Dublin, bzw. OpenAI, L.L.C., USA)
                für die Verschriftlichung einer Video- oder Audio-Botschaft zur
                Einladung.
              </li>
            </ul>
            <p>
              Die Anbieter verarbeiten die Daten als Auftragsverarbeiter, nutzen
              sie nach ihren Vertragsbedingungen nicht zum Training ihrer
              Modelle und löschen sie nach kurzer Zeit. Eine Übermittlung in
              die USA ist möglich; sie erfolgt auf Grundlage des EU-US Data
              Privacy Framework bzw. der Standardvertragsklauseln der
              EU-Kommission. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO,
              weil Sie die Funktion im Rahmen der Plattform nutzen. Die
              erzeugten Texte sind Vorschläge; Sie können sie vor dem
              Verwenden ändern.
            </p>
          </Section>

          {/* TODO: Garantie für die Übermittlung an 8x8 (DPF-Zertifizierung
              oder SCC) prüfen und hier eintragen – oder Jitsi selbst hosten,
              dann entfällt der Absatz zu meet.jit.si. */}
          <Section title="7b. Videositzungen">
            <p>
              <strong className="text-neutral-800">Jitsi Meet.</strong> Für
              Videogespräche im Einleitungsbereich binden wir Jitsi Meet über
              den öffentlichen Dienst meet.jit.si ein, betrieben von 8x8, Inc.
              (Campbell, USA). Erst wenn Sie das Gespräch starten, lädt Ihr
              Browser die Software von meet.jit.si; dabei werden Ihre
              IP-Adresse, der von uns zufällig erzeugte Raumname, Ihr
              Anzeigename sowie Bild und Ton des Gesprächs über Server von 8x8
              übertragen. Eine Übermittlung in die USA ist dabei möglich. Die
              Gespräche werden von uns nicht aufgezeichnet.
            </p>
            <p>
              <strong className="text-neutral-800">Google Meet.</strong> Für
              Termine erzeugen wir Besprechungslinks über ein zentrales
              Google-Workspace-Konto von medipact (Google Ireland Limited,
              Dublin). Dabei werden Termin, Titel und die Teilnehmenden an
              Google übermittelt. Wenn Sie über den Link teilnehmen,
              verarbeitet Google zusätzlich Ihre Verbindungs-, Bild- und
              Tondaten.
            </p>
            <p>
              <strong className="text-neutral-800">Video-Botschaft zur Einladung.</strong>{" "}
              Eine Video- oder Audio-Botschaft nehmen Sie in Ihrem Browser auf;
              sie wird auf unserem Server gespeichert, der eingeladenen Person
              gezeigt und für eine Textfassung an OpenAI übermittelt
              (Abschnitt 7a).
            </p>
            <p>
              Rechtsgrundlage ist jeweils Art. 6 Abs. 1 lit. b DSGVO
              (Durchführung der Mediation). Für Google gelten das EU-US Data
              Privacy Framework und die Standardvertragsklauseln (siehe
              Abschnitt 10).
            </p>
          </Section>

          <Section title="7c. Zahlungen über PayPal">
            <p>
              Kostenpflichtige Leistungen bezahlen Sie über PayPal (PayPal
              (Europe) S.à r.l. et Cie, S.C.A., 22–24 Boulevard Royal, L-2449
              Luxemburg). Erst auf der Bezahlseite lädt Ihr Browser die
              Bezahlknöpfe von paypal.com; dabei erhält PayPal Ihre IP-Adresse
              und Gerätedaten. Wir übermitteln Betrag, Währung und eine
              Bestellnummer; Ihre Zahlungsdaten geben Sie direkt bei PayPal ein
              und sehen wir nicht. Von PayPal erhalten wir die Bestätigung der
              Zahlung und eine Transaktionsnummer.
            </p>
            <p>
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, für die
              Aufbewahrung der Buchungsbelege Art. 6 Abs. 1 lit. c DSGVO.
              PayPal ist für die eigene Verarbeitung selbst verantwortlich;
              Details unter{" "}
              <a
                href="https://www.paypal.com/de/legalhub/privacy-full"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-700 hover:underline"
              >
                paypal.com/de/legalhub/privacy-full
              </a>
              .
            </p>
            <p>
              <strong className="text-neutral-800">Bestell-Zustimmung.</strong> Vor
              jeder Zahlung speichern wir, dass und wann Sie den AGB, der
              Widerrufsbelehrung und dem Beginn vor Ablauf der Widerrufsfrist
              zugestimmt haben, als Nachweis (Art. 6 Abs. 1 lit. c und f DSGVO).
            </p>
          </Section>

          <Section title="7d. Anmeldung mit Google">
            <p>
              Sie können sich mit Ihrem Google-Konto anmelden, wenn Sie bei uns
              bereits einen Zugang haben. Beim Öffnen der Anmeldeseite wird
              nichts von Google geladen. Erst wenn Sie auf „Mit Google
              anmelden“ klicken, lädt Ihr Browser den Anmeldedienst von Google;
              dabei erhält Google Ihre IP-Adresse und Gerätedaten. Melden Sie
              sich anschließend an, erhalten wir von
              Google Ireland Limited, Gordon House, Barrow Street, Dublin 4,
              Irland, Ihre E-Mail-Adresse, die Bestätigung, dass sie
              verifiziert ist, und eine Kennung Ihres Google-Kontos. Ein neues
              Konto legen wir dadurch nicht an. Rechtsgrundlage ist Art. 6
              Abs. 1 lit. b DSGVO; zur Übermittlung in die USA siehe
              Abschnitt 10.
            </p>
          </Section>

          <Section title="8. Speicherdauer">
            <p>
              Wir speichern personenbezogene Daten nur so lange, wie dies zur
              Erbringung unserer Leistungen oder zur Erfüllung gesetzlicher
              Aufbewahrungspflichten erforderlich ist. Danach werden die Daten
              gelöscht oder anonymisiert.
            </p>
          </Section>

          <Section title="9. Ihre Rechte">
            <p>Ihnen stehen folgende Rechte hinsichtlich Ihrer Daten zu:</p>
            <ul className="ml-5 list-disc space-y-1">
              <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
              <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
              <li>Recht auf Löschung (Art. 17 DSGVO)</li>
              <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
              <li>Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
              <li>
                Recht auf Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO)
              </li>
            </ul>
            <p>
              Zur Ausübung dieser Rechte wenden Sie sich bitte an{" "}
              <a
                href="mailto:hallo@medipact.de"
                className="text-accent-700 hover:underline"
              >
                hallo@medipact.de
              </a>
              .
            </p>
          </Section>

          <Section title="10. Cookies und Reichweitenmessung">
            <p>
              Technisch notwendige Cookies setzen wir ein, um die
              Funktionalität der Plattform sicherzustellen — etwa um Ihre
              Anmeldung über einen Besuch hinweg zu halten. Diese
              Verarbeitung ist nach § 25 Abs. 2 Nr. 2 TDDDG
              einwilligungsfrei; Rechtsgrundlage ist Art. 6 Abs. 1 lit. f
              DSGVO (berechtigtes Interesse am Betrieb der Plattform).
            </p>
            <p>
              Darüber hinaus setzen wir <strong>Google Analytics 4</strong>
              {" "}ein, einen Dienst der Google Ireland Limited, Gordon House,
              Barrow Street, Dublin 4, Irland. Der Dienst wird ausschließlich
              geladen, wenn Sie im Cookie-Hinweis zugestimmt haben. Ohne Ihre
              Zustimmung werden weder Cookies gesetzt noch Daten an Google
              übertragen.
            </p>
            <p>
              Verarbeitet werden dabei insbesondere: die aufgerufenen Seiten
              und die Verweildauer, die Herkunft des Zugriffs (etwa
              Suchmaschine oder verweisende Seite), Gerätetyp und Browser,
              der ungefähre Standort auf Basis der gekürzten IP-Adresse sowie
              eine zufällig vergebene Kennung, die Ihr Gerät über die Dauer
              des Besuchs wiedererkennt. Zusätzlich messen wir einzelne
              Ereignisse, die uns zeigen, ob unser Angebot verständlich ist —
              etwa die Nutzung des Kostenrechners, das Anklicken einer
              Kontaktmöglichkeit oder den Fortschritt im Onboarding. Eine
              Zusammenführung dieser Daten mit Ihrem Nutzerkonto oder mit den
              Inhalten Ihres Konflikts findet nicht statt.
            </p>
            <p>
              Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a
              DSGVO in Verbindung mit § 25 Abs. 1 TDDDG. Sie können sie
              jederzeit mit Wirkung für die Zukunft widerrufen, ohne dass die
              Rechtmäßigkeit der bis dahin erfolgten Verarbeitung berührt
              wird — über den Link „Cookie-Einstellungen“ im Seitenfuß. Auf
              die Nutzung der Plattform hat Ihre Entscheidung keinen Einfluss.
            </p>
            <p>
              Unabhängig davon zählen wir auf unserem eigenen Server, welche
              Seiten unserer Website aufgerufen werden. Gespeichert werden
              dabei nur die aufgerufene Seite (ohne Parameter), der Zeitpunkt,
              die zuvor besuchte Seite bzw. die Domain der verweisenden
              Website und ob es sich um ein Mobilgerät handelt. Letzteres
              leiten wir aus der Browserkennung ab, die Ihr Browser ohnehin
              mitschickt; die Kennung selbst wird nicht gespeichert. Auf der
              Startseite zählen wir zusätzlich, welche Abschnitte angesehen und
              welche Links zu unseren eigenen Seiten angeklickt werden; dazu
              speichern wir nur den Tag, keine Uhrzeit. Ihre Antworten im
              Kurz-Check und Klicks darin erfassen wir nicht. Wir
              speichern keine IP-Adresse und keine Kennung, setzen keine
              Cookies und greifen nicht auf Ihr Gerät zu. Ein Bezug zu Ihrer Person ist
              damit nicht möglich. Die Daten werden nicht weitergegeben und
              nach gut einem Jahr gelöscht. Rechtsgrundlage ist Art. 6 Abs. 1
              lit. f DSGVO (berechtigtes Interesse daran, unser Angebot
              verständlich zu gestalten).
            </p>
            <p>
              Eine Übermittlung an die Google LLC in den USA lässt sich nicht
              ausschließen. Google LLC ist unter dem EU-US Data Privacy
              Framework zertifiziert, für das ein Angemessenheitsbeschluss der
              Europäischen Kommission vorliegt; ergänzend hat Google die
              Standardvertragsklauseln der EU-Kommission vereinbart. Die
              erhobenen Ereignisdaten werden nach 14 Monaten automatisch
              gelöscht. Weitere Informationen finden Sie in der
              Datenschutzerklärung von Google unter{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-700 hover:underline"
              >
                policies.google.com/privacy
              </a>
              .
            </p>
          </Section>

          <Section title="11. Newsletter">
            <p>
              Für den Versand unseres Newsletters verwenden wir das
              Double-Opt-in-Verfahren: Nach Ihrer Anmeldung erhalten Sie eine
              E-Mail, in der Sie den Versand bestätigen. Ohne diese Bestätigung
              versenden wir keinen Newsletter.
            </p>
            <p>
              Verarbeitet werden Ihre E-Mail-Adresse sowie – zum Nachweis der
              Einwilligung – der Zeitpunkt der Anmeldung, der Zeitpunkt der
              Bestätigung und die bei der Anmeldung verwendete IP-Adresse.
              Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a
              DSGVO in Verbindung mit § 7 Abs. 2 Nr. 3 UWG.
            </p>
            <p>
              Sie können die Einwilligung jederzeit mit Wirkung für die Zukunft
              widerrufen – über den Abmeldelink am Ende jeder Ausgabe oder per
              Nachricht an uns. Nach dem Widerruf speichern wir Ihre Adresse
              lediglich als Sperrvermerk, damit Sie nicht versehentlich erneut
              angeschrieben werden. Der Versand erfolgt über unseren eigenen
              Mailserver; ein externer Newsletter-Dienstleister ist nicht
              eingebunden. Die Ausgaben enthalten keine Zähl- oder Tracking-Pixel.
            </p>
          </Section>

          <Section title="12. Datensicherheit">
            <p>
              Wir setzen technische und organisatorische Maßnahmen ein, um
              Ihre Daten gegen Verlust, Missbrauch und unbefugten Zugriff zu
              schützen, einschließlich Verschlüsselung bei der Datenübertragung
              (TLS/SSL).
            </p>
          </Section>

          <Section title="13. Änderungen dieser Datenschutzerklärung">
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen,
              sofern dies aufgrund geänderter Rechtslage oder
              Weiterentwicklung der Plattform erforderlich wird. Die jeweils
              aktuelle Fassung finden Sie stets unter medipact.de/datenschutz.
            </p>
          </Section>

          {/* Stand Code 12/2026, Repo projekte/konflikt-logbuch (backend/app):
              eigene DB logbuch-db, KI in ai.py (pricing.AI_ENABLED = False),
              Apple/Google in social.py, WhatsApp-Import in whatsapp.py,
              Kontolöschung in routers/account.py, Hinweis in routers/hint.py.
              Offen, rechtlich prüfen lassen: Art. 9 DSGVO für Stimmung/Gefühle
              (ausdrückliche Einwilligung im Produkt?), und Kontolöschung löscht
              derzeit auch Zahlungen – Aufbewahrung nach § 147 AO klären.
              Vor dem Einschalten der KI (AI_ENABLED): Einwilligung gibt es nur
              in der App (mobile/src/aiConsent.ts), im Web fehlt sie noch. */}
          <Section title="14. Konflikt-Logbuch (logbuch.medipact.de und App)" id="logbuch">
            <p>
              Das Konflikt-Logbuch ist ein eigenständiges Angebot von medipact
              unter logbuch.medipact.de und als App „medipact Logbuch“.
              Verantwortlich ist derselbe Verantwortliche wie für diese Website
              (Abschnitt 1). Das Logbuch läuft auf unserem Server mit eigener
              Datenbank, getrennt von der Mediationsplattform; Daten werden
              zwischen beiden nicht automatisch ausgetauscht.
            </p>
            <p>
              <strong className="text-neutral-800">Konto.</strong> Wir speichern
              Ihre E-Mail-Adresse, Ihr Passwort (nur als Hash) und für die
              Bestätigung Ihrer Adresse einen kurzzeitig gültigen Code. Melden
              Sie sich mit Apple oder Google an, erhalten wir vom jeweiligen
              Anbieter (Apple Distribution International Ltd., Cork, Irland,
              bzw. Google Ireland Limited, Dublin) Ihre Anbieter-Kennung, Ihre
              E-Mail-Adresse und die Bestätigung, dass sie verifiziert ist. Bei
              Apple speichern wir zusätzlich ein Token, mit dem wir die
              Verknüpfung beim Löschen Ihres Kontos bei Apple widerrufen. Im
              Browser endet die Sitzung nach 30 Minuten ohne Aktivität, in der
              App bleiben Sie bis zu 30 Tage angemeldet.
            </p>
            <p>
              <strong className="text-neutral-800">Einträge und Anhänge.</strong>{" "}
              Gespeichert wird, was Sie selbst eintragen: Titel, Text, Datum,
              Bereich, Schlagworte, im privaten Logbuch auch Stimmung, Gefühle
              und Journal-Einträge, sowie Fotos, Dateien und Sprachnachrichten
              (je bis 25 MB). Sprachnachrichten legen wir zusätzlich in einem
              abspielbaren Format ab; das Original bleibt unverändert. Stimmung
              und Gefühle können Angaben zu Ihrer Gesundheit sein; wir
              verarbeiten sie nur, weil und soweit Sie sie selbst eintragen
              (Art. 9 Abs. 2 lit. a DSGVO).
            </p>
            <p>
              <strong className="text-neutral-800">WhatsApp-Chatverlauf.</strong>{" "}
              Sie können einen exportierten WhatsApp-Chat importieren. Wir
              übernehmen nur den Text (keine Bilder oder Sprachnachrichten aus
              dem Export) und ordnen ihn nach Tagen. Ein solcher Chat enthält
              auch Namen und Nachrichten Ihrer Gesprächspartner. Wir speichern
              sie ausschließlich in Ihrem Logbuch, nutzen sie nicht für eigene
              Zwecke und geben sie nicht weiter. Rechtsgrundlage ist unser und
              Ihr berechtigtes Interesse an der Dokumentation des Konflikts
              (Art. 6 Abs. 1 lit. f DSGVO). Bitte importieren Sie nur
              Unterhaltungen, die Sie für die Dokumentation brauchen.
            </p>
            <p>
              <strong className="text-neutral-800">Was wir nicht tun.</strong>{" "}
              Das Logbuch enthält keine Reichweitenmessung, keine Werbe- oder
              Analysedienste und setzt keine Cookies außer dem für die Anmeldung
              nötigen. Erinnerungen der App plant Ihr Gerät selbst; dafür wird
              nichts an uns oder einen Push-Dienst übertragen. Den gelegentlichen
              Hinweis auf eine Mediation berechnen wir nur aus Anzahl und
              Zeitpunkt Ihrer Einträge, nicht aus deren Inhalt. Der Export für
              die Weitergabe enthält nie sensible Einträge, Journal, Stimmung,
              Gefühle oder KI-Hinweise.
            </p>
            <p>
              <strong className="text-neutral-800">KI-Hinweise (derzeit nicht aktiv).</strong>{" "}
              Das Logbuch kann zu einem Eintrag eine kurze Einordnung durch ein
              Sprachmodell erstellen. Diese Funktion ist derzeit abgeschaltet.
              Wird sie eingeschaltet, gilt: Vor der ersten Nutzung holen wir Ihre
              Einwilligung ein (Art. 6 Abs. 1 lit. a, Art. 9 Abs. 2 lit. a
              DSGVO). Übermittelt werden an Anthropic (siehe Abschnitt 7a) der
              jeweilige Eintrag, Ihre Kurzbeschreibung des Konflikts und als
              Zusammenhang bis zu zehn frühere Einträge, jeweils gekürzt; als
              sensibel markierte Einträge und das Journal gehen grundsätzlich
              nicht an die KI. Wir passen diesen Abschnitt an, bevor die
              Funktion startet.
            </p>
            <p>
              <strong className="text-neutral-800">Premium und E-Mails.</strong>{" "}
              Die einmalige Premium-Freischaltung bezahlen Sie über PayPal
              (Abschnitt 7c). E-Mails (Bestätigung, Passwort) versenden wir über
              unseren eigenen Mailserver.
            </p>
            <p>
              <strong className="text-neutral-800">Rechtsgrundlage und Löschung.</strong>{" "}
              Soweit nicht anders angegeben, verarbeiten wir Ihre Daten, um das
              Logbuch bereitzustellen (Art. 6 Abs. 1 lit. b DSGVO). Einzelne
              Einträge und Anhänge können Sie jederzeit löschen. Löschen Sie Ihr
              Konto, entfernen wir Logbuch, Einträge, Anhänge samt Dateien und
              Analysen und widerrufen eine Apple-Anmeldung. Ihre Rechte aus
              Abschnitt 9 gelten auch hier.
            </p>
          </Section>

        </div>

        <div className="mt-16 rounded-2xl border border-neutral-100 bg-neutral-50 p-6 text-sm text-neutral-500">
          <p>
            Bei Fragen zum Datenschutz wenden Sie sich an{" "}
            <a
              href="mailto:hallo@medipact.de"
              className="text-accent-700 hover:underline"
            >
              hallo@medipact.de
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
