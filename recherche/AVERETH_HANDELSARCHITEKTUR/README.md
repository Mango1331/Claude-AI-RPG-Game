# Avereth · Handels- und Zahlungsarchitektur: Grundlagenforschung und Experiment

**Forschungsbericht · 16.12.2026 · Basis A0 .301 (`experiment/211-openrouter-helper-single-runner` @ `c5ba68ec`).**
Der seither erschienene Build .302 (`8a79798b`) ändert am Handel nichts.
**Experimentierbranch:** `experiment/trade-architecture` @ `e3399c5f` (Prototyp, nicht integriert).
**Fachplan (17.12.2026):** [11 Fachplan Implementierung](11_FACHPLAN_IMPLEMENTIERUNG.md) setzt den GPT-Gegenreview
([10 §6](10_PRUEFUNG.md#6--unabhängiger-gpt-gegenreview-1617122026)) in einen umsetzbaren Stufenplan auf Basis A0 .302 um
und fasst H1–H22 zu sieben Entscheidungen HF1–HF7 zusammen. Für Implementierungsaufträge gilt Kapitel 11; die Kapitel
01–10 bleiben die Forschungsgrundlage.

**Umsetzung (17.12.2026, HF1–HF7 jeweils A):**
- Die Stufen 0–2 sind auf der Kampfregie .303 umgesetzt und abgenommen ([12](12_UMSETZUNG_STUFEN_0_2.md),
  [14](14_ABSCHLUSSABNAHME.md)). Der erste OpenRouter-Vergleich nach §8 ([13](13_OPENROUTER_VERGLEICH.md)) führte
  wegen einer Fehlbindung beim falschen Händler zunächst zu HF6-A.
- Nach dem GPT-Gegenreview ([15](15_GPT_GEGENREVIEW_UMSETZUNG.md)) sind HU-01 bis HU-06 korrigiert. Der Vertrag hat
  ein Gegenüber-Feld, und die Engine prüft den Handelspartner. Der Nachvergleich nur des neuen Arms (0,10 USD) ergab keine
  Fehlbindung und 97,3 % unmittelbar richtig (A0 93,7 %).
- **Stufe 3 ist umgesetzt** (Build `.304`, [16](16_UMSETZUNG_STUFE_3.md)):
  - ein gemeinsames Angebotsbuch;
  - Zustimmung Z1–Z6 ohne Wortlisten;
  - nichts wird aus der Antwort gebucht;
  - die elf Richtpreise sind freigegeben;
  - netto −1.160 Zeilen in `src`.
  Kanon und Register: ENT-504–507; ENT-506 ist abgelöst.
- Offen ist ein eigener Testauftrag für veraltete Testerwartungen und die Replay-Referenz ([17](17_TESTANPASSUNGSBEDARF.md)).
  Einrichtung des nächsten persönlichen Tests: [unten](#nächster-persönlicher-usertest).

Für die Forschungsphase (Kapitel 01–10) galt: keine bezahlten Modellaufrufe, keine Integration in den Produktbranch,
keine Anpassung historischer Tests, keine Kanonänderung. Sie war eine Forschungs- und Experimentierphase, keine Freigabe zur produktiven Umstrukturierung. Alle
Empfehlungen waren Vorschläge für die **GPT-Gegenprüfung** und die **Entscheidung des Nutzers**.

## Nächster persönlicher Usertest

**Stand:** A0 `experiment/211-openrouter-helper-single-runner` @ `a4b83ba0`, Engine `4.3.0-c.6.6.304` (HU-07/08 nach [18](18_GPT_GEGENREVIEW_304.md), [16 §9](16_UMSETZUNG_STUFE_3.md#9--nachtrag-letzte-korrektur-nach-gpt-gegenreview-18)).
Patchnote im Produkt: `avereth-engine/docs/BUILD_304_HANDEL.md`.
Den Test erst nach der GPT-Gegenprüfung von Kapitel 16 durchführen.

**Voraussetzungen:**

1. **Erweiterung:**
   - Den Ordner `avereth-engine/` im Erweiterungsverzeichnis von SillyTavern vollständig ersetzen, nicht darüberkopieren.
   - `manifest.json` muss `4.3.0-c.6.6.304` nennen.
   - Geprüft ist SillyTavern 1.19.1.
2. **Preset, Verbindung, Karte, Lorebook:** wie bei .303.
   - Streaming an, `reasoning_effort: low`.
   - Modell wie im Vergleich: GLM-5.3-Flash, low.
3. **Planner:** Er muss eingeschaltet bleiben, wie seit c.6.6.21 voreingestellt. Freitexthandel läuft nur noch über ihn.
4. **Kampagne:**
   - Am besten neu, sonst ein Spielstand ohne offenen Handel.
   - Ein in .303 angebotener Kauf, den erst die folgende Antwort gebucht hätte, bucht nicht mehr.
   - Offene Preisschilder und Zahlungskarten bleiben gültig.
5. **Worauf achten:**
   - Handel über HUD, Tresen und Bühne bucht sofort mit Quittung.
   - Freitext zu einer Zeile, deren Preis vorher zu sehen war, bucht sofort. Sonst erscheint ein Preisschild mit Knopf
     oder eine Anfrage.
   - Zimmer, Mahlzeit, Bad und Grundwaren kosten den Richtpreis. Ein erzählter anderer Preis erscheint im Preisschild.
   - „Ich gebe ihr 5 Gold“ ohne Zweck ist ein sofortiges Geschenk.
   - Bitte notieren:
     - Preisschilder, die bei klarer Zusage überflüssig wirken;
     - Erzählungen, die trotz Regel einen Nachlass nennen;
     - Zahlungen, die als Geschenk gebucht wurden, obwohl eine Gegenleistung gemeint war.

**Nicht geprüft:**
- Das Verhalten eines echten Modells in SillyTavern; die isolierte Probe nutzt einen Mock-Provider.
- Persönliche Profile.

Bekannte Einschränkungen: [16 §7](16_UMSETZUNG_STUFE_3.md#7--verbleibende-einschränkungen).

---

## Kurzfassung

1. **Was heute bucht, bucht meist richtig. Das Problem liegt davor und daneben.**
   - Im OpenRouter-Naturtest II-B waren alle 13 Buchungen korrekt, alle über HUD, Tresen oder Gilde. 12 davon liefen
     ohne Modellaufruf; der Tresenkauf des Gilden-Handbuchs I104 (kein Routinegeschäft) lief mit Erzähler und Extractor
     (2 Aufrufe; [02](02_BELEGE_SPIEL_UND_CODE.md) §3.2).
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
     Läufen (A0) auf 6/45 (Prototyp; dazu zwei Zusatzläufe „alte Quote“ und „weggeswipte Zeile“, beide N;
     `daten/fault_matrix.json`). In den adversarialen Fällen F11–F25 bleiben 9 P in 34
     Prototyp-Läufen. Einen A0-Vergleich gibt es dort nur für F11, F14, F15, F18 und F19 (A0: 3 P in 6 Läufen;
     `daten/adversarial_matrix.json`).
6. **Empfehlung: Konsolidierung im bestehenden A0-Buch mit den Regeln aus V1, in Stufen.**
   - Strukturell ist das der Rahmen von V4 (ein Buch aus `s.offers` und Engine-Projektionen, eine Händlererkennung,
     ein Goldhelfer, Eigentum am Objekt) mit den Regeln aus V1; die typisierte Zustimmung folgt als Stufe 3
     ([06 §1](06_ZIELEMPFEHLUNG.md#1--was-die-experimente-für-die-empfehlung-bedeuten)).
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
   - In Spielersicht: Nach Stufe 1–2 steht der Engine-Preis sichtbar unter der Antwort des Händlers, Beute verkauft
     sich zu festen Ankaufswerten, und Freitext bucht weiter wie heute, meist als Zusage zu einem stehenden Angebot.
     Erst mit Stufe 3 bucht ein Satz zu einer gezeigten Zeile sofort, und ein Wunsch ohne gezeigten Preis erzeugt statt
     einer Rückfrage einen Knopf.
   - **Stufe 3**, Freitext über Zeilenbezug statt Worterkennung, hängt an einem kleinen bezahlten Folgelauf mit
     vorab festgelegten Schwellen ([09](09_STUFENPLAN.md)). Welcher Rückfall bei einem schwachen Planner gilt
     (Stufe 3 nur mit Knöpfen oder Verzicht auf Stufe 3), ist eine Teilentscheidung in
     [08](08_NUTZERENTSCHEIDUNGEN.md#h1--welche-zielrichtung) H1.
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
| [10 Prüfung](10_PRUEFUNG.md) | adversariale Prüfung dieses Berichts gegen Code und Daten; §6 unabhängiger GPT-Gegenreview |
| [11 Fachplan Implementierung](11_FACHPLAN_IMPLEMENTIERUNG.md) | implementierungsreifer Plan nach GPT-Gegenreview: Übernahme und Abweichungen, Regeln, Lösung der Problemfelder, Rückfall, Kampfschnittstelle, Ausrüstungsvorbereitung, Stufen mit Abbau, OpenRouter-Vergleich, Tests, Entscheidungen HF1–HF7 |
| [12 Umsetzung der Stufen 0–2](12_UMSETZUNG_STUFEN_0_2.md) | was gebaut ist, je Stufe und Commit; die sieben GPT-Korrekturen; neue und angepasste Tests; Abbaubilanz; bekannte Altfehler; Verträge und Build |
| [13 OpenRouter-Vergleich](13_OPENROUTER_VERGLEICH.md) | Vergleich nach §8 (V1 Planner, V2 Erzähler, V3 Extractor), Kosten, Ergebnisse O1–O7, Folgen nach den vorab festgelegten Regeln, Entscheidung HF6-A |
| [14 Abschlussabnahme](14_ABSCHLUSSABNAHME.md) | Release-Profil und SillyTavern-Probe, Replay-Abweichungen mit Annahmevorschlag, Richtpreise zur Balancing-Durchsicht, offene Entscheidungen |
| [15 GPT-Gegenreview der Umsetzung](15_GPT_GEGENREVIEW_UMSETZUNG.md) | unabhängiger Review der Stufen 0–2: Befunde GPT-HU-01 bis HU-06, Bewertung von HF6-A, Auftrag für Stufe 3 |
| [16 Korrektur, Stufe 3 und Abschluss](16_UMSETZUNG_STUFE_3.md) | HU-01 bis HU-06, Gegenüber und Nachvergleich, Stufe 3 im Produkt, tatsächlicher Codeabbau, Nutzerentscheidungen, Abschlussprüfung, Einschränkungen |
| [17 Testanpassungsbedarf](17_TESTANPASSUNGSBEDARF.md) | veraltete Testerwartungen nach .304, vorbestehende Fehler, offene Replay- und Modern-Fälle, Vorgehen für den Testauftrag |
| [analyse/](analyse/) | Arbeitsnotizen: Bestandsaufnahme R1–R8, Varianten und Bewertungen, Synthese, Experimentnotizen, Neubewertung |
| [prototyp/](prototyp/) | Dokumente des Experiments: Ergebnisse, Kritik, Messung, Aufbau (Kopie vom Experimentierbranch) |
| [daten/](daten/) | maschinenlesbare Ergebnisse: Fehler- und Fallmatrix, Aufrufe, Korpusauswertungen, Metriken, Testbasis; [vergleich_8/](daten/vergleich_8/) Vergleich nach §8; [vergleich_8b/](daten/vergleich_8b/) Nachvergleich des neuen Arms; [Replay-Annahmevorschlag](daten/replay_annahmen_vorschlag.json); [SillyTavern .304](daten/smoke_st_isolated_304.md) |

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
| `experiment/211-openrouter-helper-single-runner` @ `8a79798b` (.302) | Produktstand zur Zeit des Berichts; Handel unverändert |
| `experiment/trade-architecture` @ `e3399c5f` | Prototyp `src/v5x`, Stufe 0, Tests `tests/v5x` (146/146), Werkzeuge `tools/v5x`, Dokumente `docs/v5x` |
| `experiment/trade-consolidation` @ `a4b83ba0` | Stufen 0–3 auf der Kampfregie .303 (`91cd56d1`), Build `.304`, Vergleichswerkzeug `tools/trade_compare`; als Fast-Forward in den Produktbranch übernommen |
| `experiment/211-openrouter-helper-single-runner` @ `a4b83ba0` (.304) | aktueller Produktstand mit Handel Stufe 3 |
| `main` | dieser Bericht (erarbeitet auf `claude/modest-davinci-e8b45h`); keine Produktdateien |

**Unabhängige Nachprüfung des Experimentierbranchs:**
- `node --test tests/v5x/*.test.js` ergibt 146/146.
- `node tools/test_profile.mjs current` ergibt 5.070 Tests, 5.051 bestanden, 19 Fehler. Die Fehlermenge ist identisch
  mit der Basis .301: alle in Reise, Ort, PULSE und Kontext, keiner im Handel ([daten/baseline_301_failures.txt](daten/baseline_301_failures.txt)).

## Grenzen

- **Kein Modell hat die neuen Abläufe gesehen.** Alle Modellausgaben der Experimente sind geskriptet. Geprüft ist, ob die
  Engine eine gegebene Fehlausgabe sicher behandelt, nicht wie oft ein Modell sie erzeugt.
- **Die empfohlene Konsolidierung ist nicht als Prototyp gebaut.** Gebaut und gemessen wurde der Synthese-Prototyp, dessen
  Zusatzentscheidungen die Empfehlung verwirft. Ihre Stützen sind dieser Prototyp (ohne die verworfenen Teile), der
  A0-Arm und Einzelproben der Gutachten (`had_pc`-Regel, V4-Probe P4, die das Gutachten Einfachheit nicht selbst
  wiederholt hat). Die Regel „vom Preisschild gezeigt = gesehen“ (H12-A) ist offline ungetestet; der Prototyp lief mit M3.
- **Tokens sind geschätzt** (Zeichen/4). Zeilen- und Abbauzahlen für die Zielarchitektur sind Schätzungen [E].
- **Der Korpus stammt überwiegend aus automatischen Testläufen.** Die Batch-Läufe (1.204 Züge) und II-B spielte ein
  LLM-Testspieler nach einem Spielauftrag; echte Spielersätze liefern nur die persönlichen Läufe, und die sind klein.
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
| K / N / D / P | korrekt gebucht / nicht gebucht und sichtbar (richtig oder Frust, [04](04_EXPERIMENTE.md) §2.2) / stille Divergenz / Fehlbuchung |
| F1–F25 | geskriptete Fehlausgaben günstiger Modelle (Katalog und adversariale Fälle) |
| X0–X9 | Experimente mit vorab festgelegten Erfolgs- und Stoppkriterien |
| X-live | vorgeschlagener bezahlter Folgelauf mit echtem Modell |
| H1–H22 | offene Nutzerentscheidungen dieses Berichts |
| U1–U12 | Entscheidungsfragen der Synthese vor dem Experiment; in H1–H22 aufgegangen ([08](08_NUTZERENTSCHEIDUNGEN.md), Ende) |
| V1–V5 | die fünf Architekturvarianten aus [03](03_VARIANTEN.md), V1 „Engine-Angebot zuerst“ bis V5 „Handel als Spielmodus“; V4 = konservative Konsolidierung |
| Stufe 0–4 | Umsetzungsstufen des Vorschlags ([09](09_STUFENPLAN.md)); nur Stufe 3 hängt am Folgelauf |
| R1–R6 · R1–R8 | in 06–09 die sechs Regeln der Zielempfehlung ([06](06_ZIELEMPFEHLUNG.md) §2); „Bestandsaufnahme R1–R8“ sind die Arbeitsnotizen in [analyse/bestandsaufnahme/](analyse/bestandsaufnahme/) |
| S-Nummern | in [01](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md) und bei Verweisen „[01] S…“ die Schwächen S1–S11; sonst Szenarien S1–S16 der Synthese (S0a, S0b: Proben der Stufe 0) |
| A0-Buch, Angebotsbuch | die Angebote `s.offers` plus die Engine-Projektionen am Tresen (`counterQuotes`); in der Empfehlung das eine Buch für HUD, Tresen, Planner und Erzähler |
| Warenklasse | typisierte Art einer Ware (SKU bzw. Klasse mit Preisregel) am Objekt statt Erkennung über den Namen |
| Gewerbe | typisiertes Feld, was eine Person handelt; ersetzt die heutigen Händler-Wortlisten |
| Preisschild | deutsche Systemzeile der Engine mit den gültigen Preisen unter der Antwort am Händler (H11) |
| GEAR-MARKET-Text | Prompttext für den Erzähler mit Ausrüstungspreisen; heute in zwei abweichenden Fassungen |
| `pay`, Zahlungskarte | Planner-Befehl für eine Zahlung mit eigenem Betrag; heute läuft eine freie Zahlung über eine Karte, die der Spieler mit `#pay` bestätigt |
| Händlersitz, Marktblock | Prototyp: Händler aus dem Siedlungsinhalt beim Erstkontakt; Erzählerblock mit allen Händlern am Ort (beide verworfen) |
| M3 | Prototyp-Regel: ein Preis gilt als „gesehen“ nur über den Tresen oder die eigenen Worte des Spielers (verworfen) |
| Sonderlogik-Kategorie | Gruppe von Verzweigungen außerhalb des Grundmechanismus, gezählt in [prototyp/MESSUNG.md](prototyp/MESSUNG.md) X6 (Ziel ≤ 8) |
| ENT-…, HANDEL-… | Einträge im [Ideenregister](../../ideenregister/REGISTER.md); ENT-498 = gemeinsamer Fachplan Kampf, Handel, Ausrüstung |
| [E] | Schätzung |
