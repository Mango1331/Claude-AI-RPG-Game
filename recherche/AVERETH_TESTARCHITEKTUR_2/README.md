# Testarchitektur 2.0 · Produktstand .304

**Nachtrag vom 18.12.2026** · [Integration .311](06_INTEGRATION_311.md): Release 1.067/1.067 in 161 Dateien ohne Ausnahmen, ST-Browserprüfung des Siegfensters OK.

**Nachtrag vom 18.12.2026** · [Referenzabnahme .310](05_REFERENZ_310.md). Die beiden offenen Fälle aus §7 sind geklärt. Release und isolierte ST-Kampagne sind ohne Ausnahmen grün. Der folgende Bericht dokumentiert .304.

**17.12.2026 · Auf A0 integriert: `experiment/211-openrouter-helper-single-runner` @ `15c56899` (.304, §7).** Entwickelt
auf [`experiment/testarchitecture-2`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/testarchitecture-2),
Bericht zum Stand `b8eb426b`. Kein Produktcode geändert (`src`, `content`, `lorebook`, `presets`, `regex`, `schemas`,
Einstieg identisch mit `a4b83ba0`). Keine Modellaufrufe. Profile, Themen und Regeln stehen in
[`avereth-engine/docs/TESTS.md`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/experiment/211-openrouter-helper-single-runner/avereth-engine/docs/TESTS.md).

**Gegenreview, Nachtrag und GO:** [02 · GPT-Gegenreview](02_GPT_GEGENREVIEW.md) · [03 · Nachtrag](03_NACHTRAG_GEGENREVIEW.md) ·
[04 · GPT-Abschlussgegenreview mit GO](04_GPT_ABSCHLUSSGEGENREVIEW.md). Der Nachtrag
umfasst TA2-01 bis TA2-03. Danach steht der Kandidat auf `15c56899`: bekannte Fehler nur mit exakter Signatur,
HU-07/HU-08 in `handel_stufe3`, Runindex und alte Runner gekennzeichnet.

## 1 · Vorher und nachher

| | vorher (A0 `a4b83ba0`) | nachher (`e9f7665b`, Messstand) |
|---|---|---|
| Profile | 12 (`quick`, `current`, `core`, `ui`, `replay`, `history`, `host`, `release`, `tools`, `legacy`, `deep`, `all`) sowie `replay:check` und `replay:modern` | 2: `quick` (Kurzsatz, Themen oder Dateien) und `release` (= `npm test`) |
| Testdateien | 676 (675 `*.test.js` und `reference_test.js`); davon 616 in Release | 155, alle in Release; 22 in Quick |
| Release-Umfang | 5.081 Node-Tests, Batch-Vergleich (2.235 Fälle), Modern-Vergleich (298 Fälle) | 1.024 Node-Tests, keine Korpusvergleiche |
| Release-Laufzeit | **322,0 s**: Node 214,0 s, Batch 93,1 s, Modern 14,9 s | **65,1 s** |
| Release-Ergebnis | rot: 60 Tests (38 veraltete Erwartungen, 22 vorbestehend), Batch und Modern mit offenen Fällen | 1.021 bestanden, 2 bekannte Fehler, 1 Fehler in einer eigenen Anpassung (§4) |
| Quick | 22 Dateien, nicht gemessen | 22 Dateien, 228 Tests, **5,2 s**, OK mit 2 bekannten Fehlern |
| `tests/` im Repository | 998 Dateien, 49,7 MB | 228 Dateien, 8,1 MB |

**Messung.** Cloud-Container, 4 CPUs, Node 22.23.5. Jeder Lauf einmal, ohne parallele Prozesse. Der alte Release lief
am unveränderten A0 (nur der Reporter war lokal für Dateizeiten instrumentiert, nicht committet). Der neue Quick und der
neue Release liefen am sauberen Stand `e9f7665b`.

Die längste Datei ist `tests/ui/stage_living_browser.test.js`, ein Browserlauf durch die lebendige Welt mit etwa 45 s
(Dateizeit am Basislauf). Sie setzt die Untergrenze der Release-Laufzeit. Sie bleibt, weil sie Bühne, Welt und
Speicherung im echten Browser zusammen prüft.

## 2 · Vorgehen

- **Auswahl nach Themen.** Keine Einzelinventur. Bestand nach Verzeichnis, Namensfamilie und Änderungsdatum gruppiert.
  Behalten: moderne Fachprüfungen ab der Spielbühne, besonders Handel, Questfamilien, Kampf, Atlas und Bühne. Dazu
  wenige ältere Dateien für Kernregeln, Spielerhoheit, Verträge und Save-Integrität. Archiviert: Bereiche, deren Schutz
  heute moderne Tests tragen oder deren Erwartung einem überholten Vertrag folgt.
- **Abhängigkeiten.** Per Laufzeit-Trace der Dateizugriffe aller behaltenen Tests ermittelt, dazu die statischen Importe
  des isolierten ST-Smokes. Eingabedaten bleiben an ihrem festen Pfad (§3.2).
- **Messläufe.** Erst nach der gesamten Konsolidierung lief Quick einmal, dann Release einmal. Danach wurde nur die eine
  betroffene Datei wiederholt.

## 3 · Archiv

Der vollständige Bestand ist der Archivstand **`a4b83ba0`**. Er ist A0-HEAD .304 und der Elterncommit der Archivierung
`ba4fc7f6`; damit bleibt er über A0 und den Kandidaten erreichbar. Der lokale Tag `archiv/testarchitektur-1-304` konnte
aus der Arbeitsumgebung nicht gepusht werden (HTTP 403 des Git-Proxys). Er ist entbehrlich; ein Push von einem anderen
Rechner wäre nur eine Lesemarke. Wiederherstellung:

```bash
git restore --source=a4b83ba0 -- avereth-engine/tests/v4/bossloot193.test.js
```

### 3.1 Archivierte Bereiche

Vollständige Liste mit Kategorie und Größe: [archiv_dateien.tsv](archiv_dateien.tsv) (801 Pfade, 521 Testdateien,
41,9 MB). Die 521 sind 520 Dateien `*.test.js` und `reference_test.js`.

| Kategorie | Dateien | Testdateien | Inhalt |
|---|---|---|---|
| `build_regression_v4` | 406 | 313 | Build-Regressionen: `patch*`, `fix*`, `r27x`–`r28x`, `c66x`, `npc*`, `pulse*`, `gen35`, `live_*`, `k1_*`, `arch2/3`, `planner_c*`, `continuity21x` u. a. mit Fixtures |
| `replay_vor_buehne` | 114 | 69 | Replay-Fachtests mit mechnt-, nutzertest-, g23-, location-, movement- und user19-Daten; die drei historischen Sollvergleiche (`reference_test.js`) |
| `usertest_vor_buehne` | 68 | 56 | Regressionen aus persönlichen Usertests bis User31/.289 (vor der Bühne .290), z. B. user05–user12, user29/30, `u28_*`, `r283_user23/24`, `r287_user26_chain` |
| `v3_legacy` | 43 | 30 | V3-Testruns `testrun_v1`–`v12`, Szenarien, V3-Unit-Tests (HUD, Intent, Report, Kontext, Lorebook) |
| `werkzeugtests_alter_runner` | 42 | 39 | Tests des alten Live-Runners, `tests/p0`, Berichts- und A/B-Werkzeuge |
| `modern_korpus` | 35 | – | Modern-Korpus (298 Fälle) |
| `werkzeuge_korpusvergleich` | 30 | – | `tools/corpus`, `tools/trade_compare`, `tools/replay/modern*.mjs`, Korpus- und Kettenwerkzeuge |
| `ui_altbestand` | 21 | 14 | UI vor der Bühne: `e2`, `e5`, `e9`, `e11_perf`, `hud01/07/10`, `r276`/`r277`, `ui1_*` |
| `zielkorpus_originale` | 16 | – | Originale des Zielkorpus für `tools/corpus` |
| `batch_referenz` | 15 | – | Goldreferenz `tests/replay/reference` (Batch, angenommene Fälle, arch5) |
| `batch_korpus` | 10 | – | Batch-Korpus (2.235 Fälle) |
| `eval_alt` | 1 | – | nicht mehr gelesene Auswertungsdaten |

Die Grenze der Spielbühne folgt den Produktständen: Die erste Bühne kam mit .290 (`experiment/290-ui-stage`, User32/33),
in A0 mit .291. Die Originale aller persönlichen Usertests in `testrun_10b/` auf main bleiben unverändert.

### 3.2 Bewusst erhaltene Eingabedaten

Einige Daten archivierter Tests bleiben an ihrem festen Pfad. Moderne Tests oder der isolierte ST-Smoke lesen sie;
`tools/st_live/run_c.mjs` importiert alle Smoke-Module beim Start, auch die historischen. Betroffen sind unter anderem:
- `tests/v4/fixtures/` mit 23 Dateien, darunter user01–user30;
- `tests/replay/naturtest/`, `tests/replay/user18/`, `tests/replay/corpus191/`;
- `tests/eval/`, `tests/testrun_v12/gold_v4.json` und `p0_out/`.

Vollständige Liste in `docs/TESTS.md` §5. `tools/replay/replay.mjs` bleibt als Bibliothek für `hud_matrix_smoke.mjs`
und `naturtest.mjs`. `tools/st_live` und die Naturtest-Kampagnen sind unverändert.

## 4 · Aktive Suite

Jede Testdatei steht in `tests/suite.json` genau einmal unter einem Thema. Das Thema nennt seinen Schutz.

| Thema | Dateien | Schutz |
|---|---|---|
| Regeln | 15 | Schadenskette, Initiative, XP und Stufen, Attribute, Suche und Jagd, Geometrie, Gruppenanteile, Lernen, Munition, Lager und Wache, Inhaltsintegrität |
| Spielerhoheit | 4 | Planner-Wächter, Aktionseingabe, Firewall: nichts handelt oder bucht für die Figur ohne den Spieler |
| Handel | 23 | Stufen 0–3, Richtpreise, Zahlung, Ankauf, Quittung, Warenkorb, Dienste, Handels-HUD, keine Doppel- oder Fremdbuchung |
| Quests | 13 | Questfamilien, Fristen, Feldarbeit, Brett, Anmeldung, Dungeon-Lebenszyklus, Gildenbühne |
| Kampf | 19 | Kampfregie, Zielwahl, Gegnerzug, Zeitleiste, Duell, Bühnenkampf |
| Welt | 21 | Lebendige Welt, Ort und Unterkunft, Personenidentität, Erzählerkontext, Atlas, Routen, Reise, Straßenpuls |
| Save | 9 | Standardkampagne, Speichern und Laden, Fold, Aktionspersistenz, Verlauf, Fail-soft, Projektion |
| Verträge | 3 | Planner-, Extractor- und Zeilenverträge |
| Bühne | 40 | UI-Funktionen: Hub, Zugkarte, Aufträge, Inventar, Wachstum, Gruppe, Personen, Atmosphäre, Eingabe |
| Host | 1 | Schutz der isolierten ST-Sandbox |
| Werkzeuge | 7 | Profilwerkzeug, Naturtest-Kampagnen, Kampfsimulator |

**Angepasste Erwartungen** nach [Handelsarchitektur 17 §1](../AVERETH_HANDELSARCHITEKTUR/17_TESTANPASSUNGSBEDARF.md),
nur in behaltenen Dateien:
- `ap07_lodging_identity` (2), `arch5_gegenproben` C und E sowie `d3_trade` #31 erzählen den Richtpreis (Bett 7).
  Buchung, Schlaf und Zahlung bleiben geprüft.
- `arch1_offers` (5) erwartet für ein ersetztes Angebot die Anfrage ohne Preis (`pending`, `no_price`). Gezahlt wird
  weiterhin nichts.
- Im Release-Lauf war ein Folgeassert in Gegenprobe C noch auf 4 Gold. Er war vorher nie erreicht worden. Nach der
  Korrektur auf 7 lief die Datei einzeln mit 6/6 grün.

Die übrigen 32 veralteten Erwartungen und 20 vorbestehenden Fehler aus Kapitel 17 liegen in archivierten Dateien.

**Bekannte Fehler** (`tests/suite.json` → `bekannte_fehler`). Sie werden getrennt gemeldet und lassen ein Profil nicht
scheitern, seit dem Nachtrag nur mit exakter Fehlersignatur ([03 §1](03_NACHTRAG_GEGENREVIEW.md#1--ta2-01-bekannte-fehler-nur-mit-exakter-signatur)).
Ein neuer Fehler lässt es scheitern, auch ein anderer Fehler desselben Tests, ebenso ein Eintrag, der nicht wie
dokumentiert auftritt. Beide Fälle sind seit
vor A0 `e9929a83` rot, ihre Ursache ist offen: Produkt oder Erwartung.
- `living_world` Scarp Hold: Nach dem Abstieg hat der erste Begegnungsplatz 0 statt 3 Gegner im Spiel.
- `quest_families`: Der Fußweg von der Gildenhalle zum Questort bucht 5 statt 15 Minuten. Die Fristprüfung hängt an
  dieser Dauer.

## 5 · Bekannte Abdeckungslücken

Für diese Bereiche ist die eigene Fachprüfung archiviert. Aktive Tests berühren sie nur am Rand. Bei der nächsten
Änderung am Bereich gezielt eine Fachprüfung ergänzen oder die archivierte Datei wiederherstellen und anpassen.

| Bereich | archivierte Prüfung |
|---|---|
| Schleichen, auch in der Gruppe | `r277_stealth_party`, `fix156_stealth_manner` |
| Tod im aktiven Kampf, passive Regeneration | `user29_ap4_active_death`, `user29_ap3_regen_passive` |
| Bossbeute | `bossloot193` |
| Flächenangriffe und Kampfregeln aus Design 148 | `patch_aoe116`, `design148_combat` |
| Gruppenanteile und Gruppenzeilen über `r280_party` hinaus | `k279_party`, `r277_party_share`, `user29_ap1_party_line` |
| Grenzen der Reparatur fehlerhafter Planner-Zeilen | `arch1_p_errors` |
| XP-Multiplikator neuer Kampagnen | `user30_ap6_xp_multiplier` |
| Lorebook-Struktur | `unit/lorebook` |
| Verhaltensgleichheit über rund 2.500 historische Eingaben | Batch- und Modern-Vergleich; Ersatz durch aktuelle Aufnahmen mit `npm run campaign -- engine/replay` |
| Historische ST-Modi im alten Vertrag | `campaign277`, `campaign278`, `finance`, `growth274`, `pilot01` (schon vorher offen) |

## 6 · Künftige Verwendung

- **Entwicklung:** `npm run test:quick -- <Thema|Datei>` für den betroffenen Bereich; `npm run test:quick` als kurzer
  Gesamtcheck.
- **Abschluss:** `npm run test:release` einmal am Abschlussstand, dazu gezielt `npm run smoke:st:isolated`.
- **Spielprüfung:** Naturtests mit `npm run campaign`; Aufnahmen offline mit `verify`, `engine` und `replay` prüfen.
  OpenRouter-Läufe nur mit Freigabe.
- **Neue Tests:** als Fachprüfung im passenden Thema eintragen, nicht als Regressionsdatei je Build oder Usertest.
  Keine Wortlautprüfungen, außer der Wortlaut ist der Vertrag.
- **Produktfehler:** mit Befund in `bekannte_fehler` dokumentieren, nicht den Test abschwächen.
- **Integration:** erfolgt am 17.12.2026 (§7).

## 7 · Integration

Auf Nutzerauftrag und nach dem [GPT-GO](04_GPT_ABSCHLUSSGEGENREVIEW.md) wurde A0 per Fast-Forward von `a4b83ba0` auf
`15c56899` gesetzt. Es gab keinen Force-Push und keinen Merge-Commit. Vorher geprüft: A0 remote unverändert, Diff in den
Produktpfaden leer.

Wie beauftragt liefen keine erneute Vollsuite und keine Browser-Matrix. Am integrierten, sauberen Stand lief einmal
`npm run test:quick`: 22 Dateien ohne Browserprüfung, 231 Tests, 229 bestanden, 2 bekannte Fehler mit exakter Signatur,
Status OK, 4,9 s. Die Belege bleiben getrennt:
- Release-Messung am Testkandidaten `e9f7665b`: 65,1 s;
- gezielter Nachtrag: [03 §5](03_NACHTRAG_GEGENREVIEW.md#5--prüfung-des-nachtrags);
- dieser Quick-Lauf.

Keine Produkt- oder Installationsfreigabe. Offen bleiben die Abdeckungslücken aus §5 und die beiden bekannten Fehler.
Die ST-Befunde Swipe/N9 werden bei der nächsten realen Hostprobe beobachtet.
