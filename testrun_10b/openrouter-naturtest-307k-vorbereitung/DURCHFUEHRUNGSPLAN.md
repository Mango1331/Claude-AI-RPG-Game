# Durchführungsplan · OpenRouter-Naturtest auf .307 mit Korrekturen G1/G2/G4

**Status:** Entwurf zur Gegenprüfung. **Nicht freigegeben, nicht gestartet, 0 USD verbraucht.** Bezahlte Aufrufe erst nach ausdrücklicher Freigabe dieses Plans.

**Bezug:**
- [Abschlussbericht .305, Abschnitt 10](../openrouter-20261217-naturtest-305/ABSCHLUSSBERICHT.md) mit den Nutzerentscheidungen.
- [GPT-Gegenreview .305](../openrouter-20261217-naturtest-305/GPT_GEGENREVIEW.md).
- Korrekturdoku `avereth-engine/docs/KORREKTUR_307_G1_G2_G4.md` auf dem Korrekturbranch.

## 1. Produktstand und Modellkonfiguration

**Produkt:**
- Getestet wird Branch `claude/a0-307-korrektur-g1-g2-g4`, Commit `f7a32658`. Der Produktcode ist identisch mit `400ebc58`; danach kam nur Doku.
- Das ist A0 .307 (`ddcf289b`: Atlas IV, Rendering .307) plus G1, G2 und G4. Engine-Version im Code `4.3.0-c.6.6.307`; der Build wird über den Commit identifiziert.
- A0 selbst bleibt unverändert. Eine Übernahme mit eigener Buildnummer entscheidet die Nutzerin / der Nutzer nach dem Test.
- Während des Tests keine Produktänderung.

**Modell für alle Produktrollen:**

| Merkmal | Wert |
|---|---|
| Modell | `z-ai/glm-5.3-flash`, ausgeliefert als `z-ai/glm-5.3-flash-20260826` |
| Rollen | Narrator, Planner/Interpreter, Extractor, Forge/Forge-Reparatur, Gruppe, Kampfkommentar |
| Reasoning | `reasoning_effort: "low"` für alle Produktrollen |
| Route | `provider: {order:["wafer/us"], only:["wafer/us"], allow_fallbacks:false, max_price:{prompt:0.042, completion:0.184, request:0}}` |
| Extractor | `max_tokens 4000`, `temperature 0.1` |
| Narrator | `max_tokens 4096`, `temperature 0.9`, `top_p 0.95`, Penalties 0 |
| Planner | `max_tokens 2000`, `temperature 0.1` |
| Zugang | `NODE_USE_ENV_PROXY=1`, Platzhalterschlüssel; der Proxy setzt den echten Schlüssel ein. Kein Schlüssel im Browser oder in Aufnahmen. |

Die Parameter sind unverändert gegenüber 16.12. und 17.12. (siehe `diag/REQUESTVERGLEICH.md` im .305-Archiv).

**Providerprüfung 18.12.2026, 02:02 UTC:**
- Nur kostenlose Metadaten: `/api/v1/models` und `/api/v1/models/z-ai/glm-5.3-flash/endpoints`.
- `wafer/us`: Preise unverändert (0,042 / 0,184 USD je Mio. Tokens, Cache-Lesen 0,041); Status 0; Verfügbarkeit 100 % in den letzten 30 Minuten; `reasoning`/`reasoning_effort` unterstützt; Kontext 1.048.576; Modellversion 20260826.
- Günstiger wäre nur `fireworks/spot/flex` (0,0375 / 0,125). Das ist eine unterbrechbare Spot-Kapazität eines anderen Anbieters und würde die Vergleichbarkeit (M1) aufheben. **Empfehlung: bei `wafer/us` bleiben.**
- Unmittelbar vor dem Start wird die Prüfung einmal wiederholt, wieder kostenlos. Ändern sich Preis oder Status, wird nicht gestartet, sondern nachgefragt.

**Bekanntes Risiko M1:**
- Am 17.12. verbrauchte der Extractor viel Reasoning: 26 % `finish=length`, 24 × `extract.failed`.
- Die Einstellungen bleiben wie entschieden. Die Quote wird je Kampagne gezählt und berichtet.
- Es gibt keinen Wechsel von Modell oder Limits während des Tests.

## 2. Technische Durchführung mit Claude als Testspieler

### Grundsatz

- Die Entscheidungen des Testspielers trifft Claude in dieser Sitzung.
- Für die Spielerrolle gibt es **keinen OpenRouter-Aufruf**. Die Spielerkosten sind 0 USD.
- OpenRouter bedient ausschließlich die Modellrollen der Engine.

### Runner

Basis ist der .305-Runner:
- `campaign.mjs` mit `werkzeuge/adapter.patch` aus dem .305-Archiv. Der Patch lässt sich auf `f7a32658` sauber anwenden (`git apply --check`).
- Er bringt Ledger, globale Kostengrenze, Klickfrist 30 s, Todeserkennung, `maxInputs`-Quote und strikte Rekonstruktion mit.

Neu ist eine kleine **Runnerergänzung „externer Spieler“**. Sie ist keine Produktänderung und wird als eigener Patch archiviert.

1. **Konfiguration:** `models.player = {"id":"extern/claude-testspieler","external":true}`. `limits()` und `reserve()` überspringen für diese Rolle Preis und Reservierung. Der Gateway lehnt Spieleranfragen aus SillyTavern weiterhin ab.
2. **Anfrage:** Für die Rolle `player` sendet `Tape.answer` keinen HTTP-Request. Es schreibt atomar zwei Dateien in ein Kampagnenverzeichnis `extern/`:
   - `NNNN.request.json` mit genau dem bisherigen `playerRequest`: Spielerbeschreibung, Sitzungsziel, letzte sechs Notizen, Bildschirmansicht, ggf. Hinweis auf eine unbrauchbare Antwort.
   - `NNNN.screen.txt`, eine kompakte, lesbare Fassung desselben Bildschirms: Panel, letzte Erzählung, nummerierte Bedienelemente, Composerstatus.
3. **Antwort:** Claude schreibt `NNNN.decision.json` im bisherigen Format: `{"key":N}`, `{"text":"…"}` oder `{"stop":true}`, optional `thenOpen` und eine kurze Notiz.
   - Der Runner wartet ohne Provider-Zeitlimit.
   - Eine Stoppdatei beendet am nächsten Kontrollpunkt (wie SIGTERM, aber mit Abschluss-Reload).
4. **Prüfung unverändert:** Claudes Antworten durchlaufen dieselben Prüfungen wie die des bisherigen Modellspielers:
   - `decisionProblem` (bis zu zwei Rückfragen);
   - `checkNaturalAction` (kein Befehl, kein Text bei geschlossenem Composer);
   - `validateNavigation`;
   - Stillstandsregel.
5. **Aufnahme:** Jede Spielerentscheidung wird wie bisher als Aufruf der Rolle `player` aufgenommen, mit `model: extern/claude-testspieler`, `usd: 0`, geschätzten Tokens (Zeichen/4, markiert) und Bedenkzeit.
   - `verify` und `engine`-Replay bleiben möglich, weil die Entscheidungen in der Aufnahme stehen.
6. **Bedienhilfe:** `extern_player.mjs next <kampagne>` wartet auf die nächste Anfrage und zeigt `screen.txt`. `extern_player.mjs answer <kampagne> '<json>'` schreibt die Entscheidung und wartet direkt auf den nächsten Bildschirm.
   - So braucht jeder Schritt genau einen Werkzeugaufruf.
   - Der Runner läuft im Hintergrund.

### Informationsdisziplin

- Claude entscheidet ausschließlich aus `screen.txt` / `request.json`, also aus derselben Sicht, die der Modellspieler hatte.
- Während des Spiels kein Blick in Enginecode, Spielstanddateien, Aufnahmen oder Testseeds.
- Ein Spielerjournal (`spielerjournal.md`, nur sichtbare Ereignisse und eigene Absichten) hält den Faden über lange Sitzungen. Es wird archiviert.

**Bekannte Einschränkung:** Claude kennt die Engine und die Korrekturen G1/G2/G4. Das ist kein naiver Tester. Der Bericht weist das aus.

Gegenmaßnahmen:
- natürliches Spiel nach dem Sitzungsziel;
- keine gezielte Suche nach Grenzfällen;
- Phase-B-Situationen nur über das jeweils dokumentierte Sitzungsziel.

### Vorbereitung vor dem ersten bezahlten Aufruf (0 USD)

1. Frische, markierte Sandboxen `/tmp/avereth-st-sandbox1` und `/tmp/avereth-st-sandbox2` (SillyTavern 1.19.1). Nie persönliche Daten.
2. Den Korrekturbranch in einen eigenen Arbeitsbaum auschecken, den .305-Adapter anwenden und die Ergänzung „externer Spieler“ einbauen.
3. Probelauf gegen den Stub-Provider: 5–8 Schritte mit externem Spieler, dann `verify` der Aufnahme und ein Abschluss-Reload. Nur bei Erfolg weiter.
4. Kostenlose Providerprüfung wiederholen. Schlüsselstand (`/api/v1/key`) als Ledger-Anfangswert festhalten.

## 3. Kampagnenumfang und Spielstil

### Phase A · drei zusammenhängende Kampagnen

| Kampagne | Klasse | Start | Spielraum | Quote |
|---|---|---|---|---|
| A1 | Krieger | Glassmere | Gilde, Feldaufträge an gefährlichen Orten, Nahkampf | 50 Eingaben |
| A2 | Schurke | Ashbridge | Handel, Gespräche, Begleitung/Rettung, Reise | 50 Eingaben |
| A3 | Magier | Alderwatch | Fernkampf, Zauber lernen, Dungeon, Gefährte | 50 Eingaben |

- Jede Kampagne ist eine durchgehende Sitzung mit etwa 100–120 Nachrichten.
- Die Quote wird über `maxInputs` gesetzt, nicht über SIGTERM.
- Ein Bedienklick zählt nicht als Eingabe.

### Phase B · kurze Zielsituationen, je ein natürliches Sitzungsziel

| Situation | Quote | Ziel (vereinfacht) |
|---|---|---|
| B1 Handel UI | 20 | Kaufen, **Verkaufen**, Dienstleistung (Essen, Zimmer, Reparatur) über Handel/Warenkorb; ein kurzes Feilschgespräch im Freitext |
| B2 Questvielfalt und Vergütung | 20 | Am selben Brett je einen kampffreien Auftrag (Begleitung, Weg, Rettung oder Bergung) und einen Kampfauftrag annehmen und abgeben |
| B3 Nahkampfeinstieg | 12 | Nahkämpfer trifft auf ein entferntes, nicht feindlich markiertes Tier und will angreifen |
| B4 Fortsetzen nach Kampf | 12 + Rekonstruktion | Sitzung nach lokalen Kampfrunden beenden; frischer Browser; nächster HUD-Zug |
| B5 Dungeon | 20 | Dungeon betreten, eine Ebene räumen oder geordnet zurückziehen |
| B6 Aufstieg | 12 | Stufenaufstieg nutzen: Fähigkeit/Zauber über Entwicklung bzw. Spellbook lernen |

**Gesamtumfang:** etwa 150 + 96 = **ca. 250 neue Spieleingaben**.

### Spielstil

- **Überwiegend UI:** Kampf, Reise, Handel sowie Annahme und Abgabe von Aufträgen über die mechanischen Bedienelemente. Ziel ist mindestens 60 % HUD-Eingaben.
- **Freitext** für Gespräche, Erkundung und Rollenspiel. Kurze natürliche Ich-Sätze, z. B.:
  - „Ich frage die Wirtin, ob noch ein Zimmer frei ist.“
  - „Ich sehe mich am Ufer nach Spuren um.“
- Keine langen literarischen Texte, keine Befehle, keine künstliche Provokation.
- Spielfigur und Name stimmen immer überein (P4). Genau **ein** Satz in der dritten Person mit eindeutigem Figurennamen wird in A1 eingestreut. Das ist der einzige vorab geplante Sonderfall.
- Ein abgelehnter Freitext wird nicht mit Synonymen wiederholt. Stattdessen nutzt Claude das passende Bedienelement oder ein anderes Ziel.
- Keine Wiederholung eines Kaufs oder einer Abgabe bei Unsicherheit.

## 4. Geplante Mechanikabdeckung

| Mechanik | Wo | Beobachtung / Nachweis |
|---|---|---|
| G1 Vergütung | A1, A2, B2 | Brett: Stufe, Gold und XP je Auftragsart; Auszahlung bei Abgabe; Levelsprünge. Begleitung im gefährlichen Gebiet zahlt mehr als im ruhigen, aber weniger als ein Kampfauftrag am Ort. |
| G2 Nahkampfeinstieg | A1, B3, gelegentlich A2 | Reiter „Bewegung“ vor dem Kampf, „Näher gehen (+ Angriff)“, ehrliche reine Annäherung, kein Stillstand |
| G4 Fortsetzen nach Kampf | B4, jeder Abschluss-Reload | Rekonstruktion durch lokale Kampfrunden, nächster HUD-Zug wird gebucht |
| G3 Handel (beobachten) | B1, A2, nebenbei A1/A3 | Kauf, Verkauf, Dienstleistung; Buchung = Absicht; keine doppelte Zahlung; Erzähler nennt Enginepreis |
| Questvielfalt | A1–A3, B2 | Familien, Annahme/Abgabe über Aufträge, Lebendfang/Vertreiben wo angeboten |
| Reise und Atlas .306 | A1–A3 | Atlas-Reise, Ortswechsel, PULSE-Nebenfäden |
| Kampf und Kampfregie | alle | lokale Runden A/B/C, Kommentar, Tod als Spielfolge |
| Progression | A1–A3, B6 | Stufen, Lernen, Ausrüstung |
| Dungeon | A3, B5 | Abschluss einer Ebene oder geordneter Rückzug (fehlte in .305) |
| Gruppe | A3 | Einladung, gemeinsamer Kampf, Teilung |
| Rendering .307 | alle | Bühne, Überlagerungen, Klickfrist (P8), Browserspeicher (P11) |

Nicht vorgesehen:
- keine Aufarbeitung archivierter Batches;
- keine Wiederholung der .305-Phase A in voller Breite;
- keine Forschung zu Handel oder Dungeonwarnung.

## 5. Budget, Abbruch- und Fortsetzungsregeln

**Budget:**
- Hartgrenze **3,00 USD** für alle Produktrollen zusammen. Der Runner stoppt bei `AVERETH_GLOBAL_CAP=2.95` vor dem Versand.
- Je Kampagne `maxUsd`: A 0,40 USD, B 0,15 USD.
- **Erwartung:** .305 kostete ohne Testspieler 0,84 USD für 496 Eingaben, einschließlich Vorläufen. Für ca. 250 Eingaben erwarte ich **0,35–0,60 USD**. Die obere Spanne berücksichtigt das erhöhte Reasoning (M1).
- Keine automatische Ausschöpfung des Budgets.

**Abbruch** (pausieren und berichten, nicht ausweichen):
- Route oder Preis bei Wafer geändert, Fallback-Anbieter in der Antwort, oder abweichende Modellversion.
- Kosten je Eingabe nach 40 Eingaben über dem Dreifachen von .305 (rund 0,005 USD).
- Möglicher Schlüssel in einer Aufnahme (`safe()`), Saveabweichung im Abschluss-Reload oder doppelt gebuchte Aktion.
- Wiederholte Produktfehler, die das Spiel unbedienbar machen. `extract.failed` allein ist kein Abbruchgrund; das Spiel bleibt bedienbar und es wird gezählt.

**Fortsetzung:**
- Runnerfehler (Klick, Zeitfrist, Port): dokumentieren, nur den Runner korrigieren und als Runnerpatch archivieren. Fortsetzen per strikter Rekonstruktion im frischen Browser. Vorher offene Reservierungen prüfen.
- Tod der Figur ist eine Spielfolge. Bei unter 50 % Quote: neue Kampagne derselben Klasse in einer anderen Region. Sonst endet die Kampagne regulär.
- Höchstens zwei Browser parallel (P11). Claude bedient sie abwechselnd, während die jeweils andere Kampagne auf Produktantworten wartet.
- Phase B beginnt erst, wenn mindestens zwei A-Kampagnen ihre Quote erreicht haben.

## 6. Leistungsmessung und Berichtsstruktur

**Leistung:**
- Je Schritt werden getrennt erfasst:
  - **Bedenkzeit des Testspielers:** von der Anfrage bis zur Entscheidungsdatei. Sie ist keine Produktlatenz.
  - **Produktzeit:** von der Absendung bis zum gesicherten Zustand.
- Kennzahlen getrennt nach Freitext, erzähltem HUD-Zug und lokaler Kampfrunde A/B/C: Median, p90 und Maximum.
- Je Rolle: Aufrufe, Prompt- und Ausgabetokens (davon Reasoning), Median-Dauer, USD, `finish=length`-Quote, Anzahl `extract.failed`.
- Speicher der Chromium-Renderer alle 5 Minuten (P11, .307-Rendering).
- **Kostennachweis wie .305:** Ledger = Summe der OpenRouter-Generationsbelege = Zuwachs der Schlüsselnutzung. Generationsbelege und Schlüsselstand sind kostenlose Abfragen.

**Archiv** `testrun_10b/openrouter-2026MMDD-naturtest-307k/`, aufgebaut wie .305:

| Datei / Ordner | Inhalt |
|---|---|
| `README.md` | Herkunft, Commit, Patches, Sandboxen, Offline-Prüfung (`verify`/`engine`) |
| `ABSCHLUSSBERICHT.md` | 1 Umfang · 2 Freitext und Absichtserkennung · 3 Korrekturen G1/G2/G4 im Spiel · 4 Handel (G3-Beobachtung) · 5 Quests, Progression, Dungeon · 6 Kampf und Spielgefühl · 7 Leistung, Tokens, Kosten je Rolle · 8 Runner/Provider · 9 Replay-Empfehlungen |
| `BEFUNDE.md` | Einzelbelege mit Kampagne/Schritt und Kategorie (Produkt, Runner, Provider, Spielfolge) |
| `TESTABDECKUNG.md` | Abdeckungsmatrix aus Abschnitt 4: erreicht / teilweise / nicht erreicht |
| `BETRIEBSNOTIZEN.md` | Zeitlinie, Abweichungen vom Plan, Runnerkorrekturen |
| `KOSTEN.json` | Ledger je Rolle und Kampagne; Spielerrolle 0 USD |
| `kampagnen/` | Aufnahmen (`.gz`), Spielerjournal, `extern/`-Anfragen und -Entscheidungen |
| `werkzeuge/` | Runnerpatch (.305-Adapter plus „externer Spieler“), Konfigurationen, Hilfsskripte |
| `MANIFEST.sha256` | Prüfsummen aller Dateien |

Der Bericht kommt auf main, Produktcode nicht. Keine automatische Referenzabnahme.

## 7. Freigabe

**Zur Entscheidung:**
1. Produktstand: Korrekturbranch `f7a32658` testen (empfohlen) oder vorher nach A0 übernehmen.
2. Testspieler: Claude über die Runnerergänzung „externer Spieler“, einschließlich der ausgewiesenen Einschränkung „wissender Tester“.
3. Umfang: ca. 250 Eingaben (3 × 50 Phase A, 96 Phase B), Budgetgrenze 3 USD, erwartet 0,35–0,60 USD.
4. Providerroute unverändert `wafer/us`, Reasoning low.

**Grobe Laufzeit:**
- Rund 1.000 Spielerentscheidungen, weil Bedienklicks einzeln entschieden werden.
- Bei zwei abwechselnd bedienten Browsern etwa 4–6 Stunden.
- Mehrere Kontextzusammenfassungen sind zu erwarten. Spielerjournal und Betriebsnotizen sichern den Faden.
