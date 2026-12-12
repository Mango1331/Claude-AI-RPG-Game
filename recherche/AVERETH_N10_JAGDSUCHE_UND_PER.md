# Avereth – N10: Vereinfachung der Jagdsuche und Aufwertung von PER

Stand 12.12.2026. Auftrag: „Avereth – N10: Vereinfachung der Jagdsuche und Aufwertung von PER“ (nach Nutzertest 27 auf N9). Grundlage: [N9-Abschlusskorrektur](AVERETH_N9_ABSCHLUSSKORREKTUR.md). Register: [ENT-443](../ideenregister/REGISTER.md#ent-443) (Jagdsuche), [ENT-444](../ideenregister/REGISTER.md#ent-444) (Initiative), [ENT-445](../ideenregister/REGISTER.md#ent-445) (PER-Schaden).

**Empfohlener Produktstand: `ad27c757` auf `experiment/287-architecture-simplification`.** Er besteht aus N9 `62ab7868`, N10-01 bis N10-03 und der gezielten Abnahme. Letzte Produktänderung ist `fe8ee839`.

Ausdrücklich nicht Teil dieses Stands:
- keine Produktübernahme, keine Versionsanhebung (die Engine bleibt `4.3.0-c.6.6.287`);
- keine Installation im persönlichen SillyTavern-Profil, keine Änderung bisheriger Freigaben;
- keine OpenRouter- oder Featherless-Aufrufe.

Als Nächstes folgt der GPT-Review, danach spielt der Nutzer erneut.

## 1. Commits

| Commit | Inhalt |
|---|---|
| `7d692727` | N10-01 Jagdsuche ohne PER-Probe; fortgesetzte Jagd erreicht das Tier |
| `fe8ee839` | N10-02 Initiative, N10-03 PER-Skalierung |
| `0e9ce5cb` | Gezielte Regression: angepasste historische Erwartungen, 2 Replayfälle geprüft angenommen |
| `ad27c757` | Isolierte ST-Prüfung: N10-Initiativfall in der HUD-Matrix (nur Werkzeug) |

**Produktdateien (16):**
- Jagdsuche: `src/v4/commands.js`, `src/v4/pulse.js`, `src/v4/quarry.js`, `src/context.js`, `src/display.js`, `src/ui/model/turn_changes.js`.
- Initiative und PER-Skalierung: `src/derived.js`, `src/skills.js`, `src/skill_composer.js`, `src/commands.js`, `src/engine.js`, `src/combat.js` (nur Kommentar), `content/rules.json`, `content/rules_text.json`, `content/classes.json`, `schemas/classes.schema.json`.

**Tests:**
- zwei neue Testdateien: `tests/v4/n10_hunt_search.test.js` (7 Fälle) und `tests/v4/n10_per.test.js` (10 Fälle);
- 13 angepasste Dateien, jede Stelle mit `ADAPTED N10-0x` und der Begründung markiert;
- `tests/replay/reference/accepted.json` mit 2 geprüften Fällen;
- Werkzeuge: `tools/replay/user16_scene.mjs` und `tools/st_live/hud_matrix_smoke.mjs`.

## 2. N10-01 Jagdsuche (ENT-443)

### Ausgangslage
User27 auf N9 brauchte für eine Wolfsjagd der Stufe 1 sieben PER-Suchwürfe. Trotz eines gelungenen Wurfs kam es zu keiner Begegnung. Das Verfolgen gesehener Spuren verlangte weitere Entdeckungswürfe.

### Was jetzt gilt
**Jede gewöhnliche Jagd ist frei.** Eine Suche ist eine Jagd, wenn sie außerhalb eines wahren Dungeons eine Population des Gebiets oder ein Vertragsziel sucht (`huntSearch`). Eine solche Jagd würfelt nicht.
- Der Eintrag `search` trägt `hunt: true` und `stat: null` und gilt als Erfolg.
- Die Ergebniszeile lautet `HUNT — an ordinary hunt, no roll`.
- Der Erzähler erhält eine verbindliche Zeile: „SUCCESS — he finds X here: show the animal itself, or fresh, clear tracks or signs that lead straight to it“.
- Der Kontext sagt: „HUNT RESOLUTION is binding … Do not roll or ask for a check for it“.
- Die gefundene Population wird wie bisher gesucht (`pulseSought`): Gesuchte Tiere können sich ihm zuwenden.

**Sichtbare Spuren werden ohne Probe verfolgt.**
- Nennt der Fokus nur Spurwörter („tracks“, „trail“, „prints“ und Ähnliches, `TRAIL_WORDS`), ergänzt `searchSought` die Populationen seiner aktiven Weltjagd in diesem Gebiet.
- Der Planner übersetzt „follow the tracks“ wie bisher in einen Suchschritt (`go … relation: search`). Dieser Schritt ist jetzt frei.
- Die Spurzeile sagt: „following it brings him to the animal, without another search“.

**Eine fortgesetzte Jagd erreicht das Tier.** Bisher brauchte `chosenQuarry` lokale Belege und den Artnamen im Wortlaut. Jetzt zählt zusätzlich ein früherer erfolgreicher Suchzug im selben Gebiet mit passender Population oder passendem Fokus als Beleg (`huntedBefore`).
- Damit wird „I continue looking for more“ zur Suche nach einem konkreten Tier (`goal: individual`).
- `findIndividual` legt dieses Tier wie bisher an: mit Art, Level und Lebensstadium aus Gebiet oder Vertrag, aber ohne Kampfbeginn.
- Kein Spuren- oder Fortschrittszähler, kein neuer Spawn und kein neuer Würfel.

**Die Engine behält ihre Zuständigkeiten.** Identitäten, Werte, Anwesenheit, Kampfbeginn und -auflösung, Auftragsfortschritt, XP, Beute und Anrechnung (`defeatTally`, Art, Lebensstadium) bleiben unverändert.
- Kein Auto-Sieg und kein erzwungener Angriff.
- Keine garantiert sichere Begegnung: Gesuchte Tiere dürfen sich ihm zuwenden.
- Eine vom Erzähler etablierte Begegnung wird wie bisher übernommen (Test 2).

### Weggefallene bzw. ersetzte Einschränkungen
- Die PER-Probe „moderate“ (6) jeder Jagdsuche außerhalb von Dungeons ist weggefallen, ebenso die Fehlschläge „nothing found“.
- ENT-408 behält die Fundbegrenzung (eine Jagd findet nur das Gesuchte) und die Zeitkosten. Nur die Würfelpflicht entfällt.
- Weggefallen ist die Bedingung, dass eine fortgesetzte Jagd die Art im Wortlaut nennen muss. Es genügt eine frühere erfolgreiche Jagd hier oder eine Spurangabe.
- Eine weitere „austauschbare Spur“ nach einer Entdeckung ist ausgeschlossen: Die Erzählerzeile verlangt jetzt das Tier selbst.

### Was bleibt
- **Proben für wirklich Verborgenes:** Fallen, Geheimgänge, versteckte Gegenstände, Schleichen, Wache und unsichere Gefahrenerkennung.
- **Kombinierte Suche** (Jagd plus ausdrücklich genanntes Verborgenes):
  - Sie würfelt PER nur für das Verborgene (`hidden_success`).
  - Ein Fehlschlag nennt nur das Verborgene („NOT FOUND — …“).
  - Die Jagd darin gelingt trotzdem.
- **In wahren Dungeons (Living Dungeon) bleibt die Suche eine Probe.** Die Gegner gehören dort der Engine; eine Suche nach ihnen bringt keinen neuen Gegner (Test 7, Fixture live_1022c).
- **Check Gate (core.7):** Die Regel „Do NOT roll … for obvious observations … with no meaningful uncertainty“ und die automatische Auflösung decken die freie Jagd ab. Der Regeltext blieb deshalb unverändert.

## 3. N10-02 Initiative (ENT-444)

**Formel:** `INIT = floor(AGI + PER × 0,5)` statt `floor(AGI × 1,5)`.
- Es gibt eine einzige Quelle: `derived.js` `initiativeOf`. Die Faktoren stehen in `content/rules.json` `derived.init` (`agi_factor` 1, `per_factor` 0,5, `floor`).
- Grundlage sind die effektiven Werte einschließlich passiver `core_stat_bonus`.
- Die Formel gilt für:
  - Alaric, menschliche NPCs und Begleiter (`characterCombatant`);
  - die gespeicherten Encounterwerte (`fixed.init`);
  - den HUD (Charakter, `Combat … Initiative N`), `#status` und die Hinweiszeile des Trackers;
  - die Regeltexte core.2, core.24 und das `#system`-Beispiel.
- Monster mit direkter Initiative (`profile.init`) bleiben unverändert, ebenso Reihenfolge und Gleichstand.

**Startwerte:** Bei AGI = PER ergibt die neue Formel den alten Wert.

| Klasse | Neue Initiative | Alte Initiative |
|---|---|---|
| Warrior | 7 | 7 |
| Mage | 7 | 7 |
| Rogue | 9 | 9 |
| Duelist (historisch, AGI 6/PER 5) | 8 | 9 |

Der Duelist ist nicht wählbar.

## 4. N10-03 PER-Skalierung (ENT-445)

| Fertigkeit | bis N9 | ab N10 |
|---|---|---|
| Piercing Thrust | AGI × 1,75 | AGI × 0,75 + PER × 1,00 |
| Bow Shot | AGI × 1,25 | AGI × 0,50 + PER × 0,75 |

- **Beide Fertigkeiten:** Die Koeffizientensumme ist gleich, bei AGI = PER also auch die Stärke. Basis, Kosten, Reichweite, Munition und Wirkung sind unverändert.
- **Ohne PER bleiben:** Basisangriffe der drei Klassen, schnelle Nahkampfangriffe (z. B. Razor Cut, Rogue-Basis AGI × 1,25), schwere Angriffe und offensive Magie.
- **Dynamische Fertigkeiten:**
  - Der Validator (`skills.js`) erlaubt PER als Skalierung, aber nur an physischen Angriffen; für magische Angriffe meldet er „attack.scaling: PER only for a physical attack“.
  - Das Gesamtkoeffizienten-Budget (`cal.coef`) bleibt; PER ist kein Bonus obendrauf.
  - Das Schema lässt PER zu.
  - Der Composer teilt den Koeffizienten eines Präzisionsschlags (Tag Precision, physisch) auf AGI 0,75 und PER 0,75 (`attack_scaling_by_tag`). Martial, Mobility und Magie behalten ihr eines Attribut.
  - `developSkill` behält das Verhältnis.
  - Die Gestaltungsregel `content.6.r2` erlaubt PER für Angriffe, die vom Zielen leben, im selben Budget.
- **Keine Klassifikationslogik.** Nicht jede Rogue- oder Präzisionsfertigkeit nutzt PER, und die historischen Fünfklassen-Fertigkeiten wurden nicht überarbeitet.
- **Überholte Aussagen:**
  - Für den aktuellen Regelsatz ist die Aussage „PER von Schadensformeln ausgeschlossen“ ersetzt: core.2, `content.6.r2`, Design-Kanon §5, Kommentare in `combat.js` und `derived.js`.
  - Nur die Regelsatz-1-Fassung `content.6` behält ihr altes Verbot. Sie gilt nur für Altkampagnen.
  - Historische Berichte bleiben unverändert.

## 5. Gezielte Tests und Ergebnisse

### Rot/Grün

| Datei | auf N9 `62ab7868` | auf dem Kandidaten |
|---|---|---|
| `n10_hunt_search` (7) | 5 rot | 7/7 |
| `n10_per` (10) | 9 rot | 10/10 |

Die grünen Fälle auf N9 sind Schutzfälle:
- Jagd, Test 2: Übernahme der Erzählerbegegnung, nichts gezählt vor einem Sieg.
- Jagd, Test 7: Geheimgang und wahrer Dungeon würfeln weiter.
- PER, Test 1: unveränderte Startklassen.

### Abdeckung

| Bereich | Fälle |
|---|---|
| Jagd | freie Jagdsuche (auch dort, wo jede Probe misslänge); Übernahme der Erzählerbegegnung; Spuren verfolgen (`to: null`); Fortsetzen nach Entdeckung; mehrere Tiere eines Auftrags (2/3 → 3/3, je einmal gezählt); Fallen- und Geheimgangsuche würfeln weiter; kombinierte Suche; Living-Dungeon-Schutz |
| Initiative | Startklassen; sechs AGI/PER-Verteilungen; passiver PER-Bonus (+4 → 11); Spieler, NPCs und Begleiter in einem Gruppenkampf; Wolf mit direkter Initiative 12; Reihenfolge und Gleichstand; HUD und `#status` gleich `deriveCharacter().init` gleich `fixed.init` |
| Schaden | beide Fertigkeiten bei AGI = PER gleich N9 (5, 6, 9, 14); unterschiedliche Verteilungen; Kampfaktion mit gleichen Würfeln (PER 12/AGI 6 trifft härter als AGI 12/PER 6); Basisangriffe und alle übrigen Content-Fertigkeiten ohne PER; gültige dynamische PER-Fertigkeit; Ablehnung bei Magie und Budgetüberschreitung; Composer; Entwicklung mit erhaltenem Verhältnis und unveränderter Proficiency |

### Regression
Für Jagd und Suche liefen 31 verwandte Dateien. Drei Erwartungen wurden angepasst, danach war alles grün; darunter `r287_hunt` 10/10, `consolidated_search` 8/8 und die User26-Kette.

Für Kampf, Initiative und Fertigkeiten liefen 210 von 433 aktuellen Kern- und UI-Dateien, ausgewählt nach Kampf-, Encounter-, Initiative-, Fertigkeits- und HUD-Bezug.
- **Begründung des erweiterten Umfangs:** Die neue Initiative ändert bei AGI ≠ PER die Reihenfolge und mit ihr die Würfelfolge jedes betroffenen Kampfs.
- **Ergebnis:** 2216 von 2224 grün. Die 8 Fehler lagen in 3 Dateien, alle durch die beabsichtigte Änderung erklärt und angepasst:
  - `context.test` (2): Regeltext und `#status` zeigen die neue Formel.
  - `r281_context_register` (2 Digests): Der Erstellungszug b16-rogue-sale#1 listet Piercing Thrust. Einziger Textunterschied ist die Formelzeile; gegen N9 verglichen.
  - `c278_npc` (5): In der archivierten User21-Kampfkette handelt Doran jetzt vor Alaric. Der M31-Kampf wartet dann korrekt auf Alarics Zug, weil „then lets go“ keine Kampfaktion erklärt. Die archivierten Kämpfe werden unter ihrer damaligen Formel nachgespielt; die geprüfte Geschichte hängt nicht davon ab.

### Direkt betroffene historische Replays
Es liefen 28 Replay-Testdateien mit Jagd-, Kampf- und HUD-Bezug sowie die Werkzeugtests mit Kampfbezug (HUD-Matrix der Engine, Live-Runner, Simulator). Ergebnis: alle grün nach zwei geprüften Fällen.
- **Schnellläufe** (`replay.test`): b16-rogue-sale#49 und #59 sind angenommen (Ursache N10-02-INIT).
  - #49: Alaric hat AGI 11 und PER 8, Initiative 16 → 15. Der Otterhund handelt zuerst. Gleicher Kampf, andere Würfelfolge (57 statt 58 HP).
  - #59: nur der gespeicherte Wert 21 → 20.
- **`location264` / `user16_scene`:** Alaric mit AGI 7 und PER 5 steht jetzt gleichauf mit den Goblins (9 statt 10). Der Gleichstand zieht aus den Würfeln, und die Flame Lance lässt den Späher mit 2 HP leben. Die Aufzeichnung wird unter ihrer damaligen Formel nachgespielt.

### Isolierte ST-Prüfung
Die Prüfung lief nur in der Sandbox `/tmp/avereth-st-sandbox`, mit Mock-Provider und ohne persönliches Profil. Modus `hud_matrix`, Auswahl `^(rogue-pre-ENGAGED|rogue-in-|warrior-pre-MEDIUM-unaware-approach|mage-in-)|n9|n10`. Ergebnis: 57/57 OK. Die HUD-Matrix-Teilmenge erreichte 31/31: 15 Matrixfälle (Warrior-Annäherung, Rogue vor und im Kampf, Mage im Kampf; HUD, Freitext, gemischt), 2 N9-Fälle, die Gegenproben (Neuladen, Swipe, Bearbeiten, Neuladen nach Revision) und die N9-Zahlungskarte. Neu ist der N10-Fall: Ein Rogue mit AGI 8 und PER 4 zeigt im Charakter-Reiter vor dem Kampf und im Kampf „Initiative 10“ (nach alter Formel 12). Der Angriff über den HUD eröffnet den Kampf mit genau diesem Wert.

## 6. Bewusst nicht ausgeführt

Nicht ausgeführt wurden laut Auftrag:
- die vollständige Release-Suite und `npm test` als Ganzes;
- der vollständige Batch- und Modern-Replay (`replay:check`, `replay:modern`);
- die volle HUD-Matrix und der volle ST-Smoke;
- natürliche Läufe mit OpenRouter oder Featherless.

**Erwartete Folge:** Im vollen Korpus ändern sich Kämpfe mit Kämpfern, bei denen AGI ≠ PER ist, sowie Anzeigen von Piercing Thrust und Bow Shot. `replay:check` und `replay:modern` zeigen deshalb offene Abweichungen. Diese müssen vor einer regulären Übernahme geprüft und angenommen werden; angenommen sind bisher nur die zwei Schnelllauffälle.

## 7. Verbleibende Risiken

- **Erzählerverhalten (nur live prüfbar):** Ob das Modell die freie Jagd zügig in eine konkrete Begegnung übersetzt und keine eigenen Würfe verlangt, zeigt erst der nächste Usertest. Die Engine gibt die verbindliche HUNT-Zeile vor.
- **Gefahr bei fortgesetzter Jagd:** Eine fortgesetzte Jagd legt jetzt rascher ein konkretes Tier an. Mehrere Tiere hintereinander können ein Gebiet schneller leeren; Populationsgrenzen und Anrechnung bleiben. Gesuchte Tiere dürfen sich ihm zuwenden.
- **Spurwörter ohne aktive Jagd:** Nennt der Fokus nur Spurwörter und es gibt keine aktive Weltjagd im Gebiet, bleibt es eine gewöhnliche Suche mit Probe. Das ist beabsichtigt, kann aber überraschen.
- **Balance:**
  - PER-lastige Builds werden mit Bogen und gezieltem Stoß stärker, AGI-lastige mit denselben Fertigkeiten schwächer.
  - Die Initiative AGI-lastiger Figuren sinkt (z. B. AGI 8/PER 2: 12 → 9).
  - Eine allgemeine Balanceprüfung war ausdrücklich nicht Teil des Auftrags.
- **Historische Kampfketten:** Zwei historische Kampfketten in Tests (c278, user16) laufen bewusst unter der alten Formel. Neue Kampagnen nutzen immer die neue.

## 8. Empfehlung

Produktstand für den GPT-Review und den nächsten Usertest: **`ad27c757`** auf `experiment/287-architecture-simplification`. Die letzte Produktänderung ist `fe8ee839`; die übrigen Commits danach sind Tests und Werkzeuge.
