# Avereth – N10: Vereinfachung der Jagdsuche und Aufwertung von PER

Stand 12.12.2026. Auftrag: „Avereth – N10: Vereinfachung der Jagdsuche und Aufwertung von PER“ (nach Nutzertest 27 auf N9). Grundlage: [N9-Abschlusskorrektur](AVERETH_N9_ABSCHLUSSKORREKTUR.md). Register: [ENT-443](../ideenregister/REGISTER.md#ent-443) (Jagdsuche), [ENT-444](../ideenregister/REGISTER.md#ent-444) (Initiative), [ENT-445](../ideenregister/REGISTER.md#ent-445) (PER-Schaden).

**Nachtrag N10.1 (12.12.2026, [§9](#9-n101-abschließende-vereinfachung-der-suchmechanik-ent-446), [ENT-446](../ideenregister/REGISTER.md#ent-446)): Eine Suche würfelt jetzt grundsätzlich nicht, eine PER-Probe gibt es nur noch für die gezielte Entdeckung wirklich verborgener Dinge. Neuer empfohlener Produktstand ist `d257bf64`; die Abschnitte 1–8 beschreiben den N10-Stand.**

N10-Stand: `ad27c757` auf `experiment/287-architecture-simplification`. Er besteht aus N9 `62ab7868`, N10-01 bis N10-03 und der gezielten Abnahme. Letzte Produktänderung ist `fe8ee839`.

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

## 9. N10.1: Abschließende Vereinfachung der Suchmechanik (ENT-446)

Stand 12.12.2026. Auftrag: „Avereth – N10.1: Abschließende Vereinfachung der Suchmechanik“, Start auf `ad27c757`. Register: [ENT-446](../ideenregister/REGISTER.md#ent-446).

**Neuer empfohlener Produktstand: `d257bf64` auf `experiment/287-architecture-simplification`** (N10 `ad27c757` + N10.1, ein Commit mit Produkt und Tests). Für N10.1 gilt dasselbe wie für N10: keine Produktübernahme, keine Versionsanhebung, keine Installation, kein Modellaufruf.

### Nutzerentscheidung
Die Unterscheidung zwischen gewöhnlicher Suche und Jagdsuche wird vereinfacht.
- Eine Suche hat standardmäßig keine mechanische Würfelprobe.
- Nur die gezielte Entdeckung wirklich verborgener Dinge braucht eine PER-Probe: versteckte Beute, Schätze, Geheimgänge oder Fallen.
- Gewöhnliche Suchen, Jagden, Erkundung und Fährtenverfolgung bleiben dem Erzähler überlassen. Bekannte Populationen, aktive Aufträge und die konkrete Suchformulierung spielen dafür keine Rolle.
- Es gibt keine Schlüsselwortliste zur Erkennung gewöhnlicher Jagden.
- Bei der Engine bleiben: Gegnerwerte und -identitäten, Dungeonpopulationen, Kampf, Besitz, Auftragsfortschritt und Belohnungen.
- Unverändert bleiben Schleichen, Wache, Hindernisproben, die N10-Initiative und der PER-Schaden.

### Umsetzung
**Eine Suche würfelt nur, wenn etwas Verborgenes auf dem Spiel steht.** Das prüft die Funktion `hiddenAtStake` in `src/v4/commands.js`. Sie fasst die bisherigen Fundregeln zusammen (Patch 6/7, .281 D1a, .287 GPT-287-03). Etwas Verborgenes steht auf dem Spiel, wenn die Suche bei Erfolg eines dieser Dinge finden würde:
- ein verborgenes Merkmal des Orts, also eine Falle oder ein Versteck (`searchFinds`);
- einen verborgenen Weg, also einen Geheimgang (`hiddenWayFinds`);
- das Ding eines Auftrags im Suchgebiet (`searchAnchors`);
- das ausdrücklich gesuchte Ding eines Auftrags an einem anderen Ort.

Ausgewählt wird wie bisher: zuerst, was der Fokus nennt, sonst, was da ist. Eine Jagd findet nur, was ihre übrigen Worte nennen (ENT-408).

Dazu kommt das versteckte Lagerdepot (User07, `camp.js stash`). Nur nach einer gelungenen Probe darf die Erzählung dort Vorräte aufdecken.

**Sonst ist die Suche frei.**
- Der Eintrag lautet `stat: null`, `roll: null`, `success: true`; im Zustand ist er als `free` vermerkt.
- Die Zeile lautet `SEARCH — an ordinary search, no roll` (bei einer Jagd `HUNT — …`).
- Danach folgt die verbindliche Erzählzeile: „OPEN — tell concretely what he finds that is there to be found (what lies in plain view, signs or tracks and where they lead, a lead, a creature the place holds); hidden caches and treasure, traps and secret ways are the engine's alone: never invent one …“.
- Im wahren Dungeon heißt die Zeile „… it brings no foe: the foes of this level come only as the engine adds them“.
- Der Kontext meldet „SEARCH RESOLUTION … an ordinary search or hunt, no roll. Do not roll or ask for a check for it“.
- Anzeige und Zugänderungsmodell (`display.js`, `turn_changes.js`) zeigen „SEARCH — … (no roll)“ und keine misslungene Probe.

**Bedeutung der Felder.** `success` steht für die Suche selbst und gilt mit Weltvertrag immer. `hidden_success` ist das Ergebnis der Probe auf das Verborgene. Ein Fehlschlag wird im Zustand als `missed` vermerkt und lautet „NOT FOUND — nothing hidden is found this way (say so plainly; what is hidden here stays hidden …)“. Für den Auftragsschutz zählt `missed` als gescheiterte Suche:
- `searchFailedNow` (Nutzertest D4, ENT-431): Die Erzählung findet das Auftragsding nach dem Fehlschlag nicht.
- K1: Ein Fehlschlag wird nach einer gescheiterten Antwort nicht als Erfolg wieder aufgenommen.
- Lager: Die Erzählung deckt keine Vorräte auf.

**Folgen für die Erzählung.**
- Eine Jagd ohne Auftrag oder bekannte Population, etwa nach Wildschweinen, ist eine gewöhnliche Suche ohne Wurf.
- Eine Spurenfolge ohne Artnamen ist Sache des Erzählers.
- Zeigt die Erzählung ein Tier, übernimmt die Engine es wie bisher mit Art, Werten, Gebiet und Anwesenheit, ohne dass ein Kampf beginnt (n10_hunt_search Test 3).
- Die Engine-Beute einer erkannten Jagd (`chosenQuarry`/`findIndividual`) bleibt unverändert.

### Weggefallene Suchrestriktionen
- **Allgemeine PER-Pflicht jeder Suche.** Sie galt seit Patch 6 und im Kanon als „Search mit PER“, einschließlich der FAILURE-Zeile „he finds nothing new this way“ für gewöhnliche Suchen.
- **Beschränkung der Würfelfreiheit auf Jagden** (`huntSearch` als Bedingung, ENT-443). `huntSearch` entscheidet nur noch Jagdzeile, Mindestzeit und Engine-Beute.
- **Spurwortliste `TRAIL_WORDS`** (N10). Entfernt sind auch ihre Erweiterung von `searchSought` („follow the tracks“ suchte die Population seiner Weltjagd) und ihr Filter in `besidesSought` (`pulse.js`, `quarry.js`). Damit gibt es keine Schlüsselwortliste mehr für Jagden oder Spuren.
- **Probe für Suchen in wahren Dungeons** (ENT-443). Eine Suche dort bringt weiterhin keinen Gegner.
- **Wiederaufnahme eines gewöhnlichen erfolgreichen Wurfs (K1).** Es gibt keinen Wurf mehr, den man wieder aufnehmen könnte. Wurde die Antwort auf eine freie Suche nicht übernommen, darf die nächste gleiche Suche einfach noch einmal stattfinden.

### Geprüft und bewusst geblieben
- **Wiederholungssperre** „SEARCHED ALREADY“ für dieselbe Suche am unveränderten Ort. Sie ist kein reiner Würfelschutz: Sie verhindert einen zweiten Fund und eine zweite Beute (patch6 (32)). Ein Versuch ohne Sperre buchte einen zweiten Silberring; die Sperre wurde deshalb wiederhergestellt.
- **Fortgesetzte Jagd nach vergangener Zeit** (`searchGoesOn`) und ihre Mindestzeit (`huntOwed`, ENT-408).
- **Fundbegrenzung der Jagd** auf das, was sie nennt (GPT-287-03).
- **Regel für Suchen an einem anderen Ort** (`awayFrom`, .286 D2).
- **Engine-Hoheit** über Beute, Identitäten, Dungeon-Gegner (LEVEL-Zeile), Kampf, Besitz und Anrechnung (`defeatTally`).
- **Proben für Schleichen, Wache und Hindernisse** (`attempt`), Fallen beim Betreten, N10-Initiative und PER-Schaden: unverändert.

### Gefundene und behobene Lücken
Zwei Lücken gab es nur während der Umsetzung, im ausgelieferten Stand nicht:
- **K1: Fehlschlag als Erfolg wieder aufgenommen.** Weil `success` jetzt immer wahr ist, hätte K1 einen misslungenen Wurf auf das Verborgene nach einer gescheiterten Antwort als Erfolg wieder aufgenommen und das Versteck gefunden. Behoben über `missed`/`hidden_success`; abgesichert durch k1_search_results Test 4.
- **D4: Auftragsding ohne Wurf gefunden.** Die Suche nach dem Siegel des Auftrags auf dem Markt (nicht in seinem Suchgebiet) wäre frei gewesen, und die Erzählung hätte das Auftragsding ohne Wurf finden dürfen. Behoben: Das ausdrücklich gesuchte Auftragsding zählt als Verborgenes auf dem Spiel. Abgesichert durch d4_recovery.

### Tests
**Neu: `tests/v4/n10_1_search.test.js`** mit 5 Fällen, alle rot auf `ad27c757`:
1. allgemeine Suche nach Tieren und Monstern ohne Würfel, auch dort, wo jede Probe misslänge;
2. Jagd ohne bestehenden Auftrag und ohne bekannte Population (Wildschweine), ohne Würfel; die Engine sucht keine eigene Population;
3. Verfolgung sichtbarer Spuren ohne Würfel, auch außerhalb einer Jagd;
4. gewöhnliche Erkundung ohne Würfel;
5. verstecktes Depot und Falle weiterhin mit PER-Probe: Ein Fehlschlag lässt sie verborgen, ein Erfolg findet sie, dieselbe Suche wird nicht erneut gewürfelt. Dieser Schutzfall ist auf `ad27c757` nur wegen des neuen Zeilenformats rot („NOT FOUND“ statt „FAILURE“).

**Angepasst** (jede Stelle markiert mit `ADAPTED N10.1 (ENT-446)`):
- `n10_hunt_search` Test 3: Spurenfolge ohne Artnamen. Der Erzähler bestimmt, das gezeigte Tier wird als Engine-Kreatur übernommen.
- `n10_hunt_search` Test 6: Fallenzeile; „tracks“ als Zusatzwort würfelt nicht.
- `n10_hunt_search` Test 7: Im Dungeon würfelt die Suche nach Gegnern nicht und bringt keinen. Ein echter verborgener Gang in den Katakomben wird mit PER gewürfelt; der Fehlschlag lautet NOT FOUND, der Erfolg findet ihn.
- `k1_search_results` 2–4: Die freie Suche wird nach gescheiterter Antwort einfach wiederholt. Ein Wurf auf einen verborgenen Stein bucht seinen Fund auch bei gescheiterter Antwort. Ein Fehlschlag wird nie gratis wiederholt.
- `patch6` (4), `pulse_a` A6, `d4_recovery`, `user07_camp`, `c665` settlements 16, `patch841` dungeon 1 und `r285_planner_contract`: nur Zeilenformat bzw. die Erfolgsbedeutung von `hidden_success`.

**Gezielte Regression:** 153 Testdateien mit Such-, Verborgen-, Schleich-/Wach-, Initiative- und HUD-Bezug (darunter 5 direkt betroffene Replaydateien: `movement_chain`, `naturtest_chains`, `nutzertest_left_behind`, `r286_continuity`, `r286_open_authority`) in einem Snapshot-Worktree: erster Lauf 1737/1741; die vier Abweichungen geprüft (drei Formulierungs- bzw. Semantikanpassungen, eine echte Lücke – das versteckte Lagerdepot würfelt wieder); danach **1741/1741 grün**.

**Bewusst nicht ausgeführt** (laut Auftrag):
- die vollständige Release-Suite;
- umfassende Replays (`replay:check`, `replay:modern`, Replay-Schnelllauf);
- HUD-Matrix und ST-Smoke;
- jeder Modellaufruf.

Erwartete Folge: Historische Ketten mit gewöhnlichen Suchen zeigen dort, wo früher gewürfelt wurde, „no roll“. Diese Abweichungen sind vor einer regulären Übernahme zu prüfen und anzunehmen.

### Restrisiken
- **Informationsleck.** Weil nur noch gewürfelt wird, wenn die Engine etwas Verborgenes kennt, verrät eine sichtbare Probe (Zeile, System-Block, HUD), dass es hier etwas zu finden gibt. Umgekehrt verrät eine freie Suche nach „einer geheimen Tür“, dass keine da ist. Mögliche spätere Gegenmaßnahme, nicht umgesetzt, Entscheidung des Nutzers: die Probe für den Spieler verdecken oder jede gezielte Suche nach Verborgenem würfeln, auch wenn nichts da ist. Bitte im GPT-Review und im Usertest beachten.
- **Erzählerverhalten (nur live prüfbar).** Ob das Modell die OPEN-Zeile konkret auflöst und weder Schätze noch Geheimgänge erfindet, zeigt erst der Usertest.
- **Wiederholungssperre bei freier Suche.** Dieselbe gewöhnliche Suche am unveränderten Ort bleibt einmalig: „SEARCHED ALREADY … it succeeded; what it turned up was told then“. Ein anderer Fokus, ein anderer Ort oder vergangene Zeit bei einer Jagd ist eine neue Suche.
- **Auftragsding anderswo.** Die ausdrückliche Suche nach dem Ding eines Auftrags würfelt auch außerhalb seines Suchgebiets. Das wahrt den D4-Schutz, kann aber den Hinweis geben, dass es um dieses Ding geht.

### Empfehlung
Für den kurzen GPT-Review und den nächsten persönlichen Usertest: **`d257bf64`** auf `experiment/287-architecture-simplification`.
