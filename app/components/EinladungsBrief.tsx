"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";

// Druckfassung der Einladung. Hängt direkt am <body> und ist nur im Druck
// sichtbar (globals.css, .druck-brief), der Rest der Seite wird dabei
// ausgeblendet. Keine Daten verlassen den Browser.

// QR-Code auf https://medipact.de/methode (Fehlerkorrektur M, 29×29). Fest
// hinterlegt, damit keine Bibliothek nötig ist: Bei neuer Adresse neu erzeugen.
const QR_PFAD =
  "M0 0h7v1H0zM10 0h1v1H10zM15 0h2v1H15zM19 0h2v1H19zM22 0h7v1H22zM0 1h1v1H0zM6 1h1v1H6zM9 1h2v1H9zM12 1h1v1H12zM20 1h1v1H20zM22 1h1v1H22zM28 1h1v1H28zM0 2h1v1H0zM2 2h3v1H2zM6 2h1v1H6zM8 2h1v1H8zM10 2h1v1H10zM12 2h1v1H12zM14 2h1v1H14zM16 2h1v1H16zM18 2h1v1H18zM20 2h1v1H20zM22 2h1v1H22zM24 2h3v1H24zM28 2h1v1H28zM0 3h1v1H0zM2 3h3v1H2zM6 3h1v1H6zM8 3h1v1H8zM16 3h2v1H16zM22 3h1v1H22zM24 3h3v1H24zM28 3h1v1H28zM0 4h1v1H0zM2 4h3v1H2zM6 4h1v1H6zM8 4h3v1H8zM13 4h3v1H13zM17 4h4v1H17zM22 4h1v1H22zM24 4h3v1H24zM28 4h1v1H28zM0 5h1v1H0zM6 5h1v1H6zM8 5h1v1H8zM10 5h7v1H10zM18 5h1v1H18zM20 5h1v1H20zM22 5h1v1H22zM28 5h1v1H28zM0 6h7v1H0zM8 6h1v1H8zM10 6h1v1H10zM12 6h1v1H12zM14 6h1v1H14zM16 6h1v1H16zM18 6h1v1H18zM20 6h1v1H20zM22 6h7v1H22zM8 7h1v1H8zM11 7h3v1H11zM15 7h1v1H15zM18 7h1v1H18zM20 7h1v1H20zM0 8h1v1H0zM2 8h5v1H2zM11 8h2v1H11zM14 8h2v1H14zM17 8h1v1H17zM19 8h1v1H19zM22 8h5v1H22zM0 9h1v1H0zM3 9h3v1H3zM8 9h1v1H8zM10 9h1v1H10zM15 9h6v1H15zM22 9h3v1H22zM28 9h1v1H28zM0 10h3v1H0zM4 10h1v1H4zM6 10h2v1H6zM9 10h2v1H9zM12 10h1v1H12zM17 10h1v1H17zM20 10h2v1H20zM23 10h2v1H23zM2 11h1v1H2zM7 11h2v1H7zM10 11h1v1H10zM14 11h1v1H14zM16 11h1v1H16zM19 11h3v1H19zM25 11h1v1H25zM27 11h1v1H27zM1 12h2v1H1zM6 12h2v1H6zM11 12h1v1H11zM16 12h2v1H16zM19 12h1v1H19zM25 12h2v1H25zM0 13h1v1H0zM4 13h2v1H4zM8 13h1v1H8zM13 13h3v1H13zM18 13h2v1H18zM21 13h4v1H21zM28 13h1v1H28zM2 14h5v1H2zM11 14h1v1H11zM13 14h4v1H13zM20 14h2v1H20zM24 14h3v1H24zM0 15h2v1H0zM4 15h1v1H4zM7 15h2v1H7zM10 15h1v1H10zM13 15h1v1H13zM15 15h1v1H15zM18 15h1v1H18zM20 15h1v1H20zM23 15h2v1H23zM27 15h1v1H27zM0 16h1v1H0zM2 16h1v1H2zM4 16h1v1H4zM6 16h1v1H6zM14 16h2v1H14zM17 16h1v1H17zM25 16h2v1H25zM0 17h1v1H0zM3 17h2v1H3zM7 17h4v1H7zM15 17h2v1H15zM18 17h7v1H18zM26 17h1v1H26zM28 17h1v1H28zM0 18h1v1H0zM2 18h2v1H2zM6 18h1v1H6zM9 18h1v1H9zM11 18h1v1H11zM21 18h1v1H21zM23 18h2v1H23zM26 18h1v1H26zM0 19h1v1H0zM2 19h1v1H2zM5 19h1v1H5zM8 19h1v1H8zM11 19h2v1H11zM14 19h1v1H14zM16 19h1v1H16zM20 19h1v1H20zM22 19h3v1H22zM27 19h1v1H27zM0 20h3v1H0zM4 20h4v1H4zM9 20h3v1H9zM16 20h1v1H16zM18 20h1v1H18zM20 20h5v1H20zM26 20h3v1H26zM8 21h1v1H8zM11 21h5v1H11zM17 21h2v1H17zM20 21h1v1H20zM24 21h5v1H24zM0 22h7v1H0zM9 22h2v1H9zM12 22h6v1H12zM19 22h2v1H19zM22 22h1v1H22zM24 22h3v1H24zM0 23h1v1H0zM6 23h1v1H6zM8 23h4v1H8zM13 23h1v1H13zM15 23h1v1H15zM17 23h4v1H17zM24 23h1v1H24zM28 23h1v1H28zM0 24h1v1H0zM2 24h3v1H2zM6 24h1v1H6zM8 24h5v1H8zM14 24h2v1H14zM20 24h5v1H20zM26 24h3v1H26zM0 25h1v1H0zM2 25h3v1H2zM6 25h1v1H6zM8 25h4v1H8zM15 25h2v1H15zM18 25h1v1H18zM20 25h1v1H20zM25 25h2v1H25zM0 26h1v1H0zM2 26h3v1H2zM6 26h1v1H6zM8 26h3v1H8zM18 26h3v1H18zM22 26h6v1H22zM0 27h1v1H0zM6 27h1v1H6zM11 27h1v1H11zM13 27h1v1H13zM16 27h1v1H16zM20 27h1v1H20zM23 27h3v1H23zM27 27h1v1H27zM0 28h7v1H0zM8 28h1v1H8zM10 28h1v1H10zM12 28h1v1H12zM14 28h1v1H14zM16 28h1v1H16zM18 28h1v1H18zM21 28h1v1H21zM23 28h1v1H23zM26 28h1v1H26z";

export function EinladungsBrief({
  betreff,
  absaetze,
  gruss,
  abschied,
  name,
  onFertig,
}: {
  betreff: string;
  absaetze: string[];
  gruss: string;
  abschied: string;
  name: string;
  onFertig: () => void;
}) {
  useEffect(() => {
    window.addEventListener("afterprint", onFertig);
    window.print();
    return () => window.removeEventListener("afterprint", onFertig);
    // Einmal je Öffnen drucken, nicht bei jeder neuen onFertig-Referenz.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return createPortal(
    <div className="druck-brief">
      <p className="druck-brief-datum">
        {new Date().toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" })}
      </p>
      <p className="druck-brief-betreff">{betreff}</p>
      <p>{gruss}</p>
      {absaetze.map((a) => (
        <p key={a}>{a}</p>
      ))}
      <p>{abschied}</p>
      <p className="druck-brief-name">{name}</p>
      <div className="druck-brief-info">
        <svg viewBox="-2 -2 33 33" width="96" height="96" shapeRendering="crispEdges" role="img" aria-label="QR-Code zu medipact.de/methode">
          <path d={QR_PFAD} fill="#000" />
        </svg>
        <p>
          So läuft eine Mediation dort ab:
          <br />
          medipact.de/methode
        </p>
      </div>
    </div>,
    document.body,
  );
}
