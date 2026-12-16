# Avereth · Handels- und Zahlungsarchitektur: Grundlagenforschung und Experiment

**Forschungsbericht · 16.12.2026 · Basis A0 .301 (`experiment/211-openrouter-helper-single-runner` @ `c5ba68ec`).**
Der seither erschienene Build .302 (`8a79798b`) ändert am Handel nichts.
**Experimentierbranch:** `experiment/trade-architecture` @ `e3399c5f` (Prototyp, nicht integriert).

Keine bezahlten Modellaufrufe, keine Integration in den Produktbranch, keine Anpassung historischer Tests, keine
Kanonänderung. Dies ist eine Forschungs- und Experimentierphase, keine Freigabe zur produktiven Umstrukturierung. Alle
Empfehlungen sind Vorschläge für die **GPT-Gegenprüfung** und die **Entscheidung des Nutzers**.

---

## Kurzfassung

1. **Was heute bucht, bucht meist richtig. Das Problem liegt davor und daneben.**
   - Im OpenRouter-Naturtest II-B waren alle 13 Buchungen korrekt, alle über HUD, Tresen oder Gilde ohne Modellaufruf.
   - Die echten Fehler sind:
     - Abweichungen zwischen erzähltem Preis und Engine-Preis (L14: erzählt 8, Engine-Angebot 80; T88: Engine-Gebot 123,
       erzählt 37–42, nichts gebucht);
     - Ware, die über ihren Namen statt über eine Kennung erkannt wird (B07);
     - verkaufte Ware, die sich gratis zurücknehmen lässt (B03);
     - Kupferbeträge und Zahlungskarten (I52);
     - Freitext-Handel ohne vorher sichtbares Angebot.
   - Eine Freitext-Zusage zu einem stehenden Angebot bucht im Korpus in 54 von 63 Fällen, ein direkter Kauf- oder
     Verkaufsbefehl im selben Zug fast nie (Kauf 1 von 22, Verkauf 1 von 36)
     ([02](02_BELEGE_SPIEL_UND_CODE.md), [06 §1](06_ZIELEMPFEHLUNG.md#1--was-die-experimente-für-die-empfehlung-bedeuten)).
2. **Die Ursache ist strukturell, nicht ein einzelner Fehler.**
   - Drei Preisquellen, drei Buchungszeitpunkte plus der Tresen.
   - Eigentum, Warenidentität und Preisautorität sind keine Felder. Sie werden aus Namen und Text erschlossen, mit
     etwa 245 Wortmustern und drei getrennten Händlererkennungen.
   - Gold wird an 20 Stellen in 9 Dateien gebucht. Die Korrekturen der letzten Builds waren überwiegend neue Wortlisten
     ([01](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md)).
3. **Fünf Architekturvarianten**, von konservativer Konsolidierung bis zum Handelsmodus, wurden entworfen und von drei
   Gutachtern bewertet. Alle fünf kamen unabhängig auf dieselben fehlenden Felder: Eigentum am Objekt, Warenklasse und ein
   typisiertes Gewerbe statt Wortlisten. Die Synthese wählte V1 „Engine-Angebot zuerst“ ([03](03_VARIANTEN.md)).
4. **Das Experiment gibt der Synthese keine Freigabe.**
   - Der Prototyp liegt auf dem Experimentierbranch. Er wurde an Originalfällen, Szenarien und 25 Fehlertypen günstiger
     Modelle geprüft, 13 dieser Fehlertypen auch gegen A0.
   - Nach den vorab festgelegten Kriterien stoppen X2 (Bestätigungszug im Freitext), X3 (Fehlbuchungen bleiben) und X4
     (Erzähler-Tokens am Markt). X5 (mehr Modellaufrufe als A0) ist nicht erfüllt.
   - Erfüllt sind X0 (Testbasis), X6 (Code) und X7 (Laufzeit unter 2 ms). Zu X6: Der Prototyp hat 765 Zeilen; die
     ersetzbaren Spannen misst er mit 2.004 Zeilen, realistisch sind etwa 900–1.800 [E] ([07](07_KOMPLEXITAETSABBAU.md)).
     Das Ziel von höchstens 8 Sonderlogik-Kategorien ist mit 13 verfehlt.
   - Korpus-Gegenexperimente verwerfen einen Kurzmodus ohne Extractor und die Buchung über zugeordnete NSC-Antworten
     ([04](04_EXPERIMENTE.md)).
5. **Die Neubewertung trennt Kern und Zusatz.**
   - Drei unabhängige Gutachten urteilen gleich: Der Kern trägt, gescheitert sind Zusatzentscheidungen.
   - Zum Kern gehören die Buchung durch die Engine, die Warenklasse am Objekt, Engine-Preise für geregelte Ware und ein
     gemeinsames Angebotsbuch.
   - Gescheitert sind die Regel „gesehen nur am Tresen“, der Händlersitz beim Erstkontakt, Vorschläge mit Buchung nach
     der Antwort, die breite Eigentumsregel, der Marktblock für den Erzähler und das Kriterium „0 Fehlbuchungen offline“,
     das auch A0 nicht erfüllt.
   - Bei den eingeschleusten Fehlertypen F1–F10 sinkt der Anteil an Fehlbuchungen und stillen Abweichungen von 11/22
     Läufen (A0) auf 6/47 (Prototyp; `daten/fault_matrix.json`). In den adversarialen Fällen F11–F25 bleiben 9 P in 34
     Prototyp-Läufen. Einen A0-Vergleich gibt es dort nur für F11, F14, F15, F18 und F19 (A0: 3 P in 6 Läufen;
     `daten/adversarial_matrix.json`).
6. **Empfehlung: Konsolidierung im bestehenden A0-Buch mit den Regeln aus V1, in Stufen.**
   - Leitsatz: *Der Preis steht da, bevor der Spieler zustimmt. Gebucht wird nur auf seine Zustimmung, im Spielerzug.
     Der Erzähler spricht, die Engine kassiert.*
   - Sechs Regeln: eine Kasse, ein Angebotsbuch, der Engine-Preis wo es eine Regel gibt, Zustimmung im Spielerzug, nach
     der Erzählung verlässt nichts den Spieler, Identität und Eigentum am Objekt ([06](06_ZIELEMPFEHLUNG.md)).
7. **Die Stufen 0–2 brauchen keinen Folgelauf und keine neue Planner-Buchung von Ware.** Sie beheben B03, B07, die
   dreifache Händlererkennung, die zwei GEAR-MARKET-Texte und die Divergenz beim Beuteverkauf.
   - Ganz ohne Modellvertrauen ist nur Stufe 0. Stufen 1 und 2 hängen an der Preistreue des Erzählers (sichtbar durch
     das Preisschild), an der Gewerbeerkennung neuer Personen (sonst N, nicht P) und, für `pay` direkt, an der
     Empfängerwahl des Planners; bis zum Folgelauf bleibt `pay` an NSC deshalb gesichert.
   - Die Stufen 0–2 berühren Eigentum, Warenklasse und Ankaufspreis und damit ENT-498. Sie brauchen die Abstimmung mit
     dem gemeinsamen Fachplan oder eine ausdrückliche Freigabe als vorgezogen ([08](08_NUTZERENTSCHEIDUNGEN.md) H21).
   - **Stufe 3**, Freitext über Zeilenbezug statt Worterkennung, hängt an einem kleinen bezahlten Folgelauf mit
     vorab festgelegten Schwellen und einem festen Rückfall ([09](09_STUFENPLAN.md)).
   - Erst Stufe 3 baut den großen Teil des Altcodes ab: geschätzt netto etwa −300 bis −1.750 Zeilen über alle Stufen,
     Wortmuster von etwa 245 auf 90–130 ([07](07_KOMPLEXITAETSABBAU.md)).
8. **Nebenbefund:** Die Doppelbuchungen und fehlenden Questlöhne, die bei der Korpusauswertung auffielen, sind Artefakte
   der Einzelfall-Wiedergabe, keine Produktfehler ([04](04_EXPERIMENTE.md#11--nebenbefund-wiedergabe-des-replay-korpus-auf-301)).
9. **22 offene Nutzerentscheidungen H1–H22**, jede mit Empfehlung. Für den Start der Stufen 0 und 1 genügen elf
   davon ([08](08_NUTZERENTSCHEIDUNGEN.md)).

## Inhalt

Die Pflichtteile 1–9 des Auftrags entsprechen den Kapiteln 01–09.

| Kapitel | Inhalt |
|---|---|
| [01 Analyse der heutigen Architektur](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md) | Ablauf je Handelsart, Preisquellen, Buchungszeitpunkte, Größe und Änderungsdruck, Schwächen mit Ursache |
| [02 Belege aus Spiel und Code](02_BELEGE_SPIEL_UND_CODE.md) | Originalfälle mit Code-Ursache, Naturtest II-B, Nutzertests, Problemliste .298 und Korrekturpatch .300 |
| [03 Varianten](03_VARIANTEN.md) | V1–V5 mit Vor- und Nachteilen, Bewertung durch drei Gutachter, Synthese vor dem Experiment |
| [04 Experimente](04_EXPERIMENTE.md) | Prototyp, Methode, X0–X9, Fall- und Fehlermatrix, Messungen, adversariale Prüfung, Korrekturrunde, Nebenbefund |
| [05 Auswirkungen](05_AUSWIRKUNGEN.md) | Spielgefühl je Handelsart, Aufrufe, Tokens und Laufzeit, Erweiterungen |
| [06 Zielempfehlung](06_ZIELEMPFEHLUNG.md) | Neubewertung, sechs Regeln, Rollen, Handelsarten im Ziel, Abwägung, Gates, Kanon, ENT-498 |
| [07 Komplexitätsabbau](07_KOMPLEXITAETSABBAU.md) | Abbau je Stufe mit Code-Spannen, Prompts, Wortmuster, Tests, Bilanz |
| [08 Nutzerentscheidungen](08_NUTZERENTSCHEIDUNGEN.md) | H1–H22 mit Optionen und Empfehlung, Bedarf je Stufe, Zuordnung zu U1–U12 |
| [09 Stufenplan](09_STUFENPLAN.md) | Stufen 0–4, Gates, Rückfälle, Folgelauf X-live, Abstimmung mit anderen Vorhaben |
| [10 Prüfung](10_PRUEFUNG.md) | adversariale Prüfung dieses Berichts gegen Code und Daten |
| [analyse/](analyse/) | Arbeitsnotizen: Bestandsaufnahme R1–R8, Varianten und Bewertungen, Synthese, Experimentnotizen, Neubewertung |
| [prototyp/](prototyp/) | Dokumente des Experiments: Ergebnisse, Kritik, Messung, Aufbau (Kopie vom Experimentierbranch) |
| [daten/](daten/) | maschinenlesbare Ergebnisse: Fehler- und Fallmatrix, Aufrufe, Korpusauswertungen, Metriken, Testbasis |

## Vorgehen

1. **Bestandsaufnahme:** Sieben Leser untersuchten Angebote und Preise, Buchungspfade, LLM-Rollen und Tokens, UI und
   Freitext, Belege aus dem Spiel, Kanon und Entscheidungen sowie Komplexität. Eine Gegenprüfung korrigierte ihre
   Befunde (R1–R8).
2. **Entwurf:** fünf unabhängige Varianten, drei Gutachter, eine Synthese mit vorab festgelegtem Experimentplan und
   Stoppkriterien.
3. **Experiment** auf `experiment/trade-architecture`:
   - Prototyp und Stufe 0;
   - Gegenproben mit A0-Arm (echte Pipeline .301 mit der Stufe 0 des Prototyps, Modellantworten geskriptet) und
     Prototyp-Arm;
   - Korpus-Gegenexperimente, Messungen;
   - adversariale Prüfung und eine Korrekturrunde.
4. **Neubewertung:** drei unabhängige Gutachten (Spielerlebnis, Buchungszuverlässigkeit, Einfachheit) mit eigenen
   Offline-Gegenproben, dazu die Prüfung eines Nebenbefunds.
5. **Bericht:** Entwurf, Prüfung jeder Aussage gegen Quellen und Code, Korrektur ([10](10_PRUEFUNG.md)).

## Branches und Stände

| Stand | Rolle |
|---|---|
| `experiment/211-openrouter-helper-single-runner` @ `c5ba68ec` (.301) | Produktbasis der Untersuchung und des Experiments |
| `experiment/211-openrouter-helper-single-runner` @ `8a79798b` (.302) | aktueller Produktstand; Handel unverändert |
| `experiment/trade-architecture` @ `e3399c5f` | Prototyp `src/v5x`, Stufe 0, Tests `tests/v5x` (146/146), Werkzeuge `tools/v5x`, Dokumente `docs/v5x` |
| Arbeitsbranch des Berichts | dieser Bericht; noch nicht auf `main` (nach dem Merge: `main`) |

**Unabhängige Nachprüfung des Experimentierbranchs:**
- `node --test tests/v5x/*.test.js` ergibt 146/146.
- `node tools/test_profile.mjs current` ergibt 5.070 Tests, 5.051 bestanden, 19 Fehler. Die Fehlermenge ist identisch
  mit der Basis .301: alle in Reise, Ort, PULSE und Kontext, keiner im Handel ([daten/baseline_301_failures.txt](daten/baseline_301_failures.txt)).

## Grenzen

- **Kein Modell hat die neuen Abläufe gesehen.** Alle Modellausgaben der Experimente sind geskriptet. Geprüft ist, ob die
  Engine eine gegebene Fehlausgabe sicher behandelt, nicht wie oft ein Modell sie erzeugt.
- **Tokens sind geschätzt** (Zeichen/4). Zeilen- und Abbauzahlen für die Zielarchitektur sind Schätzungen [E].
- **Der Korpus ist überwiegend simuliert.** Die Batch-Läufe haben 1.204 Züge mit geskripteten Spielern; persönliche
  Läufe und II-B sind klein.
- Die DEMO-Preistabelle des Prototyps ist **nicht freigegeben**.
- **Die Testbasis (19 Fehler) ist auf .301 gemessen.** .302 wurde nur mit gezielten Tests geprüft; vor Stufe 0 ist die
  Basis auf dem Ausgangsbuild neu zu messen ([09 §1](09_STUFENPLAN.md#1--stufe-0-fakten-und-aufräumen)).

## Begriffe

| Begriff | Bedeutung |
|---|---|
| A0 | gemessener Produktstand .301 (`c5ba68ec`); der A0-Arm der Experimente lief mit der Stufe 0 des Prototyps; .302 ändert den Handel nicht |
| II-B | OpenRouter-Naturtest vom 16.12.2026 mit drei Kampagnen |
| Planner, Erzähler, Extractor | die drei Modellrollen je Zug: Absicht in Befehle übersetzen, Szene erzählen, Fakten aus der Erzählung lesen |
| HUD, Tresen, Bühne | Oberflächen: klassischer Handels-Tab, Warenkorb „Am Tresen“, Spielbühne |
| K / N / D / P | korrekt gebucht / korrekt nicht gebucht und sichtbar / stille Divergenz / Fehlbuchung |
| F1–F25 | geskriptete Fehlausgaben günstiger Modelle (Katalog und adversariale Fälle) |
| X0–X9 | Experimente mit vorab festgelegten Erfolgs- und Stoppkriterien |
| X-live | vorgeschlagener bezahlter Folgelauf mit echtem Modell |
| H1–H22 | offene Nutzerentscheidungen dieses Berichts |
| [E] | Schätzung |
