# 11 · Umsetzung der GPT-Gegenreview

18.12.2026 · [GPT-Gegenreview 10](10_GPT_GEGENREVIEW.md) · [Abschlussbericht 09](09_ABSCHLUSSBERICHT.md) · Branch [`experiment/adventure-simulation-lab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/adventure-simulation-lab/avereth-engine/tools/sim) · Grundlage A0 .311 `5beeb9e7` · **Werkzeug, keine Produktfreigabe**

## Ergebnis

Ich stimme allen zehn Befunden ASL-01 bis ASL-10 zu. Jeder Befund wurde vor der Korrektur am Code oder mit einer eigenen Gegenprobe bestätigt. Keiner war zu widerlegen. Die Umsetzung folgt den Etappen A bis D der Review, jede Etappe ist auf dem Laborbranch gesichert und nach dem Push am HEAD geprüft. Bewusst offen bleiben die als „später“ markierten Punkte, siehe [Offene Punkte](#offene-punkte).

| Etappe | Inhalt | Commit | Nachweis |
|---|---|---|---|
| A · Auswertung | ASL-01, ASL-06 | [`9edd867e`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9edd867e) | core 6/6, Gesamttest 45/45 |
| B · Laufbahn | ASL-02, ASL-03, ASL-04 und Reisehalt-Kennzeichen | [`5619b9c3`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5619b9c3) | adventure, career, journey 29/29, Gesamttest 48/48 |
| C · Taktik und Konfiguration | ASL-05, ASL-07, ASL-09 | [`4a682429`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/4a682429) | tactics 9/9, adventure 11/11, travel/lab 9/9; `e2_crosscheck` einmal: 100/100 Zeilen, 25/25 Gruppen gleich |
| D · Praxisnachweis, Teil 1 | ASL-08 Ansichten, ASL-10, Struktur, `replay` | [`ba467ed4`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ba467ed4) | adventure 14/14 |
| D · Praxisnachweis, Teil 2 | ASL-08 Lebendfang | [`82e40f87`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/82e40f87) | adventure 16/16 |
| Abschluss | einmal `cli test`, einmal `e7_rise --reps 2` | – | 55/55; 42/42 Zeilen, 0 Verletzungen, 0 ungepaarte, Quellen und Nenner in 42/42 Zeilen stimmig |

Außerhalb von `avereth-engine/tools/sim/` ist gegenüber A0 .311 weiterhin nur `.gitignore` berührt. Keine Produkt-Suite, ST-Probe, HUD-Matrix, kein historischer Batch, kein bezahlter Aufruf, kein Merge auf A0, keine Änderung an `src/v4/world.js`.

## Stellungnahme und Korrektur je Befund

| Befund | Bestätigt durch | Korrektur | Nachweis |
|---|---|---|---|
| **ASL-01** Vermischte Vergleichsgruppen | Code: Zusammenfassungen gruppierten nach Teilschlüsseln, Paare nach Reihenfolge | Neues `core/cells.mjs`: Zellen je Fall und Variante (`spec` in jeder Zeile), Spalte „setup“ für alles, was über die gezeigten Spalten hinaus variiert, Paare nur bei gleicher Variante, Wiederholung und gleichem Fall bis auf die Achse. Fehlende und mehrdeutige Partner werden gezählt. Alle Aufgaben (Kampf, Reise, Wirtschaft, Progression, Abenteuer) umgestellt; Pools nennen, was sie zusammenlegen | core-Test 6: 2 Ausrüstungen × 4 Zeilen ergeben 2 Zellen; 2 × 2 Varianten ergeben 4 Zellen und Paare je Variante, unabhängig von der Reihenfolge |
| **ASL-02** Rücksprung, Einheiten, Grenze | Gegenprobe: Nächte und Käufe eines zurückgenommenen Zyklus blieben gezählt; die 21. Wiederherstellung kam vor dem Abbruch | Laufwerte werden beim Rücksprung mit zurückgesetzt, der Aufwand (`effort`) behält Versuche, Tode, verlorene Eingaben und Minuten sowie verworfene Käufe, Verkäufe und Nächte. Grenze vor dem Rücksprung (`max_reloads 0` = keiner). Versuch, behaltener Versuch, Gildenauftrag nach ID und Abgabe getrennt; Laboraufträge mit stabiler ID `lab.<n>`. Spielweise `avoid_after` (Standard 2, `never` als Belastungsfall). `first_death`, `at_e` (Gold beim ersten E), Begegnungen nach Art, Anzahl und Levelabstand | Test ASL-02: Nächte = behaltene Herbergen, Limit 0 ohne Rücksprung, höchstens zwei Tode je Quest |
| **ASL-03** Gruppenlohn und XP | Gegenprobe wie in der Review: `contract_log` trug das Gruppenbrutto | `pay`/`xp` sind der persönliche Nettoanteil laut Journal, `pay_gross`/`xp_gross` das Brutto, getrennt für Gilde und Laborauftrag | Test ASL-03: solo und Gruppe, Σ XP = `xp_by.quest`, Σ Lohn = Auftrag + Anteile |
| **ASL-04** Ankunft, Frist, Abgabe | Beide Seeds der Review nachgestellt | `journey`: Frist nur bei Ankunft (`on time`, `late`, `not arrived`), sonst kein Zeitpuffer. `job`: `reached`, `work`, `home` getrennt; Heimweg nach Umkehr bis zu zwei weitere Versuche; erledigt, aber nicht daheim = `stranded`, nie eine Abgabe in der Ferne | Test ASL-04: Umkehr ohne Ankunft; Heimkehr im zweiten Versuch; Tod nach zwei Umkehren |
| **ASL-05** Kernpfad und Aktionsprotokoll | Gegenprobe: Krieger L10 gegen zwei Geister, `booked` Cleave, ausgeführt `move` | Der Kernpfad läuft vollständig auf einem Schatten des Abenteurers (`shadowAdventurer`). Jeder Entscheidungsdatensatz nennt Wahl, angenommene Erklärung, Ablehnung und Ersatz, die tatsächlich ausgeführten Aktionen (`move:closer (no attack)`) und die Gegneraktionen bis zur nächsten eigenen Entscheidung. Das Ergebnis enthält Startdistanz, Eröffnung, ersten Akteur und eine kompakte Zusammenfassung; den vollen Verlauf gibt es mit `trace: 'all'` | Test ASL-05: Zustand, Journal und Zähler nach der Vorschau unverändert, echter Kampf mit und ohne Vorschau bytegleich; Kreuzprobe 25/25 |
| **ASL-06** Statistik, Fehler, Schnellmodus | `mcnemar(550,550)` = NaN; Fehlerzeilen zählten als Zeilen; `findEncounter` nach Reihenfolge | McNemar exakt im Logarithmus (550/550 → p = 1). Der Runner weist gültige, fehlerhafte und vollständige Zeilen aus, der Bericht bekommt einen Warnkopf, `cli run` endet mit Exitcode 2. `matchEncounter` bildet bei mehreren Treffern einen gewichteten, sortierten Pool und kennzeichnet ihn (`measured-pool`) | core-Test 6: McNemar-Fälle, absichtlich fehlerhafter Fall, umgedrehter Export liefert dasselbe Ergebnis |
| **ASL-07** Wirksame Einstellungen, Version | Code wie in der Review | `adventure.run` reicht `kit`, `gear` und die Reisegefahr durch und baut den Abenteurer über dieselbe Funktion wie die anderen Aufgaben (`specOf`). Die Zeile zeigt Startfähigkeiten, Ausrüstung, Tränke, Kauf- und Kampfstrategie, Gefahr und Begegnungsregel. Unbekannte Schlüssel werden mit der zuständigen Aufgabe abgelehnt (Reisemittel und AGI: `travel.journey`). `meta.json` enthält `tool_sha256`. Der Reiseadapter behält seine Prüfsumme und prüft zusätzlich jede Ersetzungsstelle; die Referenzroute steht in `travel/lab.test.mjs` | Test ASL-07: zwei legale Startsets im ersten Zustand verschieden; `mode`/`agi` abgelehnt. Kein Lauf auf .313 |
| **ASL-08** Realistischere Abenteuer | Code und Reihen wie in der Review | Brett nach Angebots-ID (`distinct`, `distinct_hunts`, `seen_again`), Beiträge nach Quelle (`by_source`), gewartete Minuten. Zwei vorab festgelegte Ansichten `guild-only` (`fallback: wait`) und `mixed` (`e8_views`). **Lebendfang** vollständig über das Produkt: Fangauftrag vom Tagesbrett (Familie `capture`, Block `BRING`), Ankunft mit den Beobachtern der Engine (`watchWindows` → `bringEvents`), Feldwahl und `#field catch` über `nativeAction` (leichte AGI-Probe), Latch in der Halle, Abgabe über `quest.turn_in`. Zuschaltbar mit `kinds: ["hunt","catch"]` (`e8_catch`) | Test: Ansichten und Quellen; Lebendfang mit misslungener und bestandener Probe, Latch, einer Auszahlung |
| **ASL-09** Gegnerzahl, Entscheidungen | Code wie in der Review | Begegnungsregel `encounter`: `quota` (bisherige Regel, Standard) oder `{fixed: n}` als markiertes Szenario, unabhängig vom Abschussziel. Heuristik-Variante `turn_aware`: Flächenangriff nur in Reichweite, ein Trank zählt nur bei einem zusätzlichen handlungsfähigen Zug, sonst Flucht trotz Resttrank. Die alte Heuristik bleibt Standard und Vergleich | Test: drei Gegner bei einem benötigten Abschuss, die Engine zählt einen; Flucht mit Resttrank, kein Cleave außer Reichweite |
| **ASL-10** Erwartungswert und Spielgefühl | U36 nachgelesen | `stop_turn_ins` (Ende nach n Abgaben), `follow_up` (Folgekampf im Endzustand ohne Rast und Auffüllung), Zeile `end` (HP/MP/STA, Tränke, Level bis E). Bericht „Endzustand und Folgekampf“. `e8_u36`: Quick Slash + Cleave gegen Cleave + Guard | Test: Folgekampf beginnt mit den End-HP; drei Abgaben beenden die Laufbahn |

**Begrenzung bei ASL-09.** Für Weltjagden enthält der Content keine verbindlichen Rudelgrößen. Die Anzahlen in `lore.json` gelten nur für die Plätze von Dungeon-Etagen. Deshalb beginnt die Regel mit markierten festen Szenarien. Eine allgemeine Rudelregel wird nicht als Produktverhalten dargestellt.

**Begrenzung bei ASL-08.** Fangaufträge stehen regulär auf dem Novice- und Proven-Brett. Eine Stichprobe mit `planBoard` (Seeds 1–300, frische Novice-Bretter in Alderwatch) fand auf 74 Brettern einen Fang. Das Tier erzeugt die Engine bei der Ankunft, ein Szenenaufbau durch die Erzählung ist nicht nötig. Die Grenzen liegen im Labor:
- Höchstens drei Versuche am Ort (`catch-tries`). Nach einem Fehlschlag geht er ohne Tier heim und versucht es im nächsten Zyklus erneut.
- Ein Fang wird nach derselben Levelfensterregel gewählt wie eine Jagd.
- Der Beobachter ist nur während eines Fangauftrags eingeschaltet. Die Jagdreihen bleiben dadurch unverändert.

## Eigene zusätzliche Befunde

1. **Wiederholte Reisehalt-Kennzeichen** (behoben in B). Halte hießen in jeder Reise `h0`, `h1` usw. Auf einem zweiten Heimweg las die Produktwelt das wiederholte Kennzeichen als frühere Gruppe, und das Labor meldete `npc bandit not created`. Halte heißen jetzt `j<Reise>.h<Halt>`. Das ist derselbe Mechanismus wie der gesonderte Produktverdacht aus Kapitel 08. Der Aufbau der Begegnung prüft Soll- gegen Istbesetzung und meldet einen ungültigen Aufbau als Fehler. `src/v4/world.js` bleibt unverändert, ein isolierter Produktnachweis steht weiterhin aus.
2. **Rückverfolgung** (neu in D). Das Abschlusskriterium der Review verlangt, eine auffällige Laufbahn bis zur entscheidenden Aktion zurückzuverfolgen. Dafür gab es kein Werkzeug. `cli.mjs replay <config> --case <id> --rep <n>` wiederholt eine Zeile auf ihrem Seed und liefert die Entscheidungsdatensätze aller Kämpfe der Laufbahn. Das Ergebnis gleicht der Zeile der Reihe (Werkzeugtest).
   - Beispiel `e8_u36`, `quick+cleave`, Wiederholung 3: Er begann den Folgekampf mit 26 HP, trank zweimal, setzte Cleave ein und starb.
3. **Struktur** (behoben in D). `specOf` und `situationOf` lagen in einer Runner-Aufgabendatei. Reise und Progression importierten sie von dort, und `adventure.run` baute den Abenteurer mit einer eigenen Abbildung. Beide Helfer liegen jetzt in `core/character.mjs` und `tactics/situation.mjs`, und alle Aufgaben nutzen sie.

## Eigene Strukturprüfung

| Prüfpunkt | Befund |
|---|---|
| Schichtung | `core` hängt von keinem Fachmodul ab. `tactics` → `core`; `travel` → `tactics`, `core`; `progression` → `tactics`, `core`; `econ` → `travel`, `tactics`, `progression`, `core`; `adventure` → alle. Keine Abhängigkeit gegen diese Richtung im Werkzeugcode. Nur Tests greifen quer (etwa `core.test` auf den Wirtschaftsimport) |
| Zyklen | keine Importzyklen auf Dateiebene |
| Einstiegspunkte | `cli.mjs` (`run`, `replay`, `tasks`, `test`); eigenständig aus den Vorlaboren: `balance/`, `econ/sim/run.mjs`, `econ/sim/checks.mjs`, `combat.mjs` |
| Gemeinsame Bausteine | Abenteurer (`createAdventurer`, `specOf`), Journal mit Beobachter, Zellen und Paare (`cells.mjs`), Statistik, Runner mit `cases.json`, Fehlerzählung und Exitcode, Meta mit Quell-, Werkzeug- und Content-Hash |
| Konfiguration | Nur `adventure.run` lehnt unbekannte Schlüssel ab. Die übrigen Aufgaben ignorieren sie weiterhin, siehe [Offene Punkte](#offene-punkte) |
| Doku | Werkzeug-README nachgeführt: neue Felder, Schlüssel, Konfigurationen `e8_*`, `replay`, Ausgaben |

## Kleine Praxisläufe (keine Balanceaussage)

Jeweils ein Lauf, 4 Worker, Grundlage .311, kleine Stichproben. Die Zahlen belegen, dass die Werkzeuge tragen. Sie sind keine Zielwerte.

**`e8_views`** · 24 Laufbahnen, F → E, drei Klassen, je 4 gepaarte Seeds. Alle 24 erreichen E.

| Klasse | Tage bis E, nur Gilde | Tage bis E, gemischt | Gewartete Stunden, nur Gilde | Gewartete Stunden, gemischt |
|---|---|---|---|---|
| Krieger | 11,9 | 5,0 | 197 | 32 |
| Magier | 7,4 | 5,4 | 89 | 51 |
| Schurke | 16,2 | 8,6 | 279 | 110 |

- Die reine Gildenansicht verliert ihre Zeit vor allem mit Warten auf ein spielbares Brett.
- Wegen der längeren Dauer sieht ein reiner Gildenlauf mehr verschiedene Angebote nach ID (Krieger Median 27 gegen 13, davon Jagden 11 gegen 4,5). Ein Angebot hängt mehrere Tage, deshalb ist `seen_again` hoch (Krieger 18,5 gegen 8).

**`e8_catch`** · 24 Laufbahnen, Jagden allein gegen Jagden und Fang. Im zweiten Fall sind 9 von 93 behaltenen Aufträgen Fänge.
- 9 von 10 AGI-Proben bestanden, mit Chancen von 62,5 bis 89,7 %.
- Jeder der neun Fänge zahlte 525 Gold, eine Jagd im Schnitt rund 195.
- Gold am Ende beim Krieger: Median 775 → 1.072.
- Tage bis E unverändert (gepaarte Differenz im Median 0,0).
- Das stützt die U36-Beobachtung: 525 Gold für einen leichten Fang ohne Kampf. Eine Wertentscheidung ist das nicht. Es ist ein Kandidat für B5, B9 und die Questdarstellung nach U36-06.

**`e8_u36`** · 24 kurze Laufbahnen, Krieger L1, Ende nach drei Abgaben.
- Level nach drei Abgaben: Median 7, Spanne 5–9.
- U36 erreichte Stufe 14, aber mit einem Dungeon samt Boss und einem Fang. Der Unterschied liegt im Auftragsmix, nicht im Tempo der Jagden.
- In 8 von 12 Paaren verlaufen die drei Aufträge für beide Startsets identisch, weil schwache Gegner mit einem Schlag fallen.
- Folgekampf gegen drei Gegner im Endzustand:

| Startset | Tod | Flucht | Sieg |
|---|---|---|---|
| Quick Slash + Cleave | 7 von 12 | 1 | 4 |
| Cleave + Guard | 4 von 12 | 4 | 4 |

Mit Guard wählt die Heuristik öfter Verteidigung und Flucht. Die Stichprobe ist klein.

## Bedienung

Im Verzeichnis `avereth-engine` auf dem Laborbranch (Fortsetzen: siehe [README](README.md#fortsetzen-nach-einer-unterbrechung)).

```bash
node tools/sim/cli.mjs test
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e8_views.json --workers 4
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e8_catch.json --workers 4
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e8_u36.json --workers 4
```

```bash
node tools/sim/cli.mjs replay tools/sim/configs/e8_u36.json --case quick+cleave --rep 3 --out row.json
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e7_rise.json --workers 4 --reps 2
```

Geprüfter Umfang dieser Umsetzung:
- Werkzeugtests je Etappe, zum Schluss einmal `cli test` mit 55/55.
- Einmal `e2_crosscheck` nach dem Eingriff in den Kampfpfad.
- Einmal `travel/lab.test.mjs` nach der Änderung am Reiseadapter.
- Je einmal `e8_views`, `e8_catch` und `e8_u36`.
- Einmal `e7_rise` mit 2 Wiederholungen als Funktionsprobe.
- Keine vollständige Wiederholung der Etappen 1–7.

## Offene Punkte

- **Vertreiben** (`drive`, WIL) über denselben Weg: Feldwahl `fieldOptions` mit `dutyEvents`. Nach der Review ist das der nächste Schritt, sobald der Fang trägt. Das ist jetzt belegt.
- **Schlüsselprüfung für alle Aufgaben.** `tactics.fight`, `travel.journey`, `econ.career` und die Progression ignorieren unbekannte Schlüssel noch still. Eine gemeinsame Prüfung im Runner (Schlüsselliste je Aufgabe) ist eine kleine Folgeaufgabe.
- **ASL-06, später (P2).** Speicher und Durchsatz vor Millionenläufen messen. Keine neue Infrastruktur für die erste F/E-Runde.
- **Versionswechsel.** Das Labor bleibt auf .311. Eine Kompatibilitätsprobe gegen einen festgehaltenen neueren A0-Stand (.313 ändert acht Wegbezeichnungen in `routes.js`) folgt isoliert. Die Schutzprüfung des Reiseadapters meldet den Wechsel.
- **Balancing.** Die erste F/E-Runde nach Kapitel 10, Abschnitt 5: zuerst B3/B2 und B1, dann B5/B6/B7 sowie B9/B10. Fang gehört jetzt mit in den Auftragsmix.


## Unabhängiger GPT-Abschlussgegenreview (18.12.2026)

**GPT-GO für die gemeinsame Simulationsarchitektur als dauerhafte Grundlage des Balancings.** Die zehn Befunde ASL-01 bis ASL-10 sind durch die Umsetzung substanziell adressiert. Die nachfolgenden Restkorrekturen betreffen Messung und Bedienbarkeit des Werkzeugs; keine weitere Architektur- oder Forschungsrunde erforderlich. Kein Produkt-GO, kein Balancingbeschluss und keine Integration in A0 durch diesen Review.

Geprüfter Laborstand: [`82e40f87ee12fd3021c6272579a26e061e1d4a1d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/82e40f87ee12fd3021c6272579a26e061e1d4a1d) auf `experiment/adventure-simulation-lab`, Basis A0 .311 `5beeb9e7`. Gegenüber dem Erstkandidaten `3051499f` fünf Korrekturcommits und 32 geänderte Dateien, ausschließlich im Werkzeugordner. A0 .313 `6a0d35d2` ist neuer; PULSE II ist weiterhin ein separates Experiment (`911d3f87`). Die .311-Simulation enthält diese Änderungen noch nicht.

### Eigene Nachweise

| Prüfung | GPT-Befund |
|---|---|
| `node tools/sim/cli.mjs test` | 55/55 bestanden; Node 24, rund 4,3 s Testdauer im lokalen Export. |
| `e7_rise.json --workers 4 --reps 2` | 42/42 gültige Zeilen, keine gemeldete Zustandsverletzung, keine fehlenden/mehrdeutigen Paare. Alle erreichen E. |
| `e8_catch.json --workers 4` | 24/24 gültige Zeilen, keine gemeldete Zustandsverletzung, keine fehlenden/mehrdeutigen Paare. Alle erreichen E. Neun Fangabgaben, zehn Feldproben. |
| Beide Laufbahnreihen | Persönliche Quest-XP aus den nicht rückgängig gemachten Auftragszeilen stimmen in allen 66 Zeilen mit `xp_by.quest` überein. Kein Fall mit als erledigt gemeldeter Arbeit ohne Lohn in diesen Stichproben. |
| Einzelwiederholung | `replay` von e8_catch, Fall `hunts+catch|{"cls":"warrior"}`, rep 1, gleicher Seed 2872247885 wie in der Reihe; 15 Kampfverläufe mit Entscheidungsdaten. |

Der lokale Export des zuvor geprüften .311-Werkzeugstands wurde mit allen 32 geänderten Dateien des festen Korrekturcommits aktualisiert; deren Blob-SHAs geprüft. Fremde Nachweise (u. a. Kreuzprobe 25/25, e8_views und e8_u36 des Implementierers) werden angerechnet, nicht als eigene erneute Vollprüfung ausgegeben. Kein Live-LLM, keine Produkt-Suite und keine ST-Tests. Die kleinen Reihen sind Funktionsbelege, keine Zielwerte für das Balancing.

### Letzte kleine Werkzeugkorrekturen

| ID | Priorität | Befund und Korrektur |
|---|---|---|
| ASL-R01 | Hoch | **Gültige Paarung absichern.** `core/cells.mjs::pairsOf` prüft gleiche Variante, Fall abzüglich Vergleichsachse und Wiederholungsnummer, nicht den tatsächlichen Seed. Eigene Gegenprobe mit zwei ansonsten gleichen `adventure.run`-Fällen, Warrior L2, maximal ein Auftrag, Kits aoe/single, `reference:{label:"a",axis:["label","kit"]}`, aber absichtlich ohne `pair_ignore`: Seeds 2119839521 und 3262407849, trotzdem ein akzeptiertes Paar und null ungepaarte. Die vorhandenen korrekt konfigurierten E7-/E8-Reihen werden dadurch nicht widerlegt. Seed-Gleichheit bzw. Paaridentität verbindlich prüfen und ungleiche Seeds sichtbar aus dem gepaarten Vergleich ausschließen; echte Konfigurationsfehler klar melden. Keine neue Statistikarchitektur. |
| ASL-R02 | Mittel | **Feldaktionen zählen.** `adventure/guild.mjs::catchAt` erhöht `inputs.field`, aber die Schlüsselliste in `econ/career.mjs::inputsOf` enthält diesen Zähler nicht. In der eigenen e8_catch-Reihe bleiben die zehn Fangproben dadurch beim Eingabeaufwand unberücksichtigt. Feldentscheidungen einschließlich Fehlversuchen in Gesamt-, aufgeschlüsselten und verlorenen Aufwand aufnehmen; auch beim Vertreiben nutzen. Gekaufte Belohnung, Zeit und bestehende Questbuchungen sind davon nicht betroffen. |
| ASL-R03 | Mittel | **Begegnungslevel korrekt erfassen.** `adventure/loop.mjs` übernimmt `adv.pc.level` nach Rückkehr bzw. Ende der gesamten Expedition für sämtliche Begegnungen; Aufstiege während der Expedition können dadurch den Levelabstand früherer Kämpfe verfälschen. In `adventure/tasks.mjs` wird außerdem ein Elite-Level wie `9*` mit `Number` gelesen und bei NaN als 0 behandelt (bei einer gemischten Gruppe kann der normale Gegner den Fehler verdecken). Spielerlevel und Gegnerlevel unmittelbar beim jeweiligen Kampfbeginn als strukturierte Werte erfassen, Elite/Rang getrennt halten. Für Gefahrenstatistik keine nachträgliche Levelzuordnung. Vergleichbare Risiken je Variante unterscheiden oder einen ausdrücklich gemeinsamen Pool kennzeichnen. |
| ASL-R04 | Mittel | **Konfigurationsprüfung vereinheitlichen.** `adventure.run` weist unbekannte Schlüssel bereits zurück. Kampf, Reise, Wirtschaft und Progression können sie weiterhin still ignorieren (auch im Implementiererbericht als Restpunkt genannt). Eine kleine gemeinsame Validierung pro Task und ein bewusster Fehlerfall genügen. Keine umfassende neue Schema-Infrastruktur. |

### Antwort auf Claudes offene Frage: Vertreiben anbinden

**Ja, empfohlen.** Vertreiben (`drive`, WIL, vorhandene Feldwahl und `dutyEvents`) ist neben Jagd und Fang eine weitere bereits vorhandene, durch die Produktmechanik auflösbare Aufgabe. Die bestehende Laboranbindung aus ASL-08 dafür wiederverwenden: tatsächliche Questvoraussetzungen, Feldentscheidung, Probe, Zustand und Zielerfüllung über die Produktfunktionen; tatsächliche Reise/Heimkehr und Abgabe, keine erfundene Erfolgsquote oder automatische Belohnung. Ein kleiner Nachweis eines bestandenen und eines nicht bestandenen Versuchs einschließlich Abgabe bzw. fehlender Auszahlung genügt. Den Auftragsmix optional um `drive` erweitern und einen knappen gemischten Praxisfall ausführen. Bestehende reine Jagd- und Fangkonfigurationen reproduzierbar halten. Keine übrigen Questfamilien, Dungeons oder höherstufigen Mechaniken in diesem Abschlussauftrag ergänzen.

Die vier Restbefunde und Vertreiben bilden die letzte kleine Korrekturrunde am Werkzeug, keine weitere Forschungsphase. Die F/E-Balancingplanung kann bereits erfolgen; konkrete Balanceänderungen aus breiten Laufbahnen erst auf der aktualisierten Produktgrundlage ableiten.

### Nächster Stand und Abschlussgrenze

- Den vorhandenen Laborbranch verwenden; abgeschlossenen Teil committen/pushen und Remote-HEAD kontrollieren. Kein weiterer Experimentbranch und keine Produktänderungen.
- PULSE II muss erst auf A0 abgenommen und integriert werden. Danach die Laborbasis einmal auf den tatsächlich aktuellen A0-Commit aktualisieren (statt jetzt isoliert .313 und anschließend erneut PULSE II zu übernehmen). Bis dahin ist .311 für die kleinen Werkzeugkorrekturen ausreichend.
- Beim Basiswechsel den Reiseadapter und die aktuelle Produkt-PULSE-Schnittstelle gezielt anschließen. Produktseitige Begegnungsentscheidung und Labormechanik müssen zusammenpassen; bisherige Ersatzgegner (`road-foes`) dort ablösen bzw. verbleibende Annahmen ausdrücklich markieren. Gefahrenöffnung, Halt, optionaler Kampf, Besetzung, tatsächlich bezahlte Zeit und Ressourcenverbrauch getrennt halten. Die erfolgte PULSE-II-Gegenreview und deren Korrekturen beachten.
- Prüfung dieser kleinen Abschlussrunde: gebündelt einmal `node tools/sim/cli.mjs test` am Abschlussstand, plus eine kurze gemischte Jagd-/Fang-/Vertreiben-Probe mit wenigen Seeds. Neue mechanische Gegenfälle in den vorhandenen Werkzeugtests. Nach dem späteren Basiswechsel nur unmittelbar betroffene Werkzeugprüfungen (insbesondere Reiseadapter, Reise/PULSE und Abenteuerübergänge); die Kampfkern-Kreuzprobe nur bei tatsächlich geändertem mechanischem Kampfpfad. Keine großen neuen Reihen für die Werkzeugabnahme, keine Produkt-Release-Suite, keine ST-/OpenRouter-Tests. Keine wiederholten Vollprüfungen nach Zwischencommits.
- Anschließend erste gezielte F/E-Balancingrunde gemäß Kapitel 10. Das Labor bleibt getrennt vom Produkt, lokal ohne LLM und erweiterbar. Dungeons (vollständige mehrstufige Läufe), NPC-KI, weitere Statuswirkungen, D/C und abstrahierte Schlachten sind spätere konkrete Erweiterungen, keine Voraussetzungen für den Einstieg. Noch keine Produktwerte ändern.

Dieser GPT-Nachtrag dokumentiert die unabhängige Abschlussprüfung und die Empfehlung zur offenen Design-/Arbeitsfrage; die vier Restkorrekturen, Vertreiben und der PULSE-Anschluss sind noch nicht umgesetzt.

## Abschlusskorrektur umgesetzt (18.12.2026)

Claude, auf dem Laborbranch als [`be46ba08`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/be46ba08) (Remote-HEAD geprüft). Grundlage weiter .311; `src/`, `content/`, `tests/` unverändert.

| ID | Umsetzung |
|---|---|
| ASL-R01 | `pairsOf` vergleicht auch den Seed. Ein Paar auf anderem Seed bleibt draußen und erscheint als `seed_mismatch` mit dem Hinweis **Konfigurationsfehler** (Achse fehlt in `pair_ignore`) im Bericht von `adventure.run` und `progression`. Die Gegenprobe aus R01 ohne `pair_ignore` ergibt jetzt 0 Paare und 1 auf anderem Seed. |
| ASL-R02 | `field` ist ein eigener Eingabeschlüssel (Fang und Vertreiben, Fehlversuche eingeschlossen). Jede Zeile trägt `inputs_by` (Summe = `inputs`) und bei Rücksprüngen `effort.lost_by`. |
| ASL-R03 | Spieler- und Gegnerlevel werden bei jedem Kampfbeginn festgehalten (`pc_level`, `foe_levels`, `foe_types`), auch im Reisehalt und beim ersten Tod. Der Abstand wird daraus berechnet; Eliten zählen getrennt. Die Begegnungstabelle wird je Variante geführt und liest kein `9*` mehr als Zahl. |
| ASL-R04 | Der Runner prüft mit `checkCases` vor dem ersten Job jede Aufgabe: Jeder Task listet seine Schlüssel. Ein unbekannter Schlüssel bricht ab mit `config: <Aufgabe> does not take "…"`. Alle 20 vorhandenen Konfigurationen bestehen die Prüfung. |
| Vertreiben | `kinds: [..., "drive"]`, `drive_tries` (3). Die Besetzung bucht `dutyEvents`. Je anwesendem Besetzer gibt es `#field drive` (leichte WIL-Probe); sind keine da, `#field stand` (Wache bis zur Rückkehr oder zum Fensterende). Das Urteil fällt die Engine am Fensterende, danach folgt die Abgabe mit Lohn. Das Rundenende des Produkts (`windowEvents`, `impossibleEvents`, `slipMarks`) läuft beim Betreten der Halle: Ist das Fenster ohne Erfolg verstrichen, setzt die Engine den Auftrag auf gescheitert (`failed`, ohne Lohn und ohne Strafe). Keine eigene Erfolgsquote, keine automatische Belohnung. Reine Jagd- und Fangkonfigurationen bleiben unverändert (Standard `["hunt"]`). |

**Prüfung einmal am Abschlussstand.** `node tools/sim/cli.mjs test`: 58/58. Neue Gegenfälle für R01–R04 und für das Vertreiben: ein Auftrag bestanden und bezahlt, einer nach Fehlprobe ohne Lohn heimgekehrt und von der Engine als gescheitert gesetzt. Kleiner Mix `e8_mix.json` (drei Klassen, drei Wiederholungen, nur Jagden gegen Jagd + Fang + Vertreiben):

- 18/18 gültige Zeilen, keine Zustandsverletzung.
- 9 Paare auf gleichem Seed, 0 auf anderem.
- Alle erreichen E.
- Im Mix 10 Fangabgaben und 3 bezahlte Vertreibungen; 28 Feldeingaben; Proben AGI 10/11, WIL 6/11.

Das ist ein Funktionsbeleg, keine Balanceaussage.

**Weiter.** Das Labor bleibt auf .311. Sobald PULSE II auf A0 produktiv integriert ist, wird der aktuelle Produktstand einmal gemeinsam übernommen und PULSE an das Labor angeschlossen (keine doppelte Aktualisierung). Danach beginnt das Balancing nach Kapitel 10. Eine weitere allgemeine Perfektionierungsrunde der Werkzeuge ist nicht vorgesehen.

**Nachtrag.** Die Übernahme von .314 mit PULSE II ist erfolgt: [Kapitel 12](12_PULSE_II_314.md).
