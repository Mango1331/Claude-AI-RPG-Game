# Betriebsnotizen Naturtest .307 Korrekturkandidat

**Produkt:** Korrekturkandidat `ac125e47` (Branch `claude/a0-307-korrektur-g1-g2-g4`, Basis A0 .307 `ddcf289b`), Arbeitsbaum `/home/user/a2`. Während des Laufs wurde am Produkt nichts geändert.

**Runner:** .305-Adapter plus lokale Spielermailbox (`werkzeuge/adapter307k.patch`, sha256 `29e5d288…`, 6 Runnerdateien, entspricht dem Diff im Arbeitsbaum).
- Claude trifft alle Spielerentscheidungen über `werkzeuge/tools/play.py`.
- Klickfolgen gehen als ein Auftrag, dabei wird jede Bedienung einzeln geprüft.
- OpenRouter bedient nur die Produktrollen.

**Modell:** GLM-5.3-Flash, Reasoning low, Provider Wafer/us, kein Fallback.

## Zeitachse (UTC, 18.12.2026)

| Zeit | Ereignis |
|---|---|
| 02:51 | Kostenloser Routencheck:<br>– Wafer/us 0.042/0.184 USD je Mio. Tokens (Cache 0.041), Status 0, Verfügbarkeit 100 %, Modell `z-ai/glm-5.3-flash-20260826`.<br>– Schlüsselstand 24.154089449. |
| vor 02:52 | Stub-Probe (0 USD, `technische_vorlaeufe/probe.*`):<br>– 9 Entscheidungen als Klickfolgen;<br>– Abschluss-Reload ok, verify ok;<br>– Spieler 0 Tokens, kein Spieler-HTTP. |
| 02:52 | Start A1-krieger (Bero/Glassmere), A2-schurke (Tavi/Ashbridge) und A3-magier (Ivo/Alderwatch); abwechselnd bedient. |
| 03:29 | A2 endet mit Tod in Mossback Warrens (S110, 38 Eingaben). |
| 03:34 | A1-krieger endet mit Pause nach 50 Eingaben (S180, mitten in Glimmerdeep, lokaler Kampf im Präfix). |
| 03:39 | A3 bricht bei S33 ab (exit 1).<br>– Klick-Timeout 30 s auf „River Slime B“ nach lokalem Kill.<br>– Kein offener bezahlter Aufruf. |
| ~03:42 | A3-magier-r: Wiederaufnahme. Das Präfix enthält eine lokale Kampfrunde, das ist zugleich der G4-Fall nach Absturz.<br>Erneuter Abbruch bei S34 am selben Pfad. |
| ~03:46 | Diagnosehook `werkzeuge/tools/diag.mjs` (nur Werkzeug) eingesetzt; A3-magier-r2 bricht bei S35 ab.<br>Beleg: Das Sieg-Toast verdeckt die Figur (`auswertung/diag/`).<br>Ab dann klickt der Tester bei offenem Toast keine Figur mehr an und wählt Ziele über die Aktionsleiste. |
| ~03:50 | A3-magier-r3 läuft durch. |
| 03:5x | Fehlstart A4: Person „Nell“ steht nicht in der festen Runnerliste („invalid campaign start“, 0 USD). Wechsel auf Linn/Glassmere. |
| 03:53 | A1-krieger-r endet (Fortsetzung des 180-Schritt-Präfixes mit 5 lokalen Kampfrunden = G4-Normalfall; 58 Eingaben gesamt). |
| 04:29 | A4-ersatz endet nach 40 Eingaben (Ersatz für die früh gestorbene A2). |
| 04:32 | A3-magier-r3 endet nach 50 Eingaben. |
| 04:33 | Schlüsselstand 24.334582417 (Delta 0.180493 USD). |

**Laufzeit:** Die Spielzeit betrug 1 h 40 min. Der Test endete vor dem 2-h-Zwischenstand, weil das Ziel von 150–200 Eingaben mit 186 erreicht war und alle Prüfbereiche belegt waren. Deshalb ersetzt der Abschlussbericht den Zwischenstand.

## Werkzeugänderungen während des Laufs (kein Produkt)

- `play.py`:
  - Auswahlfelder (`choose`) nehmen jetzt das Label und übersetzen es in den Index. Anlass waren zwei ungewollte Kurzrasten durch einen Tester-Bedienfehler.
  - `ended()` wertet nur die Exit-Zeile nach dem letzten Start aus. Anlass war eine falsche Meldung „Runner beendet“ bei Wiederaufnahme im selben Log.
- `diag.mjs`: Import-Hook, der bei Klick-Timeouts Rechteck, `elementFromPoint`, Verdeckung und Screenshot protokolliert.
- `analyse.py` und `dump.mjs`: Auswertung nach dem Lauf.

## Wartezeiten

**Messweise:**
- Spieler-Wartezeit = Zeitpunkt der nächsten Anzeige (`shown`) minus Entscheidung (`chosen`).
- Claudes Entscheidungszeit = `chosen` − `shown`.
- Quelle: `kampagnen/spielerzeiten/*.timing.jsonl`, je Schritt in `auswertung/wartezeiten.tsv`.

| Zugart | n | Median | p90 | max | Claude-Entscheidung (Median) |
|---|---|---|---|---|---|
| Freitext (Erzählzug) | 44 | 26.4 s | 43.3 s | 59.5 s | 10.8 s |
| UI-Aktion mit Erzählung | 70 | 24.1 s | 44.7 s | 58.0 s | 0.1 s* |
| UI-Aktion lokal gebucht (Kampf, Kauf, Reise ohne Erzählung) | 68 | 4.3 s | 15.3 s | 29.7 s | 0.1 s* |
| Reine Bedienung (Panel öffnen, Menge, Auswahl) | 438 | 2.9 s | 4.1 s | 5.0 s | 1.9 s |

\* Als Klickfolge mit der vorhergehenden Entscheidung abgegeben. Die Überlegungszeit steckt im ersten Schritt der Folge.

**Entscheidungswiederholungen:** 1.
