# Tests der Avereth Engine

## Auswahl bis zur ausdrücklichen Beta-Entscheidung

Desktop mit normalem und geteiltem Fenster ist das Ziel. Kleine Spiel- und Animationsflächen bleiben relevant. Es gibt keine Smartphone-, Tablet- oder Touch-Pflicht. Nach Produktwechsel beginnt eine neue Kampagne. Alte Speicherformate und Migrationen sind keine Pflicht. Innerhalb derselben Version bleiben Save/Reload, Fold, Edit, Swipe, Regenerate, Kampagnentrennung und lange Verläufe verbindlich.

| Befehl | Umfang und Einsatz |
|---|---|
| `npm run test:quick` | Fester Entwicklungssatz mit 22 Dateien für Kernregeln, Kontinuität, lebendige Welt, Bühne und Verträge. Keine Abnahme. |
| `npm run test:quick -- tests/v4/pulse_a.test.js stage_atelier` | Eigene Auswahl anstelle des Satzes. Vollständige Testpfade treffen genau eine Datei, sonst gilt eine Teilzeichenfolge. Mehrere Treffer werden vereinigt. Jeder Filter muss treffen. |
| `npm run test:core` oder `npm run test:ui` | Gezielte Mechanik oder Darstellung. Auch mit Filtern. |
| `npm test` | Core, UI und fachliche Replay-Tests im aktuellen Profil. |
| `npm run test:history` | Drei historische Sollvergleiche und die Fachprüfungen derselben Dateien. |
| `npm run test:host` | Sandbox-Schutz. Für echte Hostintegration zusätzlich gezielt `npm run smoke:st:isolated`. |
| `npm run test:replay` | Beide Korpora und Replay-Tests für Eingriffe in Modellverträge und Verarbeitung. |
| `npm run test:tools` oder `npm run test:legacy` | Geänderte Testwerkzeuge bzw. V3-Pfade. |
| `npm run test:release` | Core, UI, Replay, Host-Schutz und beide Korpora. Abschließender Produktnachweis mit separatem isoliertem ST-Smoke. |
| `npm run test:deep` | Release plus Tools und Legacy in einem Lauf. `test:all` bleibt die Vereinigung aller Node-Dateien ohne beide Vollvergleiche. |

Am gleichen unveränderten Stand genügt das größte benötigte Profil. Keine zusätzliche Ausführung seiner Teilmengen. Der echte Host sowie gezielte Browser-, Medien- oder Langzeitprüfungen außerhalb der Profile benötigen einen eigenen Nachweis, soweit betroffen. Auf geänderten Ständen den betroffenen Umfang neu prüfen. Historische Vergleiche bleiben bis zum geprüften Ersatz Bestandteil der Schlussabnahme.

`npm run test:release -- --list` zeigt den dynamisch gefundenen Bestand. `npm run --silent test:release -- --json` liefert einen kompakten Bericht mit Git-Stand, lokaler Änderung, Version, Dauer, Referenz, Zählern und Fehlern. Node 24 ist der geprüfte Stand. `failed`, `aborted` und `incomplete` liefern Fehlerstatus, auch bei Skip, TODO, fehlendem Prozessstatus, unvollständiger Datei- oder Korpusmeldung. Details bei Bedarf mit `node --test tests/…test.js`. Browser verwenden einen expliziten `AVERETH_CHROMIUM_EXECUTABLE`, sonst Playwright oder ein erkanntes System-Chromium. Ein falscher expliziter Pfad bleibt sichtbar.

Die Klassen ermittelt `tools/test_profile.mjs` mit wenigen Ausnahmen aus Verzeichnissen. `tests/unit/test_profiles.test.js` prüft Vollständigkeit und Eindeutigkeit. Der Batch-Vollvergleich liefert sein frisches Ergebnis im selben Lauf auch für die vier Teilkampagnen. Kein Cache über Läufe hinweg. Ohne Vollvergleich werden sie selbst berechnet.

## Questprüfungen

`npm run test:quick -- quest_families quest_field` prüft Register, Bindung, Fristen, Feldarbeit und Abrechnung. `stage_guild` ergänzt Bedienung und Zielwechsel. Für Änderungen an den Ereignissen auch `r281_contract` und `campaign_current` wählen. Die Verteilung lässt sich separat mit `node tools/quests/board.mjs --seeds 300` messen.

## Replay

`quick` und `current` prüfen auch bei historischen Eingaben den heutigen Ablauf. In `area_k_chain`, `fold_integrity` und `replay` sind drei historische Sollvergleiche mit `referenceTest` gekennzeichnet. Die fachlichen Tests derselben Dateien bleiben aktiv, einschließlich Doppelzahlung, Gesamtsummen, Wiederherstellung und Fingerabdruck-Mutationen. `history`, `replay`, `release`, `deep`, `all` und direkte Node-Läufe führen die strengen Vergleiche aus. Der Profilbericht nennt `replayScope`. Die drei bekannten Unterschiede sind offen und sperren eine Release-Abnahme.

Aktive [Goldreferenz](../tests/replay/reference/README.md) für Batch und Modern ist .292 bei `2d6d393d`, mit den dort dokumentierten Einzelentscheidungen. Batch vergleicht 2.235 Fälle. Modern vergleicht 298 Fälle einschließlich Ausgabe, gefaltetem Weltzustand und Prompt-Fingerabdrücken. Bei Abweichungen zuerst betroffene Fälle, Mechanik, Aufrufreihenfolge und Antwortverbrauch prüfen. Die beiden direkten Befehle `npm run replay:check` und `npm run replay:modern` sind in Replay, Release und Deep enthalten. Änderungen der Referenz brauchen eine eigene Prüfung und Freigabe. Die Archivprüfung gegen .126 ist bei `920d1d7b` verfügbar.

Der [Bühnenspieler](KAMPAGNEN.md) erzeugt lokale Arbeitsaufnahmen. Weder diese Aufnahmen noch seine isolierten Probeläufe erteilen eine Freigabe.

## Hostintegration

- [Isolierte ST-Sandbox](ST_SMOKE_ISOLATED.md) mit Mockprovider, Projektkarte und Testdaten verwenden. Nur `smoke:st:isolated`, `smoke:st:check` und `smoke:st:clean` sind für Abnahmen zugelassen. Direkte Hostskripte können Testchats im konfigurierten ST löschen.
- `npm run smoke:st:isolated` spielt `campaign_current` mit Start, Gilde, Party, Reise, Kampf, Speichern, Neuladen, Fortsetzung, Swipe, Regenerate und Edit. Node-Gegenstück in Core ist `tests/v4/campaign_current.test.js`.
- Für einzelne Bedienwege z. B. `npm run smoke:st:isolated -- --mode stage` oder `--mode atmosphere`. Modusliste in `tools/st_live/isolated.mjs`. Neue Hostprüfungen in der Standardkampagne oder einem gezielten Modus ergänzen.
- Kampfregie (.303): `npm run smoke:st:isolated -- --mode kampfregie,kommentar` prüft Quittung, lokale und erzählte Runden in den drei Spielermodi, Kommentar, Neuladen, Regenerate, Swipe, Continue, Edit, Löschen, Fail-soft mit Zeitüberschreitung und Chatwechsel (`tools/st_live/kampfregie_smoke.mjs`, `kommentar_smoke.mjs`).
- `npm run smoke:browser` für den separaten Browser-Smoke. Aufzeichnung und Offline-Wiedergabe mit `npm run campaign` gemäß [Anleitung](KAMPAGNEN.md). Keine kostenpflichtigen Läufe ohne gesonderte Freigabe.

## Fixtures und Korpora

Die Testquellen unter `tests/replay/{corpus,modern,g23,location,user18,user19}`, `tests/ui/fixtures` und `tests/v4/fixtures` haben feste Pfade. Auch die eingecheckten Dateien in `p0_out/` werden von Tests gelesen. Für Experimente Kopien verwenden. Historische Befunde stehen in der [Forschung](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/main/recherche/AVERETH_TESTKONSOLIDIERUNG) und in der Git-Historie.
