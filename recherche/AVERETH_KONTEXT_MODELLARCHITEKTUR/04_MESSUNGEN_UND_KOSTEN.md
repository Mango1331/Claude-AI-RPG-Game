# 04 · Messungen, Hochrechnung auf Featherless und Kosten

## 1. Methode

- **Originalanfragen statt Nachbau:** Jede Messung schickt die aufgezeichnete Originalanfrage (bzw. den
  bytegleich nachgebauten Narrator-Prompt) und verändert genau **einen** Faktor: Vertrag, Verlaufstiefe,
  Reasoning-Stufe oder Modell. Situationen: Narrator 12 (Reise 3, Szene 2, Erkundung 2, Gilde 2, Kampf 1,
  Handel 1, Gespräch 1; spätere Züge bevorzugt), Extractor 24 (alle Zeilentypen abgedeckt), Planner 40.
- **Wiederholungen:** Referenz A je Narrator-Situation 4×, B/CH/DeepSeek 2–3×, übrige 1×; Extractor und Planner A und
  C0 je 2×.
- **Narrator gestreamt** (erste Inhalts- und erste Reasoning-Zeit gemessen), strukturierte Rollen wie im Produkt
  ohne Streaming.
- **Werkzeuge:** `werkzeuge/experimente/` (Situationsauswahl, Jobs, Treiber, Auswertung), Laufzeit-Bausteine im
  Experimentbranch `tools/cma/guard.mjs` und `tools/cma/openrouter.mjs`.

### Grenzen (ausdrücklich)

1. **OpenRouter ist nicht Featherless.** wafer/us ist deutlich schneller je Token und cacht; zudem wurden identische
   Anfragen wiederholt, daher fast vollständige Cachetreffer. Prefill-Zeiten sind dadurch zu günstig.
2. **Einzelzug-Replays:** Eine Antwort fließt nicht in Folgezüge ein. Driftende Effekte über viele Züge (z. B. durch
   kürzeren Verlauf) sind nicht messbar.
3. **Übereinstimmung ist kein Goldstandard:** Extractor/Planner werden gegen die Originalantwort von GLM verglichen.
   Das bevorzugt GLM. Zwei identische GLM-Läufe stimmen beim Extractor-Kern selbst nur zu 0,52–0,61 (F1) überein.
4. **Narrator-Qualität:** Blindbewertung durch 8 unabhängige Claude-Bewerter (je 3 Situationen), nicht durch
   Menschen; Rauschboden ≈ 1,2 Punkte (05).

## 2. Narrator (OpenRouter-Zeiten, nicht Featherless)

| Variante | n | Prompt | Ausgabe | davon Reasoning (p90) | erster Text Median (p90) | gesamt Median | USD/Aufruf |
|---|---:|---:|---:|---:|---:|---:|---:|
| A Referenz, `low` | 48 | 13.739 | 434 | 56 (180) | 1,1 s (4,2) | 4,5 s | 0,00063 |
| B situativer Vertrag | 24 | 12.636 | 411 | 48 (190) | 1,3 s (4,1) | 5,1 s | 0,00060 |
| C0 `minimal` | 12 | 13.739 | 434 | 61 (112) | 0,8 s (1,4) | 4,2 s | 0,00063 |
| CH `high` | 36 | 13.739 | 669 | 266 (706) | 3,1 s (6,8) | 6,1 s | 0,00068 |
| H2 Verlauf 2 | 12 | 13.045 | 430 | 68 | 1,2 s | 5,5 s | 0,00060 |
| H6 Verlauf 6 | 12 | 14.469 | 461 | 70 | 1,5 s | 4,9 s | 0,00066 |
| D DeepSeek-V4.1-Flash (featherless/fp8) | 31 | 13.844 | 592 | 193 (976) | 1,9 s (4,4) | 3,8 s | 0,00080 |
| D GLM-5.3 | 8 | 13.968 | 400 | 46 | 1,3 s | 5,7 s | 0,00149 |
| D MiMo-V2.6-Flash (featherless/fp8) | 8 | 14.062 | 469 | 147 (2.498) | 1,6 s | 2,3 s | 0,00351 |
| D Kimi-K3.1-Pro | 8 | 14.188 | 718 | 368 | 5,8 s (15,7) | 10,2 s | 0,00878 |
| D Gemma-4-31B | 8 | 14.183 | 959 | 696 | 11,6 s (20,2) | 16,1 s | 0,00168 |

Keine Formatverletzung, kein Längenabbruch. Eine leere DeepSeek-Antwort (Kampf pilot:21, nur Reasoning).
Rohdaten: `daten/narrator_messwerte.tsv`, `daten/ergebnisse/E5,E6,E7,E8,E10.jsonl.gz`.

## 3. Extractor und Planner

| Extractor (24 Situationen) | n | gültig | Kern-F1 / exakt gg. Original | Kern-F1 Lauf 1 gg. 2 | Gedächtnis-F1 | Ausgabe Median (p90) | Reasoning | Zeit |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| A GLM-Flash `low` | 48 | 0,96 | 0,58 / 0,29 | 0,52 | 0,68 | 337 (721) | 128 | 2,7 s |
| C0 `minimal` | 48 | 1,00 | 0,63 / 0,38 | 0,61 | 0,62 | 409 (751) | 148 | 3,2 s |
| B-compact | 48 | 0,98 | 0,68 / 0,44 | 0,59 | 0,60 | 325 (786) | 151 | 3,0 s |
| D Qwen4-35B-A3B | 23 | 1,00 | 0,57 / 0,22 | – | 0,57 | 781 (3.002) | 544 | 5,1 s |
| D DeepSeek-V4.1-Flash | 21 von 24 | 1,00 | 0,40 / 0,10 | – | 0,46 | 704 (1.635) | 440 | 2,8 s |
| D gpt-oss-120b | 24 | 0,92 | 0,42 / 0,33 | – | 0,25 | 274 (561) | 199 | 4,3 s |

DeepSeek: 3 von 24 Läufen endeten nach 4.000 Reasoning-Token ohne Inhalt. Die Unterschiede zwischen A, C0 und
B-compact liegen innerhalb der Lauf-zu-Lauf-Streuung von A selbst.

| Planner (40 Situationen) | n | gültig | F1 / exakt gg. Original | F1 Lauf 1 gg. 2 | Ausgabe Median (p90) | Reasoning | Zeit |
|---|---:|---:|---:|---:|---:|---:|---:|
| A GLM-Flash `low` | 80 | 1,00 | 0,74 / 0,69 | 0,80 | 55 (206) | 26 | 0,7 s |
| C0 `minimal` | 80 | 1,00 | 0,72 / 0,66 | 0,83 | 55 (229) | 20 | 0,7 s |
| D DeepSeek-V4.1-Flash | 40 | 1,00 | 0,67 / 0,63 | – | 191 (429) | 123 | 1,4 s |
| D Qwen4-35B-A3B | 40 | 1,00 | 0,62 / 0,58 | – | 158 (464) | 103 | 1,3 s |

Rohdaten: `daten/extractor_messwerte.txt`, `daten/planner_messwerte.txt`.

## 4. Hochrechnung auf Featherless (Schätzung, nicht gemessen)

Grundlage: In .298 erklärt die Ausgabelänge die Zeit (≈ 55 ms je Token). Beim Extractor ergeben 241 Token × 55 ms
≈ 13 s gegenüber gemessenen 16,6 s; der Rest (≈ 3 s) ist Prefill und Overhead. Beim Narrator entsprechen 434 Token
(Median der Referenz) × 55 ms ≈ 24 s dem gemessenen Median von 23,9 s. Reasoning wird vor dem Text
erzeugt, bestimmt also beim Streaming die Zeit bis zum ersten Wort.

| Variante | Δ Ausgabe gg. A | Δ Narrator-Zeit | erster Text mit Streaming | Bemerkung |
|---|---:|---:|---:|---|
| A heute (ohne Streaming) | – | – | **≈ 24 s** (+ Planner, gemessen 26,6 s) | Ist-Zustand |
| **A mit Streaming** | 0 | 0 | **≈ 4–6 s** (+ Planner 5,8 s, wenn aufgerufen) | größter Hebel für die erlebte Wartezeit |
| B situativer Vertrag | −23 (Rauschen) | ≈ 0 | ≈ wie A | −1.100 Prompttoken wirken kaum |
| CH `high` | +235 | **≈ +13 s** | ≈ 16–18 s | sicherer Zeitverlust, unsicherer Qualitätsgewinn |
| DeepSeek-Flash | +158 | ≈ +9 s* | ≈ 12–14 s* | *nur bei gleicher Tokenrate; 763B-MoE auf Featherless ungemessen |
| Extractor C0 `minimal` | +72 | +4 s | – | auf Featherless sogar Max-Reasoning (Vorlage) |
| Planner DeepSeek | +136 | +7 s | – | – |

**Zeit bis zur nächsten Aktion:** Nach dem Erzähltext läuft der Extractor (Median 16,6 s); erst danach werden
Buchung und Sendesperre freigegeben. Keine der geprüften Varianten verkürzt diese Phase verlässlich. Der Extractor
erzeugt im Median 337 Token, davon ≈ 128 Reasoning; `low` ist auf GLM die kleinste gültige Stufe. Hier bleibt nur
die Arbeit des Parallelstroms AP-12 (Vorbereiten während der Sperre) – Streaming ändert an Extraktion, Buchung und
Sendesperre nichts, weil der Extractor erst auf die fertige Antwort startet.

## 5. Kosten und Budgetkontrolle

| Experiment | Inhalt | Aufrufe | USD (abgerechnet) |
|---|---|---:|---:|
| PROBE | Reasoning-Verhalten wafer/us | 3 | 0,0019 |
| E1 | Extractor A / C0 ×2 (inkl. 3 abgelehnter Aufrufe zu 0 USD) | 99 | 0,0553 |
| E2 | Planner A / C0 ×2 | 160 | 0,1037 |
| E3 | Extractor-Modelle (DeepSeek, Qwen, gpt-oss) | 72 | 0,0519 |
| E4 | Planner-Modelle (DeepSeek, Qwen) | 80 | 0,0296 |
| E5 | Narrator A / B ×2 | 48 | 0,0294 |
| E6 | Narrator C0 / CH | 24 | 0,0157 |
| E7 | Narrator-Modelle (5) | 40 | 0,1319 |
| E8 | Verlauf 2 / 6 | 24 | 0,0151 |
| E9 | Extractor compact ×2 | 48 | 0,0277 |
| E10 | Wiederholung Narrator A / CH / DeepSeek ×2 | 72 | 0,0488 |
| **Summe** | | **670** | **0,5110** |

- **Hard Cap 5,00 USD, Versandgrenze 4,50 USD.** Verbraucht: **0,51104582 USD** (10,2 % des Caps).
- **Guard:** Vor jedem Aufruf wurde der Höchstpreis reserviert (Prompt aus Zeichen/3 + 64, `max_tokens` voll,
  Aufschlag 15 %, Preise aus der Endpunktliste). Abgelehnt wurde, wenn bereits abgerechnet + offene Reservierungen +
  neue Reservierung die Versandgrenze überschritten hätten, bei unbekanntem Preis, bei Endpunktstatus ≠ 0 und bei
  einem anderen bedienenden Provider. Summe aller Reservierungen 1,748 USD; höchstens 0,096 USD waren gleichzeitig offen
  (drei parallele Kimi-Aufrufe mit hohem Ausgabelimit).
- **Abgleich:** 670 Reservierungen, 670 Abrechnungen, 0 Einbehalte; 667 Aufrufe mit Generation über `/generation`
  nachgeprüft, **0 Abweichungen**; Schlüsselverbrauch laut OpenRouter vorher 21,529967888, nachher 22,041013707 USD,
  Differenz **0,511045819 USD = Ledger** (`daten/openrouter_schluesselverbrauch.txt`, `daten/budget_ledger.jsonl.gz`).
- Fehlversuche: 2 × HTTP 401 (Proxy-Konfiguration des Testlaufs) und 1 × HTTP 400 (`reasoning_effort: none`), alle
  ohne Generation und mit 0 USD abgerechnet.
- Kein Schlüssel wurde gelesen, ausgegeben oder gespeichert; die Anfragen liefen über den authentifizierenden Proxy
  der Arbeitsumgebung.
