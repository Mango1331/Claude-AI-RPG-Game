# Tests der Avereth Engine · Testarchitektur 2.0

Stand 17.12.2026, Produkt .304 (Engine `4.3.0-c.6.6.304`). Die frühere Architektur ist archiviert (§5): zwölf Profile,
Batch- und Modern-Korpus, historische Sollvergleiche. Bericht und Messung auf `main`:
`recherche/AVERETH_TESTARCHITEKTUR_2/`.

Desktop mit normalem und geteiltem Fenster ist das Ziel. Kleine Spiel- und Animationsflächen bleiben relevant. Es gibt
keine Smartphone-, Tablet- oder Touch-Pflicht. Nach einem Produktwechsel beginnt eine neue Kampagne. Alte
Speicherformate und Migrationen sind keine Pflicht. Innerhalb derselben Version bleiben Save/Reload, Fold, Edit, Swipe,
Regenerate, Kampagnentrennung und lange Verläufe verbindlich.

## 1 · Profile

| Befehl | Umfang und Einsatz |
|---|---|
| `npm run test:quick` | Kurzer Schutzsatz: 22 Dateien über alle Kernthemen. Entwicklungsprüfung, keine Abnahme. |
| `npm run test:quick -- handel kampf` | Ganze Themen aus `tests/suite.json`. |
| `npm run test:quick -- tests/v4/quest_field.test.js stage_atlas` | Einzelne Dateien: Ein vollständiger Pfad trifft genau eine Datei, sonst gilt eine Teilzeichenfolge. Treffer werden vereinigt, jeder Filter muss treffen. |
| `npm run test:release` (= `npm test`) | Alle aktiven Testdateien, ungefiltert, in einem `node --test`-Lauf. Abschließender Node-Nachweis. Hostintegration zusätzlich gezielt (§6). |

Gemessen am 17.12.2026 (4 CPUs, Node 22), Stand `e9f7665b`:

| Profil | Dateien | Tests | Laufzeit |
|---|---|---|---|
| `test:quick` | 22 | 228 | 5,2 s |
| `test:release` | 155 | 1.024 | 65,1 s |
| früher `test:release` (A0 `a4b83ba0`) | 616 + 2 Korpusvergleiche | 5.081 + 2.533 Korpusfälle | 322,0 s |

Die längste Datei ist `tests/ui/stage_living_browser.test.js`, ein Browserlauf durch die lebendige Welt mit etwa 45 s.
Sie bestimmt den größten Teil der Release-Laufzeit. Am gleichen unveränderten Stand genügt `test:release`; seine
Teilmengen nicht zusätzlich ausführen.

`--list` zeigt die Auswahl mit Thema. `--json` liefert einen kompakten Bericht mit Git-Stand, lokaler Änderung, Version,
Dauer, Zählern, bekannten und neuen Fehlern. Fehlerstatus sind `failed`, `aborted`, `incomplete` und `stale`. Das gilt
auch bei Skip, TODO, fehlendem Prozessstatus oder unvollständiger Dateimeldung. Details bei Bedarf mit
`node --test tests/…test.js`. Browser verwenden einen expliziten `AVERETH_CHROMIUM_EXECUTABLE`, sonst Playwright oder
ein erkanntes System-Chromium.

## 2 · Themen

`tests/suite.json` ordnet jede Testdatei genau einem Thema zu und nennt, was das Thema schützt.
`tests/unit/test_profiles.test.js` prüft, dass keine Datei fehlt, doppelt steht oder ohne Thema ist.

| Thema | Dateien | Schutz |
|---|---|---|
| `regeln` | 15 | Schadenskette, Initiative, XP und Stufen, Attribute, Suche und Jagd, Geometrie, Gruppenanteile, Lernen, Munition, Lager und Wache, Inhaltsintegrität |
| `spielerhoheit` | 4 | Nur der Spieler handelt für seine Figur; Planner-Wächter, Aktionseingabe, Firewall gegen Antwort-Buchungen |
| `handel` | 23 | Handelsstufen 0–3, Richtpreise, Zahlung, Ankauf, Quittung, Warenkorb, Dienste, Handels-HUD; keine Doppel- oder Fremdbuchung |
| `quests` | 13 | Questfamilien, Fristen, Feldarbeit, Brett, Anmeldung, Dungeon-Lebenszyklus, Gildenbühne |
| `kampf` | 19 | Kampfregie, Zielwahl, Gegnerzug, Zeitleiste, Duell, Bühnenkampf |
| `welt` | 21 | Lebendige Welt, Orte und Unterkunft, Personenidentität, Erzählerkontext, Atlas, Routen, Reise, Straßenpuls |
| `save` | 9 | Standardkampagne, Speichern und Laden, Fold, Aktionspersistenz, Verlauf, Fail-soft, Projektion |
| `vertraege` | 3 | Planner-, Extractor- und Zeilenverträge der Modelle |
| `buehne` | 40 | UI-Funktionen der Spielbühne: Hub, Zugkarte, Aufträge, Inventar, Wachstum, Gruppe, Personen, Atmosphäre, Eingabe |
| `host` | 1 | Schutz der isolierten SillyTavern-Sandbox |
| `werkzeuge` | 7 | Profilwerkzeug, Naturtest-Kampagnen (Aufnahme, Preflight, Spielerprofil), Kampfsimulator |

Der Kurzsatz `quick` enthält aus jedem Kernthema eine oder mehrere zentrale Dateien. Beispiele: `rules`, `v4_agency`,
`handel_stufe3`, `quest_families`, `kampfregie`, `living_world`, `campaign_current`, `contracts`, `stage_atelier`,
`stage_atlas`.

## 3 · Bekannte Fehler

`tests/suite.json` → `bekannte_fehler` listet rote Prüfungen mit dokumentiertem, nicht behobenem Befund. Jeder Eintrag
nennt `datei`, den exakten Testnamen, `signatur` und `befund`.
- Die Signatur liefert `tools/test_reporter.mjs` je Fehlschlag ohne absoluten Pfad: Fehlerart und Code, bei Assertions
  Operator, `actual` und `expected`, dazu die Zeile der Testdatei (`at`). Sie wird aus dem echten Fehlschlag übernommen.
- Nur ein Fehlschlag mit genau dieser Signatur gilt als „bekannt“ und lässt ein Profil nicht scheitern.
- Jeder weitere Fehler lässt es scheitern, auch ein anderer Fehler desselben Tests (GPT-Gegenreview TA2-01).
- Tritt ein gelisteter Fall nicht wie dokumentiert auf (bestanden, umbenannt, andere Signatur), ist der Status `stale`
  bzw. bei anderem Fehler `failed`; dann den Eintrag prüfen. Verschiebt eine Änderung an der Testdatei die Zeile, wird
  der Eintrag rot, bis `at` nachgetragen ist.
- Produktfehler werden dort dokumentiert, nicht durch Abschwächen des Tests verdeckt.

Stand .310 ist die Liste leer. Der Kampftest in Scarp Hold beginnt im nahen Ashbridge. Ein eigener
Fall prüft die bereits durch eine andere Gruppe erledigte Begegnung bei langer Anreise aus Alderwatch.
Der Weg von der Gildenhalle zur Stadtmitte folgt dem Stadtplan (5 Minuten). Der Fristtest prüft Minute 4
und 5 einschließlich der gespeicherten Ereignisse. Die Erkennung bekannter Signaturen wird mit einem
synthetischen Fehler geprüft.

## 4 · Tests ergänzen

- **Neue Testdatei:** unter `tests/` anlegen und in `tests/suite.json` genau einem Thema zuordnen. In `quick` nur
  aufnehmen, wenn sie einen Kernschutz in wenigen Sekunden prüft.
- **Prüfen, was geschützt werden soll:** mechanische Regel, Buchung, Zustand, Bedienfunktion, Save-Integrität,
  Spielerhoheit. Keine Prüfung auf wörtliche Erzähler- oder Prompttexte, außer der Wortlaut selbst ist der Vertrag.
- **Bevorzugt** am bestehenden Thema ergänzen statt einer neuen Regressionsdatei je Build oder Usertest.
- **Fehler aus einem Spieltest** als kleine Fachprüfung des betroffenen Themas prüfen, nicht als Kopie des ganzen
  Verlaufs.
- **Archivierte Prüfung gebraucht?** Einzeln wiederherstellen (§5), am heutigen Vertrag ausrichten, einem Thema
  zuordnen.

## 5 · Archiv

Der vollständige Testbestand vor dieser Umstellung ist der Archivstand `a4b83ba0` (A0-HEAD .304, zugleich
Elterncommit der Archivierung `ba4fc7f6` auf `experiment/testarchitecture-2`). Die lokale Marke dafür heißt
`archiv/testarchitektur-1-304`; der Push des Tags wurde aus der Arbeitsumgebung abgewiesen. Wiederherstellung einzelner
Dateien oder Verzeichnisse:

```bash
git restore --source=a4b83ba0 -- avereth-engine/tests/replay/reference
```

Archiviert und aus der aktiven Architektur entfernt:
- Batch-Korpus (`tests/replay/corpus`, 2.235 Fälle) mit Goldreferenz (`tests/replay/reference`);
- Modern-Korpus (`tests/replay/modern`, 298 Fälle);
- Vergleichswerkzeuge `tools/corpus` und `tools/trade_compare`;
- die Korpus- und Kettenwerkzeuge in `tools/replay`, darunter `modern.mjs`, `modern_rules.mjs`, `build_corpus.mjs`,
  `build_modern.py` und `build_naturtest.mjs`;
- Replay-Fachtests und Usertest-Regressionen vor der Spielbühne (bis User31/.289) mit ihren Fixtures;
- V3-Testruns und Szenarien;
- historische Build-Regressionen (`patch*`, `fix*`, `r27x`–`r28x`, `c66x`, `npc*`, `pulse*` u. a.);
- UI-Altbestand vor der Bühne;
- Werkzeugtests des alten Live-Runners.

`tools/replay/replay.mjs` bleibt als Bibliothek, weil der isolierte ST-Smoke (`hud_matrix_smoke.mjs`) und
`tools/replay/naturtest.mjs` sie verwenden. Ihr CLI-Vergleich gehört zu keinem Profil mehr.

**Eingabedaten mit festem Pfad** bleiben, obwohl ihre ursprünglichen Tests archiviert sind. Gelesen werden sie von
aktiven Tests oder beim Import des isolierten ST-Smokes (`tools/st_live/run_c.mjs` und seine Module):
- `tests/v4/fixtures/` (unter anderem user01–user30, `user_qol161`, `manual154_stealth`, `pilot01_npc_pulse`);
- `tests/replay/naturtest/`, `tests/replay/fixtures/nutzertest/P3-W-43001-N8.json.gz`,
  `tests/replay/user18/original.json.gz`, `tests/replay/corpus191/w191.json.gz`;
- `tests/eval/`, `tests/corpus/target/klassifikation.json`, `tests/testrun_v12/gold_v4.json`, `tests/legacy_world.json`;
- `tests/ui/fixtures/scenarios.json.gz` und die eingecheckten Dateien in `p0_out/`.

Für Experimente Kopien verwenden. Historische Befunde stehen in der
[Forschung](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/main/recherche/AVERETH_TESTKONSOLIDIERUNG) und in
der Git-Historie.

## 6 · Spielprüfung und Hostintegration

- **Naturtests und Offline-Replay** sind die Grundlage künftiger Spielprüfungen: `npm run campaign` nach
  [KAMPAGNEN.md](KAMPAGNEN.md).
  - `demo`, `battle` und die gezielten Bedienproben zeichnen lokal ohne Modellkosten auf.
  - `verify`, `engine` und `replay` prüfen eine Aufnahme offline.
  - OpenRouter-Läufe (`live`, `resume`) sind kostenpflichtig und brauchen eine gesonderte Freigabe.
- **Isolierte ST-Sandbox** ([ST_SMOKE_ISOLATED.md](ST_SMOKE_ISOLATED.md)) mit Mockprovider, Projektkarte und Testdaten.
  Für Abnahmen sind nur `smoke:st:isolated`, `smoke:st:check` und `smoke:st:clean` zugelassen. Direkte Hostskripte
  können Testchats im konfigurierten ST löschen. **Nie auf persönliche Daten richten.**
- `npm run smoke:st:isolated` spielt `campaign_current`: Start, Gilde, Party, Reise, Kampf, Speichern, Neuladen,
  Fortsetzung, Swipe, Regenerate und Edit. Das Node-Gegenstück ist `tests/v4/campaign_current.test.js`.
- **Einzelne Bedienwege** mit `--mode`, zum Beispiel `stage`, `atmosphere` oder `kampfregie,kommentar`. Die Modusliste
  steht in `tools/st_live/isolated.mjs`.
  - Ältere Modi mit Plänen im alten Vertrag sind offen und nur auf Anforderung umzustellen: `campaign277`,
    `campaign278`, `finance`, `growth274`, `pilot01`.
- `npm run smoke:browser` ist der separate Browser-Smoke.
- **Historische Runner, kein Teil der Testarchitektur:** der Einzel- und Batch-Runner vor der Spielbühne mit
  `live:st`, `live:st:openrouter`, `live:st:batch`, `live:st:npc`, `live:st:npc-eval`, `live:st:check` und
  `live:st:selftest` ([LIVE_RUNNER.md](LIVE_RUNNER.md)), dazu das direkte Hostskript `smoke:st:c` (`smoke:st` und
  `smoke:st:v4` für Runtime V3 und Pfad A sind mit .305 entfernt). Die übrigen Skripte bleiben eingetragen. Die alten Werkzeuge nennen sie in ihren Wiederaufnahme-Hinweisen, und
  Teile ihrer Module nutzt die Naturtest-Kampagne mit. Für neue Spielprüfungen gilt `npm run campaign`.
- **Messwerkzeuge, keine Profile:** der Kampfsimulator (`npm run sim:combat`) und die Brettmessung
  (`node tools/quests/board.mjs --seeds 300`).
