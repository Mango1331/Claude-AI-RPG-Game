# 01 · Bestand der Simulationen und gemessener Durchsatz

18.12.2026 · Stand A0 .311 `5beeb9e77a235e91e4f35de2025a620cbb541d66` (Engine `4.3.0-c.6.6.311`). Untersucht wurde nur lesend und mit Prototypen auf dem Experimentierbranch `experiment/tactical-simulation-lab`. Es gab keine Produktänderung. Gemessen wurde mit Node 22 auf 4 vCPU und 15 GB RAM.

## 1. Was es heute gibt

| Werkzeug | Ort | Pfad durch die Engine | Kann | Kann nicht |
|---|---|---|---|---|
| **Kampfsimulator 10B** | A0 `tools/sim/combat.mjs` (85 Zeilen) mit `baseline.json`, `package.py` und Testabdeckung in `tests/sim/combat.test.js` | `initEncounter` mit Planerpfad c → `runCombat` | Echte Klassen über Erschaffung, Level 1–29, Statgewichte, Evolution, `scaleCreature`, Startband, Seeds und Fingerprint. Legalitätsprüfung auf privaten Kopien. CSV/JSONL-Ausgabe. Offline-ZIP. | Vier feste Taktiken (`basic/skill/defensive/resource`), keine Tränke, keine Beute, keine Rast, eine Gegnerart je Kampf |
| **Balance-Matrix .196–.198** | A0 `tools/sim/balance/engine.mjs`, `run.mjs`, `followup.mjs` | wie oben, zusätzlich `materialise` und NPC-Vorlagen | Builds (offensiv, ausgewogen, defensiv), Ausrüstung über `itemProfile(..., {balance:true})` nach Qualität und Rang, Policies `max`/`bow` | Historische Matrix (Seeds 7001–7100); Erwartungswerte gelten nicht mehr |
| **Forschung E .276** | `recherche/AVERETH_276_…/sim/` (`sim276lib.mjs`, `run_dungeon/companion/rank/grow/sensitivity`, `econ_model.py`) | wie V2, aber Stand .276 | Dungeon-, Gruppen-, Rang- und Wirtschaftsmodelle | Vorläufer von V2; Wirtschaftsmodell wiederverwendbar, Kampfteil überholt |
| **Simulator V2 .277** | `recherche/AVERETH_277_…/sim/` (`simv2lib.mjs` 482, `strategies.mjs` 217, `runner.mjs`, `run_*.mjs`) | **Echter Spielzug** `playerTurn` (engine.js): `applyWorld`-Spawns, `materialise`, `combatTurn`, `persistCombat`, `endEncounterEvents`, Rast über `recoveryEvents` | Expeditionen über Etagen, Tränke, Quest-XP, Begleiter, Rückzug, Klassenstrategien V/A/AT/AN/K/KP/KR nur mit HUD-Information, gepaarte Slotziehung, Wilson-95-%-Intervalle | Kein Vorausdenken, keine Gegnerprofile, Gruppen synthetisch, Strategien teils fehlerhaft (§3) |

**V2 läuft unverändert auf .311.** Gegenprobe in der Klamm `F_K` mit Strategie K, Level 11 „strong“: Krieger 4/4, Magier 6/6, Schurke 6/6 Etagen geschafft. Dabei gab es keine Fehler. Beim Schurken griff dreimal die Ersatzaktion nach einer abgelehnten Aktion. Der Smoke von `tools/sim/combat.mjs --smoke`: 4/4 Kämpfe, keine Fehler.

## 2. Was wiederverwendbar ist

- **Engine als einzige Mechanik.** Alle vorhandenen Werkzeuge rufen die echten Funktionen auf: `runCombat`, `damagePreview`, `itemAction`, `endEncounterEvents`, `playerTurn`. Das ist die richtige Grundlage. Eine zweite Kampfengine ist nicht nötig.
- **Zählerbasierter Zufall** (`src/rng.js`, `uniform(seed, n)`). Ein Kampf ist durch Seed und Zähler vollständig bestimmt. Daraus folgen drei Werkzeuge:
  - gepaarte Vergleiche mit gemeinsamen Zufallszahlen (*Common Random Numbers*);
  - billige Verzweigungen (`structuredClone` von Zustand und Begegnung);
  - eine **perfekte Information**, die man gezielt ausschließen muss. Wer eine Kopie mit gleichem Seed und Zähler weiterspielt, kennt die echten künftigen Würfe. Vorausschau muss deshalb neu würfeln: `new Dice(neuerSeed, 0)`.
- **V2-Bausteine:** Spieler-Erzeugung, Etagen- und Spawnmodell, Rast, Begleiter, Runner mit Wilson-Intervallen, HUD-Sicht der Strategien. Für Dungeon- und Abenteurertag-Läufe ist V2 die Basis.
- **10B-Erzeuger** `character()` und `setup()`: schnellster Weg zu einem kampfbereiten Zustand (0,13 ms).
- **Balance-Matrix** `gear()`/`profile()`: Ausrüstung nach Qualität und Rang einschließlich der .309-Passiven, sobald ein Build sie trägt.

## 3. Vereinfachungen, veraltete Annahmen, Abweichungen von der Engine

### Kernpfad (10B und Balance-Matrix)

1. **Keine Eröffnung über `combatTurn`.** Es gibt keine Gruppenbeitritte (`groupJoiners`), keine `pending_intents` des Erzählers und keine Hinterhalt- oder Eröffnungsregeln. Der Kampf beginnt direkt mit `initEncounter`.
2. **Kein `persistCombat`.** Ressourcen, Munition und verbrauchte Gegenstände werden nicht gebucht. Der Prototyp bucht Tränke deshalb selbst (`gateway.step`).
3. **Kein `endEncounterEvents`.** Es gibt keine XP, Beute oder Belohnung.
4. **Nur eine Gegnerart je Kampf.** Gemischte Gruppen gehen nur über den Spielzugpfad.
5. **Veraltete README-Aussage.** Dort heißt es: „opponent uses native engine NPC policy, including flee/surrender“. Auf dem produktiven Planerpfad c gilt das nicht mehr.
   - `npcDecide` verwendet kein Temperament (`const temper = ctx.c ? null : …`).
   - Flucht und Kapitulation entstehen **nur** über erzählte Absichten (`enc.intents`).
   - Ohne Erzähler kämpft jeder Gegner bis zum Tod.
   - Die Temperamentlogik (skittish/aggressive/defensive/cautious mit HP-Schwellen) existiert weiter im Code, ist aber nur auf dem Altpfad erreichbar.
6. **Einfache Policies.** Die Policies wählen die erste ausführbare Aktion. Das sagt die README selbst: „NOT optimal play“.

### Simulator V2

1. **Notfalltrank vor sicherem Kill.** Bereits in .277 als schädlich vermerkt. Die Ursache ist jetzt geklärt ([03 §3](03_ENTSCHEIDUNGSARCHITEKTUR_UND_EXPERIMENTE.md#3-befunde)): Ein Trank kostet die Hauptaktion. Er ist nur sinnvoll, wenn er den nächsten gegnerischen Durchgang überlebbar macht.
2. **Blinder Fleck der K-Reihenfolge.** „Sicherer Einzelkill“ steht vor „Flächenangriff“. Die HUD-Vorschau (`damagePreview`) zeigt keine Spannen für Flächenangriffe.
   - Im Prototyp tötete ein Schurke einen von vier Wölfen mit einem Grundangriff, statt alle vier mit Fan of Blades zu treffen (je etwa 15 HP).
   - Gegen 4 Wölfe starb er in 40/40 Kämpfen. Greedy gewann 40/40.
   - Die V2-Strategien K (Schurke, Krieger) haben dieselbe Reihenfolge.
3. **Defensivskill ohne Gegenprüfung.**
   - Guard gegen magische Schamanenangriffe kostet eine Hauptaktion, verhindert aber fast nichts: Ohne Guard verlor der Krieger 80 HP, mit Guard 75.
   - Die produktive NPC-Logik (`npcTactic`) wählt dagegen schon heute einen Schutz passend zur Schadensart, der den PC getroffen hat.
4. **Gruppen synthetisch** über `entity.updated group`. Die Startdistanz folgt einer v1-Annahme (Nahkampf SHORT, Magier MEDIUM).
5. **Rückzug nur solo.** `dCross` übersieht Quest-XP-Schwellen, Begleiterwerte werden summiert. Das ist in .277 bereits dokumentiert.
6. **Kosten.** 50 % der Laufzeit entfallen auf `structuredClone`. Das kommt aus der Legalitätsprüfung auf Kopien und aus `combatTurn`.

### Fehlende Bausteine für die Ziele aus der Diskussion

- Keine Vorausschau.
- Keine Risikoprofile.
- Keine Trennung zwischen Informationsstufen.
- Keine Gegnerverhaltensvarianten.
- Keine Entscheidungsspuren für Stichproben.
- Keine gezielte Fluchtanalyse.
- Keine Parallelisierung.

## 4. Durchsatz (gemessen)

| Messung | Ergebnis |
|---|---|
| Kernpfad, 10B-`choose` mit Legalitätsprüfung auf Kopien | **907 Kämpfe/s** je Kern, 0,415 ms je Entscheidung, 2,7 Entscheidungen je Kampf |
| Kernpfad, Vorschau-Policy ohne Kopien | **1.016 Kämpfe/s**, 0,236 ms je Entscheidung |
| Aufbau eines Kampfes (`setup`) | 0,13 ms |
| Verzweigung Zustand+Begegnung / nur Begegnung | 0,089 ms / 0,029 ms (12.431 B / 6.214 B JSON) |
| V2-Expedition (5 Kämpfe, echter `playerTurn`) | Krieger 11,2 ms/Kampf (**90/s**), Magier 7,9 ms (126/s), Schurke 8,7 ms (115/s) |
| V2 im Einzelnen | neuer PC 0,5 ms, Spawn 1,8 ms, Kampf 8,4 ms (6 Spielzüge), Kampagnenkopie 0,06 ms (14 KB), 46 Ereignisse je Kampf |
| Worker-Threads (4 vCPU) | 1 Worker ≈ 850/s; 4 Worker ≈ **2.400/s** (Faktor 2,8) |

**CPU-Profil von V2** (inklusive Zeit):

| Bereich | Anteil |
|---|---|
| `playerTurn` | 39,9 % |
| `combatTurn` | 27,2 % |
| Kopien (`clone`) | 17,6 % |
| `legal()` (Simulator) | 16,1 % |
| Spawn | 15 % |
| `persistCombat` | 11,2 % |
| `runCombat` | 9,3 % |
| `damagePreview` | 8,8 % |
| `endEncounterEvents` | 5,5 % |

Die reine Eigenzeit von `structuredClone` beträgt 50,2 %.

**Entscheidungskosten der Prototyp-Policies** (ms je Entscheidung, Spanne über zehn Szenarien aus T1, gemessen mit drei parallelen Prozessen auf 4 vCPU; Details in [03](03_ENTSCHEIDUNGSARCHITEKTUR_UND_EXPERIMENTE.md)):

| Policy | ms je Entscheidung |
|---|---|
| greedy | 0,2–0,5 |
| Heuristik K-lite / kplus | 0,1–1,4 |
| Einschritt-Utility (4 Proben) | 5–51 |
| Rollout (8 Proben, 4 Kandidaten) | 19–105 |
| Portfolio-Rollout (2 Basispolicies) | 31–99 |
| Hybrid | 21–107 |
| Rollout mit perfekter Information | 5–26 |

### Hochrechnung für eine Million Kämpfe auf 4 Kernen

| Stufe | Kämpfe/s (4 Kerne) | 1 Mio. Kämpfe |
|---|---|---|
| Kernpfad mit einfacher Vorschau-Policy (gemessen) | ≈ 2.000–2.400 | **7–9 min** |
| Kernpfad mit kplus (aus T1-Zeiten geschätzt, [TSL-GPT-06](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-06--durchsatz-als-richtwert--übernommen)) | ≈ 1.500 | **10–15 min** |
| Echter Spielzug (V2-Pfad) mit Heuristik | ≈ 280–350 | **50–60 min** |
| Kernpfad mit Rollout an jeder Entscheidung | ≈ 15–25 | **11–18 h** |
| Kernpfad, Hybrid (Rollout nur an kritischen Entscheidungen) | in kurzen Kämpfen kaum billiger, weil 50–100 % der Entscheidungen eskalieren | **8–18 h** |

**Folgerung.**
- Millionenläufe sind mit einer guten Heuristik auf dem Kernpfad realistisch. Auf dem echten Spielzugpfad sind sie in einer Stunde machbar. Das sind bedingte Hochrechnungen und Richtwerte, keine Abnahmeziele.
- Monte-Carlo-Vorausschau ist für Millionenläufe zu teuer. Sie ist das Werkzeug für kalibrierte Stichproben und für die Verbesserung der Heuristik, nicht für die Masse.
- Der größte technische Hebel ist billigeres Verzweigen. Die Kopie nur der Begegnung kostet ein Drittel. Kopiert man nur die veränderlichen Teile des Zustands, fällt der Kopieranteil weiter. Eine Prüfung gegen die volle Kopie (Differenztest) bleibt dabei Pflicht.

## 5. Bewertung

| Frage | Antwort |
|---|---|
| Erweitern, ersetzen oder zusammenführen? | **Zusammenführen auf zwei Pfaden mit einer gemeinsamen Policy-Schicht.** Der Kernpfad (`runCombat`) dient Einzelkampf-Massenläufen. Der Spielzugpfad (`playerTurn`, V2) dient Dungeon, Abenteurertag und Abnahmestichproben. Beide sprechen dieselbe Schnittstelle (`candidates`, `step`, `view`, `fork`), siehe [05](05_FACHPLAN.md). |
| Was ersetzen? | Die V2-Klassenstrategien als Entscheidungslogik. Sie werden durch die gemeinsame Policy-Schicht ersetzt. Ihre HUD-Sicht und Klassenkenntnis bleiben als Eingaben. |
| Was belassen? | `tools/sim/combat.mjs` mit seinem Produkttest bleibt unverändert. Das Labor kommt als eigener Ordner dazu. |
| Was neu? | Gateway (Schnittstelle), Policies mit Informationsstufen und Risikoprofilen, Gegnerverhaltens-Overlays mit getrennter Baseline, Experiment-Runner mit Workern, gepaarten Seeds und Entscheidungsspuren |

**Status:** Bestandsanalyse **vollständig geprüft** für die A0-Werkzeuge und V2 auf .311. Der .276-Bestand wurde **teilweise geprüft**: nur Struktur und Rolle, kein Lauf.
