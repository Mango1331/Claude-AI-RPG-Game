# 03 · Nachtrag zum GPT-Gegenreview (17.12.2026)

**Kandidat jetzt [`experiment/testarchitecture-2`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/testarchitecture-2)
@ `15c56899`** (vorher `b8eb426b`), A0 unverändert `a4b83ba0`. Antwort auf [02 · GPT-Gegenreview](02_GPT_GEGENREVIEW.md).
Kein Produktcode geändert, keine Modellaufrufe, keine Vollsuite.

| Punkt | Stellungnahme | Umsetzung |
|---|---|---|
| TA2-01 Signatur bekannter Fehler | **Zugestimmt** | umgesetzt, §1 |
| TA2-02 HU-07/HU-08 sichern | **Zugestimmt** | umgesetzt, §2 |
| TA2-03 Runindex | **Zugestimmt** | umgesetzt, §3 |
| TA2-03 alte npm-Einstiege | **Teilweise:** gekennzeichnet statt entfernt | §3 mit Begründung |
| Zähldifferenz 675/676 | Beide Zahlen stimmen, Zählweise unterschiedlich | §4 |
| Abdeckungslücken und Empfehlung §3 | **Zugestimmt** | keine weitere Arbeit |

## 1 · TA2-01: bekannte Fehler nur mit exakter Signatur

Der Befund trifft zu: Datei und Testname allein ließen einen neuen Fehler im selben Test als „bekannt“ durchgehen.
- **Reporter:** `tools/test_reporter.mjs` liefert je Fehlschlag eine `signature` ohne absoluten Pfad. Sie enthält
  Fehlerart und Code, bei Assertions Operator, `actual` und `expected`, sonst die Meldung, dazu die Zeile der Testdatei
  (`at`).
- **Manifest:** Jeder Eintrag in `bekannte_fehler` trägt seine `signatur`, übernommen aus dem echten Fehlschlag:
  - `living_world` Scarp Hold: `strictEqual`, 0 statt 3, `tests/v4/living_world.test.js:178`;
  - `quest_families` 15 Minuten: `strictEqual`, 5 statt 15, `tests/v4/quest_families.test.js:513`.

  Das sind dieselben Stellen, die GPT aus dem Originalbericht bestätigt hat.
- **Abgleich:** `tools/test_profile.mjs` (`matchesKnown`) verlangt Datei, exakten Namen und jedes Feld der Signatur.
  - Ein anderer Fehler desselben Tests ist rot (`failed`). Der Eintrag erscheint zusätzlich als nicht wie dokumentiert
    aufgetreten.
  - Ein Fehlschlag ohne Signatur ist rot.
  - Ein bekannter Fall, der besteht, ergibt `stale`.
- **Test:** `tests/unit/test_profiles.test.js` enthält den Gegenfall aus dem Review: gleiche Datei, gleicher Name,
  `TypeError … unrelated_new_problem` ist `failed` und nicht bekannt. Dazu ein anderer Assertionswert, eine fehlende
  Signatur und eine Prüfung der Reporter-Signatur ohne absoluten Pfad.

**Bewusste Abwägung:** Die Zeile (`at`) ist Teil der Signatur. Verschiebt eine Änderung an der Testdatei die Stelle,
wird der Eintrag rot, bis `at` nachgetragen ist. Ein falsch rotes Profil ist hier besser als ein falsch grünes.

## 2 · TA2-02: HU-07 und HU-08 in `handel_stufe3`

Genau zwei Fachtests, am Resolver wie die übrigen Fälle der Datei, auf dem Fixture `road` aus `counter_fixture.js`.

| Test | Fall | Stand vor dem Fix `a4b83ba0^` | Stand .304 |
|---|---|---|---|
| GPT-HU-07 | Fackeln, offene 5-Gold-Zahlung, Rationen mit `needs: 2` | −20, rot | −8; `trade` resolved, `pay` pending, `trade` refused; eine Transaktion |
| | Gegenprobe: Voraussetzung erfüllt (Geschenk) | – | −8, −5, −12 |
| GPT-HU-08 | Gebühr an Maren (Händlerin, kein Schalterpersonal) | −20 und registriert, rot | 0 Gold, keine Registrierung, Grund „does not take this fee“ |
| | Gegenprobe: Maren als Gildenschreiberin | – | −20, einmal registriert |
| | Gegenprobe: Gebühr an die Gilde ohne Gegenüber | – | −20, einmal registriert |

Die Gegenproben liegen in denselben zwei Tests. Damit ist nicht nur die Sperre gesichert, sondern auch, dass legitime
Fälle weiter buchen. Weitere historische Handelsfälle wurden nicht wiederhergestellt.

## 3 · TA2-03: Runindex und alte Einstiege

**Runindex, zugestimmt.** [`testrun_10b/README.md`](../../testrun_10b/README.md) trennt jetzt:
- **aktuell:** II-B, User34 (.298), User33 und User32 (.290);
- **„Historische Tests“:** User31 (.289) und älter sowie die KI-geführten Läufe der .282- bis .287-Linie
  (Codex-Konsolidierung, Nutzertest 11.12., Mechanik- und Architektur-Naturtest, Claude K1–K3, Codex-A/B, ABC/OPT,
  OR282).

Die Erweiterung auf die KI-Läufe folgt derselben Grenze. Auch sie liegen vor der Spielbühne. Alle Pfade und Links sind
unverändert; das ist geprüft.

**npm-Einstiege, teilweise.** Der Review nennt als Bedingung für das Entfernen: „sofern ohne Eingriff in die weiter
benötigten aktuellen Naturtest-/Host-Helfer möglich“. Diese Bedingung ist nicht erfüllt:
- Die alten Werkzeuge nennen die Skripte selbst als Wiederaufnahme bei unvollständiger Auswertung, zum Beispiel
  `npm run live:st:npc-eval -- <Laufordner>` in `run_live.mjs`, `npc_pulse.mjs` und `batch.mjs`.
- Entfernte Skripte hätten diese Hinweise ins Leere laufen lassen, oder die Module hätten geändert werden müssen.
- Teile von `tools/st_live/live/` nutzt die Naturtest-Kampagne mit.

Deshalb gilt die erste vom Review genannte Variante, die Kennzeichnung:
- `docs/TESTS.md` §6 führt `live:st`, `live:st:openrouter`, `live:st:batch`, `live:st:npc`, `live:st:npc-eval`,
  `live:st:check` und `live:st:selftest` als historische Runner. Dazu kommen die direkten Hostskripte `smoke:st`,
  `smoke:st:v4` und `smoke:st:c`.
- `docs/LIVE_RUNNER.md` trägt oben den Hinweis „Historisch seit der Testarchitektur 2.0“.
- Keines dieser Skripte gehört zu `quick` oder `release`.

## 4 · Zählweise 675 und 676

Beide Zahlen sind richtig. Der Ausgangsbaum hat 675 Dateien `*.test.js` und zusätzlich `tests/replay/reference_test.js`,
die drei historischen Sollvergleiche. Der Bericht zählte diese Datei mit und kommt so auf 676 Testdateien. Ebenso sind
520 Dateien `*.test.js` archiviert, mit `reference_test.js` 521. Der [Bericht](README.md) nennt jetzt beide Zahlen.

GPTs eigene Quick-Messung (15,3 s, Node 24, Sparse-Checkout) und die des Berichts (5,2 s, Node 22, vollständiger
Checkout) stammen aus unterschiedlichen Umgebungen und widersprechen sich nicht.

## 5 · Prüfung des Nachtrags

Gezielt, einmal: `node tools/test_profile.mjs quick -- tests/unit/test_profiles.test.js tests/v4/handel_stufe3.test.js
tests/v4/living_world.test.js tests/v4/quest_families.test.js`. Ergebnis: 4 Dateien, 46 Tests, 44 bestanden,
2 bekannte Fehler mit exakter Signatur, Status OK, 1,0 s.

GPT empfahl nur die ersten beiden Dateien. `living_world` und `quest_families` kamen hinzu, weil die Signaturen aus dem
echten Fehlschlag stammen müssen und der Abgleich einmal durch den Profil-Runner am realen Bericht laufen sollte. Die
HU-Tests liefen zusätzlich einzeln am Stand vor dem Fix (rot) und auf .304 (12/12).

Keine Vollsuite. Die Release-Messung aus dem [Bericht](README.md) bleibt die von `e9f7665b`. Der Nachtrag ergänzt drei
Tests (1.024 → 1.027) und ändert nur Testwerkzeug, Manifest und Testdateien.

## 6 · Stand

Der Kandidat war bereit für das GPT-GO zur Integration in A0. Das GO kam mit [04](04_GPT_ABSCHLUSSGEGENREVIEW.md); integriert ist er am 17.12.2026 ([README §7](README.md#7--integration)). Danach folgt der nächste
OpenRouter-Naturtest auf .304, wie im Review empfohlen. Die übrigen Abdeckungslücken aus dem Bericht bleiben bis zur
jeweiligen Fachentwicklung offen. Die beiden ST-Befunde aus Handel .304 werden bei der nächsten Hostprobe beobachtet.
