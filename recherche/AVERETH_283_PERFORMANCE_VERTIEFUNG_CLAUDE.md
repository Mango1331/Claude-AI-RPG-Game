# Avereth .283 – vertiefte Performanceforschung (Claude)

**Stand 02.12.2026.** Eigenständige Forschung, keine Produktänderung, kein Providerrequest. Prüfstand ist das Produkt `606540fb841791beb6498a2f0c5109d1f349f640` (Branch `experiment/211-openrouter-helper-single-runner`, Engine .283, Narratorrevision .282). Belege, Werkzeuge und Rohdaten liegen im [Belegordner](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/README.md). Der Bericht führt [Forschung F](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md) und [Fachplan F](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md) fort; er ist Forschung, kein beschlossener Kanon.

**Remote-Stände beim Start der Messungen:** Produktbranch `606540fb` (unverändert während der Arbeit), `main` zunächst `c542cc1d`, während der Arbeit `88ee2e5f` (Sicherung des parallelen GPT-Berichts, erst nach meiner eigenen Bewertung gelesen, §14).

> **Zwischenstand:** §0–§7 sind geschrieben, §8–§14 folgen. Die Kurzfassung verweist bereits auf sie.

**Evidenzklassen** in allen Tabellen: **O** Originalbefund (archivierte Läufe), **M** eigene Messung, **P** Prototyp (isolierte Kopie, nicht Produkt), **H** Hochrechnung aus gemessenen Teilen, **Y** Hypothese. Stichproben sind angegeben; bei n ≤ 3 nenne ich Spannen, kein p95.

## 0. Kurzfassung

**Hauptmaßstab** ist die Zeit von der Spielerhandlung bis zu dem Moment, an dem der nächste Zug sicher gesendet und verarbeitet werden kann. Ihr Ziel hat der Nutzer im User23-Feedback genannt: **Durchschnitt unter einer Minute, keine Ausreißer von drei Minuten.**

### Belastbare Hebel

1. **Die verifizierte Ganzchat-Speicherung ist der größte technische Hebel. Sie ist viel teurer als bisher hochgerechnet.** Erstmals gemessen im echten SillyTavern 1.19.1 (isolierte Sandbox, Mock-Provider ohne Modellzeit, je Länge 3 Züge, **M**). Je Zug entsteht **reine Hostzeit**:

   | Nachrichten | Hostzeit je Zug | davon eine Speicherung |
   |---:|---:|---:|
   | 39 (User23) | 1,2 s | 0,3 s |
   | 300 | 6,2 s | 1,2 s |
   | 500 | 10,3 s | 2,0 s |
   | 1.000 | 20 s | 3,8 s |
   | 2.500 | 50 s | 9,6 s |

   - Fachplan F hatte für 1.000 Nachrichten 9–16 s hochgerechnet, nur aus CPU-Zeit.
   - Fold, Kontextbau und Kataloge kosten selbst bei 2.500 Nachrichten zusammen unter 1 s.
   - Im CPU-Profil eines Zugs bei 2.500 Nachrichten verbraucht allein `action_persistence.js` 19 s. Davon entfallen 13 s auf die kanonischen Signaturen.
   - Auf der persönlichen Route liegen vier der fünf Speicherungen auf dem kritischen Pfad (§4.2). Bei ≈ 300 Nachrichten überschreitet der Durchschnitt damit voraussichtlich die Minutengrenze (**H**).
2. **Die natürliche OpenRouter-Serie .282 bestätigt das unabhängig (O).** Die reine Hostlücke zwischen Planner-Ende und Narrator-Start wächst im Median je Abschnitt von 0,25 s auf 1,6 s; die Lücke Narrator → Extractor ebenso. Der dort berichtete Anstieg der Zugzeit um 3–6 s in den Fortsetzungsabschnitten geht damit zu einem großen Teil auf die Speicherung zurück, nicht nur auf längere Extractor-Ausgaben (§5.3).
3. **Der .283-Chat ist je Nachricht 20–28 % größer als der .277-Chat im selben synthetischen Szenario (M).** Ursache ist die Narrator-Kontextdiagnose `narration.context` aus F5a. Sie wird je Antwort gespeichert und von SillyTavern ein zweites Mal in die Swipe-Kopie gelegt. Eine schlankere Speicherform nach F12-1 halbiert die Datei; mit kompakter Diagnose sinkt sie um 73 % (**P**, Wirkung im ST: §5.5).
4. **Auf der Modellseite bleibt der Extractor der größte Block:** 41,5 % der rekonstruierten Zugzeit in User23 (**O**).
   - Größter Ausgabeanteil ist das Reasoning: 39 % der Ausgabezeichen, nach Latenzmodell ≈ 9 s je Aufruf (**M**/**H**).
   - Evidenzzitate machen 14 % des Inhalts aus, Nullfelder 5 %.
   - Reparaturen sind seit .263 selten: 2 von 111 Extraktionen, 1,9 % der Extractor-Zeit (**O**). Sie sind kein Haupthebel mehr.
5. **Der einzige Hebel auf die Modellzeit in Größenordnungen ist die Route.** Auf OpenRouter/Wafer lag die Zugzeit in .282 im Median bei 11–18 s, zu ≈ 0,002 USD je Spielereingabe (**O**). Featherless liefert für GLM-5.3-Flash ≈ 14–18 tok/s, die schnellsten OpenRouter-Anbieter melden 115–180 tok/s (Quelle §11). Das ist eine Nutzerentscheidung; ein Wechselzwang besteht nicht.

### Überraschende Befunde

- **Auf Featherless belegt ein einziger GLM-5.3-Flash-Aufruf das gesamte Chat-Abo.** Das Modell kostet 4 Concurrency-Einheiten, der Chat-Plan hat 4. Planner, Narrator, Extractor, Brett und jede Vorab-Generierung laufen deshalb zwingend nacheinander; ein paralleler Aufruf erhält HTTP 429 (§11). Ideen wie „Brett im Hintergrund vorab erzeugen“ oder „Extractor und nächster Planner parallel“ scheitern auf dieser Route.
- **Ob `reasoning_effort: "low"` bei Featherless überhaupt ankommt, ist ungeklärt.**
  - Featherless dokumentiert das Feld nicht als Request-Parameter.
  - Das GLM-5.3-Flash-Template liest es als Template-Variable und fällt auf `max` zurück.
  - Das Thinking selbst ist bei GLM-5.3-Flash nicht abschaltbar.
  - Ein einfacher, nicht generierender Prüfaufruf (`/debug/chat-format`) kann das klären (§9, M-1).
- **Featherless meldet in allen 48 User23-Aufrufen `cached_tokens: 0` (O).** Prompt-Caching ist dort nur als PAYG-Abrechnung dokumentiert. Präfixoptimierung bringt auf dieser Route nichts.

### Wichtigste Messlücken

- Hostzeit auf dem Spielerrechner. Die Sandbox ist Linux, headless, 4 Kerne; der echte Browser und die Festplatte können abweichen.
- Zeit bis zum ersten Token mit Streaming auf Featherless.
- Wirksamkeit von `reasoning_effort` auf Featherless.
- Qualität alternativer Extractor-Routen oder -Modelle.
- Eine 5.000er-Hostmessung im ST (§5.2).

### Empfohlene nächste Entscheidung

1. **F12 als nächstes technisches Paket**, ergänzt um zwei neue kleine Bausteine aus diesem Bericht:
   - Extractor-Start parallel zur Pending-Speicherung (K1).
   - Kompakte F5a-Diagnose in der Speicherform (K3, Nutzerentscheidung).
2. **Danach die Grundsatzentscheidung zu ENT-258/271:** Ein messbarer Bedarf für eine getrennte, inkrementelle Ablage ist für das 5.000er-Ziel jetzt nachgewiesen (§8, A3).
3. **Parallel zwei Nutzerhandlungen ohne Produktänderung:**
   - Streaming im persönlichen Profil einschalten (ENT-256 ist beschlossen, aber nicht aktiv).
   - Den `reasoning_effort`-Prüfaufruf ausführen.

Details und Reihenfolge: §12.

## 1. Auftrag, Grundlage und Methode

**Gelesen und genutzt:** [01](../01_ARBEITSWEISE_GPT_CODEX.md), [03](../03_AKTUELLER_PROJEKTSTAND.md), Forschung F (inkl. Korrekturhinweis 01.12.), Fachplan F (inkl. §11/§11a und Ergänzungen), Belegordner beider, Register (TECH-20–25, QUEST-06), [06](../06_PATCH10B_MASTERPLAN_UND_REVIEWS.md), [07](../07_ROADMAP_NACH_10B_ENTWURF.md), die .203-Berichte zu Cache und Featherless-A/B, die .281-Abnahme (§6 F-M0/F5a/F5b), die [.282-Naturserie](AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md) mit Journal, [User23](../testrun_10b/user-20261202-141141-283/README.md) mit PERFORMANCE, Reviews, Korrektur R1/S14, Feedback und Originalen.

**Methoden:**

| Methode | Inhalt | Klasse |
|---|---|---|
| Code-Rekonstruktion | `index.js`, `src/v4/runtime.js`, `world_jobs.js`, `action_persistence.js`, `continuation.js`, `action_status.js`, `extract.js`, `host.js` auf `606540fb` | – |
| Originalauswertung | User23-ST-Log (48 physische Requests, Parser aus Forschung F), User23-Records, alle archivierten persönlichen Chats in `testrun_10b` (331 Extraktionen mit Aufrufdaten), Journal der .282-Serie (2.453 Aufrufe) | O |
| ST-Hostmessung | Neues Werkzeug `st_hostzeit.mjs`: isolierte markierte Sandbox (ST 1.19.1, `npm run smoke:st:isolated`, Standardsmoke 69/69 grün), Mock-Provider ohne Latenz, ganze Züge „rest for an hour“ per Klick, verifizierte Speicherungen, Ressourcen-Timings, CPU-Profil per DevTools-Protokoll | M |
| Synthetische Langkampagnen | `kampagnen_regie.mjs` aus Forschung F unverändert auf .283 (Profil `mixed`, Seed 101; 300, 500, 1.000, 2.500, 5.000 Nachrichten) | M |
| Prototypen | Speicherform-Kopien (F12-1 und F12-1 + kompakte Diagnose) im echten ST gemessen | P |
| Webrecherche | Featherless, OpenRouter, Z.ai, SillyTavern, Literatur; Abrufdatum 02.12.2026 | Quelle |

**Grenzen der Sandbox:** Linux-Container, Chromium headless, 4 Kerne, lokale Festplatte. Während der ersten Messreihe lief der Kampagnengenerator auf einem Kern mit (Wirkung in Reihe 2 gegengeprüft, §5.2). Ein Spielerrechner unter Windows mit anderem Browser, Virenscanner oder Festplatte kann schneller oder langsamer sein. Gemessen ist der Host, nicht das Modell.

## 2. Bestandsmatrix

Spalten: früherer Befund → damalige Empfehlung/Entscheidung → heutige Umsetzung auf `606540fb` (am Code geprüft) → verbleibender Bedarf → Bewertung.

| # | Früherer Befund | Empfehlung / Entscheidung | Umsetzung .283 (Codebeleg) | Verbleibender Bedarf | Bewertung |
|---|---|---|---|---|---|
| 1 | Modellzeit dominiert; X ausgabegetrieben (Forschung F §1) | F3/F3A Extractor-Effizienz, zurückgestellt (ENT-326) | nicht umgesetzt: `compactOutput:false` (index.js DEFAULTS), QUEST OUTCOME CHECK statisch im X-System (`extract.js:270`) | X = 41,5 % der Zugzeit (User23) | **bestätigt, neu gewichtet**: Reasoning (39 %) statt Nullfelder (5 %) ist der größte Ausgabeanteil |
| 2 | Streaming verkürzt die Zeit bis zum sichtbaren Text | einschalten (ENT-256) | Host kann es (`narrator_stream.js`, `streamOwners`, Smoke vorhanden); persönliches Profil `stream:false` (48/48 Requests) | Profilschalter durch Nutzer | **offen, Nutzerhandlung** |
| 3 | 81–84 % präfixstabile Eingabe, 0 Cachetreffer auf Featherless | cachefähige Route nur budgetiert (ENT-257) | unverändert; User23 0/48 gecacht | keiner auf Featherless | **bestätigt; kein Engine-Hebel** auf dieser Route |
| 4 | Fünf verifizierte Speicherungen je Zug, Hostzeit hochgerechnet 9–16 s @1.000 (Fachplan F §5.3) | F-M0-Hostmessung; F12-1/2/3; F-P3 A (ENT-321) | F-M0 nur offline, Hostteil nicht beauftragt (.281 §6.1); F12 nicht umgesetzt (TECH-20/21; kein `persistView`) | jetzt gemessen: 20 s @1.000, 50 s @2.500 | **dringlicher als angenommen** |
| 5 | 13–18 KB je Nachricht, 38 % Swipe-Kopie, 25 % Anzeigen | F12-1 Speicherform; U1/R4 Altpanel | U1 umgesetzt (.280); neu: F5a-Diagnose `narration.context` je Antwort, doppelt durch Swipe-Kopie | Speicherform, Diagnoseumfang | **neu zu bewerten**: .283 +20–28 % |
| 6 | F0-Bestandskorrekturen | umsetzen | umgesetzt (.281): `domain.js:285–296` (`quest.created`), `context.js:1418` (`branch_register`), `util.js:25–34` (UUID-Ersatz), `extract.js:367` (verschachtelte Nullfelder) | – | **abgeschlossen** |
| 7 | F4a Prüfstufen | umsetzen | umgesetzt in `validate.js` (.281 F4a); `validateState` läuft bei jedem `renderDebug` | Kosten im Profil unauffällig | **abgeschlossen** (Stufe 1/2) |
| 8 | F5a Erzählerblock | Budget 2.400 (F-P4 A+) | umgesetzt (`contextPlan:true`, `contextBudget:2400`) | – | **abgeschlossen**; Nebenwirkung Speichergröße (#5) |
| 9 | F5b Verzeichnisse P/X | Kappen | umgesetzt (`catalogCaps:true`); .282: Promptgrößen über 210 Eingaben stabil | – | **abgeschlossen** |
| 10 | Inkrementeller Fold F6 | nur nach Messung | nicht umgesetzt (`host.js:174–178`: autoritativer Pfad ohne Startpunkt) | Fold im Browser 103 ms @2.500 | **zurückgestellt bleibt richtig** |
| 11 | Startbrett-Reparatur 54 s (User23 M12) | S14 | umgesetzt auf `606540fb` | – | **abgeschlossen**; nicht als offenes Potenzial gezählt |
| 12 | Extractor-Reparaturen häufig (frühe Builds) | F3-0 Robustheit | ≥ .263: 1,8 % der Extraktionen | klein | **als Haupthebel überholt** |
| 13 | Nullfelder ≈ 12 % der X-Ausgabe (Korpus) | F3-3 nur im A/B | nicht umgesetzt | User23: 4,8 % des Inhalts | **kleiner Nutzen** |
| 14 | Kontextwachstum P/X ungedeckelt | F5b | umgesetzt | – | **abgeschlossen** |
| 15 | Schnelle Route (.203, .282): X Median 3,7 s; 0,0023 USD je Eingabe | Nutzerentscheidung, kein Wechselzwang | Experimentbranch; persönliches Profil Featherless | Entscheidung | **offen** |
| 16 | Modul-Router für Prompts | NO-GO (.203) | – | – | **bleibt verworfen** |
| 17 | Karte vor Lore verlängert Präfix (.203) | separater Presetversuch | nicht umgesetzt | wirkt nur mit Cache | **nur mit cachefähiger Route relevant** |
| 18 | `npcContinuity` skaliert schlecht (K10) | F5a | gelöst (6–8 ms bei 5.000er-Skalenprobe, .281 §6.2) | – | **abgeschlossen** |
| 19 | Brett bei Ankunft erzeugen (QUEST-06) | nicht umgesetzt | User23-Feedback wünscht es erneut | Fachentscheidung; Wechselwirkung §8 A4 | **neu zu bewerten** (fachlich, nicht Performance) |
| 20 | 5.000 Nachrichten technische Zielgröße; getrennte Ablage nur bei Bedarf | ENT-258/271 | Ganzchat-Speicherung | Bedarf jetzt gemessen (§5) | **Entscheidung fällig** |

**Fachliche Eigenschaft und technische Umsetzung getrennt:** Fachlich notwendig sind ein gespeicherter Stand vor jeder Buchung, die Einmaligkeit gebuchter Würfe und Zahlungen, der Schutz vor fremden Schreibern und die Prüfung, dass das Gespeicherte dem Gebuchten entspricht. Die heutige technische Form (fünf vollständige Speicherungen mit Vorab-Lesen, Schreiben, Rücklesen und fünf kanonischen Ganzchat-Signaturen je Speicherung) ist nur **eine** Umsetzung davon (ENT-338: gleichwertiger Persistenzbeweis).

## 3. User23 (.283, persönliche Featherless-Route)

Grundlage: [PERFORMANCE.md](../testrun_10b/user-20261202-141141-283/PERFORMANCE.md) mit Korrekturen (R1/S14 abgenommen), Originalrequests aus dem ST-Log, Records im Chat. Eigene Auswertung: [`werkzeuge/user23_auswertung.py`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/user23_auswertung.py), Ergebnis [`rohdaten/user23_auswertung.json`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/rohdaten/user23_auswertung.json).

### 3.1 Zeitprofil nach Hauptmaßstab (O)

| Stufe | Wert (19 erzählte Antworten) | Bemerkung |
|---|---|---|
| Erster sichtbarer Text | = vollständige Erzählung | `stream:false` in 48/48 Requests; kein früherer Text |
| Vollständige Erzählung (Eingabe → `gen_finished`) | Mittel 33,9 s, Median 23,5 s | Planner/Brett/Narrator |
| Weltabgleich (Extraktion) | Mittel 24,1 s, Median 20,5 s, Max 77,5 s (M32) | sperrt das Senden, Text bleibt als Entwurf |
| Persistenz/Eingabefreigabe | nicht getrennt protokolliert | `world_jobs`-Metriken nur in der Browserkonsole; Sandbox: 0,2–0,4 s bei dieser Chatgröße (§5) |
| **bis zur nächsten sicheren Eingabe** | **Mittel 57,7 s, Median 49,1 s**, 7/19 > 60 s, Max 197,3 s (M12) | M12 enthält 54,4 s Startbrett-Reparatur, **mit S14 behoben**; ohne sie wäre M12 ≈ 143 s (rechnerisch) |
| Zusätzliche Wartezeit bei schneller Folgeeingabe | = Extraktion + Speichern nach Erzählende | 6 von 17 Übergängen: Senden 6,5–18 s nach Extraktionsende, also vermutlich auf die Freigabe gewartet; sonst 40–1.072 s Lese-/Denkpause |

**Mensch und Runner getrennt:** Die Spielzeiten oben sind menschliches Spiel. Die Lese- und Tippzeit (40–1.072 s in 11 von 17 Übergängen) verdeckt die Extraktion meistens. In den übrigen 6 Übergängen hat die Extraktion den Spieler hörbar aufgehalten. Ein KI-Runner (.282: 1,2–1,7 s Entscheidung + 5 s Pause) wartet dagegen immer auf die volle Kette.

### 3.2 Was die Modellzeit treibt (M aus O)

| Rolle | Aufrufe | Input-Tokens | Ausgabe-Tokens | Dauer | Reasoning-Anteil der Ausgabe (Zeichen) |
|---|---:|---|---|---|---:|
| Narrator | 19 | 11.729–13.497 | Median 322 | Median 23,2 s; 1,9 s + 60 ms/Token (Theil-Sen, R² 0,40); 6,6–18,3 tok/s | 13,3 % |
| Extractor | 20 (19 + 1 Reparatur) | 14.370–15.942 | Median 349 | Median 20,5 s; **0,27 s + 72,3 ms/Token (OLS, R² 0,81)**; Theil-Sen 2,7 s + 56,5 ms | **38,9 %** |
| Planner | 7 (6 + 1 Reparatur) | 13.172–14.193 | 19–75 | Median 4,7 s | – |
| Brett | 2 | 3.471–4.739 | ≈ 1.060 | 58 s / 54 s | – |

- **Eingabelänge erklärt die Dauer nicht.** Die Ausgabelänge erklärt 81 % der Extractor-Streuung. Weniger Eingabetokens bringen auf dieser Route weder Zeit noch Geld (Flatrate).
- **Reasoning im Extractor:** ≈ 2.450 von 6.260 Ausgabetokens. Nach dem Latenzmodell sind das ≈ 9 s je Extraktion (**H**). Das ist der größte einzelne Ausgabeanteil, bei `reasoning_effort: "low"`. Ob „low“ auf Featherless wirkt, ist offen (§11, M-1).
- **Extractor-Inhalt:** Evidenzzitate 14,4 %, Nullfelder 4,8 % der Inhaltszeichen. Deltatypen: `fact` 11, `time` 9, `arrive` 7, `position` 7, `quest.detail` 6, `aware` 5, `person.new` 4 und weitere.
- **Zugarten:** 13 der 19 erzählten Züge waren HUD-Aktionen ohne Planner (7× Reise, 2× Auftrag annehmen, 2× Flucht, 1× Abgabe, 1× Phase), 6 freie Eingaben mit Planner. Das HUD erspart bereits heute meist den Planneraufruf. Modellzeit je Zug ist damit im Kern Narrator + Extractor.
- **Cache:** 0 gecachte Tokens in allen 48 Requests.

### 3.3 Reparaturen

- **M8, Extractor (18,3 s, 35 % dieser Extraktion):** Die erste Antwort hatte zwei Formfehler.
  - `expected."1"` war ein String statt `{"standpoint": …}`.
  - `quest.detail.quest` stand als String `"registration"` da. Die Registrierung ist kein Auftrag.
  - Die Reparaturantwort hat den String in `standpoint` eingepackt und `quest.detail` weggelassen; alle übrigen Deltas blieben gleich.
  - Weltwirkung beider Antworten nach Prüfung des Textes: gleich (**P**, Handprüfung). Ein Ersatz `quest.detail` gegen einen Nichtauftrag wäre an der Firewall gescheitert.
- **M9, Planner (7,1 s).**
- **Historische Quote** ([`werkzeuge/reparaturquote.py`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/reparaturquote.py), alle archivierten persönlichen Chats, 331 Extraktionen mit Aufrufdaten, **O**):

| Builds | Extraktionen | repariert | Zusatzzeit der Reparaturen an der Extractor-Zeit |
|---|---:|---:|---:|
| .207–.262 | 111 | 23 (20,7 %) | 14,5 % |
| ≥ .263 | 111 | 2 (1,8 %) | 1,9 % |

Die Reparaturquote ist seit .263 auf ein Zehntel gefallen. Eine Reparatur bleibt ein **Ausreißertreiber** (+18,5 s Median), ist im Mittel aber nur ≈ 0,5 s je Zug wert.

## 4. Ablauf einer Handlung und kritischer Pfad (Code `606540fb`)

### 4.1 Normale freie Eingabe

| Schritt | Codestelle | Arbeit | auf dem kritischen Pfad? |
|---|---|---|---|
| 1 | ST `sendMessageAsUser` → `saveChatConditional` | **Speicherung #1** (nativ, über den `fetch`-Abgriff `index.js:579–590` in `persistence.write`) | ja |
| 2 | Interceptor `index.js:441–451` | Barriere: wartet auf einen offenen Weltjob des vorigen Zugs | ja (nur wenn der Spieler schneller war) |
| 3 | `prepareGenerationAsync` (`runtime.js:882`) | `historyKey` (Ganzchat-JSON), Staging-Klon, `foldChat` bis zur Eingabe, `readTurn`, Planner-Aufruf (`plannedTurn`), ggf. Brett (`generateBoard`), Engine-Buchung, `turnBlock` (zweiter Fold, Erzählerblock) | ja; Modell P, ggf. Brett |
| 4 | `index.js:531` | **Speicherung #2** (`dirty`: Spieler-Record mit Buchung) vor dem Narrator | ja |
| 5 | ST Generate | Narrator-Aufruf (`stream:false` im Profil) | ja; Modell N |
| 6 | `onMessageReceived` → `processReplyAny` (`runtime.js:1097`) | Fold bis zur Antwort, Bereinigung, Anzeige, Record `pending` | ja |
| 7 | `index.js:672` | **Speicherung #3** (`pending`), erst danach `startWorld` | ja |
| 8 | ST nach der Generierung | **Speicherung #4** (nativ) | auf langsamer Route parallel zu X, sonst ja |
| 9 | `world_jobs` → `runExtraction` (`runtime.js:1206`) | `extractionRequest` (Fold, Katalog), X-Aufruf, Parser, ggf. Reparatur; vor und nach jedem Aufruf `historyKey` | ja; Modell X |
| 10 | `afterHostSaves` (`index.js`, 25-ms-Schleife) | wartet auf laufende native Speicherung | ja |
| 11 | `applyExtraction` (`runtime.js:1315`) | Fold, `replyTurnV4`, Record `applied`, Anzeige | ja |
| 12 | `applied` (`index.js:376`) | **Speicherung #5**, bei Fortsetzung zusätzlich `verifySavedChat` (Ganzchat-Rücklesen) | ja |
| 13 | `action_status.js` | Freigabe: `worldRunning`/`saving` sperren das Senden; der Entwurf bleibt erhalten | Ende des Zugs |

Jede Speicherung besteht aus folgenden Schritten (`action_persistence.js:24–90`):
- zwei Ganzchat-Klone;
- fünf kanonische Ganzchat-Signaturen mit sortierten Schlüsseln;
- **Vorab-Lesen** des ganzen Chats, nur um eine Revisionsnummer zu prüfen;
- **Schreiben** des ganzen Chats (ST schreibt die Datei atomar neu und alle 10 s eine Vollkopie als Backup);
- **Rücklesen** des ganzen Chats mit Signaturvergleich.

**Gemessen im ST (M, §5):** 5 Speicherungen und 10 Ganzchat-Lesungen je Zug, also 15 Vollübertragungen, in allen 22 Zügen mit Zählung (Reihen 2 und 3). Mit Modellzeit schreibt jede der fünf Speicherungen einen anderen Inhalt (§5.4). Keine ist für sich genommen ein bloßes Duplikat. Aber jede schreibt den ganzen Chat, obwohl sich je Speicherung nur 4–10 KB ändern (gemessen bei m1000: +4,2 KB, +8,2 KB, +10,2 KB).

### 4.2 Was davon auf welcher Route wartet

- **Persönliche Route (Extractor ≈ 20 s):** Speicherung #4 läuft während des Extractors und kostet keine Wartezeit. Auf dem Pfad liegen **#1, #2, #3 und #5**, also vier Speicherungen.
- **Schnelle Route (X ≈ 3–4 s, .282):** Bei großen Chats gerät #4 teilweise auf den Pfad. Gemessen bei 1.000 Nachrichten: Der Extractor ist fertig, die Anwendung wartet aber noch ≈ 0,8 s auf das Ende von #4 (§5.4).
- **Mock ohne Modellzeit (Sandbox):** Alle fünf liegen hintereinander. Die Segmente bei 1.000 Nachrichten zeigen das: Klick → Planner 4,2 s, Planner → Narrator 4,1 s, Narrator → Extractor 4,1 s, Extractor → frei 7,6 s (zwei Speicherungen). Eine Speicherung dauert dort 3,8 s.
- **Mit simulierter Modellzeit gemessen (§5.4):** Auf der langsamen Route liegen genau #1, #2, #3 und #5 auf dem Pfad: 16–17 s bei 1.000 Nachrichten, 1,3 s bei User23.

### 4.3 Varianten

| Variante | Modellaufrufe | Besonderheit im Ablauf |
|---|---|---|
| HUD-Aktion (`hud_roleplay`: Reise, Auftrag, Flucht, Abgabe, Phase) | N, X (kein P) | `executeMappedTurn` statt Planner; sonst wie oben. 13/19 Züge in User23 |
| Freie Eingabe (Gespräch, Handlung) | P, N, X | wie §4.1; Gespräch erzeugt viele `person.new`/`aware`/`learn`-Deltas |
| Reise `#go` / Wege & Ziele | N, X | X-Hinweise zur Ankunft (`GO … use the engine room ID`), Ankunftsprüfung; Erzählerblock mit Reisefenster |
| Kampf | P (Kampfprompt ≈ 4.400 statt 11.200 Systemtokens), N, X | Engine löst die Runde; X erhält die Kampfchronik (`combatChronicle`, Ganzchat-Scan) |
| Handel, Bezahlung | P oder HUD, N, X | Preis/Menge-Bestätigung im HUD; Zahlungsschutz (`avereth_protected_edit`) prüft per Fold vor der Wiederholung |
| Verhandlung (Kapitulation) | N, X (eigene Kurzanfrage) | `negotiationExtraction`, eigener Parser |
| Brett ansehen | P, **Brett** (1–2 Aufrufe), N, X | seit S14 ohne vermeidbare Reparatur; Brett ≈ 1.060 Ausgabetokens ≈ 55–60 s auf Featherless |
| Systembefehl `#status` u. ä. | keiner | Panels, eine Speicherung |
| Swipe / Regenerate | N, X (bei neuem Text) | Record wird wiederverwendet, kein neuer Wurf; gleicher Text → keine neue Extraktion (Dedup .203) |
| Edit einer Eingabe | – oder neu | Revisionsprüfung (`actionPrefix`, `historyKey`), HUD-Aktion wird nicht neu gewürfelt |

### 4.4 Wiederholte Vollverarbeitung je Zug (Code; Messung §5)

- **Speicherpfad:** 8 Ganzchat-Klone, 25 kanonische Signaturen, 15 Vollübertragungen, 1–2 Vollbackups des ST-Servers (Zählung aus Fachplan F §5.3, im ST bestätigt).
- **Engine:** ≈ 6–7 Vollfolds und ≈ 7× `historyKey`. Im Browser kostet ein Fold bei 2.500 Nachrichten 103 ms, im CPU-Profil eines ganzen Zugs zusammen < 1 s.
- **Statuszeile:** `renderDebug` rechnet bei jedem Rendern `validateState` und die Ereigniszählung über den ganzen Chat. Im Profil ist das unauffällig.
- **Veraltete Codewege:** Keinen Weg gefunden, der im normalen V4-Zug messbar Zeit kostet und ungenutzt ist. Der V3-Pfad (`processReply`, `requestReport`) wird nur für V3-Kampagnen aufgerufen (`runtime.js:1098`) und ist eine Schutz- und Regressionsfläche. Keine Bereinigung empfohlen.

## 5. Hostmessung im echten SillyTavern

### 5.1 Aufbau

- **Werkzeug:** [`werkzeuge/st_hostzeit.mjs`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/st_hostzeit.mjs). Es verweigert den Start, wenn die Sandbox nicht markiert ist, und startet ST 1.19.1 aus der isolierten Sandbox mit der Erweiterung auf `606540fb`.
- **Mock-Provider:** Ein Mock-Server beantwortet Planner, Narrator und Extractor mit festen gültigen Antworten. Gespielt wird „rest for an hour“, eine Ruhehandlung mit Plan, Erzählung und gültiger Extraktion ohne Deltas.
  - Standard ohne Modellzeit: Jede Sekunde der Zugzeit ist Hostzeit.
  - Optional mit fester Wartezeit je Rolle (`--delays`, §5.4).
- **Messgegenstand:**
  - ganze Züge per Klick auf „Senden“, bis die Extraktion angewandt, die Speicherung bestätigt und das Senden wieder frei ist;
  - zusätzlich je Chat 1–3 einzelne `saveChat`-Aufrufe;
  - Ressourcen-Timings der Chat-Endpunkte;
  - Inhaltshash jeder gesendeten Speicherung (SHA-1 der Nachrichten; Metadaten ohne Revisionsnummer getrennt);
  - Einzelkosten von Fold, `structuredClone`, kanonischer Signatur und `JSON.stringify` im Seitenkontext;
  - CPU-Profil per DevTools-Protokoll.
- **Zustände:** User23-Chat (39 Nachrichten, 0,5 MB, Kopie). Synthetische .283-Kampagnen aus `kampagnen_regie.mjs` (Forschung F, Profil `mixed`, Seed 101), mit [`werkzeuge/chat_zuschnitt.mjs`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/chat_zuschnitt.mjs) auf die letzte angewandte Erzählung zugeschnitten.
- **Keine persönlichen Daten:** Die User23-Kopie enthält nur Spielinhalt, keine Schlüssel. Die Sandbox hat keinen echten Provider.

### 5.2 Ergebnisse ohne Modellzeit (M)

Reihe 1: 3 Züge je Chat. Reihe 2: 2 Züge je Chat, Wiederholung und Speicherform-Varianten. In beiden Reihen lief der 5.000er-Generator auf einem der 4 Kerne mit. Die Wiederholung von m1000 und m2500 in Reihe 2 weicht unter 5 % ab.

| Chat | Nachrichten | Datei | eine Speicherung (n=3) | Zug (n=5) | Klick→P | P→N | N→X | X→frei |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| User23 | 39 | 0,5 MB | 0,21–0,32 s | 1,20–1,35 s | 0,35–0,45 s | 0,27–0,34 s | 0,22–0,25 s | 0,34–0,39 s |
| m300 | 300 | 5,7 MB | 1,15–1,26 s | 6,1–6,2 s (n=3) | 1,3 s | 1,2–1,3 s | 1,2–1,3 s | 2,2–2,5 s |
| m500 | 500 | 10,0 MB | 1,9–2,2 s | 10,0–10,6 s (n=3) | 2,1–2,3 s | 2,0–2,2 s | 2,0 s | 3,9–4,2 s |
| m1000 | 1.000 | 20,8 MB | 3,8–4,1 s | 19,5–20,6 s | 4,0–4,3 s | 3,9–4,1 s | 3,9–4,1 s | 7,4–8,1 s |
| m2500 | 2.500 | 52,6 MB | 9,5–10,5 s | 49,2–52,2 s | 9,9–10,8 s | 10,3–10,9 s | 10,2–10,7 s | 18,4–20,1 s |

**Zusammensetzung einer Speicherung bei 1.000 Nachrichten** (Ressourcen-Timings, n=3):
- Vorab-Lesen: 0,50–0,54 s.
- Schreiben: 0,39–0,43 s.
- Rücklesen: 0,56–0,59 s.
- Rest ≈ 2,3 s ist Browser-CPU: zwei Klone (2 × 0,15 s), fünf kanonische Signaturen (5 × 0,21 s), Antwort-JSON parsen, Vergleich.

Bei 2.500 Nachrichten: Lesen 1,2 s, Schreiben 1,0 s, Rücklesen 1,5 s, Rest ≈ 5,9 s Browser-CPU.

**Einzelkosten im Seitenkontext** (je ein Aufruf über den ganzen Chat):

| Chat | Fold | `structuredClone` | kanonische Signatur | `JSON.stringify` | Heap |
|---|---:|---:|---:|---:|---:|
| User23 | 3 ms | 5 ms | 8 ms | 3 ms | 121 MB |
| m1000 | 31 ms | 155 ms | 208 ms | 120 ms | 318 MB |
| m2500 | 88–103 ms | 471–522 ms | 526–568 ms | 279–310 ms | 0,5–1,8 GB |

**CPU-Profil eines Zugs bei 2.500 Nachrichten (n=1, 53 s Wandzeit):**

| Bereich | Selbstzeit |
|---|---:|
| `action_persistence.js` | 19,4 s, davon kanonische Signatur 10,6 s + 2,7 s |
| Leerlauf (Warten auf den ST-Server: Lesen, Schreiben, Backup) | 16,2 s |
| Nativer Code (JSON, Klon) | 6,9 s |
| `fetch`/Netz im Browser | 5,0 s |
| Garbage Collection | 2,7 s |
| `runtime.js` (Engine-Zug, Fold, Kontext) | 0,33 s |
| `historyKey` | 0,33 s |
| Projektion/Statuszeile | 0,2 s |

**Folgerungen:**
- Die Hostzeit wächst linear mit der Dateigröße: ≈ 1 s Zugzeit je MB Chat, also ≈ 20 ms je Nachricht bei .283-Nachrichtengröße.
- Fünf Speicherungen erklären ≈ 95 % der Zugzeit im Mock. Engine, Fold, Kontextbau, Kataloge, Projektion und Rendering sind zusammen unter 1 s, auch bei 2.500 Nachrichten.
- Gerendert werden je Zug höchstens 100 Nachrichten (ST-Einstellung). Die DOM-Arbeit ist im Profil unauffällig.
- **Der Engpass ist die Form der Speicherung, nicht die Engine.** Inkrementeller Fold (F6) oder Projektions-Caches setzen am falschen Ort an.

**5.000 Nachrichten:** Der Generator hat den 5.000er-Zustand während der Arbeit nicht fertig erzeugt (Stand siehe §15). Linear hochgerechnet (**H**): ≈ 105 MB, eine Speicherung ≈ 19–20 s, Zug im Mock ≈ 100 s. Bei dieser Größe ist mit Speicherdruck im Browser (Heap bis 1,8 GB schon bei 2.500) und im ST-Server zu rechnen. Fachplan F hatte „5.000 als technische Zielgröße“ (ENT-258/271) gesetzt. Die heutige Speicherform erreicht sie nicht spielbar.

### 5.3 Unabhängige Bestätigung in der .282-Naturserie (O)

Die .282-Serie lief über OpenRouter mit echtem Host und echtem ST. Ihr Journal hat Start und Ende jedes physischen Aufrufs. Die Lücke zwischen dem Ende eines Aufrufs und dem Start des nächsten ist reine Hostzeit. Auswertung: [`werkzeuge/hostluecken_282.py`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/hostluecken_282.py), [`rohdaten/hostluecken_282.json`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/rohdaten/hostluecken_282.json).

| Abschnitt (Chat am Ende) | Planner→Narrator, Median | Narrator→Extractor, Median | letzte 10 Züge N→X |
|---|---:|---:|---:|
| A / B / C (≈ 70–140 Nachrichten) | 0,25 / 0,39 / 0,44 s | 0,23 / 0,35 / 0,38 s | 0,27–0,64 s |
| A2 / B2 / C2 (≈ 210–280) | 0,65 / 0,97 / 1,00 s | 0,67 / 0,98 / 1,00 s | 0,81–1,49 s |
| A3 / B3 / C3 (≈ 350–420; Datei 6,0 / 8,1 / 7,4 MB) | 1,21 / 1,62 / 1,63 s | 1,20 / 1,64 / 1,64 s | 1,36–2,17 s |

- Die Lücke Planner→Narrator ist die Dirty-Speicherung #2, die Lücke Narrator→Extractor die Pending-Speicherung #3.
- Bei 8,1 MB (B3) erwartet die Sandbox für eine Speicherung ≈ 1,6 s (zwischen m300 und m500). Gemessen wurden im Median 1,6 s, am Ende 1,8–2,2 s.
- Die Lücke Extractor→nächster Spieleraufruf wuchs von 7,5 s auf 11,7 s. Sie enthält die feste Runnerpause von 5 s und die Spielerentscheidung, zusätzlich die Speicherung `applied`.
- Der in .282 berichtete Anstieg der Zugzeit in den Fortsetzungen ist damit zu einem erheblichen Teil Hostzeit: drei Speicherungen auf dem Pfad mal ≈ 1,2–1,4 s Zuwachs ergeben ≈ 3,5–4 s.

### 5.4 Reihenfolge der Speicherungen mit Modellzeit (M)

Gleicher Aufbau, aber der Mock wartet je Rolle eine feste Zeit (Reihe 3, je 2 Züge):
- **langsam** (wie Featherless): Planner 2 s, Narrator 6 s, Extractor 10 s, Modellzeit 18 s;
- **schnell** (wie .282/Wafer): Planner 0,6 s, Narrator 3 s, Extractor 3,5 s, Modellzeit 7,1 s.

| Route | Chat | Zug | davon Host | Anteil Host | Speicherungen auf dem Pfad |
|---|---|---:|---:|---:|---|
| langsam | User23 (0,5 MB) | 19,3 s | 1,3 s | 7 % | #1, #2, #3, #5; #4 während X |
| langsam | m1000 (20,8 MB) | 34,4–35,4 s | 16,4–17,4 s | 48 % | #1, #2, #3, #5; #4 während X |
| schnell | m1000 (20,8 MB) | 23,9–24,5 s | 16,8–17,4 s | 71 % | #1, #2, #3, #5; X wartet ≈ 0,8 s auf das Ende von #4 |
| schnell | m1000, Speicherform F12-1 + kompakte Diagnose (5,6 MB, **P**) | 13,1 s | 6,0 s | 46 % | wie oben, jede Speicherung ≈ 1,4 s |

**Befunde:**
- Mit Modellzeit schreiben alle fünf Speicherungen **verschiedenen** Inhalt (5 von 5 verschieden, n=8 Züge).
  - Die native Speicherung #4 nach der Generierung startet ≈ 4 s (m1000) nach Beginn des Extractors und überlappt ihn.
  - Die Byte-Gleichheit der letzten beiden Speicherungen in Reihe 1/2 war eine Folge des Mocks ohne Modellzeit: Dort ist die Extraktion schon angewandt, bevor ST seine native Speicherung absetzt.
  - Der Vorschlag „identische Doppelspeicherung streichen“ entfällt deshalb als eigener Kandidat. Er geht in F-P3 auf (§8 A2).
- Auf der langsamen Route liegen genau **vier** Speicherungen auf dem Pfad. Das bestätigt §4.2: bei 1.000 Nachrichten 16–17 s, die Hälfte des Zugs.
- Auf einer schnellen Route ist die Hostzeit bei großen Chats der **größere** Teil des Zugs. Eine schnellere Modellroute allein beseitigt das Längenproblem nicht.
- Mit Modellzeit wartet der Extractor-Start auf die Pending-Speicherung #3: Narrator-Ende → Extractor-Start ≈ 4,5 s bei m1000. Das ist der Ansatzpunkt von K1 (§8).

### 5.5 Prototyp Speicherform im ST (P)

Zwei Kopien desselben Chats, im echten ST mit der echten Erweiterung gespielt:
- **F12-1:** Anzeigen älterer Nachrichten (`display_text`, `hud`, `panel`) ohne die letzten 20 entfernt, Swipe-Kopien ebenso. Werkzeug aus Fachplan F (`anzeigen_entlasten.py`).
- **F12-1 + kompakte Diagnose:** zusätzlich die Erzählerdiagnose `narration.context` außerhalb der letzten 20 Nachrichten und in Swipe-Kopien entfernt; `narration.ms` bleibt ([`werkzeuge/speicherform_probe.py`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/speicherform_probe.py), Stufe `f121t`).

| Chat | Datei | eine Speicherung | Zug ohne Modellzeit | Zug mit schneller Route |
|---|---:|---:|---:|---:|
| m1000 heute | 20,8 MB | 3,8–3,9 s | 19,5–19,8 s | 23,9–24,5 s |
| m1000 F12-1 | 10,4 MB (−50 %) | 2,2–2,3 s (−41 %) | 12,9–13,2 s (−34 %) | – |
| m1000 F12-1 + kompakt | 5,6 MB (−73 %) | 1,3–1,4 s (−65 %) | 7,3–7,4 s (−63 %) | 13,1 s (−46 %) |
| m2500 heute | 52,6 MB | 10,1–10,5 s | 51,5–52,1 s | – |
| m2500 F12-1 | 26,5 MB (−50 %) | 5,6–5,9 s (−44 %) | 30,7–31,5 s (−40 %) | – |
| m2500 F12-1 + kompakt | 13,9 MB (−74 %) | 3,1–3,3 s (−70 %) | 17,2–17,8 s (−66 %) | – |

**Grenzen:**
- Das ist eine Kopie, kein Produktpfad. Die Engine spielte sie im ST ohne Fehler weiter (Status `applied`, keine Fold-Sperre).
- **Zustandsgleichheit offline geprüft** ([`werkzeuge/speicherform_foldgleich.mjs`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/speicherform_foldgleich.mjs)): Für m1000 und m2500 sind in beiden Stufen alle Ereignisfolgen gleich, und der gefaltete Zustand ist an je 10 Prüfpunkten bis zum Ende identisch (**P**).
- Ob ältere Anzeigen ohne Verlust **rekonstruierbar** sind, prüft Fachplan F (F12-1, Gegenprobe F2). Das gilt nicht automatisch für die Diagnose: `narration.context` ist ein Beleg, welche Erzählerauswahl gesendet wurde.
- Die kompakte Form ist deshalb eine **Nutzerentscheidung** zur Diagnosetiefe (GPT-FF-05), keine reine Technikfrage.

**Gegenprobe Signatur:** In allen 7 Chats war der ST-Rücklesewert in Schlüsselreihenfolge identisch mit dem Gesendeten. Belegt per `plain_roundtrip_equal = true`, ebenso die kanonische Gleichheit. Ein einfacher Textvergleich der serialisierten Nachrichten wäre damit hier ebenso streng wie die heutige kanonische Signatur, bei etwa der Hälfte der Zeit (`JSON.stringify` 120 ms gegenüber 208 ms bei m1000). Daraus folgt K2 (§8). Ob ST die Schlüsselreihenfolge in jedem Fall erhält, etwa nach einer ST-Migration oder einem Plugin-Schreibzugriff, ist nur für diesen Build belegt. Eine Abweichung würde die Prüfung **fehlschlagen** lassen, nicht fälschlich bestehen: ein Fehlalarm, kein stiller Verlust.

## 6. Extractor vertieft

### 6.1 Was der Extractor schützt

Der Extractor liest die fertige Prosa und meldet Deltas. Firewall und Fold entscheiden, was davon Welt wird. Fachlich trägt er Ankünfte, neue Personen und Kreaturen, Wissen und Wahrnehmung, Auftragsfortschritt, Zeit und Gegenstände.

**Ein verworfenes Delta ist oft ein Schutzsignal**, kein Leistungsverlust:
- im Korpus .222–.277 19,6 % der Ausgabezeichen;
- `party`- und `hostile`-Deltas auf Reisen wurden vollständig verworfen (Forschung F, Korpus).

Deshalb bewerte ich keine Maßnahme nach kürzerem JSON. Maßstab ist die gleiche Weltwirkung (Ereignisse und Zustand nach dem Fold) bei kürzerer Zeit.

### 6.2 Wohin die Extractor-Zeit geht (User23, M/H)

| Anteil | Zeichen/Token | Zeit je Extraktion (H, 72 ms/Token) | Hebel |
|---|---|---|---|
| Reasoning | 38,9 % der Ausgabe (≈ 129 von 330 Token) | ≈ 9 s | Modell/Route (Thinking ist bei GLM-5.3-Flash nicht abschaltbar); Wirksamkeit von `low` prüfen (M-1) |
| Evidenzzitate | 14,4 % des Inhalts (≈ 9 % der Ausgabe) | ≈ 2 s | Satz-IDs statt Zitaten (Y, Prompt- und Firewalländerung) |
| Nullfelder | 4,8 % des Inhalts (≈ 3 % der Ausgabe) | ≈ 0,7 s | F3-3 (nur gebündelt, ENT-326) |
| Übriger Inhalt (Deltas, Schlüssel) | ≈ 49 % der Ausgabe | ≈ 11 s | fachlich nötig |
| Reparaturen | 1,9 % der X-Zeit seit .263 | Ø ≈ 0,5 s, als Ausreißer +18 s | Teilannahme mit Formhebung (K5) |
| Eingabe 14–16k Token | – | gering (Fit-Konstante 0,3–2,7 s) | auf Featherless kein Hebel |

**QUEST OUTCOME CHECK:**
- Die Prüfanweisung steht immer im System-Teil (`extract.js:270`) und kostet dort nur Eingabe.
- Ob sie das Reasoning verlängert, weil das Modell jeden aktiven Auftrag abgleicht, ist unbelegt (**Y**). Messbar ist das nur im A/B (§9).
- Eine situative Fassung (nur bei aktivem Auftrag mit Erzählziel) gehört zu F3-2. Dafür gilt die Bündelung mit D1a (ENT-326).

### 6.3 Literatur und Anbieterhinweise (Quelle §11)

| Quelle | Befund | Folgerung |
|---|---|---|
| Sprague et al., ICLR 2025 | Chain-of-Thought hilft vor allem bei Mathematik und Logik, sonst wenig | |
| Gema et al., TMLR 2025 | längeres Reasoning kann die Genauigkeit senken | |
| Li et al. 2025 | Reasoning-LLMs schneiden bei wissenschaftlicher Entitäten- und Relationsextraktion schlechter ab als kleine BERT-Modelle | |
| Z.ai, Google | Thinking für Abruf- und Klassifikationsaufgaben reduzieren | |
| alle | kein direkter Vergleich „Thinking an/aus“ für JSON-Extraktion gefunden | Ein Extractor ohne Reasoning ist plausibel schneller, ob gleich gut, nur per A/B (§9) zu klären |

**Strukturierte Ausgabe:**
- Featherless dokumentiert `response_format` und JSON-Schema nicht. Z.ai bietet nur `json_object`. OpenRouter-Endpunkte für GLM-5.3-Flash melden `structured_outputs`.
- Grammatikgeführtes Dekodieren kostet nach XGrammar und JSONSchemaBench kaum Zeit. Strikte Formatvorgaben können Reasoning aber verschlechtern („Let Me Speak Freely?“).
- Bei 1,8 % Reparaturen ist der erreichbare Gewinn klein.

### 6.4 Bewertete Extractor-Optionen

| Option | Nutzen | Risiko | Einordnung |
|---|---|---|---|
| X früher starten (parallel zur Pending-Speicherung) | eine Speicherung weniger auf dem Pfad (0,3–9,6 s je nach Länge) | gering; Anwendung wartet weiter (§8 K1) | **kleine Verbesserung** |
| Schnelle Route nur für X (gleiches Modell) | X ≈ 20 s → ≈ 3–4 s (.282-Median 3,7 s) | Kosten ≈ 0,0008 USD je Aufruf (Wafer-Preise .282), andere Quantisierung, Datenschutz/Anbieterwahl | **Nutzerentscheidung** (§8 M2) |
| Anderes Modell ohne Thinking für X | ≈ −9 s je Zug (H) | Qualität unbekannt; Featherless-Chat verbietet Benchmarks | **nur nach A/B** (§9) |
| Satz-IDs statt Zitaten | ≈ −2 s (H) | Firewallprüfung der Evidenz ändert sich; Modell kann Satzindizes verwechseln | **zurückstellen** (geringer Nutzen, Fachrisiko) |
| Nullfelder weglassen (F3-3) | ≈ −0,7 s | Parserpfad; 24/24 weltgleich (Forschung F), aber kleiner Nutzen | **kein Vorrang** |
| Teilannahme/Formhebung statt Reparatur (K5) | Ø −0,5 s, Ausreißer −18 s | Schutzsignal kann verloren gehen | **optional, eng begrenzt** (§8) |
| Extraktion in die Erzählung zurückverlegen (V3-Bericht) | ein Aufruf weniger | widerspricht dem V4-Grundsatz „weiche Welt“ und der Trennung Prosa/Buchung | **verworfen** |
| Mehrere parallele Teil-Extraktionen | – | auf Featherless unmöglich (4 Einheiten); sonst mehr Aufrufe | **verworfen** |

## 7. Narrator, Planner und Brett

- **Narrator** (Median 23 s, 322 Ausgabetokens): Die Dauer folgt der Ausgabelänge und der stark schwankenden Anbietergeschwindigkeit (6,6–18,3 tok/s, M12: 72,6 s). Prosa zu kürzen widerspräche dem Auftrag.
  - **Streaming** (ENT-256) verkürzt nicht die Zeit bis zur nächsten Eingabe, aber die Zeit bis zum ersten Text erheblich. Hochrechnung: Narrator-Reasoning im Mittel ≈ 47 Token (13 % der Ausgabe), also ≈ 3 s, plus Startlatenz des Anbieters; der erste Text käme damit nach ≈ 4–6 s statt nach ≈ 23 s (**H**, Messlücke).
  - Der Host unterstützt Streaming samt Empfangsbeleg und Abbruchschutz. Smoke `narrator_streaming_smoke.mjs` ist vorhanden.
  - **Wechselwirkung:** Der Spieler liest früher. Die Extraktion beginnt aber unverändert erst nach dem Ende der Erzählung und wird dadurch sichtbarer.
- **Planner** (Median 4,7 s): Läuft dank HUD nur in ≈ 1/3 der Züge. Ein eigener Kampfprompt ist schon kleiner. Kein Hebel von Gewicht.
- **Brett** (≈ 1.060 Ausgabetokens, ≈ 55–60 s auf Featherless): größter Einzelaufruf, selten.
  - S14 hat die vermeidbare Reparatur entfernt.
  - QUEST-06 (Brett bei Ankunft) ist eine Fachfrage. Auf Featherless würde die Vorab-Erzeugung die Kapazität des nächsten Zugs belegen (§11). Sinnvoll wäre nur eine Erzeugung in der Lesepause mit sofortigem Abbruch beim Senden. Ob Featherless die Einheit beim Abbruch sofort freigibt, ist unbekannt (**Y**).
  - Ob die in .281 eingeführte kompakte Brettantwort (606/439 Token je Profil) im User23-Lauf griff, ist offen: Gemessen wurden ≈ 1.060 Ausgabetokens einschließlich Reasoning. **Messfrage.**
