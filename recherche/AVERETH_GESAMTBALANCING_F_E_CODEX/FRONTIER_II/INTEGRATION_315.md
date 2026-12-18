# Fährte · Integration auf A0 als .315

**18.12.2026 · Technisch vorbereitet für den persönlichen F/E-Spieltest.** Nach dem [unabhängigen Gegenreview](GPT_GEGENREVIEW.md) hat der Nutzer die Übernahme auf A0 beauftragt. Die endgültige Balanceabnahme steht bis zu seinem Feedback aus. Keine persönliche Installation.

[Spieleränderungen und Start](SPIELTEST.md) · [A0-Commit](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f3717673eba7b1d6e4d9ae3ed798fec39ddb7fa1) · [Produktordner](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/f3717673eba7b1d6e4d9ae3ed798fec39ddb7fa1/avereth-engine) · [Patch und Prüfdateien](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/release)

## Herkunft und Umfang

Der veröffentlichte Commit `f3717673eba7b1d6e4d9ae3ed798fec39ddb7fa1` auf `experiment/211-openrouter-helper-single-runner` hat als einzigen Elternstand die vor der Integration remote geprüfte .314 `10653b2d6259a4f5f8efd0e5dc161f60a11a3115`. Der isolierte Patch stammt aus dem Archiv `7663d93bc`, Produktquelle `386d95cb0`. Der Experimentalbranch und das gemeinsame Lab blieben unverändert.

1. Alle elf Dateien der archivierten Summenliste verifiziert. SHA-256 des entpackten Patches `4a42cce4df0728a85fe0848a04adc3db6a2c3cfc17132eae551034ed335ca3de`.
2. `git apply --check --whitespace=error` und Anwendung auf .314 erfolgreich. Anschließend **73/73** SHA-256 aus `CHANGES.txt` bestätigt. Die [Anleitung zur Rekonstruktion](ABNAHME.md) und die Originalprüfsummen gelten für diesen Zwischenstand.
3. Gegenüber dem geprüften Export ändern sich sieben Dateien. Manifest mit regulärem Anzeigenamen „Avereth Engine“, Paketversion und `src/util.js` auf `4.3.0-c.6.6.315`, README mit Spielhinweisen, zwei Dateien für die Schrittanzeige und ein Browsertest. Unter den ursprünglichen 73 Dateien ändern sich damit anschließend ausschließlich Manifest, `src/action_composer.js` und `src/ui/stage/combat.js`. Die übrigen 70 sind bytegleich. Kein Eingriff in Buchungen, Balanceparameter, Kampfrechnung oder Inhalte. Keine Änderung unter `tools/sim`. Die im Produktpatch enthaltene Anpassung der Duellgalerie bleibt dabei.
4. Das aus dem veröffentlichten Commit mit `git archive --format=zip` erzeugte Spielpaket enthält dieselben 1.138 Dateipfade wie das vollständige Fährte-Testpaket. Alle Dateien gegen die ausgecheckte Version und die Abweichungen gegen das ursprüngliche ZIP geprüft. SHA-256 des bereitgestellten `Avereth-Engine-315.zip` ist `08d7a71ca7a5122cbef9b3aaa4ab7ad91b2e53b4cc701acbe5e8eaf3d8e27f7a`. Die Summe gilt für diese konkrete ZIP-Datei.

## Integrationsbefund zur Kampfbühne

Im unveränderten Export erschien beim Grundangriff mit Guard das zusätzliche Ziel „Step · all“. Der eigentliche Entwurf sah richtig nur Angriff und Guard für 8 STA vor. Die Bühne hielt jede Nebenaktion außer Ausweichen für eine Bewegung. Jetzt entscheidet derselbe Bewegungstest im Composer über das Ziel im HUD und auf der Bühne. Eine alte Schrittmarkierung entfällt beim Wechsel zu einer unbewegten Aktion.

Die [Chromium-Gegenprobe](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/f3717673eba7b1d6e4d9ae3ed798fec39ddb7fa1/avereth-engine/tests/ui/stage_living_browser.test.js#L295) scheiterte zunächst bei Guard mit einem sichtbaren Schrittziel. Sie prüft jetzt nacheinander echten Schritt, Guard, Heiltrank und Ausweichen. Nur der Schritt bietet die Zielwahl, die Auswahl verändert keinen Spielstand. Der vorhandene Browserfall zu Planung, Abbruch und Übernahme ist ebenfalls grün.

## Gezielte Abnahme auf .315

| Bereich | Ergebnis |
|---|---|
| Produktverträge, Inhalt, Start, Fold, Krit, Handel, Passive, Kampfprojektion, Animation, Gilde und Geometrie | 68/68 in zehn Dateien, keine Auslassungen |
| Gezielte Chromium-Fälle zur gemeinsamen Aktionsauswahl | 2/2, keine Auslassungen |
| Versionen und Narrator | Engine, Manifest und Paket stimmen überein. Die V4-Karte mit Revision .295 verlangt weiterhin die genaue Wiedergabe der Engine-Ergebnisse. Planner, Extractor, Deltas und Brettvertrag bleiben unverändert. |
| Fünf Einzelabgleiche der Skillbeschreibungen mit HUD, Narrator-Zeile und Bühnenereignissen | Storm Step gewährt auf P1 8 MDEF, Thunderstone ist ein physisches Projektil mit MATK, Twin Fang weist im geprüften Duell nur den zweiten Treffer als regulären Krit aus. Guard belegt die Nebenaktion, Evasive Step zeigt 35 % Schutz. Kosten, Trefferzahlen und Schäden stimmen mit dem Kampfergebnis überein. |

Aus `avereth-engine` mit Node 24.22.1 ausgeführt.

```sh
npm run test:quick -- tests/unit/contracts.test.js tests/unit/content.test.js tests/unit/frontier_ii.test.js tests/ui/stage_combat.test.js stage_combat_timeline stage_recipes stage_guild tests/v4/p03_geometry.test.js
node --test --test-name-pattern='315 ·|combat through the shared composer' tests/ui/stage_living_browser.test.js
```

Der [aktive Vorgängerexport](ABNAHME.md) bestand bereits 1.097 Releaseprüfungen und 80 isolierte ST-Mock-Schritte. Der [GPT-Gegenreview](GPT_GEGENREVIEW.md) bestätigte sechs gezielte Fälle unabhängig. Diese Ergebnisse gehören zum geprüften Export. Vier der sechs Fälle sind auch im gezielten .315-Lauf enthalten. Der isolierte Anzeigefehler wurde im betroffenen Chromium-Pfad geprüft. Keine Wiederholung von Vollsuite, Hostkampagne oder Simulationen. Keine Provideraufrufe. Die Bewährung mit natürlicher Narration und das Spielerlebnis bleiben Gegenstand des persönlichen Tests. Die Kampfregeln wirken auch über E hinaus, D/C bleiben unbewertet.
