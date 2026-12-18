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
