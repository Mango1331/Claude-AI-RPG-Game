# Arbeitshypothese · schlanke Questarchitektur (zur kritischen Prüfung, nicht beschlossen)

Anlass: Nutzerergänzung „Architekturvereinfachung“ (`research/00b_USER_ERGAENZUNG.md`). Grundlage ist Produkt .295 (A0 `c7958ede`, Worktree `a295/`) mit Ortsindex, 98 Landschaftsprofilen und 29 örtlichen Familien (Art, Körper, F/E-Spanne, Gruppe, Spur), 13 Dungeonwurzeln mit vorbereiteter Besetzung, Etageninstanzen, Einzelmitgliedern, Sonderrollen, Fremdräumung, Reset und Clear-Credit.

Diese Hypothese soll widerlegt oder bestätigt werden. Wo sie nicht trägt, das klar sagen.

## 1 · Rollen

- **Engine:** wählt, bindet, prüft und zahlt. Ort (Teilgebiet oder Etage), Population (Art, Körper, Spanne, Gruppe, Spur), Etage (Besetzung, Rang, Räumbarkeit im Zyklus, Fremdräumung, Erneuerung), Lohn und XP per Formel, Dauer, Abschlussbedingung und Markierung kommen aus Daten und Zustand.
- **Modell:** Stimme und Szene. Drei Varianten zum Vergleich:
  - **N · im Erzählzug:** Der Erzähler gestaltet beim Lesen des Bretts Auftraggeber, Anlass und Ton im ohnehin laufenden Zug. Mechanische Fakten stehen nur auf der Karte (Engine). Kein eigener Aufruf.
  - **K · schlanker Kreativaufruf:** nur Freitextfelder je Aushang (Titel, Auftraggeber, Anlass) und höchstens ein Index in eine Engine-Liste. Der Parser ist total: Jede Antwort ergibt ein gültiges Brett, im Zweifel mit Datentext. Kein Reparaturaufruf.
  - **O · offline:** Ein Modell schreibt beim Autorenprozess Hakenpakete je Landschaft oder Anlaufstelle. Zur Laufzeit kein Aufruf.
- **Spieler:** entscheidet in der Szene. Lösungen laufen über Engine-Ausgänge (getötet, vertrieben, ergeben, bezahlt).

## 2 · Grundbausteine (Hypothese: drei für die erste Stufe)

- **ERLEGEN:** n Mitglieder einer gebundenen Population. Das Produkt zählt ab .295 passende Einzelmitglieder.
- **RÄUMEN:** eine Etage in diesem Zyklus geräumt. Das Produkt hat Clear-Credit, Fremdräumung und Reset.
- **STELLEN:** ein bestimmtes Wesen mit Ausgang getötet, vertrieben oder ergeben. Das Produkt hat `surrender.js` und Sonderrollen in Etagen.
- Später **BRINGEN** (Ding oder Person an Ort oder Halter, heute SACHE/ORT mit) und **ENTSCHEIDEN** (WAHL), nur mit konkretem Bedarf.

## 3 · Was entfallen könnte (prüfen)

- Der gesamte Brettprompt und alle Validatoren, die nur existieren, weil das Modell Ort, Art, Anker, Fenster, Menge, Ebene, Typ und Lohn frei wählt. Dazu Reparaturaufruf, Intro-Ersatz, Quotenprüfung und Ersatzjagd.
- Regeln in Planner, Extractor, Erzählervertrag und Lorebook, die Brett, Erfüllungsbehauptungen, Questgegenstände oder Fremdnahme aus der Erzählung absichern.

## 4 · Erfüllungskern

- Der Prototyp-Kern v2.2 (31 Regeln, 633 Zeilen) bleibt Prüfstand und Ausbaukatalog. Die unabhängige Prüfung von v2.2 fand 19 neue Befunde (4 hoch). Sie häufen sich in Posten (R24), Wortbruch (R22), Reihenfolge und früher WAHL (R25), verdeckten Schritten (R26), `ausser` (R27) und der Vertragsprüfung (R31), also in Ausbaumerkmalen der Module.
- Hypothese für Stufe 1: `machbar` bei Aushang, Anzeige und Annahme; ein Zahlweg; Bühnengesetz nur für STELLEN; Ausgang = Zustand bei Abgabe (kein eigener Wortbruch-Begriff). Posten, Tabu, Wortbruch, verdeckte Schritte, WAHL mit Preis, Einmalstätten, Feldkopplung und Fassungen nur bei konkretem Modulbedarf.

## 5 · Planer

Nur Nutzerwünsche werden Regeln:

- Räumung nur, wenn räumbar.
- Mindestens ein weiterer Kampf.
- Etwa fünf Aushänge.
- Erster Auftrag L1–4.
- Keine Spielerstufe als Eingang.

Prüfen: Entsteht Levelvarianz schon aus den Daten (Spannen der Populationen rund um die Halle), sodass die Neuzieh-Regel „Spreizung“ entfällt? Seltenheitsplatz, Lagen und Module sind Ausbau.
