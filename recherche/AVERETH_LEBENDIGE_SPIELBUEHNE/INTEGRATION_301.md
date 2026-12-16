# A0 .301 · Spielbühne und Atlas II/III

**16. Dezember 2026** · [Produktcommit c5ba68ec9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c5ba68ec943c1d3ab6557c04caab6079fcbfbe47) · [Änderungen gegenüber .300](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/0d86a07428c54c460fa7de04d0b5bbaacb86fb9b...c5ba68ec943c1d3ab6557c04caab6079fcbfbe47) · [Dateien für SillyTavern](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c5ba68ec943c1d3ab6557c04caab6079fcbfbe47/avereth-engine)

Die freigegebenen Linien sind auf `experiment/211-openrouter-helper-single-runner` integriert. Die gezielte technische Prüfung ist bestanden. Vor einer persönlichen Spielprobe stehen der GPT-Gegenreview der Integration und die gesonderte Freigabe aus.

## Umfang und Zusammenführung

| Stand | Remote-HEAD vor der Integration |
|---|---|
| A0 · [Technik, F/E-Questgenerierung und Abschlusskorrekturen .300](../AVERETH_KORREKTURPATCH_300/README.md) | `0d86a07428c54c460fa7de04d0b5bbaacb86fb9b` |
| `experiment/299-living-stage` · [Bühne und Minimap](README.md), [Atlas II](atlas-ii/README.md), [Atlas III samt Gegenreview](atlas-iii/README.md) | `5f7e304879a08d9407b5ecdb261c795829e6b591` |
| A0 · `4.3.0-c.6.6.301` | `c5ba68ec943c1d3ab6557c04caab6079fcbfbe47` |

Der Merge hat genau diese beiden Eltern. Alle 25 Bühnencommits seit der gemeinsamen Basis `6a32b6ca8` bleiben enthalten. Die Experimente zur Handelsarchitektur sowie zur Kontext- und Modellarchitektur bleiben getrennt. Es gab keine Textkonflikte. Die Prüfungen ergaben keinen Bedarf für zusätzliche Laufzeitkorrekturen. Im Merge selbst kamen Versionspflege, aktualisierte Produktinformationen und zwei erweiterte Ortsprüfungen hinzu.

- **Orte und Verzeichnis.** In `geography.js` greifen die allgemeine Ortsauflösung und der Atlas auf dieselben Adressen zu. Die beiden erweiterten AP-01-Proben sichern für „the market district“ und „the smith's shop“ die ursprüngliche Verzeichnis-ID sowie genau einen Eintrag je Name und Atlas-ID. West Bell hat keinen Beschreibungstext. Red Nails liefert „Workyard for fittings“ im englischen Kontext. Der Abdeckungstest prüft alle Atlasbeschreibungen.
- **Weltabgleich.** In `world.js` bleiben die .300-Regeln für Ankunft, Unterkunft, Bedingungen und Übergabe zusammen mit der abschnittsweisen Reisezeit erhalten. `domain.js` verarbeitet die PULSE-Erinnerung und behält die Zuordnung zum bezahlten Zimmer. Die Proben unterscheiden einen Halt von einer Ankunft, geleistete von gescheiterter Feldarbeit und die Übergabe am Schalter von anderen Warenbewegungen.
- **Gilde und Bühne.** `src/ui/stage/guild.js` bewahrt die Priorisierung nach Auszahlungsort und aktuellem Standort und zeigt die Reisezeit zum Ziel. Die Proben decken unter anderem Eskorte, Questannahme, Zielwechsel, Abgabe, Kampfanimationen und den Unterschied zwischen Reisevorschau und gebuchtem Standort ab.

## Gezielte Prüfung auf dem Produktcommit

| Prüfung | Ergebnis |
|---|---|
| Node 24.22.1, 20 ausgewählte Dateien einschließlich Chromium | 172/172 in 114,6 Sekunden, keine ausgelassenen Fälle |
| Einzelprüfung der veröffentlichten Atlasblätter | 1/1, alle 221 Kartenbilder eindeutig zugeordnet |
| SillyTavern 1.19.1, eigene markierte Testkopie, Chromium, lokaler Mock | 14/14 in rund 143 Sekunden, keine Seitenfehler. Atlaswahl, Vergleich, Reise, Halt nach 75 von 175 Minuten und Fortsetzung über 100 Minuten. Separate Rückfahrt vom Halt nach Crownheart in 15 Minuten. Je Eingabe eine Erzählung und eine Extraktion. |
| Datei- und Versionsprüfung | 595 Dateien im geprüften Lieferumfang, 1.558 statische lokale Verweise aufgelöst. PNG und WebP dekodiert, JSON gelesen, Schrift- und Tondateien geprüft. Manifest, Paket und Engine melden .301. |

Bei der Sichtprüfung zeigte das Navi während der Erzählung die simulierte Fahrt mit blauem Pfeil. Nach dem Halt zeigten Bühne und Karte dieselbe Unterbrechung wie der Spielstand. Die Animation bleibt eine Annäherung. Auf Schätzwegen bleibt ein drittes Ziel ungenau. PULSE verkettet direkt aufeinanderfolgende berechenbare Reisebefehle. Die [weiteren Grenzen von Atlas III](atlas-iii/README.md) gelten fort.

Reproduktion aus `avereth-engine/` mit Bash und Chromium. Die letzte Zeile setzt die markierte isolierte ST-Testkopie mit `AVERETH_ST_DIR` und eigenem `AVERETH_ST_OUT` voraus.

```bash
node --test --test-concurrency=2 tests/v4/{ap01_place_integrity,ap07_lodging_identity,ap02_supply_goods,patch10b2b,patch10b3b,gpt300_review,ap04_booked_since,ap06_board_mix,ap08_field_freetext,ap11_narrator_context,quest_field}.test.js tests/ui/stage_{guild,routes,road_pulse,pocket,living,duel,resident,voyage,living_browser}.test.js
node --test --test-name-pattern='all published pages' tests/ui/stage_world.test.js
node tools/st_live/stage_atlas2.mjs --atlas-iii
```

Der Auftrag begrenzt die Abnahme auf die Schnittstellen. Keine vollständige Core-, UI- oder Release-Suite, keine historischen Batch-Kampagnen, keine Replay-Anpassungen und keine kostenpflichtigen Modellaufrufe. Bekannte historische Abweichungen sowie Balance und Erzählqualität in natürlichen Kampagnen bleiben offen.

## Lieferumfang für einen späteren persönlichen Usertest

Nach separater Freigabe den vollständigen Ordner `avereth-engine/` aus dem oben verlinkten Commit verwenden. Die persönliche Installation wurde nicht verändert. Vorab bestehende Chats und Erweiterung sichern. Die ältere .295-ZIP enthält diesen Stand nicht.

- Einstieg über `manifest.json`, `index.js`, `style.css` und die vollständigen Verzeichnisse `src/`, `content/`, `regex/`. Keine zusätzlichen Laufzeitpakete. `package.json` enthält die Buildnummer und Testbefehle.
- Unter `src/ui/stage/` auch `world/plates/` mit acht JSON-Dateien und 221 WebP-Karten, `scenery/` mit 34 Kulissen, `fonts/` mit drei WOFF2-Schriften sowie die Grafiken, CSS-Dateien und `sfx.wav` mitnehmen. Reise- und Ortsdaten einschließlich englischer Texte liegen unter `src/v4/`. Das externe Atmosphärenpaket bleibt optional.
- Erzählerkarte mit `content/narrator/Avereth_Narrator_Contract_v4.txt` (Revision .295), `presets/Avereth Narrator V4.json` und `lorebook/Avereth_World_Lore_v0.15.json` wie auf .300. Für eine unabhängige Probe eine neue Kampagne verwenden. [Installationsgrundlagen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c5ba68ec943c1d3ab6557c04caab6079fcbfbe47/avereth-engine/README.md#installation).
