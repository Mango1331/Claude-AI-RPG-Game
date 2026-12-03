# Avereth .283 – vertiefte Performanceforschung (Claude)

**Stand 02.12.2026, Nachtrag §16 vom 03.12.2026.** Eigenständige Forschung, keine Produktänderung, kein Providerrequest. Prüfstand ist das Produkt `606540fb841791beb6498a2f0c5109d1f349f640` (Branch `experiment/211-openrouter-helper-single-runner`, Engine .283, Narratorrevision .282). Belege, Werkzeuge und Rohdaten liegen im [Belegordner](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/README.md). Der Bericht führt [Forschung F](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md) und [Fachplan F](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md) fort; er ist Forschung, kein beschlossener Kanon.

**Remote-Stände beim Start der Messungen:** Produktbranch `606540fb` (unverändert während der Arbeit), `main` zunächst `c542cc1d`, während der Arbeit `88ee2e5f` (Sicherung des parallelen GPT-Berichts, erst nach meiner eigenen Bewertung gelesen, §14).

**Evidenzklassen** in allen Tabellen: **O** Originalbefund (archivierte Läufe), **M** eigene Messung, **P** Prototyp (isolierte Kopie, nicht Produkt), **H** Hochrechnung aus gemessenen Teilen, **Y** Hypothese. Stichproben sind angegeben; bei n ≤ 3 nenne ich Spannen, kein p95.

## 0. Kurzfassung

**Hauptmaßstab** ist die Zeit von der Spielerhandlung bis zu dem Moment, an dem der nächste Zug sicher gesendet und verarbeitet werden kann. Ihr Ziel hat der Nutzer im User23-Feedback genannt: **Durchschnitt unter einer Minute, keine Ausreißer von drei Minuten.** User23 lag im Mittel der 18 vollständig messbaren Züge bei 60,2 s (39 Nachrichten, Featherless). Meine ursprünglichen 57,7 s über 19 Züge sind nur eine Untergrenze, weil M44 keine Extraktionszeit hat (Korrektur nach GPT, §14). Das Ziel wird also schon bei kurzer Kampagne knapp verfehlt.

### Belastbare Hebel

1. **Die verifizierte Ganzchat-Speicherung ist der größte technische Hebel und wächst mit jeder Nachricht.** Erstmals gemessen im echten SillyTavern 1.19.1 (isolierte Sandbox, Mock-Provider, **M**):

   | Nachrichten | Datei | eine Speicherung | Hostzeit je Zug ohne Modellzeit | Host auf dem Pfad, langsame Route |
   |---:|---:|---:|---:|---:|
   | 39 (User23) | 0,5 MB | 0,2–0,3 s | 1,2–1,35 s | 1,3 s |
   | 300 | 5,7 MB | 1,2 s | 6,1–6,2 s | ≈ 5 s (H) |
   | 1.000 | 20,8 MB | 3,8–3,9 s | 19,5–20,6 s | 16–17 s |
   | 2.500 | 52,6 MB | 9,5–10,5 s | 49–52 s | ≈ 42 s (H) |
   | 5.000 | 105,4 MB | 20,5–21,4 s | 112,5 s (n=1) | ≈ 86 s (H) |

   - Fünf vollständige, verifizierte Speicherungen je Zug erklären ≈ 95 % der Hostzeit. Engine, Fold, Kontextbau, Kataloge und Rendering kosten selbst bei 2.500 Nachrichten zusammen unter 1 s (CPU-Profil, §5.2).
   - Mit simulierter Modellzeit liegen auf der Featherless-artigen Route genau vier Speicherungen auf dem Pfad. Bei 1.000 Nachrichten ist das die Hälfte des Zugs. Auf einer schnellen Route sind es 71 % (§5.4).
   - Zwei davon liegen **vor** der Erzählung und verzögern den ersten Text. Das spürt auch ein menschlicher Spieler; keine Lesepause verdeckt es.
   - Ohne Gegenmaßnahme überschreitet der Durchschnitt auf Featherless hochgerechnet bei ≈ 300 Nachrichten die Minute weiter und liegt bei 1.000 Nachrichten bei ≈ 75 s (**H**).
2. **Die natürliche OpenRouter-Serie .282 bestätigt das unabhängig (O).** Die Hostlücken zwischen den Modellaufrufen wachsen von 0,25–0,44 s auf 1,2–1,6 s je Lücke. Beim Chatende von 8,1 MB entspricht das genau der Sandbox-Erwartung (§5.3).
3. **Die Speicherform halbiert bis drittelt die Kosten bei gleichem Spielzustand (P, im echten ST).**
   - Der .283-Chat ist je Nachricht 20–28 % größer als der .277-Chat. Ursache ist die Erzählerdiagnose aus F5a, die ST zusätzlich in Swipe-Kopien legt.
   - F12-1 (Anzeigen älterer Nachrichten nicht speichern): Speicherung −41 % (1.000) bzw. −44 % (2.500).
   - Zusätzlich Diagnose nur für die jüngsten 20 Antworten: −65 % bzw. −70 %.
   - Ereignisse und gefalteter Zustand sind an allen Prüfpunkten identisch (§5.5).
4. **Kombiniert (H):** F12-1 + kompakte Diagnose + Extractor-Start parallel zur Pending-Speicherung (K1) + billigere Verifikation bei gleicher Annahmemenge (K2) senken die Hostzeit auf dem Pfad deutlich (§8.5). Integritätsgarantien bleiben gleich.
   - 1.000 Nachrichten: von 16–17 s auf ≈ 3,3 s.
   - 2.500 Nachrichten: von ≈ 42 s auf ≈ 7,5 s.
   - 5.000 Nachrichten: von ≈ 86 s auf ≈ 15 s, mit überlappter Dirty-Speicherung (A2 c) ≈ 10 s.
   - **Nachtrag (§16):** Als Prototyp im ST gemessen sind es 3,6 s, 8,7 s und 17,9 s. A2(c) ist in der geprüften Form nicht tragfähig. Die 10 s für 5.000 Nachrichten entfallen damit.
   - Die 5.000er-Prototypform ist gemessen: 27,9 MB statt 105,4 MB, eine Speicherung 6,0–6,3 s statt 20,5–21,4 s, Zustand identisch.
5. **Auf der Modellseite bleibt der Extractor der größte Block:** 41,5 % der Zugzeit in User23 (**O**).
   - Größter Ausgabeanteil ist das Reasoning (39 %, ≈ 9 s je Aufruf, **H**). Bei GLM-5.3-Flash ist es nicht abschaltbar.
   - Zitate machen 14 % aus, Nullfelder 5 %.
   - Reparaturen sind seit .263 selten (1,8 %, **O**).
   - Wirksamster Einzelhebel ist die **Route**. Auf OpenRouter/Wafer dauerte derselbe Extractor im Median 3,7 s statt ≈ 20 s, zu ≈ 0,0008 USD je Aufruf (**O**, .282). Das ist eine Nutzerentscheidung ohne Wechselzwang.

### Überraschende Befunde

- **Auf Featherless belegt ein einziger GLM-5.3-Flash-Aufruf das ganze Chat-Abo.** Das Modell kostet 4 Concurrency-Einheiten, der Plan hat 4. Alle Rollen laufen zwingend nacheinander; ein Parallelaufruf erhält HTTP 429 (§11). „Brett vorab erzeugen“ oder „Extractor parallel zum nächsten Planner“ scheitern auf dieser Route.
- **Bei großen Chats wird eine schnelle Route vom Host ausgebremst.** Bei 1.000 Nachrichten sind 17 von 24 s Zugzeit Speicherung (§5.4). Routenwechsel und Speicherarbeit ergänzen sich, sie ersetzen einander nicht.
- **Kein Hinweis, dass Featherless mehr Reasoning erzeugt als nötig.** `reasoning_effort` ist dort nicht als Request-Feld dokumentiert, und das Template fällt sonst auf `max` zurück. User23 erzeugte aber im Mittel nur ≈ 129 Reasoning-Tokens je Extraktion, .282 mit `low` auf Wafer ≈ 400 (O). Die kostenlose Prüfung (M-1) bleibt sinnvoll, verspricht aber wenig.
- **Featherless meldet in allen 48 User23-Aufrufen `cached_tokens: 0` (O).** Prompt-Caching ist dort nur für PAYG dokumentiert. Präfixoptimierung bringt auf dieser Route nichts. Auf Wafer waren beim Extractor 80 % der Eingabe gecacht, mit Wirkung auf die Kosten, kaum auf die Zeit.
- **Die Brettzeit (≈ 55 s auf Featherless) ist Inhalt, nicht Reasoning:** 3 Listings mit ≈ 1.050 Tokens, fast kein Reasoning (§7).

### Wichtigste Messlücken

- Hostzeit auf dem Spielerrechner (Sandbox: Linux, headless, 4 Kerne). Sie lässt sich kostenlos aus Konsolenzeilen nachholen (M-4).
- Zeit bis zum ersten Token mit Streaming auf Featherless (M-3).
- Qualität eines schnelleren oder thinking-freien Extractors (M-2, kleiner bezahlter A/B nur nach Freigabe).
- Wirkung von K1/K2/A2 im Produkt (nur hochgerechnet; Abnahme M-6). Nachtrag: K1+K2 als Prototyp im ST gemessen (§16), im Produkt weiter offen.

### Empfohlene nächste Entscheidung

1. **F12 jetzt als nächstes technisches Paket**, erweitert um drei neue kleine Bausteine:
   - Extractor-Start parallel zur Pending-Speicherung (K1);
   - Textvergleich vor kanonischem Vergleich (K2; von GPT als Arm B gemessen, −24 % je Speicherung bei 1.001 Nachrichten; nach F12-1 auf dem verkleinerten Datenkörper nachmessen, §14.4);
   - kompakte Erzählerdiagnose (K3, Nutzerentscheidung E-1).
   
   Abnahme kostenlos mit dem neuen ST-Messwerkzeug.
2. **Zwei Nutzerentscheidungen dazu:** E-1 (Diagnosetiefe) und E-2 (Dirty-Speicherung parallel zum Narrator als Prüfziel). Nachtrag: Für E-2 empfehle ich jetzt B, nicht verfolgen (§16.4).
3. **Nutzerhandlung ohne Produktänderung:** Streaming im Profil einschalten (ENT-256).
4. **Getrennte Ablage (ENT-258/271) erst nach einer 5.000er-Messung auf dem F12-Stand entscheiden.** Mit heutiger Speicherform sind ihre Auslösekriterien weit überschritten. Nach F12 liegen sie hochgerechnet darunter.
5. **Soll der Durchschnitt deutlich unter 60 s fallen:** Entscheidung E-3 zur Extractor-Route. Erste Stufe wäre der kleine gepaarte Routenversuch nach dem GPT-Aufbau (Hartgrenze 0,20 USD, §14.2).

Details: §12. **Anbieterunabhängige Hebel und Fokus für die nahe Zukunft: §16** (Nachtrag mit Prototypmessung).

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

**Grenzen der Sandbox:** Linux-Container, Chromium headless, 4 Kerne, lokale Festplatte. Während der Reihen 1–3 lief der Kampagnengenerator auf einem der 4 Kerne mit (Gegenprobe ohne Last: §15). Ein Spielerrechner unter Windows mit anderem Browser, Virenscanner oder Festplatte kann schneller oder langsamer sein. Gemessen ist der Host, nicht das Modell.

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
| 19 | Brett bei Ankunft erzeugen (QUEST-06) | nicht umgesetzt | User23-Feedback wünscht es erneut | Fachentscheidung; auf Featherless nicht parallelisierbar (§7, §12 E-5) | **neu zu bewerten** (fachlich, nicht Performance) |
| 20 | 5.000 Nachrichten technische Zielgröße; getrennte Ablage nur bei Bedarf | ENT-258/271 | Ganzchat-Speicherung | mit heutiger Speicherform weit überschritten (§5); nach F12 hochgerechnet darunter (§8.5) | **Entscheidung nach F12-Messung** (§12) |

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
| **bis zur nächsten sicheren Eingabe** | **18 vollständige Züge: Mittel 60,2 s, Median 49,6 s**, 7/18 > 60 s, Max 197,5 s (M12). Über 19 Züge 57,7 s, aber nur als Untergrenze: M44 ist `pending` ohne Extraktionszeit (am Chat nachgeprüft, Hinweis aus dem GPT-Bericht, §14) | M12 enthält 54,4 s Startbrett-Reparatur, **mit S14 behoben**; ohne sie wäre M12 ≈ 143 s (rechnerisch) |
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
- **Reasoning im Extractor:** ≈ 2.450 von 6.260 Ausgabetokens. Nach dem Latenzmodell sind das ≈ 9 s je Extraktion (**H**). Das ist der größte einzelne Ausgabeanteil, bei `reasoning_effort: "low"`. Ob „low“ auf Featherless ankommt, ist nicht dokumentiert (§11, M-1). Zum Vergleich: In .282 erzeugte derselbe Extractor mit `low` auf Wafer im Mittel ≈ 400 Reasoning-Tokens je Aufruf (O). Featherless liegt also nicht erkennbar höher.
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
| m5000 | 5.000 | 105,4 MB | 20,5–21,4 s (n=2) | 112,5 s (n=1) | 21,4 s | 24,6 s | 23,3 s | 43,2 s |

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
| m5000 | 206 ms | 1.009 ms | 1.098 ms | 660 ms | 2,8 GB |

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

**5.000 Nachrichten (Reihe 4, ohne Last durch den Generator, M):** Datei 105,4 MB, eine Speicherung 20,5–21,4 s, ein Zug ohne Modellzeit 112,5 s, Browser-Heap 2,8 GB. Das liegt nahe an der linearen Hochrechnung (≈ 105 MB, ≈ 100 s). Auf einem Spielerrechner mit wenig Arbeitsspeicher droht bei dieser Größe zusätzlich Speicherdruck im Browser. Fachplan F setzt 5.000 als technische Zielgröße (ENT-258/271). Die heutige Speicherform erreicht sie nicht spielbar.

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
| m5000 heute | 105,4 MB | 20,5–21,4 s | 112,5 s | – |
| m5000 F12-1 + kompakt | 27,9 MB (−74 %) | 6,0–6,3 s (−70 %) | 34,6 s (−69 %) | – |

**Grenzen:**
- Das ist eine Kopie, kein Produktpfad. Die Engine spielte sie im ST ohne Fehler weiter (Status `applied`, keine Fold-Sperre).
- **Zustandsgleichheit offline geprüft** ([`werkzeuge/speicherform_foldgleich.mjs`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/speicherform_foldgleich.mjs)): Für m1000 und m2500 (beide Stufen) sowie m5000 (Stufe `f121t`) sind alle Ereignisfolgen gleich, und der gefaltete Zustand ist an je 10 Prüfpunkten bis zum Ende identisch (**P**).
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
  - **Die Brettzeit ist Inhaltszeit, nicht Reasoning (O, User23-Log).** Beide Brettantworten haben 1.051–1.065 Ausgabetokens. Davon sind nur 0 bzw. 61 Zeichen Reasoning, der Rest sind 3 Listings mit je 640–840 Zeichen (Titel, Auftraggeber, Aufgabe, Zielzustand, Ziele, Nachweis, Habitat, Lohn).
  - Bei ≈ 18–19 tok/s auf Featherless ergibt das 54–58 s. Verkürzen ließe sich das nur über weniger oder knappere Listings (Fachfrage, Spieltiefe) oder über eine schnellere Route. Reasoning-Einstellungen wirken hier nicht.

## 8. Optimierungskandidaten

Bezug für Nutzenangaben: Hostzeit auf dem kritischen Pfad der **langsamen Route** (Featherless-artig, vier Speicherungen auf dem Pfad, §5.4). Ist-Werte, alle **M**: User23 1,3 s, 300 Nachrichten ≈ 5 s, 1.000 Nachrichten 16–17 s, 2.500 ≈ 42 s.

Fachplan F hat die Speichermaßnahmen schon gruppiert (§5.5 dort):
- A: reine Implementierung;
- B: Revisionsdienst/Digest;
- C: Speicherform;
- D: Speicheranzahl (F-P3, ENT-321);
- E: Host-Eingriff.

Ich übernehme diese Kennungen und markiere, was **neu** ist.

### 8.1 Übersicht

| Kennung | Kategorie | Kern | Nutzen @1.000, langsame Route | Evidenz | Entscheidung |
|---|---|---|---:|---|---|
| **K1** | klein, **neu** | Extractor startet parallel zur Pending-Speicherung | −3,8 bis −4,5 s | M (Teilzeiten) / H | Technik, kein Fachkonflikt |
| **K2** | klein, teils neu | Gruppe A + Textvergleich vor kanonischem Vergleich | −2 bis −2,5 s | M (Komponenten) / H | Technik; ENT-338-konform |
| **K3** | klein, **neu** | F5a-Diagnose nur für die letzten Nachrichten speichern | zusammen mit A1: Speicherung −65 % | P (im ST) | **Nutzer** (Diagnosetiefe, GPT-FF-05) |
| **K4** | klein | Streaming im Profil einschalten | erster Text ≈ 23 s → ≈ 4–6 s; Hauptmaßstab unverändert | H | **Nutzerhandlung** (ENT-256 beschlossen) |
| **K5** | klein, optional | Formhebung bekannter Extractor-Formfehler statt Reparaturaufruf | Ø −0,5 s, Ausreißer −18 s | O / Y | Technik, eng begrenzt |
| **A1** | Architektur | F12-1 Speicherform (`persistView`) | Speicherung −41 %, Zug −34 % (Mock) | P (im ST) | beschlossen als F12 (TECH-21) |
| **A2** | Architektur | F-P3 weniger Speicherungen + Dirty-Speicherung parallel zum Narrator (**neu**) | eine weitere Speicherung vom Pfad: −2 bis −4 s | H / Y | ENT-321; Überlappung **neu** zu entscheiden |
| **A3** | Architektur | Getrennte Append-Ablage (ST-Server-Plugin) | Speicherung längenunabhängig (≈ 0,1–0,3 s, Y) | Y | ENT-258/271: erst nach Messung nach A1/A2 |
| **M2** | Route | Extractor allein über schnelle Route | X ≈ −16 bis −20 s je Zug | O (.282) / H | **Nutzer** (Kosten, Anbieter) |
| **M3** | Route | ganze Kette über schnelle Route | Zug Median 11–18 s statt ≈ 50 s | O (.282) | **Nutzer** |
| **M5** | Modell | Extractor-Modell ohne Thinking | ≈ −9 s (H) | Y | nur nach A/B (§9) |

### 8.2 Kleine Verbesserungen

#### K1 – Extractor parallel zur Pending-Speicherung starten (neu)

- **Problem:** Nach der Erzählung speichert `onMessageReceived` den Pending-Record und startet erst danach den Weltabgleich. Der Extractor wartet so eine volle Speicherung ab, gemessen 4,5 s Narrator-Ende → Extractor-Start bei 1.000 Nachrichten (§5.4). Auf der langsamen Route verdeckt der Extractor danach auch die native Speicherung #4. Die Wartezeit davor ist reine Serialisierung.
- **Codepfad:** `index.js:672` (`await saveAtOrigin`) → `:679` (`startWorld`) → `world_jobs.start` → `runExtraction` (`runtime.js:1206`) mit `commit: afterHostSaves` (`index.js:341–347`).
- **Lösungsprinzip:**
  - Speicherung #3 anstoßen, ohne auf sie zu warten, und den Weltjob sofort starten. Der Extractor-Aufruf liest denselben, unveränderten Chat, der gerade gespeichert wird.
  - Die **Anwendung** wartet wie heute über `afterHostSaves` auf die laufende Speicherung.
  - Neu ist eine harte Bedingung: angewandt wird nur, wenn #3 bestätigt ist. Scheitert #3, bleibt der Zug `pending` und gesperrt (`blockPersistence`). Das Ergebnis wird verworfen und nach erfolgreicher Wiederholung neu angefragt.
- **Voraussetzungen:**
  - `historyKey`-Prüfung vor und nach dem Aufruf (vorhanden);
  - Anwendungssperre bei Persistenzfehler (neu);
  - ein Test, dass kein angewandtes Ergebnis auf einem nicht bestätigten Pending-Stand entsteht.
- **Nutzen:** Eine Speicherung weniger auf dem Pfad:
  - User23 −0,3 s;
  - 300 Nachrichten −1,2 s;
  - 1.000 Nachrichten −3,8 bis −4,5 s (≈ −13 % des Zugs der langsamen Route im Mock);
  - 2.500 Nachrichten ≈ −10 s.

  Auf der schnellen Route bleibt der Nutzen nur, solange X länger dauert als #3. Bei großen Chats ist das nicht mehr der Fall; dann holt die Anwendung die Wartezeit nach.
- **Evidenz:** Teilzeiten **M**, Wirkung **H**. Kein Prototyp im ST, weil das eine Änderung am Produktcode wäre.
- **Aufwand:** klein (eine Aufrufstelle, ein Guard, Tests).
- **Risiken:**
  - Absturz in den ersten Sekunden: Stürzt der Browser ab, bevor #3 die Platte erreicht, fehlt nach dem Neuladen die Antwort. Diesen Zustand gibt es heute schon für die Dauer von #3. K1 verlängert das Fenster nicht, schafft also keinen neuen Zustandstyp.
  - Ein bereits gesendeter Extractor-Aufruf ist nach einem Persistenzfehler verloren. Auf Featherless kostet das nichts, auf PAYG wenige Zehntelcent.
- **Qualitätsnachweis:**
  - vorhandene Persistenz-, Reload- und Swipe-Tests;
  - neu: #3 scheitert → kein `applied`, Status gesperrt; Swipe oder Edit während X → Verwerfen über `historyKey`;
  - ST-Sandbox-Messung mit `st_hostzeit.mjs --delays`.
- **Wechselwirkungen:**
  - Mit F-P3(b) (#3 entfällt, der Weltjob koppelt an das native Generierungsende) gilt K1 sinngemäß für die dann einzige Pending-Speicherung.
  - Mit A1/K2 schrumpft der Nutzen proportional zur Speicherdauer.

#### K2 – Verifikation billiger bei gleicher Annahmemenge (teils neu)

- **Problem:** Jede Speicherung kostet bei 1.000 Nachrichten ≈ 2,3 s Browser-CPU:
  - zwei Ganzchat-Klone;
  - fünf kanonische Signaturen mit Schlüsselsortierung;
  - zwei JSON-Parses des ganzen Chats.

  Im Profil bei 2.500 Nachrichten macht die Signatur 13,3 von 19,4 s in `action_persistence.js` aus.
- **Codepfad:** `action_persistence.js:8–12` (`canonical`, `recordSignature`), `:42–85` (`write`), `:86–90` (`save`).
- **Lösungsprinzip:**
  1. **Ein Klon** (Fachplan F R1):
     - `save()` klont schon privat, `write()` klont noch einmal.
     - Auf dem nativen Weg ist `data` frisch aus dem Request-Body geparst und damit ebenfalls privat.
  2. **Signatur vor dem Prior-GET entfällt** (R2). Die Prüfung nach dem Prior-GET bleibt.
  3. **Neu – Textvergleich zuerst:**
     - Vergleichsfunktion `same(a, b) = JSON.stringify(a) === JSON.stringify(b) || canonical(a) === canonical(b)`.
     - Gleicher JSON-Text bedeutet gleiche Werte. Die Annahmemenge ist deshalb **identisch** mit der heutigen kanonischen Prüfung: Was heute angenommen wird, wird angenommen, was heute abgelehnt wird, wird abgelehnt.
     - Im Normalfall bleibt die Schlüsselreihenfolge über ST erhalten (7/7 Chats, §5.5). Dann genügt der schnellere Textvergleich (120 ms statt 208 ms bei 1.000 Nachrichten).
     - Der kanonische Weg läuft nur noch bei Abweichung.
     - Es ist ein vollständiger Inhaltsvergleich, kein Digest. Das ist mit ENT-338 vereinbar.
- **Voraussetzungen:** keine fachlichen. Die Signatur des eingefrorenen Stands wird einmal als Text gebildet und für Vergleich und POST-Körper wiederverwendet.
- **Nutzen** (H aus gemessenen Komponenten):
  - je Speicherung ≈ −0,6 s bei 1.000 Nachrichten und ≈ −1,6 s bei 2.500, also ≈ −16 %;
  - je Zug auf der langsamen Route ≈ −2,4 s (1.000) bzw. ≈ −6,5 s (2.500);
  - zusätzlich weniger Heap-Spitzen (ein 0,5-GB-Klon weniger bei 2.500).
- **Evidenz:** Komponenten **M**, Roundtrip-Reihenfolge **M** (n=7 Chats, ein Build), Summe **H**. Nach meiner ersten Bewertung hat der GPT-Bericht dasselbe Prinzip (seinen Arm B) in der Sandbox gemessen: −0,92 s (−24 %) je Speicherung bei 1.001 Nachrichten. Das stützt meine Hochrechnung und liegt sogar darüber (§14.1).
- **Aufwand:** klein.
- **Risiken:** gering. Ändert ein späterer ST die Schlüsselreihenfolge, greift der kanonische Rückfall; es wird nur langsamer, nicht unsicherer.
- **Qualitätsnachweis:**
  - bestehende Persistenztests;
  - neu: Paar mit vertauschter Schlüsselreihenfolge wird angenommen, inhaltlich abweichendes Paar abgelehnt (wie heute);
  - Sandbox-Messung.
- **Wechselwirkungen:** Alles skaliert mit der Dateigröße. Nach A1/K3 sinkt der absolute Nutzen auf ≈ ein Drittel. Deshalb, mit GPT: nach F12-1 auf dem verkleinerten Datenkörper nachmessen und bei kleinem Restgewinn weglassen (§14.4).

#### K3 – Erzählerdiagnose nur für die jüngsten Antworten speichern (neu, Nutzerentscheidung)

- **Problem:** Der .283-Chat ist je Nachricht 20–28 % größer als der .277-Chat (§0, M).
  - Ursache ist `narration.context` aus F5a: die gesendete Erzählerauswahl je Antwort.
  - ST kopiert sie zusätzlich in jede Swipe-Kopie.
- **Codepfad:** `index.js` `onMessageReceived` (`narratorContext: snapshot.context`) → `processReplyAny` → Record `narration.context`.
- **Lösungsprinzip:**
  - Vollständige Diagnose für die letzten N Antworten, z. B. 20, und in der aktiven Antwort.
  - Für ältere Antworten nur Kennzahlen (`narration.ms`, Größe, Budget), nicht die Auswahlliste.
  - In Swipe-Kopien keine Diagnose.
  - Wer eine vollständige Langzeitdiagnose braucht, bekommt einen Export-Schalter.
- **Voraussetzungen:** Nutzerentscheidung. GPT-FF-05 hält die Diagnose vorerst voll. Die Diagnose ist keine Foldeingabe (P: Zustand gleich, §5.5), geht aber in `actionPrefix` ein. Deshalb braucht K3 dieselbe neue Revisionsdefinition wie A1 (§8.3).
- **Nutzen:**
  - zusammen mit A1 Datei −73 %, Speicherung −65 % (1.000) bzw. −70 % (2.500), Zug im Mock −63 % bzw. −66 % (**P**);
  - allein (ohne A1) nicht getrennt gemessen.
- **Evidenz:** **P** im ST, n=2 Züge je Chat.
- **Aufwand:** klein.
- **Risiken:** Ältere Erzählerauswahlen sind nachträglich nicht mehr nachvollziehbar. Das betrifft Fehleranalysen über lange Zeiträume.
- **Qualitätsnachweis:** Zustandsgleichheit (Werkzeug vorhanden); Diagnoseansicht der letzten N Antworten unverändert.
- **Wechselwirkungen:** Ergänzt A1. Unabhängig von A2/A3.

#### K4 – Streaming im persönlichen Profil (Nutzerhandlung)

- **Problem:** `stream:false` in 48/48 User23-Requests. Der erste Text erscheint erst mit der vollständigen Erzählung (Median 23,5 s ab Eingabe).
- **Codepfad:** Profil; Host vorhanden (`narrator_stream.js`, Empfangsbeleg, Abbruchschutz; Smoke vorhanden).
- **Lösungsprinzip:** ENT-256 ist beschlossen. Der Nutzer schaltet Streaming selbst ein.
- **Nutzen:**
  - erster Text ≈ 4–6 s statt ≈ 23 s (**H**: ≈ 47 Reasoning-Token ≈ 3 s, plus Startlatenz);
  - Hauptmaßstab unverändert.
- **Risiken:**
  - Abbruch mitten im Strom ist abgesichert (Status `incomplete`, keine Extraktion).
  - Ob Featherless Reasoning-Token im Strom getrennt liefert, ist nicht geprüft (Messfrage M-3).
- **Wechselwirkungen:** Der Weltabgleich wird sichtbarer, weil der Spieler früher fertig liest.

#### K5 – Formhebung statt Reparaturaufruf (optional, eng)

- **Problem:** Reparaturen sind seit .263 selten (1,8 %), aber teuer (+18 s, M8).
- **Codepfad:** `runtime.js:1206` (`runExtraction`), Parser `extract.js`.
- **Lösungsprinzip:**
  - Nur strukturell eindeutige Formfehler im Parser anheben, etwa `expected."1"` als String → `{standpoint: …}`.
  - Inhaltliche Fehler und abgelehnte Deltas bleiben Firewall-Sache.
  - Keine Wortlautregeln.
- **Nutzen:** Ø −0,5 s, Ausreißer −18 s.
- **Risiken:** Eine angehobene Form kann ein Schutzsignal verdecken. In M8 war der zweite Fehler (`quest.detail` an einem Nichtauftrag) inhaltlich und gehört weiterhin zur Firewall.
- **Qualitätsnachweis:** Replay der 25 historischen Reparaturen; Firewall-Ergebnis gleich.
- **Einordnung:** Nachrangig; nur zusammen mit anderer Extractor-Arbeit (ENT-326).

### 8.3 Zusammenhängende Architekturarbeiten

#### A1 – F12-1 Speicherform (TECH-21, Fachplan F §5.4/5.7)

- **Problem:** Anzeigen älterer Nachrichten (`display_text`, HUD, Panel) und ihre Swipe-Kopien werden je Speicherung mitgeschrieben, obwohl sie aus Ereignissen rekonstruierbar sind.
- **Codepfad:** `rerender`/`setRec` (Anzeigen), ST-Swipe-Kopien (`swipe_info[*].extra`), `action_persistence.js` (Speicherinhalt).
- **Lösungsprinzip:** `persistView` nach Fachplan F:
  - ältere Anzeigen nicht speichern, bei Bedarf neu rendern;
  - Verify gegen die Speicherform;
  - Schalter für Rücknahme.
- **Voraussetzungen:**
  - Gegenprobe F2 (Anzeigen rekonstruierbar) aus Fachplan F;
  - Entscheidung F-P2 (Neurendern);
  - **neue Revisionsdefinition an derselben Buildgrenze.** `actionPrefix` (`action_input.js:28–30`) hasht den ganzen Record einschließlich `hud`, `panel` und `narration`. Das Entfernen älterer Anzeigen ändert ihn deshalb, obwohl der gefaltete Zustand gleich bleibt (Befund des GPT-Berichts, von mir am Code bestätigt, §14). Ein vorbereiteter HUD-Auftrag würde sonst als veraltet gelten. Die Revision muss sich auf die beweisrelevanten Daten beschränken (F12-3/TECH-20). Dasselbe gilt für K3.
- **Nutzen** (gemessen, **P**):
  - Datei −50 %;
  - Speicherung −41 % (1.000) bzw. −44 % (2.500);
  - Zug im Mock −34 % bzw. −40 %;
  - auf der langsamen Route bei 1.000 Nachrichten ≈ −6 s (H).
- **Evidenz:** **P** im echten ST, Zustandsgleichheit an 20 Prüfpunkten.
- **Aufwand:** mittel.
- **Risiken:** Anzeigeunterschiede beim Neurendern; Export enthält weniger Anzeige.
- **Qualitätsnachweis:**
  - Gegenprobe F2 (Anzeige gleich);
  - Fold gleich (Werkzeug `speicherform_foldgleich.mjs`);
  - Reload-, Swipe- und Edit-Tests;
  - Sandbox-Messung.
- **Wechselwirkungen:** Multipliziert alle Speicherkandidaten (K1, K2, A2) mit ≈ 0,6, mit K3 mit ≈ 0,35.

#### A2 – Weniger Speicherungen auf dem Pfad (ENT-321, plus neue Überlappung)

- **Problem:** Vier Speicherungen auf dem Pfad, fünf insgesamt. #1 (nativ nach dem Senden) und #2 (Dirty-Record) liegen **vor** der Erzählung und verzögern den ersten sichtbaren Text. Das ist auch beim menschlichen Spiel spürbar, denn keine Lesepause verdeckt sie.
- **Codepfad:** ST `sendMessageAsUser` (#1), `index.js:531` (#2), `:672` (#3), ST-Generierungsende (#4), `:376` (#5).
- **Lösungsprinzip:**
  - **(a/b) F-P3 wie beschlossen:**
    - Native Snapshots nur mit Beweis „Platte = Payload, Revision unverändert“ quittieren.
    - Den Weltjob an das native Generierungsende koppeln. 5 → 3 Speicherungen.
  - **(c) neu – Dirty-Speicherung parallel zum Narrator-Aufruf:**
    - Der Narrator-Request geht los, während #2 schreibt.
    - Die Antwort wird erst **angezeigt und verarbeitet**, wenn #2 bestätigt ist.
    - Scheitert #2, wird die Antwort verworfen und der Zug gesperrt wie heute.
    - Fachlich geschützt bleibt: Kein Ergebnis wird sichtbar, bevor die Buchung auf der Platte ist.
    - Offen ist, ob beim Streaming die ersten Token bis zur Bestätigung zurückgehalten werden müssen: ja, wenn sie das Würfelergebnis verraten können.
- **Voraussetzungen:**
  - Beweisverfahren nach ENT-321/ENT-338;
  - Speicher-Rennen-Smokes;
  - für (c) eine Freigabeschranke im Empfangsweg (`onMessageReceived` und Stream-Besitzer).
- **Nutzen:**
  - (a/b) senkt die Gesamtarbeit um zwei Speicherungen: weniger CPU, weniger Backups, weniger Konkurrenz mit X auf der schnellen Route. Auf dem Pfad der langsamen Route mit K1 nur wenig.
  - (c) nimmt eine weitere Speicherung vom Pfad: −3,8 s bei 1.000 Nachrichten heute, −1,1 s nach A1/K3.
- **Evidenz:** **H/Y**. Die Reihenfolge der Speicherungen ist gemessen (§5.4), die Variante nicht.
- **Aufwand:** mittel bis hoch (Persistenzkern, Rennen).
- **Risiken:**
  - Persistenzkern;
  - für (c) zusätzlich ein Provideraufruf, dessen Antwort nach einem Speicherfehler verworfen wird.
  - Kein veralteter autoritativer Zustand: Die nächste Eingabe bleibt bis #5 gesperrt.
- **Qualitätsnachweis:**
  - Rennen „Speicherfehler während Narrator“;
  - Reload in jeder Phase;
  - Swipe/Regenerate ohne neuen Wurf;
  - fremder Schreiber in zweitem Tab.
- **Wechselwirkungen:** K1 und A2(c) zusammen lassen nur #1 und #5 auf dem Pfad.
- **Nachtrag (§16.4):** A2(c) ist im Prototyp nicht tragfähig. `write()` verlangt, dass der Chat im Speicher noch dem eingefrorenen Stand entspricht, und ST verändert ihn während des Narrator-Aufrufs. Eine tragfähige Variante ändert den Persistenzvertrag und gehört zu F-P3/A3.

#### A3 – Getrennte Append-Ablage über ST-Server-Plugin (ENT-258/271, TECH-20)

- **Problem:** Selbst mit A1/K2/K3 wächst jede Speicherung linear mit der Kampagne.
- **Lösungsprinzip** (Fachplan F §5.6): Ereignisse und Records liegen in einer Begleitablage. Je Zug wird nur das Neue angehängt. Revision und Inhaltsbeweis prüft der Server (Compare-and-swap auf Revision, Rücklesen nur des Angehängten).
  - ST selbst bietet weder Append noch Diff-Speicherung. Das gilt auch für 1.19.1, das neueste Release (§11).
  - Möglich wäre es nur als **ST-Server-Plugin** (`enableServerPlugins`), also als Host-Eingriff.
- **Voraussetzungen:** ENT-262 (Ablage einzige Quelle der Ereignisse), Swipe/Branch/Export/Backup gemeinsam behandeln.
- **Nutzen:** Speicherung längenunabhängig, geschätzt 0,1–0,3 s (**Y**).
- **Aufwand/Risiko:** hoch (zwei Dateien, Integrität, Wiederherstellung).
- **Bewertung:**
  - Die Auslösekriterien aus Fachplan F §5.6 (Host > 20 s je Zug oder Datei > 100 MB bei 5.000) sind **heute** klar erfüllt: 105,4 MB und 112,5 s Hostzeit je Zug im Mock (M), ≈ 86 s auf dem Pfad der langsamen Route (H).
  - Fachplan F sieht die Prüfung aber erst **nach** F12 vor. Für 5.000 nach K1+K2+A1+K3+A2(c) ergibt sich ≈ 10 s auf dem Pfad (§8.5, H). Die Datei ist mit 27,9 MB gemessen (P). Beides läge unter den Schwellen. Die Schwelle „Wartezeit > 2× Modellzeit auf der schnellen Route“ wäre mit ≈ 10 s gegen ≈ 7 s Modellzeit aber nur knapp unterschritten.
  - **Nachtrag (§16.4):** Gemessen ohne A2(c) liegt der Host auf dem Pfad bei 17,9 s (langsam) und 21,0 s (schnell). Auf der schnellen Route bleiben damit zwei der drei Kriterien erfüllt.
  - Deshalb **keine Festlegung jetzt**. Nach A1/K2 eine 5.000er-ST-Messung mit `st_hostzeit.mjs` machen (kostenlos).

### 8.4 Modell- und Routenoptionen

| | M2 – nur Extractor schnell | M3 – ganze Kette schnell | M5 – Extractor ohne Thinking |
|---|---|---|---|
| **Problem** | X = 41,5 % der Zugzeit, Featherless 14–18 tok/s, Thinking erzwungen | Modellzeit ≈ 56 s je Zug, Ausreißer durch Anbieterschwankung (6,6–18,3 tok/s) | Reasoning 39 % der X-Ausgabe (≈ 9 s, H) |
| **Codepfad** | `v4Llm` (Rollen-Routing; der OpenRouter-Helper auf dem Experimentbranch existiert) | Profil/Route | Rollenmodell für X |
| **Prinzip** | gleiches Modell (GLM-5.3-Flash), X über OpenRouter mit `provider.sort: throughput` bzw. `preferred_min_throughput`, `require_parameters` | wie .282 | z. B. Modell mit abschaltbarem Thinking oder `enable_thinking:false`, wo das Template es erlaubt |
| **Voraussetzung** | Anbieterwahl (Datenschutz), Schlüssel, Budget | wie M2 | A/B mit Weltwirkungsvergleich (§9) |
| **Nutzen** | X ≈ 20 s → ≈ 4 s (.282-Median 3,7 s): Hauptmaßstab ≈ 60 s → ≈ 39 s (H) | .282: Zug Median 11–18 s, p90 18–29 s, Max 65,7 s (O, n≈600) | ≈ −9 s je Zug (H) |
| **Kosten** | ≈ 0,0007–0,0008 USD je X-Aufruf (Wafer-Preise, 15k Ein-/≈ 600 Ausgabetokens; H) | ≈ 0,002 USD je Eingabe (O, .282 inkl. Runner) | unbekannt |
| **Risiken** | andere Quantisierung (nvfp4), Anbieterwechsel bei Sticky Routing, zwei Routen im Fehlerfall | wie M2, plus Erzählqualität je Anbieter | Erfassungsqualität unbekannt |
| **Evidenz** | O (.282), H | O | Y; Literatur indirekt (§6.3) |

Die Featherless-Flatrate bleibt dabei für den Narrator nutzbar. Ein Wechselzwang besteht nicht.

### 8.5 Zusammenwirken – nicht addieren

**Hostzeit auf dem Pfad, langsame Route**, schrittweise (**H** aus M/P; Faktoren je Speicherung gemessen, Kombination gerechnet):

| Stufe | 300 | 1.000 | 2.500 | 5.000 |
|---|---:|---:|---:|---:|
| heute (4 Speicherungen auf dem Pfad) | ≈ 5 s (M) | 16–17 s (M) | ≈ 42 s (M) | ≈ 86 s (H aus M) |
| + K1 (3 auf dem Pfad) | ≈ 3,6 s | ≈ 12,5 s | ≈ 31 s | ≈ 62 s |
| + K2 (−16 % je Speicherung) | ≈ 3 s | ≈ 10 s | ≈ 25 s | ≈ 50 s |
| + A1 + K3 (Speicherung −65 bis −70 %) | ≈ 1 s | ≈ 3,3 s | ≈ 7,5 s | ≈ 15 s |
| + A2(c) (2 auf dem Pfad) | ≈ 0,7 s | ≈ 2,2 s | ≈ 5 s | ≈ 10 s |

**Nachtrag (§16.3), als Prototyp gemessen:**
- „+ K1 + K2“: 10,4 s, 31,1 s und 63,8 s für 1.000, 2.500 und 5.000 Nachrichten.
- „+ A1 + K3“: 3,6 s, 8,7 s und 17,9 s.
- Die Zeile „+ A2(c)“ entfällt (§16.4).

**Was der Spieler davon merkt:**
- **#1 und #2 liegen vor der Erzählung.** Sie verzögern den ersten Text bei 1.000 Nachrichten heute um ≈ 8 s. Keine Lesepause verdeckt das. Im menschlichen Spiel ist deshalb dieser Teil am spürbarsten.
- **#3 und #5 liegen nach der Erzählung.** Bei einem lesenden Spieler sind sie oft verdeckt (11/17 Übergänge in User23).
- **KI-Runner** warten auf alles.

**Modellzeit (User23-Mittel ≈ 56 s) bleibt der größere Block, solange der Chat klein ist.**
- Ziel des Nutzers ist ein Durchschnitt unter 60 s ohne 3-Minuten-Ausreißer.
- Auf Featherless liegt der Durchschnitt schon heute bei ≈ 60 s (18 vollständige User23-Züge). Ohne Speichermaßnahmen steigt er hochgerechnet auf ≈ 64 s bei 300 und ≈ 75 s bei 1.000 Nachrichten.
- Mit den Speichermaßnahmen bleibt die Hostzeit unter 4 s bis 1.000 Nachrichten.
- Ob der Durchschnitt deutlich unter 60 s fällt, entscheidet dann die Route des Extractors (M2) oder dessen Reasoning (M-1/M5).
- Ausreißer jenseits von 2 Minuten erzeugen heute fast nur der Anbieter (Durchsatzschwankung) und das Brett (≈ 55–60 s). Dagegen hilft nur eine schnellere Route.

## 9. Offene Messfragen und Messplan

Nichts davon habe ich ausgeführt: keine Providerrequests, kein persönliches Profil. Kosten sind Schätzungen aus den .282-Preisen (Wafer, $0,042/$0,184 je Mio. Tokens) und gelten nicht als Budgetfreigabe.

| Kennung | Frage | Verfahren | Kosten | Arme / Stichprobe | Abbruch / Entscheidungsregel | Wer |
|---|---|---|---|---|---|---|
| **M-1** | Kommt `reasoning_effort: "low"` bei Featherless an? | Ein nicht generierender Aufruf des Featherless-Endpunkts `/models/<modell>/debug/chat-format` mit dem User23-X-Request. Steht im gerenderten Prompt `Reasoning Effort: low` oder `max`? Danach dieselbe Prüfung mit `chat_template_kwargs: {reasoning_effort: "low"}` | 0 (keine Generierung) | 2 Renderings | Zeigt beides `max`: Featherless verwirft das Feld. Dann folgt Entscheidung E-4 (§12) und ein Mini-A/B nach M-2 | **Nutzer** (eigener Schlüssel; einzelner manueller Aufruf) |
| **M-2** | Erfasst ein schneller oder thinking-freier Extractor die Welt gleichwertig? (Stufe 1 nach dem Abgleich: gepaarter GPT-Aufbau, 6 Situationen, Hartgrenze 0,20 USD, §14.2; die folgende Beschreibung ist Stufe 2) | Replay aufgezeichneter X-Requests (User23 20, .282 40 nach Zugart geschichtet) auf OpenRouter; Auswertung über denselben Parser, dieselbe Firewall und denselben Fold | ≈ 0,0008 USD je Aufruf; 60 Aufrufe × 2–3 Arme ≈ 0,10–0,15 USD; **Deckel 0,50 USD** | A: vorhandene Originale (keine neuen Featherless-Aufrufe; dessen Chat-Plan verbietet Benchmarks); B: GLM-5.3-Flash schnell, `low`; C: wie B mit `high` (nur wenn B auffällt); D: Modell ohne Thinking (Auswahl nach Vorprüfung) | Nach 20 Aufrufen je Arm: Weltwirkung (angewandte Ereignisse nach Fold) < 85 % gleich A, oder eine firewallfeste Autoritätsverletzung → Arm stoppen. Unterschiede von Hand werten: besser, gleich, schlechter | **Nutzer** (Budget, ENT-326) |
| **M-3** | Zeit bis zum ersten Token mit Streaming auf Featherless | Streaming einschalten (K4), 5–10 normale Züge spielen, ST-Log-Zeitstempel auswerten | 0 (Flatrate, menschliches Spiel) | 5–10 Züge | keine | **Nutzer** |
| **M-4** | Hostzeit auf dem Spielerrechner | Beim nächsten persönlichen Lauf die Konsolenzeilen `[Avereth] world completion` sichern; sie enthalten `save_readback_ms` der Speicherung `applied`. Optional `st_hostzeit.mjs` in einer Sandbox auf dem eigenen Rechner | 0 | alle Züge eines Laufs | Weicht der Wert um mehr als Faktor 2 von der Sandbox ab, alle Hochrechnungen neu skalieren | Nutzer |
| **M-5** | 5.000 Nachrichten im echten ST | `st_hostzeit.mjs` auf dem 5.000er-Zustand (Sandbox) | 0 | 1 Zug, 2 Speicherungen | – | **erledigt** (§5.2, §5.5) |
| **M-6** | Abnahme von F12/K1/K2 | Reihen 2 und 3 mit `st_hostzeit.mjs` auf dem neuen Build wiederholen (m1000, m2500, 5.000) | 0 | je 2 Züge | Ziel: Host auf dem Pfad @1.000 ≤ 4 s (langsame Route) | Umsetzung |
| **M-7** | Hält die Schlüsselreihenfolge über ST auch nach Edit, Swipe, Branch und Import? | `plain_roundtrip_equal` nach jeder dieser Aktionen in der Sandbox | 0 | je Aktion 3× | Bei Abweichung wird K2 nur langsamer, nicht falsch | Umsetzung K2 |

**Bewusst nicht vorgeschlagen:** ein automatisierter Lauf auf dem persönlichen Featherless-Abo. Der Chat-Plan schließt „background automation, or benchmarking“ aus (§11).

## 10. Verworfen oder ohne ausreichenden Nutzen

| Ansatz | Prüfung | Ergebnis |
|---|---|---|
| **Inkrementeller Fold jetzt (F6, TECH-25)** | Fold im Browser 31 ms @1.000, 88–103 ms @2.500; im Zugprofil @2.500 `runtime.js` gesamt 0,33 s | **ohne Nutzen** auf dem Pfad; zurückgestellt bleibt richtig |
| **Projektions-/Kontextcaches** (lokal) | Projektion 0,2 s, `historyKey` 0,33 s je Zug @2.500 (Profil) | **ohne Nutzen** jetzt; `historyKey` gehört zum Revisionsdienst F12-3 |
| **Antwort-/Ergebniscache für Modellaufrufe** | Identische Eingaben kommen nur beim Swipe mit gleichem Text vor; dafür gibt es die Deduplizierung (.203) | **verworfen**: semantisch ungeeignet, jede Eingabe hat neue Würfel und neuen Zustand |
| **Präfixoptimierung für Provider-Cache auf Featherless** | 0/48 gecachte Tokens; Cache nur als PAYG dokumentiert | **ohne Nutzen** auf dieser Route; auf OpenRouter/Z.ai relevant (ENT-257), dort aber gegen die Ausgabezeit klein |
| **Eingabetokens senken** (P/X/N) | X-Dauer hängt an der Ausgabe (R² 0,81), nicht an der Eingabe; Flatrate | **ohne Nutzen** für Zeit und Geld auf Featherless |
| **Parallele Modellaufrufe** (X ‖ nächster P, Brett vorab, Teil-Extraktionen) | GLM-5.3-Flash belegt alle 4 Einheiten des Chat-Plans; Parallelaufruf → 429 | **unmöglich** auf Featherless; auf PAYG/OpenRouter möglich, aber Fachfragen (Brett: QUEST-06) |
| **Nullfelder weglassen allein** (F3-3) | 4,8 % des Inhalts, ≈ 0,7 s | **kein Vorrang**; nur gebündelt (ENT-326) |
| **Evidenz-Satz-IDs statt Zitaten** | ≈ −2 s (H); Firewall prüft Zitate gegen den Text | **zurückgestellt**: Fachrisiko größer als Nutzen |
| **`json_schema` auf Featherless** | nicht dokumentiert; nur `json_object` als Workaround | **nicht verfügbar**; Reparaturquote ohnehin 1,8 % |
| **Extraktion wieder in die Erzählung** (V3-Form) | spart einen Aufruf, mischt Prosa und Buchung | **verworfen** (V4-Grundsatz, Rollen bleiben getrennt) |
| **Sendeknopf früher freigeben** / Folgeeingabe während X | nur verschobene Wartezeit; nächste Handlung auf veraltetem Zustand | **verworfen** (Auftrag, ENT-256) |
| **Native ST-Speicherungen quittieren ohne Beweis** | würde #1/#4 sparen | **verworfen**; nur mit Beweis nach ENT-321/338 (A2) |
| **gzip-Upload** (Fachplan F R6) | Schreiben ist auf localhost 0,4 s @1.000; die Kosten liegen in Server-JSON und Browser-CPU | **ohne Nutzen** lokal; gzip kostet CPU |
| **Prior-GET durch Kopfzeilen-Abfrage ersetzen**, nur mit ST-Bordmitteln | `/api/characters/chats` mit `metadata:true` liest serverseitig **alle** Chats des Charakters zeilenweise; kein Endpunkt nur für den Kopf | **ohne Nutzen** ohne Server-Plugin; mit Plugin Teil von A3/Gruppe E |
| **Signaturen in einen Web Worker verlagern** | Übergabe an den Worker kostet einen weiteren Klon; die Eingabe ist während des Speicherns ohnehin gesperrt | **ohne ausreichenden Nutzen** gegenüber K2/A1 |
| **ST-Versionswechsel** | 1.19.1 ist das neueste Release; kein Append, kein Diff, kein Lazy Load des Chats (`chat_truncation` begrenzt nur das Rendern) | **kein Hebel** |
| **Modul-Router für Prompts** | NO-GO seit .203 | bleibt verworfen |
| **Veraltete Codewege entfernen** | V3-Pfad (`processReply`, `requestReport`) nur für V3-Kampagnen erreichbar, Regressionsschutz; im V4-Zug nicht im Profil | **keine Bereinigung**: kein messbarer Nutzen, Schutzfunktion bleibt |

## 11. Provider, Cache und Quellen

### 11.1 Grenzen getrennt (Featherless, persönliches Abo)

| Grenze | Wert | Quelle | Bedeutung für Avereth |
|---|---|---|---|
| Modellgrenze GLM-5.3-Flash | 256K Kontext (PAYG); Chat-Plan: alle modernen Architekturen mit 32K | Featherless Modellseite, Plans | User23-Eingaben 11,7–16K plus Ausgabegrenze ≤ 4.096 passen in 32K |
| Tarifgrenze Chat-Plan | 4 Concurrency-Einheiten; GLM-5.3-Flash kostet 4 | Featherless Pricing/Plans | strikt seriell, Parallelaufruf → 429 |
| Tarifregel | „interactive, human-driven use by the purchaser. Not for … background automation, or benchmarking“ | Featherless Pricing (Fußnote) | keine Runner- oder A/B-Läufe auf diesem Abo |
| Ausgabereserve | `max_tokens` ≤ 32.768; Avereth setzt 2.000 (Planner), 3.000 (Brett), 4.000 (Extractor), 4.096 (Narrator), alle mit `reasoning_effort: "low"` (48/48) | Featherless Docs; User23-Log | kein Engpass; tatsächliche Ausgaben ≤ 1.065 |
| Flexible Engine-Budgets | Erzählerblock 2.400 (F5a), Kappen P/X (F5b) | Code | halten (.282: Promptgröße stabil über 210 Eingaben) |
| Widerspruch | `/v1/plan`-Beispiel zeigt `max_context_length: 49152` für den Chat-Plan | Featherless API-Referenz | für unser Konto **nicht bewiesen**; ohne Belang, solange Eingaben < 32K |

### 11.2 Drei Arten Cache (§4E des Auftrags)

| Art | Stand | Bewertung |
|---|---|---|
| **Lokale Berechnungs-/Projektionscaches** | `projection.current` (Statuszeile) vorhanden; Fold und `historyKey` ohne Cache | im Profil unter 1 s je Zug auch bei 2.500 → kein Hebel jetzt (§10) |
| **Provider-Prompt-Cache / KV-Präfix** | Featherless: automatisch ab ≈ 1.000 Tokens exaktem Präfix, aber nur als PAYG dokumentiert; 0/48 Treffer in User23. OpenRouter/Z.ai: automatisch, Lesen ≈ 0,2× Eingabepreis, Sticky Routing 60 min. vLLM-APC/SGLang: verkürzt nur das Prefill, **nicht die Ausgabe** | Bei Avereth dominiert die Ausgabe (R² 0,81), deshalb höchstens Kostenhebel auf PAYG-Routen. Achtung: Das GLM-Template schreibt „Reasoning Effort: X“ in den ersten Systemblock. Unterschiedliche Effort-Stufen je Rolle teilen keinen Präfix |
| **Antwort-/Ergebniscache** | Dedup gleicher Texte beim Swipe (.203) | darüber hinaus semantisch ungeeignet (§10) |

### 11.3 Übernommene externe Aussagen

Alle abgerufen am **02.12.2026**. Featherless-Seiten habe ich wegen eines Header-Überlaufs des Abrufwerkzeugs per `curl` als Text gelesen.

| # | Quelle | Aussage | Version/Route | Voraussetzung | Übertragbarkeit | Eigener Nachweis / Unsicherheit |
|---|---|---|---|---|---|---|
| Q1 | [featherless.ai/pricing](https://featherless.ai/pricing), [docs/plans](https://featherless.ai/docs/plans) | Chat-Plan 4 Einheiten, 32K, keine Automatisierung/Benchmarks; >35B-Modelle = 4 Einheiten | Chat-Plan | – | direkt (persönliches Abo) | Kontowerte nicht abgefragt (`/v1/plan` braucht den Schlüssel) |
| Q2 | [featherless.ai/models/zai-org/GLM-5.3-Flash](https://featherless.ai/models/zai-org/GLM-5.3-Flash) | 4 Einheiten, FP8, PAYG-Preise | Featherless | – | direkt | – |
| Q3 | Featherless Docs: chat-template-kwargs, completions, request-pricing-and-credits, api-reference-plan ([Übersicht](https://featherless.ai/docs/overview)) | Streaming ja; `reasoning_effort`/`response_format` nicht im Request-Schema; `chat_template_kwargs` wirkt nur, wenn das Template den Schlüssel liest; Cache nur PAYG; `/debug/chat-format` | Featherless | – | M-1 | ob `reasoning_effort` ankommt: **offen** |
| Q4 | [huggingface.co/zai-org/GLM-5.3-Flash](https://huggingface.co/zai-org/GLM-5.3-Flash), `chat_template.jinja` | Template liest `reasoning_effort` nur als `low`/`high`, sonst `max`; Generierung beginnt immer mit `<think>` | Modell | – | erklärt M-1 | Schluss „Featherless verwirft das Top-Level-Feld“ ist **Inferenz** |
| Q5 | [docs.z.ai Thinking](https://docs.z.ai/guides/capabilities/thinking-mode), [GLM-5.3-Flash](https://docs.z.ai/guides/llm/glm-5.3-flash), [Struct Output](https://docs.z.ai/guides/capabilities/struct-output), [Cache](https://docs.z.ai/guides/capabilities/cache) | Thinking bei GLM-5.3(-Flash) erzwungen; Effort `low/high/max`; nur `json_object`; impliziter Cache | Z.ai-API | – | für M5/M-2 | widersprüchliche Default-Angaben zu `clear_thinking` |
| Q6 | [OpenRouter GLM-5.3-Flash](https://openrouter.ai/z-ai/glm-5.3-flash) (Provider-/Performance-Daten) | 35+ Endpunkte, Preise $0,036–0,225 Ein / $0,08–0,75 Aus; Durchsatz p50 Particle 182, Parasail 175, Together 173, Fireworks 152, Wafer 115–128, Z.ai 50 tok/s | OpenRouter | – | M2/M3 | Momentaufnahme (30 min), aus eingebetteten Seitendaten gelesen |
| Q7 | [OpenRouter Provider Selection](https://openrouter.ai/docs/guides/routing/provider-selection), [Reasoning Tokens](https://openrouter.ai/docs/guides/best-practices/reasoning-tokens), [Structured Outputs](https://openrouter.ai/docs/guides/features/structured-outputs), [Prompt Caching](https://openrouter.ai/docs/guides/best-practices/prompt-caching) | `sort: throughput`, `preferred_min_throughput`, `require_parameters`; Reasoning zählt als Ausgabe, `exclude` spart keine Zeit; GLM-5.3-Flash: Reasoning Pflicht, Default `max` | OpenRouter | Schlüssel, Budget | M2/M3 | .282 lief mit `low` auf Wafer: X Median 3,7 s (O) |
| Q8 | [SillyTavern Releases](https://github.com/SillyTavern/SillyTavern/releases) (1.19.1, 1.19.0), Quellcode `src/endpoints/chats.js`, `public/script.js` | 1.19.1 neuestes Release; Speichern = volle atomare Neuschreibung + Backup alle 10 s; kein Append; `/api/chats/get` liefert immer die ganze Datei; Integritätskennung je Chat, **nicht** je Speicherung | ST 1.19.1 | – | A3 nur als Server-Plugin | im Sandbox-Quelltext selbst geprüft (`checkChatIntegrity`, `saveChatConditional`) |
| Q9 | [docs.sillytavern.app Extensions](https://docs.sillytavern.app/for-contributors/writing-extensions/) | Generate-Interceptor, Ereignisse | ST 1.19 | – | Grundlage K1/A2 | – |
| Q10 | vLLM [Automatic Prefix Caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching.html); SGLang [arXiv 2312.07104](https://arxiv.org/abs/2312.07104) | Präfix-Cache verkürzt nur das Prefill | allgemein | – | erklärt, warum Cache hier kaum Zeit spart | Featherless-Backend nicht benannt |
| Q11 | XGrammar [arXiv 2411.15100](https://arxiv.org/abs/2411.15100); JSONSchemaBench [arXiv 2501.10868](https://arxiv.org/abs/2501.10868); „Let Me Speak Freely?“ [arXiv 2408.02442](https://arxiv.org/abs/2408.02442) | Grammatik-Dekodierung fast ohne Mehrkosten; strikte Formate können Reasoning verschlechtern | allgemein | Anbieter mit Schema-Support | gering (Reparaturen 1,8 %) | – |
| Q12 | Sprague et al. [arXiv 2409.12183](https://arxiv.org/abs/2409.12183) (ICLR 2025); Gema et al. [arXiv 2507.14417](https://arxiv.org/abs/2507.14417) (TMLR 2025); Li et al. [arXiv 2505.22068](https://arxiv.org/abs/2505.22068); Google [Thinking](https://ai.google.dev/gemini-api/docs/thinking) | CoT hilft vor allem bei Mathe/Logik; längeres Reasoning kann schaden; Reasoning-LLMs bei Extraktion nicht überlegen; Anbieter raten zu wenig Thinking bei Abruf/Klassifikation | allgemein | – | stützt M5 als **Hypothese** | kein direkter Vergleich „Thinking an/aus“ für JSON-Extraktion gefunden; nur A/B (M-2) entscheidet |

## 12. Priorisierte Empfehlung und offene Nutzerentscheidungen

### 12.1 Reihenfolge

1. **Sofort, ohne Produktänderung (Nutzerhandlungen, kostenlos):**
   - Streaming im Profil einschalten (K4, ENT-256 beschlossen). Erster Text nach ≈ 4–6 s statt ≈ 23 s.
   - Beim nächsten persönlichen Lauf die Konsolenzeilen `[Avereth] world completion` sichern (M-4).
2. **Nächstes technisches Paket „F12 jetzt“ (TECH-21, ENT-321/338):**
   - A1 F12-1 Speicherform;
   - K2 Gruppe A + Textvergleich, nach F12-1 auf dem verkleinerten Datenkörper nachmessen (§14.4);
   - K1 Extractor parallel zur Pending-Speicherung;
   - K3, wenn E-1 zustimmt.
   - Erwartet (H): Hostzeit auf dem Pfad bei 1.000 Nachrichten von 16–17 s auf ≈ 3,3 s, bei 2.500 von ≈ 42 s auf ≈ 7,5 s.
   - Abnahme mit `st_hostzeit.mjs` in der Sandbox (M-6, kostenlos), dazu Zustandsgleichheit und Persistenz-Rennen.
   - Begründung des Vorrangs: Das ist der einzige Hebel, der mit der Kampagnenlänge wächst. Er betrifft auch den ersten sichtbaren Text (#1/#2) und kostet kein Geld.
3. **Zweites Paket:** F-P3 (A2 a/b) und die Überlappung der Dirty-Speicherung (A2 c), als Prüfziel mit Rennen-Smokes. Danach liegen nur noch #1 und #5 auf dem Pfad. **Nachtrag:** A2(c) in dieser Form nicht verfolgen (§16.4). Priorisierung jetzt in §16.6.
4. **Danach Entscheidung A3** (getrennte Ablage, ENT-258/271) anhand einer 5.000er-Messung auf dem neuen Stand (M-5/M-6) gegen die Auslösekriterien aus Fachplan F §5.6. Jetzt keine Festlegung.
5. **Modellseite (Nutzerentscheidung E-3):** Soll der Durchschnitt deutlich unter 60 s liegen, ist die Route des Extractors der wirksamste Einzelhebel (M2: ≈ −20 s, ≈ 0,0008 USD je Zug).
   - Vorher keine weitere Prompt-Kürzung, weil Nullfelder und Zitate zusammen nur ≈ 3 s ausmachen.
   - M-1 (`reasoning_effort`) ist kostenlos, verspricht aber wenig: User23 erzeugte auf Featherless im Mittel ≈ 129 Reasoning-Tokens je Extraktion, .282 mit `low` auf Wafer ≈ 400 (O). Featherless läuft also nicht erkennbar mit mehr Reasoning.
6. **Brett (Fachfrage):** Die Brettzeit ist Inhaltslänge (3 Listings ≈ 1.050 Tokens ≈ 55 s auf Featherless). QUEST-06 (Brett bei Ankunft) bringt auf Featherless keine Zeit, weil kein Parallelaufruf möglich ist. Auf einer schnellen Route dauert das Brett ≈ 6 s (.282-Median 6,3 s, O).

### 12.2 Offene Nutzerentscheidungen

| Kennung | Frage | Optionen | Empfehlung |
|---|---|---|---|
| **E-1** | Diagnosetiefe der Erzählerauswahl (`narration.context`, F5a) | A: voll in jeder Antwort und jeder Swipe-Kopie (heute, GPT-FF-05) · B: voll für die letzten 20 Antworten, ältere nur Kennzahlen, Swipe-Kopien ohne · C: B plus Export-Schalter für volle Diagnose | **C** – halbiert zusammen mit F12-1 die Speicherzeit noch einmal; Kennzahlen bleiben |
| **E-2** | Dirty-Speicherung parallel zum Narrator-Aufruf (A2 c) | A: als Prüfziel in F12-2 aufnehmen; Antwort und Streaming-Token erst nach bestätigter Speicherung zeigen · B: nicht verfolgen | **B** (Nachtrag §16.4). Vorher A; im Prototyp erwies sich A2(c) als nicht tragfähig |
| **E-3** | Extractor-Route | A: alles auf Featherless · B: nur X über eine schnelle OpenRouter-Route (M2) · C: ganze Kette schnell (M3) · D: zuerst M-2 in Stufen (Stufe 1 nach GPT-Aufbau mit Hartgrenze 0,20 USD; Stufe 2 nur bei Vorteil, Deckel 0,50 USD), dann B oder A | **D**, wenn der Durchschnitt deutlich unter 60 s liegen soll; sonst A |
| **E-4** | Extractor ohne Thinking (M5) | nur nach M-2 Arm D | offen; Literatur stützt es nur indirekt |
| **E-5** | QUEST-06 Brett bei Ankunft | Fachentscheidung; auf Featherless ohne Zeitgewinn | getrennt von Performance entscheiden |
| **E-6** | Länge der Brett-Listings | heute ≈ 640–840 Zeichen je Listing | nur wenn ein kürzeres Listing fachlich gleichwertig ist; nicht als Performanceziel |

## 13. Register- und Konsolidierungsvorschlag

Nur Vorschlag. Ich ändere weder Register noch Fachplan; Übernahme gemeinsam nach dem Ergebnisvergleich. Geordnet nach bestehenden Kennungen:

| Kennung | Vorschlag |
|---|---|
| **TECH-21** (F2 verifizierte Persistenz, rekonstruierbare Anzeigen) | Priorität erhöhen. Belege anhängen: ST-Hostmessung (Speicherung 3,8 s @1.000, 9,5–10,5 s @2.500; Zug im Mock 20 s / 50 s), Prototyp F12-1 (−41/−44 % je Speicherung), Zustandsgleichheit. Neue Teilmaßnahmen: K1 (X parallel zu #3), K2 (Textvergleich vor kanonischem Vergleich, gleiche Annahmemenge). Zusatzbedingung: neue Revisionsdefinition, weil `actionPrefix` den ganzen Record hasht (GPT-Befund, am Code bestätigt, §14.2) |
| **TECH-20** (F1 Revisionsdienst) | Hinweis: `historyKey` und Fold kosten < 1 s je Zug @2.500; Revisionsdienst nicht vorziehen, außer als Teil von F12-3 |
| **TECH-25** (F6 inkrementeller Fold) | bleibt zurückgestellt; Messwert 88–103 ms @2.500 im Browser |
| **TECH-22** (F3 Extractor-Ausgabekürzung) | Gewichtung korrigieren: Reasoning 39 %, Zitate 14 %, Nullfelder 5 % (User23). Reparaturquote ≥ .263 1,8 %. Hauptoption ist die Route (M2), nicht die Formatkürzung |
| **TECH-24** (F5 Kontextbudget) | Nebenwirkung von F5a festhalten: Chat +20–28 % je Nachricht durch `narration.context` in Antwort und Swipe-Kopie; Entscheidung E-1 |
| **ENT-256** (Streaming) | unverändert; Status „beschlossen, im Profil nicht aktiv“ (48/48 `stream:false`) |
| **ENT-257** (cachefähige Route) | Ergänzung: Featherless-Cache nur PAYG dokumentiert, 0/48 Treffer; .282 auf Wafer 80 % gecachte Extractor-Eingabe – Cache wirkt dort auf Kosten, kaum auf Zeit. Präfixpermutation im Narrator (GPT: 3,7 → 68,9 %) nur auf cachefähiger Route prüfen |
| **ENT-258 / ENT-271** (5.000 Nachrichten, getrennte Ablage) | Messbefund ergänzen: Mit heutiger Speicherform sind die Auslösekriterien weit überschritten (5.000: 105,4 MB, Speicherung 21 s, Mock-Zug 112,5 s, M). Nach F12/K1/K2/K3/A2 ≈ 10 s auf dem Pfad (H) und 27,9 MB (P, gemessen) → Entscheidung nach Messung M-6 auf dem F12-Stand |
| **ENT-321** (F-P3) | Präzisierung: Mit Modellzeit schreiben alle fünf Speicherungen verschiedenen Inhalt; #4 überlappt X auf langsamer Route, verzögert die Anwendung auf schneller Route (≈ 0,8 s @1.000). Neue Ergänzung A2(c) zur Entscheidung (E-2), nach §16.4 in dieser Form nicht tragfähig |
| **ENT-326** (Extractor-A/B zurückgestellt) | Messplan M-2 als möglichen kleinen A/B vormerken, Stufe 1 nach GPT-Aufbau (Hartgrenze 0,20 USD), nur nach E-3 |
| **ENT-338** (Persistenzbeweis) | K2 ist konform: Textgleichheit ⇒ Wertgleichheit, kanonischer Rückfall, kein Digest |
| **QUEST-06** (Brett bei Ankunft) | Hinweis: auf Featherless wegen 4/4 Einheiten nicht parallelisierbar; Brettzeit ist Inhaltslänge |
| **neu (Vorschlag) TECH-xx** | „ST-Hostmesswerkzeug `st_hostzeit.mjs`“ als Abnahmewerkzeug für Persistenzänderungen (Sandbox, Mock, optional Modellzeit) |

## 14. Abgleich mit dem parallelen GPT-Bericht

Gelesen nach Commit `a69e6a79`. Damit war meine erste vollständige Bewertung (§0–§13, §15) gesichert. Grundlage ist der [GPT-Bericht](AVERETH_283_PERFORMANCE_VERTIEFUNG_GPT.md) auf `main` `11a6816c`. Seine Belege habe ich nur dort nachgeprüft, wo sie meinen Bericht ändern.

### 14.1 Übereinstimmung

| Thema | GPT | Claude | Bewertung |
|---|---|---|---|
| Erster technischer Hebel für lange Kampagnen | F12-1 Speicherform, Rang 1 | A1 im Paket „F12 jetzt“ | **übereinstimmend**; unabhängig in zwei ST-Sandboxes gemessen |
| Speicherungen je Zug im ST 1.19.1 | 5 `save` + 10 `get` | 5 + 10 in allen 22 gezählten Zügen | **übereinstimmend** |
| Hostzeit bei 1.001 Nachrichten | sendebereit 23,0 s (X 300 ms) bzw. 20,3–21,7 s | 19,5–20,6 s (Mock 0 ms), 19,9 s ohne Last | **übereinstimmend** im Rahmen der unterschiedlichen Handlungen |
| Wirkung von F12-1 | −29 bis −44 % (501), −32 bis −40 % (1.001) der Zugzeit, 2 Paare je Länge | −34 % (1.000), −40 % (2.500) der Mock-Zugzeit | **übereinstimmend** |
| Textvergleich mit kanonischem Rückfall | Arm B, gemessen mit 12 bestehenden Persistenzfällen und 6 Gegenproben, −24 % je Speicherung bei 1.001 | K2 Punkt 3, hochgerechnet | **übereinstimmend**; GPTs Messung ist stärker als meine Hochrechnung |
| Extractor | größter Modellblock; Reasoning nicht abschaltbar; Formatkürzung zurückgestellt | ebenso | **übereinstimmend** |
| Route | eigener kleiner, bezahlter Versuch nur nach Freigabe | M2/E-3 und M-2 | **übereinstimmend** in der Richtung |
| Streaming, Cache, Ergebniscache, F6, V3-Pfade | Nutzerhandlung; 0 Treffer; ungeeignet; zurückgestellt; nicht entfernen | ebenso | **übereinstimmend** |
| 5 → 3 Speicherungen | Prüfziel nach F12-1 | A2 als zweites Paket | **übereinstimmend** |
| Server-Endpunkt mit atomarer Revision | Alternative, nur außerhalb der Erweiterung möglich | A3 als ST-Server-Plugin | **übereinstimmend** |

### 14.2 Was GPT gefunden hat und ich übernehme

1. **User23-Mittelwert (Korrektur meines Berichts):** M44 ist `pending` ohne Extraktionszeit. Am Chat nachgeprüft: `status: pending`, `ms: None`.
   - Meine 57,7 s über 19 Züge sind nur eine Untergrenze. Belastbar sind 60,2 s im Mittel der 18 vollständigen Züge.
   - §0, §3.1 und §8.5 sind korrigiert. Das Ziel „unter einer Minute“ wird damit schon bei kurzer Kampagne knapp verfehlt, nicht knapp erreicht.
2. **`actionPrefix` ändert sich durch F12-1 (Zusatzbedingung für A1 und K3):** Am Code bestätigt; `action_input.js:28–30` hasht den ganzen Record.
   - Meine Zustandsgleichheitsprüfung (Fold) hätte das nicht gezeigt.
   - F12-1 und K3 brauchen deshalb die neue Revisionsdefinition an derselben Buildgrenze. In §8.3 und §8.2 ergänzt.
3. **Extractor-Replay der 19 User23-Jobs:**
   - Nullfelder weglassen und minifizieren ergibt 19/19 gleiche Weltwirkung.
   - Ein „leerer Extractor bei leerem `expected`“ verändert den Zustand aber in 5 von 8 Fällen.
   - Das belegt meine Einordnung (§6.1, §10: kein Extractor-Skip, Formatkürzung ohne Vorrang) mit Originaldaten statt Argument.
4. **Präfixpermutation im Narrator:** Karte vor World Info erhöht den gemeinsamen Präfix von 3,7 % auf 68,9 %. Das ist nur auf einer cachefähigen Route relevant. Ich ergänze es bei ENT-257 (§13) und lasse es auf Featherless ohne Wirkung.
5. **Routenversuch:** GPTs Aufbau ist enger und besser kontrolliert als mein M-2:
   - 6 eingefrorene Situationen;
   - gepaart A/B mit gleichem Modell;
   - Goldfolgen vorab festgelegt;
   - Hartgrenze 0,20 USD, Erweiterung auf 24 Aufrufe nur bei ≥ 5 s oder ≥ 25 % Vorteil.

   Ich empfehle ihn als **Stufe 1** von M-2. Mein breiteres Replay mit 60 Aufrufen gilt nur als Stufe 2, und auch das nur, wenn Stufe 1 einen Vorteil zeigt.

### 14.3 Was mein Bericht zusätzlich liefert

- **Längen 2.500 und 5.000 im echten ST:**
  - 5.000 Nachrichten: 105,4 MB, Speicherung 20,5–21,4 s, Mock-Zug 112,5 s, Heap 2,8 GB.
  - Prototypform: 27,9 MB, 6,0–6,3 s, Zustand gleich.

  GPT misst bis 1.001. Für ENT-258/271 sind meine Werte die bisher einzigen gemessenen.
- **Reihenfolge mit simulierter Modellzeit:**
  - Auf der Featherless-artigen Route liegen genau vier Speicherungen auf dem Pfad, #4 überlappt X.
  - Auf der schnellen Route ist der Host bei 1.000 Nachrichten 71 % des Zugs.
  - GPT beschreibt die Überlappung qualitativ, ohne Zerlegung.
- **CPU-Profil** eines ganzen Zugs (2.500): `action_persistence.js` 19,4 s, davon Signaturen 13,3 s; Engine < 1 s.
- **.282-Hostlücken (O):** Die Speicherung erklärt das Wachstum der Zugzeit auch in der echten Serie.
- **K3 (kompakte Erzählerdiagnose):** GPTs Arm C behält `narration.context`. Meine Stufe `f121t` zeigt zusätzlich −35 bis −40 % je Speicherung gegenüber F12-1 allein.
- **K1 und A2(c)** (Extractor bzw. Narrator parallel zur jeweiligen Speicherung) fehlen bei GPT.
  - GPT verwirft ausdrücklich den Extractor-Start **vor** der fertigen Prosa und die serielle Verrechnung aller Speicherzeiten. Beides tun K1 und A2(c) nicht: Sie starten erst nach fertiger Prosa bzw. fertiger Buchung, und die Anwendung wartet auf die Bestätigung.
  - Sie bleiben trotzdem ungemessene Hochrechnungen und brauchen die Rennen-Smokes aus §8.
- **Reasoning-Vergleich:** User23 ≈ 129 Reasoning-Tokens je Extraktion gegenüber .282 mit `low` ≈ 400. Das spricht gegen einen versteckten `max`-Modus auf Featherless.

### 14.4 Unterschiede in der Bewertung

| Punkt | GPT | Claude | Vorschlag zur Zusammenführung |
|---|---|---|---|
| Rang des billigeren Vergleichs (B/K2) | erst nach F12-1, auf dem verkleinerten Datenkörper messen, bei kleinem Restgewinn weglassen | im ersten Paket | **GPT folgen:** K2 als F12-2-Option nach F12-1 messen; der absolute Gewinn sinkt nach A1/K3 auf ≈ ein Drittel |
| Rang der Route | Rang 2, vor Streaming | Nutzerentscheidung E-3 nach dem Speicherpaket | gleichwertig formulierbar: Für **kurze** persönliche Kampagnen zuerst X/Route, für **lange** zuerst F12. Genau diese Zweiteilung nennt GPT im Einleitungssatz; ich übernehme sie |
| Getrennte Ablage | „fehlt fachlicher Anlass“ | Entscheidung nach 5.000er-Messung auf F12-Stand | kompatibel: Beide Berichte stellen sie zurück. Mein 5.000er-Befund liefert die Messgrundlage für die spätere Prüfung |
| Kontextbudget | ENT-343: 32.768 als vorsichtige Annahme, ≈ 24.000 Eingabe | Eingaben ≤ 16K, kein Engpass | **übereinstimmend** in der Folgerung |

### 14.5 Gemeinsame Empfehlung, wie ich sie nach dem Abgleich sehe

1. **F12-1 einschließlich neuer Revisionsdefinition und historischer Darstellung** als ersten technischen Auftrag eingrenzen (beide Berichte). Dazu die Nutzerentscheidung E-1 (K3).
2. Danach F12-2:
   - K2/B auf dem verkleinerten Datenkörper messen;
   - K1 und 5 → 3 als Prüfziele mit Rennen-Smokes;
   - A2(c) nach E-2 (Nachtrag §16.4: in dieser Form nicht verfolgen).
3. Den kleinen gepaarten X-Routenversuch nach GPT-Aufbau (Hartgrenze 0,20 USD) zur Entscheidung stellen.
4. Beim nächsten persönlichen Test die tatsächliche Freigabe beobachten (beide Berichte) und Streaming als Nutzerhandlung.
5. ENT-258/271 nach einer 5.000er-Messung auf dem F12-Stand.

## 15. Messumfang, Grenzen und Stand

**Stichproben und Umgebung** (alle in der isolierten Sandbox, ST 1.19.1, Chromium headless, 4 Kerne):

| Reihe | Inhalt | Züge je Chat | Speicherungen je Chat | Last durch Generator |
|---|---|---:|---:|---|
| Pilot | User23 | 2 | 1 | ja |
| 1 | User23, m300, m500, m1000, m2500; CPU-Profil m2500 | 3 | 3 | ja |
| 2 | User23, m1000, m2500 + Prototypen `f121`/`f121t` | 2 | 3 | ja |
| 3 | mit Modellzeit: langsam (User23, m1000), schnell (m1000, m1000 `f121t`) | 2 | 1 | ja |
| 4 | m1000 (Gegenprobe), m5000, m5000 `f121t` | 1 | 2 | **nein** |

- **Gegenprobe ohne Last:** m1000 ohne laufenden Generator: Zug 19,9 s, Speicherung 3,7–4,0 s. Mit Last waren es 19,5–20,6 s und 3,8–4,1 s. Die Last hat die Messungen nicht messbar verfälscht.
- **Streuung:** Innerhalb einer Chatgröße schwankt die Zugzeit um ≤ 6 %, die einzelne Speicherung um ≤ 10 %. Bei User23 sind die Absolutwerte so klein, dass die Spanne relativ größer ist (Speicherung 0,21–0,37 s). Für p95-Aussagen reichen n=1–3 nicht; ich nenne Spannen.
- **Synthetisch gegen echt:** Die synthetischen Chats haben ≈ 19–21 KB je Nachricht, die echten .282-Chats am Ende 17–19 KB (A3/B3/C3: 6,0/8,1/7,4 MB). Größe und Verhalten passen (§5.3).
- **Mock gegen echte Antworten:** Gemessen ist der Host mit kurzen Antworten und ohne Deltas. Echte Züge erzeugen mehr Ereignisse und längere Prosa. Das verschiebt die Dateigröße je Zug, nicht die Struktur der Kosten.
- **Hochgerechnet, nicht gemessen:** die Wirkung von K1, K2 und A2 im Produkt sowie alle Kombinationswerte in §8.5. Gemessen sind ihre Bausteine: Teilzeiten der Speicherungen, Komponentenkosten, Reihenfolge mit Modellzeit, Prototypform. K2 hat der GPT-Bericht unabhängig je Speicherung gemessen (§14.1). **Nachtrag:** K1+K2 und deren Kombination mit der Speicherform sind jetzt als Prototyp im ST gemessen (§16.3); A2(c) erwies sich dabei als nicht tragfähig (§16.4). Im Produkt bleibt die Abnahme M-6 offen.
- **Ablauf:** Die erste vollständige Bewertung ist mit Commit `a69e6a79` gesichert, bevor ich den GPT-Bericht gelesen habe. Was danach am Bericht geändert wurde, ist in §14 benannt: User23-Mittelwert, Revisionsdefinition, K2-Rang, Stufe 1 von M-2.
- **Nicht gemessen:** Spielerrechner (Windows, anderer Browser, Virenscanner), Streaming auf Featherless, Qualität alternativer Extractor-Routen.
- **Keine** Providerrequests, keine Änderung an Produkt oder persönlichem Profil, keine persönlichen Daten in den Messungen. Die User23-Kopie in der Sandbox enthält nur Spielinhalt.
- **Prüfung der Dokumentation:** `python3 -I ideenregister/register.py` → OK. Die Warnungen zu `3f74ac91` sind älter und betreffen den flachen Klon.

**Werkzeuge und Rohdaten:** [Belegordner](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/README.md).

## 16. Anbieterunabhängige Hebel – Fokus für die nahe Zukunft (Nachtrag 03.12.2026)

**Frage des Nutzers:** Was hilft unabhängig davon, welcher Anbieter nach Fertigstellung des Spiels genutzt wird, und was davon gehört in die nahe Zukunft?

**Neu gegenüber §1–15:** K1 und K2 sind jetzt als isolierter Prototyp im echten ST gemessen, kombiniert mit der Speicherform aus §5.5. Bisher waren sie nur hochgerechnet (§15). A2(c) hat sich in der geplanten Form als nicht tragfähig erwiesen (§16.4). Weiterhin gilt: keine Produktänderung, keine Providerrequests, nur die markierte Sandbox.

### 16.1 Was vom Anbieter abhängt und was nicht

| Hebel | wirkt auf | anbieterunabhängig? | Begründung |
|---|---|---|---|
| Speicherform F12-1 + kompakte Diagnose (A1, K3) | Hostzeit | **ja** | Arbeit des Browsers und des ST-Servers; gleich auf jeder Route |
| Extractor-Start parallel zu #3 (K1), billigere Verifikation (K2) | Hostzeit | **ja** | wie oben |
| weniger Speicherungen (F-P3, A2 a/b), getrennte Ablage (A3) | Hostzeit | **ja** | wie oben |
| ST-Chat-Backups | Plattenplatz; Zeit in der Sandbox nicht messbar | **ja** | ST-Server, Einstellung des Nutzers (§16.4 Nr. 5) |
| vermeidbare Aufrufe: Reparaturen, wirkungslose Zweitanfragen (Brett M12 in User24) | Modellzeit | **ja** | jeder vermiedene Aufruf spart seine volle Dauer; auf langsamen Routen am meisten |
| Ausgabelänge (Nullfelder, Zitate, Brett-Listings) | Modellzeit | **ja**, proportional | Zeit ≈ Tokens × ms je Token; auf Featherless ≈ 57 ms, auf schnellen Routen ≈ 5–9 ms (115–182 tok/s, §11) |
| Streaming | gefühlte Zeit | **ja**, wo der Anbieter streamt | verschiebt nur den ersten Text; der Hauptmaßstab bleibt gleich |
| Route, Durchsatz, Ausreißer des Anbieters | Modellzeit | nein | §8.4, E-3 |
| Prompt-Cache | Kosten, kaum Zeit | nein | Featherless meldet 0 gecachte Tokens (§0) |
| Parallelaufrufe (Brett vorab, X parallel zum Planner) | Modellzeit | nein | Featherless: ein GLM-5.3-Flash-Aufruf belegt das ganze Abo (§11) |
| `reasoning_effort`, Thinking aus | Modellzeit | nein | hängt an Template und Anbieter (§6.3) |

Die Hostseite ist der einzige große Block, der **auf jeder Route** gleich bleibt. Auf einer schnellen Route ist ihr Anteil sogar größer (§5.4). Wer später den Anbieter wechselt, verliert keinen der Host-Hebel. Ohne sie ist auf einer schnellen Route schon bei 1.000 Nachrichten der Host der größere Teil des Zugs: 18–22 von 25–29 s (§16.3).

### 16.2 Prototyp und Methode

- **Prototyp** ([`werkzeuge/paket_patch.py`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/paket_patch.py) mit `K1,K2`, Unterschied in [`paket12_prototyp.diff`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/paket12_prototyp.diff)). Er wird auf eine Kopie der in der Sandbox installierten Erweiterung angewandt und nach jeder Messung zurückgesetzt.
  - **K1:** Der Weltjob startet, während die Pending-Speicherung #3 läuft. Angewandt wird erst nach bestätigter #3, zusätzlich zu `afterHostSaves`.
  - **K2:** ein Klon statt zwei, keine Signatur vor dem Prior-GET, Textvergleich vor dem kanonischen Vergleich mit kanonischem Rückfall.
  - Der erste K2-Entwurf ließ den Klon in `write()` weg. Das verletzte den Persistenztest R1: Die Eingabe von `write()` muss unverändert bleiben. Jetzt entfällt stattdessen der Klon in `save()`.
- **Gleiche Annahmemenge** ([`k2_annahmemenge.mjs`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/k2_annahmemenge.mjs), [Ergebnis](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/rohdaten/prototyp/k2_annahmemenge.json)): 9 von 9 Rücklesefällen werden von Original und Prototyp gleich angenommen oder abgelehnt, darunter vertauschte Schlüssel (angenommen) sowie geänderter Wert, entferntes und ergänztes Feld, fehlende Nachricht (abgelehnt).
- **Produkttests auf der gepatchten Kopie:** `action_persistence` 12/12, `user05_qol` 15/15, `e11_atmosphere_purity` 4/4.
- **Matrix** ([`matrix2.sh`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/matrix2.sh), Auswertung [`matrix_tabelle.py`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/matrix_tabelle.py)):
  - Variante: heute oder K1+K2;
  - Route: langsam (P 2 s, N 6 s, X 10 s = 18 s Modellzeit) oder schnell (0,6/3/3,5 s = 7,1 s), simuliert wie in §5.4;
  - Chat: User23 sowie 1.000, 2.500 und 5.000 Nachrichten, jeweils heutige Speicherform und `f121t` (F12-1 + kompakte Diagnose, §5.5);
  - je Zelle 2 Züge. **Host auf dem Pfad** = Zugzeit − simulierte Modellzeit.
- **Lücke:** Ein Neustart des Containers brach die Matrix ab. Den heutigen Stand auf der schnellen Route habe ich vollständig nachgeholt. Für heute, langsam, 5.000 `f121t` gibt es nur einen Zug.

### 16.3 Ergebnisse (M, Prototyp P)

**Langsame Route** (Featherless-artig), Host auf dem Pfad:

| Nachrichten | heute | K1+K2 | nur Speicherform | Speicherform + K1+K2 | Hochrechnung §8.5 für das Paket |
|---:|---:|---:|---:|---:|---:|
| 39 (User23) | 1,2 s | 0,9 s | – | – | – |
| 1.000 | 15,5 s | 10,4 s | 5,4 s | **3,6 s** | ≈ 3,3 s |
| 2.500 | 36,3 s | 31,1 s | 12,7 s | **8,7 s** | ≈ 7,5 s |
| 5.000 | 84,4 s | 63,8 s | 25,4 s (n=1) | **17,9 s** | ≈ 15 s |

**Schnelle Route** (.282/Wafer-artig), ganze Zugzeit bei 7,1 s Modellzeit:

| Nachrichten | heute | K1+K2 | nur Speicherform | Speicherform + K1+K2 |
|---:|---:|---:|---:|---:|
| 39 (User23) | 8,2 s | 7,9 s | – | – |
| 1.000 | 29,2 s | 19,8 s | 13,1 s | **10,6 s** |
| 2.500 | 60,9 s | 37,3 s | 23,9 s | **15,7 s** |
| 5.000 | 129,4 s | 73,7 s | 41,9 s | **28,1 s** |

Host auf dem Pfad (Zug − 7,1 s) für 1.000 / 2.500 / 5.000 Nachrichten:
- heute 22,1 / 53,8 / 122,3 s;
- Paket 3,5 / 8,6 / 21,0 s.

Den heutigen Stand der schnellen Route habe ich nach dem Containerneustart gesondert gemessen. Seine Einzelspeicherungen lagen 11–43 % über denen des Laufs auf der langsamen Route. Ein Teil des Gewinns auf der schnellen Route stammt deshalb aus den Laufbedingungen. Die Backup-Messung (§16.4 Nr. 5) vergleicht heute und K1+K2 im **selben Lauf**:
- 1.000 Nachrichten: 25,3 gegen 20,5 s (−19 %);
- 5.000 `f121t`: 40,2 gegen 29,4 s (−27 %).

Belastbar ist bei 1.000 Nachrichten auf der schnellen Route also ein Gewinn von ≈ 5 s, nicht 9,4 s wie in der Tabelle. Die Werte mit K1+K2 stimmen zwischen beiden Läufen auf ±1 s überein.

**Einzelne Speicherung** (eine Messung je Lauf, Spanne über beide Routen): K2 macht sie im Mittel jeder Zeile 17–26 % billiger.

| Chat | heute | K1+K2 |
|---|---:|---:|
| 1.000 | 3,8–4,2 s | 3,1–3,5 s |
| 1.000 `f121t` | 1,1–1,3 s | 1,0 s |
| 2.500 | 9,1–10,4 s | 7,6–8,3 s |
| 2.500 `f121t` | 2,6–3,7 s | 2,2–2,6 s |
| 5.000 | 18,2–23,6 s | 15,5–16,4 s |
| 5.000 `f121t` | 5,6–6,6 s | 4,5–4,6 s |

Das bestätigt GPTs Arm B (−24 % bei 1.001 Nachrichten, §14.1) und liegt über meiner Hochrechnung von −16 %. Zwischen zwei Läufen derselben Variante schwankt die Einzelspeicherung um bis zu ein Drittel. Die beiden Züge einer Zelle liegen höchstens 3 % auseinander. Ausnahme ist der heutige Stand auf der schnellen Route mit 8–19 %, etwa 32,0 und 26,4 s bei 1.000 Nachrichten.

**Host vor dem Narrator-Aufruf** (Speicherungen #1, #2 und Planner-Rahmen, langsame Route): 1.000 Nachrichten heute 7,9 s, mit Paket 2,2 s; 5.000 Nachrichten 38,1 s gegen 11,4 s. Das ist echte Arbeit weniger vor dem ersten Text, nicht nur verschoben.

### 16.4 Befunde

1. **Die Speicherform ist der dominante Hebel.** Allein senkt sie den Host auf dem Pfad der langsamen Route bei 1.000 Nachrichten von 15,5 auf 5,4 s (−65 %), bei 5.000 von 84,4 auf 25,4 s (−70 %). Auf der schnellen Route sind es −73 % und −72 %. K1+K2 nehmen danach noch rund ein Drittel weg: langsam 30–33 %, schnell im selben Lauf 33 % (5.000 `f121t`). Die Matrix zeigt auf der schnellen Route 40–49 %, teils wegen der Laufbedingungen.
2. **K1 wirkt überall. Auf der langsamen Route begrenzt ihn bei großen Chats das Extractor-Fenster.** Die Teilstrecken der Züge zeigen es ([`m2_tabelle.json`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/rohdaten/prototyp/m2_tabelle.json), Logs):
   - Die Strecke Narrator-Ende → Extractor-Start schrumpft in jeder Zelle, bei 1.000 Nachrichten von 3,8 auf 0,5 s, bei 5.000 von 19,2 auf 3,2 s (langsam).
   - Auf der langsamen Route wächst dafür bei 2.500 Nachrichten die Strecke nach dem Extractor (8,8 → 12,2 s); bei 5.000 schrumpft sie kaum (27,1 → 26,1 s). Grund: Vor der Anwendung müssen #3 und die native Speicherung #4 fertig sein. Beide laufen in derselben Warteschlange nacheinander ([`action_persistence.js:27`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/action_persistence.js#L27), natives Speichern über [`index.js:580–584`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/index.js#L580-L584)). Passen beide nicht in die Extractor-Zeit, holt die Anwendung die Wartezeit nach.
   - Die Simulation gibt dem Extractor 10 s, auf Featherless dauert er im Mittel ≈ 20 s (§0). Das echte Fenster ist doppelt so lang, der Gewinn auf Featherless deshalb eher größer als gemessen (**H**).
   - Gegen die Hochrechnung in §8.5 (+ K1 + K2, langsam): 1.000 Nachrichten gemessen 10,4 s gegen ≈ 10 s, 2.500 31,1 s gegen ≈ 25 s, 5.000 63,8 s gegen ≈ 50 s. **Mit Speicherform** liegen die Paketwerte 9–19 % über der Hochrechnung. Die Größenordnung hält.
   - Auf der schnellen Route wirken K1+K2 bei großen Chats stärker als auf der langsamen. Im selben Lauf sinkt der Zug bei 5.000 `f121t` um 27 %, auf der langsamen Route um 17 %. Heute liegen auf der schnellen Route #3 und der Rest von #4 nacheinander auf dem Pfad; mit K1 überlappen sie den Extractor.
3. **A2(c) ist in dieser Form nicht tragfähig.**
   - In Matrix 1 (K1+K2+A2c) hing in allen 14 Zellen spätestens der zweite Zug. Nur 5 Züge liefen durch (Rohdaten `matrix_paket_*`). Ob ein Zug hängt, entscheidet ein Rennen: Verändert ST den Chat, bevor `write()` prüft, ist der Zug verloren.
   - Ursache: `write()` prüft vor dem Schreiben, dass der Chat im Speicher noch dem eingefrorenen Stand entspricht ([`action_persistence.js:74–76`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/action_persistence.js#L74-L76), „Stale origin or records before write“). Während des Narrator-Aufrufs verändert ST den Chat aber selbst. Die Prüfung schlägt fehl, die Schranke verwirft die Antwort, der Zug bleibt gesperrt.
   - Das ist richtiges, sicheres Verhalten: Kein Ergebnis wurde ohne bestätigte Buchung sichtbar.
   - Eine tragfähige Variante müsste diese Prüfung auf den Teil vor der neuen Nachricht beschränken. Das ändert den Persistenzvertrag und gehört zu F-P3/A3, nicht zu den kleinen Hebeln.
   - **Folge:** Die Zeile „+ A2(c)“ in §8.5 und die 5.000er-Schätzung „≈ 10 s“ in §0 und §8.3 entfallen. Empfehlung zu E-2 jetzt **B** (in dieser Form nicht verfolgen).
4. **Die Auslösekriterien für A3 bleiben bei 5.000 Nachrichten auch mit Paket erfüllt.**
   - Fachplan F §5.6 nennt drei Kriterien. Datei > 100 MB: mit Speicherform 27,9 MB, nicht erfüllt.
   - Hostzeit je Zug > 20 s: mit Paket auf dem Pfad der schnellen Route 21,0 s, ohne Modellzeit 34,6 s (§5.5, ohne K1+K2). Erfüllt.
   - Wartezeit auf der schnellen Route > 2× Modellzeit: 28,1 s gegen 7,1 s, also das Vierfache. Erfüllt.
   - Die Annahme in §8.3, das Paket bringe 5.000 unter die Schwellen, hielt nur mit A2(c). Für lange Kampagnen bleibt deshalb F-P3 (a/b) oder A3 nötig. Entscheiden lässt sich das jetzt auf Messdaten statt auf Hochrechnungen.
5. **ST-Backups wachsen mit der Kampagne (Code und Sandbox, M).**
   - Nach jeder Chat-Speicherung legt ST höchstens alle 10 s eine vollständige Kopie an. Der erste Aufruf im Zeitfenster schreibt sie **synchron, bevor** die Speicherantwort zurückgeht (`trySaveChat` → `backupChat` mit `tryWriteFileSync`, danach `removeOldBackups` mit `readdirSync`/`statSync`/`unlinkSync`; ST 1.19.1 `src/endpoints/chats.js`). Der nachlaufende Aufruf blockiert den Server später ebenso.
   - Gehalten werden 50 Kopien je Charakter (`backups.common.numberOfBackups`). In der Sandbox sind das 2,4 GB, die größte Kopie 105,5 MB. Für eine Kampagne mit 5.000 Nachrichten heißt das heute ≈ 5,3 GB Backups, mit Speicherform ≈ 1,4 GB.
   - **Zeitwirkung in der Sandbox nicht messbar** ([`backup_probe.sh`](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/backup_probe.sh), schnelle Route, `backups.chat.enabled: false`):
     - Mit K1+K2 dauerten die Züge ohne Backups gleich lang wie mit: 1.000 Nachrichten 20,5 gegen 19,8 s, 5.000 `f121t` 29,4 gegen 28,1 s.
     - Beim heutigen Stand lagen sie innerhalb der Laufstreuung: 25,3 gegen 29,2 s und 40,2 gegen 41,9 s.
     - Gemessen ist das unter Linux mit schneller Platte. Auf einem Windows-Rechner mit Virenscanner kann das synchrone Schreiben von 20–100 MB anders ausfallen (**Y**, nachholbar mit M-4).
   - **Folge:** Für die Zeit sind Backups hier kein Hebel, für den Plattenplatz schon. Die Speicherform verkleinert auch sie.
     - Abschalten empfehle ich nicht, denn sie sind die einzige Wiederherstellung bei beschädigter Chatdatei.
     - Sinnvoll ist höchstens eine kleinere Anzahl (`backups.common.numberOfBackups`) oder ein längeres Intervall (`backups.chat.throttleInterval`), als bewusste Entscheidung des Nutzers.
     - Nach der Messung sind Konfiguration und Erweiterung der Sandbox wieder im Originalzustand (geprüft).

### 16.5 Was das in Sekunden bedeutet

**Featherless** (persönliche Route), **H**: User23-Mittel 60,2 s je Zug bei 39 Nachrichten (O, darin 1,2 s Host). Dazu kommt der Zuwachs des gemessenen Hosts auf dem Pfad der langsamen Route:

| Nachrichten | heute | mit Speicherform + K1+K2 |
|---:|---:|---:|
| 39 | ≈ 60 s | ≈ 60 s |
| 1.000 | ≈ 75 s | ≈ 63 s |
| 2.500 | ≈ 95 s | ≈ 68 s |
| 5.000 | ≈ 143 s | ≈ 77 s |

- Die simulierte langsame Route gibt dem Extractor 10 s, Featherless im Mittel ≈ 20 s. Weil K1 die Speicherung im Extractor-Fenster versteckt, sind die Paketwerte eher Obergrenzen (§16.4 Nr. 2).
- Bis etwa 1.000 Nachrichten hält das Paket den Durchschnitt auf Featherless nahe dem heutigen Niveau von ≈ 60 s. Darunter bringt es ihn nicht: Gut 56 s sind Modellzeit.
- Bei 5.000 Nachrichten verhindert es, dass ein gewöhnlicher Zug auf weit über zwei Minuten wächst. Ein Brettzug dauert ≈ 55 s länger. Er läge heute bei ≈ 198 s, über der Grenze von drei Minuten, mit Paket bei ≈ 132 s.

**Schnelle Route** (.282: Zug-Median 11–18 s bei kurzen Chats, O): Hier entscheidet der Host, ob das Ziel hält.
- Heute erreicht ein gewöhnlicher Zug in der Simulation bei 2.500 Nachrichten die Minute (60,9 s) und bei 5.000 über zwei Minuten (129,4 s).
- Mit Paket bleibt er bei 5.000 Nachrichten unter 30 s (28,1 s).
- Ein schneller Anbieter allein hält die Ziele also nur bei kurzen Kampagnen.

**Folgerung für das Ziel des Nutzers:**
- **„Ausreißer unter 3 Minuten“** ist anbieterunabhängig erreichbar: mit dem Host-Paket für lange Kampagnen und mit dem Wegfall wirkungsloser Zweitanfragen. Der einzige Zug über drei Minuten in User24 (M12, 198 s) entstand durch eine solche Zweitanfrage, früh im Lauf bei kurzem Chat.
- **„Durchschnitt unter 1 Minute“** hält das Host-Paket auf Featherless bis ≈ 1.000 Nachrichten knapp. Deutlich darunter kommt es nur mit der Modellseite: Route (E-3) oder weniger Ausgabe. Das hängt wieder am Anbieter.

### 16.6 Priorisiertes Paket für die nahe Zukunft

| Rang | Hebel | Wirkung (gemessen oder H) | Voraussetzung | Abnahme (kostenlos) |
|---|---|---|---|---|
| **P1** | Speicherform F12-1 + kompakte Diagnose (A1 + K3, TECH-21) | Host auf dem Pfad −65 bis −70 % bei jeder Länge (M/P) | E-1 (Diagnosetiefe), neue Revisionsdefinition (§8.3) | Zustandsgleichheit (`speicherform_foldgleich.mjs`), `st_hostzeit.mjs` |
| **P2** | K1 + K2 auf dem verkleinerten Datenkörper | weitere ≈ −30 %: langsam 1.000 von 5,4 auf 3,6 s, 5.000 von 25,4 auf 17,9 s (P) | keine fachliche; neuer Test „#3 scheitert → kein `applied`“ | wie §8.2; K2-Annahmemenge |
| **P3** | wirkungslose Zweitanfragen vermeiden: überzählige Felder vor der Prüfung entfernen, Einstiegsersatz des Bretts sofort einsetzen | User24 M12 −74 s (198 → ≈ 124 s); auf jeder Route die volle Dauer eines Aufrufs | Nutzerentscheidung aus dem [User24-Gegenreview](../testrun_10b/user-20261202-204327-283/CODEX_GEGENREVIEW.md) §5.2 | Offline-Replay der Brettantworten (`brett_probe.mjs`) |
| **P4** | Nutzerhandlungen ohne Produktänderung: Streaming einschalten (ENT-256); Anzahl der ST-Backups bei langen Kampagnen bewusst wählen (§16.4 Nr. 5) | Streaming: erster Text ≈ 4–6 s statt ≈ 23 s (H), Hauptmaßstab gleich. Backups: Plattenplatz (heute bis ≈ 5 GB bei 5.000 Nachrichten), keine gemessene Zeitwirkung | keine | M-3, M-4 |
| **P5** | Speicherzahl auf dem Pfad (F-P3 a/b), danach Entscheidung A3 | für Kampagnen ab ≈ 2.500 Nachrichten nötig (§16.4 Nr. 4) | ENT-321/338; A3: ENT-258/271 | 5.000er-Messung auf dem P1/P2-Stand |

**Nicht in die nahe Zukunft:**
- A2(c) in der geprüften Form (§16.4 Nr. 3).
- Kürzung von Nullfeldern und Zitaten: ≈ 3 s je Zug auf Featherless, < 0,5 s auf schnellen Routen. Der Nachweis gleicher Weltwirkung bräuchte Modellläufe, also Providerrequests. Nachrangig, wie §12.1 Nr. 5.
- Kürzere Brett-Listings (E-6): fachlich zu entscheiden, nicht als Performanceziel.

### 16.7 Korrekturen an früheren Abschnitten

- **§0 Nr. 4 und §8.3 (A3):** Die 5.000er-Schätzung „mit A2(c) ≈ 10 s“ entfällt. Gemessen sind 17,9 s ohne A2(c) (§16.3).
- **§8.5:** Die Zeilen „+ K1“ und „+ K2“ sind für 1.000 Nachrichten bestätigt, für 2.500/5.000 zu optimistisch. Die Zeile „+ A2(c)“ entfällt. Gemessene Werte in §16.3.
- **§12.1 Nr. 3 und §12.2 E-2:** Empfehlung jetzt **B** für A2(c) in dieser Form. F-P3 (a/b) bleibt.
- **§15:** K1 und K2 sind nicht mehr nur hochgerechnet, sondern als Prototyp gemessen. A2(c) ist als nicht tragfähig gemessen.

**Rohdaten:** `rohdaten/prototyp/` ([README](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/README.md)).

<a id="gpt-messreview"></a>

## 17. Unabhängiger GPT-Gegenreview der Messung vom 03.12.2026

**Urteil.** Die kleinere Chatdatei ist der am besten belegte Hebel für lange Kampagnen. Der K1-Prototyp hat einen reproduzierbaren Fehler bei der Wiederaufnahme. Die Daten rechtfertigen, die Speicherform zu priorisieren und K2 separat zu prüfen. Für eine gemeinsame Produktübernahme von K1 und K2 oder ein Latenzversprechen auf Featherless reichen sie nicht aus.

**Prüfstand.** Claude hat die Zeitreihen in Chromium und SillyTavern 1.19.1 unter Linux mit simulierten Modellantworten erhoben. Ich habe §16 auf `bf322fd9` gegen die Rohzüge, den Messcode und den Prototypdiff auf Produktbasis `606540fb` geprüft. Die veröffentlichte Matrixtabelle ließ sich aus den Originalzeilen identisch erzeugen. Eigene Ausführung umfasste außerdem die unten genannten Funktions- und Zustandsproben. Eine neue ST-Zeitreihe oder ein Anbieteraufruf war dafür nicht erforderlich. [Matrix und Backup-Gegenprobe](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/rohdaten/prototyp/) · [Unabhängige Auswertung](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/gpt_gegenreview/matrix_pruefen.py)

### 17.1 Wie viel beim Spieler ankommen kann

55 abgeschlossene Matrixzüge und acht zusätzliche Züge mit ausgeschalteten Backups. Jede Messung verwendet dieselbe Rastaktion mit je einem Planner-, Narrator- und Extractoraufruf. Die Tabelle zeigt die **ganze Zeit vom Absenden bis zum UI-Prüfpunkt** bei 18 Sekunden vorgegebener Modellwartezeit. Pro Zelle liegen zwei Züge vor, mit einer markierten Ausnahme.

| Chatlänge | Produkt .283 | Nur kompakte Chatdatei¹ | Kompakte Chatdatei und K1+K2 |
|---|---:|---:|---:|
| rund 1.000 Nachrichten | 33,47 s | 23,40 s | 21,60 s |
| rund 2.500 Nachrichten | 54,33 s | 30,71 s | 26,67 s |
| rund 5.000 Nachrichten | 102,37 s | 43,43 s (ein Zug) | 35,92 s |

¹ Bereits vor dem Zug verkleinerte Kopie `f121t`, also F12-1 **einschließlich** reduzierter Diagnosedaten (K3). Der Einzelbeitrag von F12-1 lässt sich aus dieser Tabelle nicht ablesen. Ein späterer Produktpfad muss die Datei im laufenden Spiel schlank halten. Die zitierten 65–70 % beziehen sich auf die Zugzeit **nach Abzug** der vorgegebenen 18 Sekunden. In diesem Rest stecken auch ST, Browser und Messaufwand.

- **Kurzer Chat.** Bei 39 Nachrichten spart K1+K2 auf unveränderter Datei im Mittel 0,33 s auf der langsamen und 0,23 s auf der schnellen Route. Für die minutenlangen Züge im persönlichen Test ist der Unterschied klein.
- **Schnelle Route.** Die zusätzliche Messreihe mit ausgeschalteten Backups ist der bessere Vergleich, weil beide Varianten unter derselben Konfiguration nacheinander liefen. Bei 1.000 Nachrichten sinkt die ganze Zugzeit auf unveränderter Datei von 25,34 auf 20,51 s (4,83 s bzw. 19 %). Bei 5.000 **bereits kompakten** Nachrichten sinkt sie von 40,23 auf 29,37 s (10,86 s bzw. 27 %). Die erste 1.000er-Differenz von 9,4 s über den Containerneustart hinweg überschätzt den Effekt. Eigene vollständige Zugzeiten für K1 allein und K2 allein fehlen. Einen reproduzierbaren Zeitgewinn durch Abschalten der Backups zeigt das Experiment ebenfalls nicht. [Einzelzüge und nachgerechnete Differenzen](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/gpt_gegenreview/matrix_pruefung.json)

### 17.2 Zwei Befunde zur technischen Übernahme

**K1 verliert die Wiederaufnahme nach einem Speicherfehler.** Ich habe die unveränderten Funktionskörper für Nachrichtenempfang, Wartebedingung und Wiederaufnahme sowie den echten Weltjob und Extractorpfad mit User24 M58 ausgeführt. Host, Speicher-I/O, UI und Modellantwort waren kontrolliert. Ohne Fehler schließen beide Varianten den Zug ab. Schlägt die erste Pending-Speicherung (#3) fehl und funktionieren anschließend alle Speicherungen, schließt das Produkt den Zug nach „Wiederaufnehmen“ mit insgesamt einem Extractoraufruf ab. Der Prototyp startet den Extractor ein zweites Mal. Trotz zweier anschließend erfolgreicher Speicherungen bleibt der Weltabgleich offen. Die modulweite Variable `pendingGate` hält weiter das negative Ergebnis der ersten Speicherung. Vor einer Übernahme muss die Bestätigung zum konkreten Weltjob und seiner Revision gehören und eine erfolgreiche Wiederaufnahme zulassen. Der entscheidende Abnahmetest ist „Fehler → erneut speichern → genau einmal anwenden“. Dazu gehört ein Gegenfall mit zwischenzeitlichem Chat- oder Swipewechsel. [Ausführbare Gegenprobe](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/gpt_gegenreview/k1_wiederaufnahme.mjs) · [Ergebnisse Original und Prototyp](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/gpt_gegenreview/k1_wiederaufnahme.json)

**Der Endpunkt belegt eine bedienbare Oberfläche, aber keine dauerhaft gespeicherte Schlussrevision.** Sechs lange Prototypzüge auf ungekürzter Datei haben vier Speicher- und neun Leseanfragen. Alle übrigen ausgewerteten Züge haben fünf bzw. zehn. Betroffen sind beide schnellen 2.500er- und 5.000er-Züge sowie beide langsamen 5.000er-Züge. Alle sechs melden im Speicher `applied`. Zwischen der protokollierten Weltjobmeldung und dem UI-Prüfpunkt liegen 6,4–13,9 s. Das Messwerkzeug erfasst den Start der Anfragen, verwirft bei der Weltjobmeldung das Feld `persisted` und lädt die Schlussrevision nicht erneut. Eine fehlende oder verspätete Speicherung und ihre Ursache lassen sich so weder bestätigen noch ausschließen. Die vier Anfragen können zur gemessenen Zeitdifferenz beitragen. Zur Klärung genügt zunächst **eine auffällige Zelle** mit Speicherursprung, Revision, Antwortstatus, `persisted` und einem Neuladen samt Ereignisvergleich. Der Beobachter parst und hasht zudem bei jeder Speicheranfrage den gesamten Chat im Messprozess. Ein Vergleich mit reiner Zeitstempelerfassung an derselben Länge würde die mögliche Verzerrung beziffern. [Messcode](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/st_hostzeit.mjs) · [Sechs betroffene Züge](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/gpt_gegenreview/matrix_pruefung.json)

### 17.3 Konsequenz für die nächsten Entscheidungen

1. **Speicherform zuerst.** Im echten User24-Original ergaben F12-1 und F12-1 mit K3 an **allen 63 Nachrichtenpräfixen** dieselben Fold-Ergebnisse und dieselbe Ereignisfolge wie das Original. Bei identischer kompakter JSONL-Serialisierung belegen die drei Dateien 875.272, 649.005 und 522.262 Bytes. Der aktuelle HUD-Revisionswert ändert sich jedoch von `57ff004c` auf `e08c5d7d` bzw. `971a263c`. Bei der Umsetzung müssen Laden, HUD-Auswahl und Swipe/Revision einer neuen Kampagne funktionieren. Über die Kürzung der älteren Narrator-Diagnose separat entscheiden. [Eigene User24-Probe](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/gpt_gegenreview/speicherform_user24.mjs)
2. **K2 separat prüfen.** Der günstigere Rücklesevergleich nahm in neun selbst wiederholten Fällen dieselben Daten an bzw. wies dieselben Abweichungen ab wie das Original. 31 vorhandene gezielte Tests liefen am gepatchten Laborstand grün. K2 ist damit ein begründeter Kandidat für die kompakte Datei. K1 braucht zuerst die Fehlerbehebung aus §17.2. A2(c) in der geprüften Form zurückstellen. In allen 14 Prototypzellen hing spätestens der zweite versuchte Zug. [K2-Prüffälle](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/k2_annahmemenge.mjs) · [A2(c)-Messreihe](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/rohdaten/prototyp/matrix_run.log)
3. **Ziele für persönliche Züge offen halten.** User24 lag bei geschätzten 67,0 s pro Zug, 14 von 25 über einer Minute. Das war ein persönlicher Lauf mit echten Modellantworten. §16.5 schätzt selbst mit Paket bei 1.000 Nachrichten rund **63 s**, bei 5.000 rund **77 s** auf Featherless. Daraus folgen weder ein Mittel unter einer Minute noch eine anbieterunabhängige Obergrenze von drei Minuten. Die zweite Brettanfrage in M12 dauerte rund 74 s. Ob sie auf dem regulären Brettpfad hätte entfallen dürfen, ist eine eigene fachliche Entscheidung. Für lange Kampagnen die Speicherform priorisieren, für die heutige Wartezeit auf kurzen Chats die tatsächlich anfallenden Modellaufrufe und ihre Dauer heranziehen. [User24-Zugzeiten](../testrun_10b/user-20261202-204327-283/REVIEW.md) · [Brettbefund und Gegenprüfung](../testrun_10b/user-20261202-204327-283/CODEX_GEGENREVIEW.md)

<a id="umsetzung-f12-1"></a>

**Umsetzungsstand 03.12.2026.** F12-1 ist auf dem Entwicklungsbranch als Build .284, Produktcommit `0fe1ba53`, veröffentlicht und für neue V4-Kampagnen standardmäßig aktiv. F-P2 und der an die Buildgrenze gebundene HUD-Präfix aus F-P11 sind umgesetzt. K1, K2 und die Kürzung der Narrator-Diagnose waren kein Teil dieses Produktauftrags. Auf dem Produktstand selbst kontrolliert: 3.670 Core-Tests, 279 UI-Tests, 65 Replay-Tests, beide historischen Korpusvergleiche ohne offene Abweichung, isolierte ST-Standardkampagne 70/70. Im separaten 501-Nachrichten-Speichervergleich sank die Dateigröße von 5,22 auf 1,94 MB und der Median dreier nativer Speicherungen von 1.062 auf 652 ms. [Produktprotokoll, Kontrollbedingungen und Schalter](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0fe1ba5371028100da6ed72fd8d30c2206f669a5/avereth-engine/docs/BUILD_284_SPEICHERFORM.md)
