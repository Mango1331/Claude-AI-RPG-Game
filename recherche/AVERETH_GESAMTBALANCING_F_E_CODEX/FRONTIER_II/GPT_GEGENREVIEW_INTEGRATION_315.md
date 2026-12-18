# A0 .315 · unabhängiger Integrations-Gegenreview Fährte

**18.12.2026 · Technisches GO für den persönlichen F/E-Spieltest. Keine weitere Korrektur vor dem Test erforderlich.** Die zuvor dokumentierten Balancevorbehalte gelten unverändert; dies ist keine allgemeine Balancefreigabe. Keine persönliche Installation durch GPT.

## Referenzen

Remote bei Prüfstart: main `1c9bd082532681dcbc1e052cee52dcf2fbd694d3`; A0 `f3717673eba7b1d6e4d9ae3ed798fec39ddb7fa1`; Experiment `b0d313427f8db33b6171e3ee629811f0e1987e3c`; Lab `9762b0ab85832183b5e9858ae88ba5c685b2045e`. A0 hat genau einen Elterncommit, .314 `10653b2d6259a4f5f8efd0e5dc161f60a11a3115`. Der Nutzer hatte die Übernahme beauftragt. Referenzen: [Integrationsbericht](INTEGRATION_315.md), [Balance-Gegenreview](GPT_GEGENREVIEW.md), [Abnahme des Exportpakets](ABNAHME.md), [Spieltest](SPIELTEST.md).

## 1. Identität und Übernahme

**Eigenständig geprüft:** Git-Vergleich .314→.315: ein Commit, 77 betroffene Dateien, kein Merge. Die 73 zuvor aus A0 und dem geprüften Archivpatch lokal rekonstruierten Dateien wurden nochmals gegen die archivierten SHA-256 geprüft (73/73). Vergleich der daraus berechneten Git-Blob-IDs mit dem vollständigen Remote-Baum von .315: **70/73 byteidentisch**. Die drei Abweichungen sind ausschließlich:

- `manifest.json`: Anzeigename des früheren F/E-Testexports zurück auf „Avereth Engine“, Version .315.
- `src/action_composer.js`: gemeinsame Abfrage `movingMinor()`, Ausgabe `minorMoves` im Bühnenzustand; unveränderte Komposition der gebuchten Aktionen.
- `src/ui/stage/combat.js`: Zielwahl und Markierung nur bei tatsächlich bewegter Nebenaktion, Rücksetzen im Planungsmodus bzw. bei nicht bewegter Nebenaktion.

Zusätzlich vier Dateien gegenüber .314: README, package.json, src/util.js, tests/ui/stage_living_browser.test.js. Alle sieben Abweichungen manuell im echten Diff gelesen und die abgerufenen Dateien gegen ihre Remote-Blob-IDs geprüft. Keine Veränderung der Balanceparameter, Kampfrechnung, Buchungen, Quest- oder Handelsmechanik und keine Änderung unter tools/sim. Die aktive `content/rules.json` enthält genau das eingefrorene `f2/final.json`-Objekt unter `fe`, unabhängig per strukturellem Vergleich bestätigt. Damit insbesondere Kritlimit 35 %, Multiplikatordeckel 2,4, kein Zusatzkrit beim Hinterhalt, Guard als Nebenaktion, Heilwert 16 % Max-HP des normalen F-Tranks und sämtliche weiteren Fährte-Regeln unverändert.

Der vollständige Remote-Unterbaum hat 1.138 Dateien; er ist nicht identisch mit dem Labor. Der aus dem veröffentlichten Commit erzeugte vollständige ZIP wurde bei dieser Gegenprüfung nicht separat heruntergeladen/reproduziert; dessen SHA-256 und Paketvergleich sind Implementiererevidenz. Der Code- und Baumvergleich belegt unabhängig die Git-Identität des Produktstands.

## 2. Integrationskorrektur der Nebenaktion

Positiv: Vorher hielt die Bühne bei `cs.minor && cs.minor !== 'sidestep'` auch Guard und Trank für eine Bewegung. Jetzt nutzt der Composer für HUD und Bühnenprojektion denselben Ausdruck: `kind === 'move'` oder eine als Nebenaktion zugelassene Mobilitätstechnik. Die Bühne verwendet `minorMoves` bei Step-Ziel, Zielmarkierung und Rücksetzung; der alte zusätzliche Zielmodus wird bei Guard/Trank/Ausweichen abgeschaltet. `compose` und Engine-Buchungsweg bleiben unverändert. Der zusätzliche Chromiumtest prüft echten Schritt, Guard, Trank und Ausweichen im gemeinsamen Composer sowie unveränderten Spielstand. Der Integrationsbericht belegt 2/2 Chromium-Fälle. Eigene statische Prüfung bestätigt die sachgerechte Korrektur; Chromium wurde nicht nochmals ausgeführt.

## 3. Unabhängige gezielte Prüfung auf .315

Auf der lokalen, in den tatsächlich benutzten Dateien vollständig gegen Remote-Blob-IDs abgeglichenen Teilkopie (264/264 Git-Blobs) mit Node 24.24.0:

| Eigener Testlauf | Ergebnis |
|---|---:|
| tests/unit/frontier_ii.test.js | 4/4 |
| tests/v4/stage_trade_routine.test.js, E admission / Stable prices across rank access | 2/2 |
| tests/ui/stage_combat.test.js, tests/unit/content.test.js, tests/v4/p03_geometry.test.js, tests/v4/kampfregie.test.js, tests/unit/rules.test.js | 66/66 |
| **Summe** | **72/72** |

Keine übersprungenen oder zurückgestellten Fälle in diesen gezielten Läufen. Die erste Ausführung des 66er-Satzes hatte fehlende lokale Abhängigkeiten, Schemata und Originalfixtures der bewusst unvollständigen Teilkopie; nach Abruf und Blobprüfung der benötigten Originaldateien lief der vollständige Satz ohne Fehler. Keine Produktänderung zur Herstellung von Grün.

Geprüft sind damit u. a. zwei tatsächliche Starttechniken, Einzelkrit und Replay/Edit, bezahlter Earth Ward und Steinverbrauch, Rare-Tausch, E-Handelszugang in D, Regelsicherheit, Geometrie, Kampfregie, Inhalte und Projektion. Manifest, package.json und ENGINE_VERSION wurden zusätzlich direkt aus den .315-Dateien gelesen: alle `4.3.0-c.6.6.315`; regulärer Erweiterungsname. `CONTRACT_SINCE` bleibt .305, Narrator-Revision .295. Die aktive Fährte-Regelbeschreibung ist in den gezielten Inhaltsproben enthalten.

**Aus Bericht, nicht erneut vollständig ausgeführt:** 68/68 gezielte Tests und 2/2 Chromium auf .315; vorherige aktive Exportabnahme 1.097/1.097 Release und 80/80 isolierter ST-Host. Keine neue Vollsuite/Hostkampagne oder Massensimulation erforderlich, da die eigentlichen Mechaniken und Inhalte byteidentisch sind und der einzige darüber hinausgehende Anzeige-Eingriff gezielt geprüft wurde. Natürliche LLM-Narration bleibt offen.

## 4. Ergebnis

Keine neue technische Blockade festgestellt. .315 auf A0 ist der richtige Stand für den persönlichen Test, nicht der Experimentierbranch. Vollständigen Erweiterungsordner ersetzen, ST neu laden, im eigenen Chat eine neue Kampagne beginnen (feste neue Vorkommen werden beim Start angelegt). Karte, Preset und Lorebook grundsätzlich unverändert. Frühere Chats getrennt bewahren, nicht als Migrationstest verwenden. Besonders den zweiten und die folgenden F-Aufträge, Verständlichkeit der Gefahren, taktische Nebenaktion, neue Krit-/Ausrüstungs-/Passivmechaniken und natürliche E-Entwicklung beobachten.

**GO:** technisch bereit für persönlichen Usertest; endgültige Balanceentscheidung nach Nutzerfeedback. Keine weitere breite Simulationsrunde vor D/C oder grundlegenden neuen Spielmechaniken. Kein Eingriff durch diesen Review.
