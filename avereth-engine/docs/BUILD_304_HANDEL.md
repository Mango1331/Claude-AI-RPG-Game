# Build .304 · Handelsarchitektur (Stufen 0–3)

Engine `4.3.0-c.6.6.304` auf `experiment/trade-consolidation`, aufbauend auf .303 mit den Handelsstufen 0–2
(`e9929a83`). Grundlage sind der Fachplan
([Kapitel 11](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_HANDELSARCHITEKTUR/11_FACHPLAN_IMPLEMENTIERUNG.md)),
der GPT-Gegenreview
([Kapitel 15](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_HANDELSARCHITEKTUR/15_GPT_GEGENREVIEW_UMSETZUNG.md))
und der Auftrag „Handelskorrektur und Abschluss der Architekturvereinfachung“ vom 17.12.2026. Umsetzung, Nachvergleich
und Abnahme: [Kapitel 16](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_HANDELSARCHITEKTUR/16_UMSETZUNG_STUFE_3.md).
Offener Testanpassungsbedarf: [Kapitel 17](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_HANDELSARCHITEKTUR/17_TESTANPASSUNGSBEDARF.md).

## Inhalt

1. **Ein Angebotsbuch für alle Leser.** Planner, Erzähler, HUD und Bühne lesen dieselben Zeilen (`bookOf`, `src/trade_input.js`):
   gespeicherte Angebote, Tresen und Ankauf, bezahlte und noch offene Behandlungen. Jede Zeile hat eine ID
   (`Angebot/Zeile`), eine Gegenpartei, eine Seite und den Preis der Engine.
2. **Planner-Vertrag `cmd-2.0-trade-book`.** Handel ist ein Schritt `trade {line, with, what, side, qty, alt, limit}` auf
   eine Zeile des Buchs, Zahlung ein Schritt `pay {to, gold, for}`. Die alten Schritte `buy`, `sell` und die Annahme mit
   Wortprüfung gibt es im Vertrag nicht mehr; `offer.accept` bleibt nur intern für HUD und Karten.
3. **Zustimmung ohne Wortlisten (`consentOf`, `src/v4/consent.js`).** Die Engine prüft Gegenüber, Seite, Bestand und
   Börse (Z1), ob der Preis vor der Zusage gezeigt war (Z2), ob die letzte Antwort einen anderen Preis nannte (Z3), ob
   seine Worte nur fragen (Z4), ob er zwischen Zeilen schwankt (Z5) und ob ein genannter Betrag passt (Z6). Was nicht
   eindeutig ist, wird ein Preisschild mit Knopf; nichts wird geraten. Ein Korb je Gegenüber und Nachricht bucht eine
   Münzbewegung.
4. **R5: Aus der Antwort wird nichts gebucht.** Kauf, Verkauf und wartende Übergaben, die früher erst die Erzählung
   auslöste, sind entfernt. Eine Zusage ohne Zeile wird eine Anfrage; ein Preis bindet erst, wenn er im Buch steht.
5. **Zahlungen (HF4-A).** `pay` ohne `for` ist ein Geschenk und sofort gebucht; mit `for` öffnet er eine Zahlungskarte.
   Der Betrag zählt nur, wenn seine Worte ihn nennen. Eine Frage zahlt nichts. Die Gildengebühr ohne Empfänger geht an
   die Gilde.
6. **GPT-HU-01 bis HU-06.** Eine mit `#pay` bezahlte Karte schützt ihre Ware gegen doppelte Buchung (HU-01). Der
   Erzähler nennt für Engine-Zeilen keine eigenen Preise, Nachlässe oder Feilschzahlen (HU-02). Planner, Erzähler und UI
   lesen dasselbe Buch (HU-03). Alle Engine-Preise haben einen Marktbezug, Richtpreise gelten im Singular und Plural
   (HU-04). Die Börse prüft den resultierenden Stand (HU-05). Der Tresen verkauft in Gebinden, ein unbegrenzter
   Bestand heißt „vorrätig“, und die Personenerfassung meldet das Gewerbe neuer Händler (HU-06).
7. **Richtpreise freigegeben.** Die elf Werte aus `content/prices.json` gelten: Bett 7, Mahlzeit 3, Bad 2, Wäsche 1,
   Wundversorgung 6, Fackel 1, Seil 2, Reiseproviant 1, Lampenöl 2, Schlafrolle 3, Wasserschlauch 2 Gold. Gewerbe-,
   Regions- und Effektfaktoren bleiben neutral.

**Nicht enthalten:** Waffen- und Rüstungsbalance, besondere Ausrüstungseffekte (eigener Ausrüstungsauftrag),
Feilschwurf (Stufe 4), Handwerk und Bestellungen.

## Prüfung

- Abschlussabnahme einmal am Kandidaten (`test:release` in seinen drei Teilen, Replay-Check, Modern-Korpus) und
  isolierte SillyTavern-Probe; Ergebnisse, neue gegen vorbestehende Fehler und Replay-Abweichungen in Kapitel 16.
- Parität mit dem gemessenen Arm: `node tools/trade_compare/prompt_check.mjs` (Planner-Prompt 151/151),
  `consent_check.mjs` (151/151), `product_check.mjs` (identisch mit dem Stand des Nachvergleichs).
- Neue Prüfungen: `tests/v4/handel_stufe3.test.js` (Buchung, Z1, Z2, Z4, Korb, Verkauf, R5, HF4-A, GELD-03,
  Gebinde), HU-02 in `handel_stufe1_fokus.test.js`.

## SillyTavern-Einstellungen für den nächsten persönlichen Test

Einrichtung wie bei .303, mit diesen Punkten:

1. **Erweiterung:** den Ordner `avereth-engine/` vollständig ersetzen (`manifest.json` nennt `4.3.0-c.6.6.304`).
2. **Preset, Verbindung, Karte, Lorebook:** unverändert wie bei .303 (Streaming an, `reasoning_effort: low`). Der
   Planner ist seit c.6.6.21 Standard; er muss eingeschaltet bleiben, denn Freitexthandel läuft nur noch über ihn. Modell wie im Vergleich: GLM-5.3-Flash, low.
3. **Kampagne:** am besten eine neue Kampagne oder ein Spielstand ohne offenen Handel. Ein in .303 angebotener Kauf, der
   erst mit der nächsten Antwort gebucht worden wäre, bucht in .304 nicht mehr; offene Preisschilder und Zahlungskarten
   bleiben gültig.
4. **Worauf achten:**
   - Handel per HUD, Tresen und Bühne bucht sofort mit Quittung.
   - Freitext („Ich nehme das Seil“) bucht, wenn das Seil im Buch steht und der Preis vorher zu sehen war. Sonst
     erscheint ein Preisschild mit Knopf (`#pay <id>`) oder eine Anfrage.
   - Erzählte Zimmer- und Essenspreise weichen jetzt seltener ab: Es gilt der Richtpreis, und eine Abweichung zeigt das
     Preisschild („erzählt: …; es gilt der Engine-Preis“).
   - „Ich gebe ihr 5 Gold“ ohne Zweck ist ein Geschenk und sofort gebucht.
   - Bitte notieren: Preisschilder, die bei klarer Zusage überflüssig wirken, und Erzählungen, die trotz Regel einen
     Nachlass nennen.
