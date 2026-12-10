# Kostenlose Gegenproben des unabhängigen Claude-Gegenreviews

Belege zu [`recherche/AVERETH_ARCHITEKTUR_NATURTEST_GEGENREVIEW_CLAUDE.md`](../../../../recherche/AVERETH_ARCHITEKTUR_NATURTEST_GEGENREVIEW_CLAUDE.md), Abschnitt 10.

**Temporäre Gegenproben, kein Produktcode.** Die Skripte ändern keine Engine-Datei. Sie laden die Engine eines bestehenden Commits aus einem getrennten Arbeitsbaum (`ROOT`), falten einen Originalchat bis vor eine bestimmte Eingabe und rufen Engine-Funktionen auf dieser Kopie auf. Kein Modellaufruf, keine Providerkosten.

## Vorbereitung

```bash
git worktree add --detach /tmp/k14 11d7ab1b51db4a93e6a4a2c125f46c8a2840fb0b
```

```bash
git worktree add --detach /tmp/a0 851f6278268222d7be73aa454c069f900884486c
```

```bash
xz -dc kampagnen/gegenproben/P2-K14-R-24067/salvage-20261210-0514Z/chat.jsonl.xz > /tmp/k14r_chat.jsonl
```

```bash
xz -dc kampagnen/phase2/P2-W-24057-T1/20261210-041847Z-nt_p2_warrior/chat.jsonl.xz > /tmp/w57_chat.jsonl
```

```bash
xz -dc kampagnen/phase2/P2-W-24049/20261210-031949Z-nt_p2_warrior/chat.jsonl.xz > /tmp/w49_chat.jsonl
```

Der zweite Wert ist der Zeilenindex der betroffenen Spielernachricht in der unveränderten Chatdatei (Zeile 0 = Kopfzeile); gefaltet wird der Zustand davor.

## Skripte

| Skript | Frage | Aufruf |
|---|---|---|
| `k14r_combat_entry.mjs` | Freitextweg: Wird „näher + Angriff“ vor Kampfbeginn am Originalzustand abgelehnt, und hängt das am Abstand? Der Plan wird wie im Original als `phase` (move closer → attack) übergeben; der Abstand wird einmal wie gefaltet, einmal auf SHORT und einmal auf MEDIUM gesetzt. | `ROOT=/tmp/k14/avereth-engine node k14r_combat_entry.mjs /tmp/k14r_chat.jsonl 98 mon.creshe_wolf rogue.piercing_thrust` |
| `hud_phase.mjs` | Nativer HUD-Weg: Was antwortet `validateActionSelection` auf dieselbe Auswahl (Angriff, Angriff mit Annäherung, Kombination Nebenaktion „Näher“ + Angriff)? | `ROOT=/tmp/k14/avereth-engine node hud_phase.mjs /tmp/k14r_chat.jsonl 98 mon.creshe_wolf rogue.piercing_thrust` |
| `hud_move_only.mjs` | Nativer HUD-Weg: Kann er sich vor Kampfbeginn allein annähern (Näher gehen, Sprint heran)? | `ROOT=/tmp/k14/avereth-engine node hud_move_only.mjs /tmp/k14r_chat.jsonl 98 mon.creshe_wolf` |
| `run21_asrecorded.test.mjs` | Zählt auf K14 ein aufgezeichneter „gray wolf“ im Jagdgebiet für den Vertrag mit der Population „wolf“? (Die Run21-Zusicherung in A0 verlangt `killed === 1`.) | `cd /tmp/k14/avereth-engine && ROOT=$PWD node --test /pfad/zu/run21_asrecorded.test.mjs` |

Weitere Aufrufe derselben Skripte: `/tmp/w57_chat.jsonl 138 mon.creyearlingsflat_1 warrior.basic_attack` und `/tmp/w49_chat.jsonl 72 mon.crdogsleader warrior.basic_attack`.

## Ergebnisse (10.12.2026, K14 `11d7ab1b`)

| Probe | gefaltet | erzwungen SHORT | erzwungen MEDIUM |
|---|---|---|---|
| K14-R Eingabe 49 (Zeile 98), Rogue, Grey She-Wolf A | MEDIUM → abgelehnt, wörtlich wie im Original „… is at SHORT; … no declared movement brings it into range“ | Kampf beginnt (attack, move, attack) | abgelehnt wie gefaltet |
| W-57-T1 Eingabe 69 (Zeile 138), Warrior, Yearling A | MEDIUM → abgelehnt, wörtlich wie im Original | Kampf beginnt | abgelehnt |
| W-49 Eingabe 36 (Zeile 72), Warrior, Feral Dogs E | MEDIUM → abgelehnt, wörtlich wie im Original | Kampf beginnt | abgelehnt |
| HUD, alle drei Zustände | Kombination „Näher“ + Angriff: dieselbe Ablehnung vor dem Senden; Einzelangriff mit Annäherung: „… is at MEDIUM …“ | beide gültig | abgelehnt |
| HUD, Annäherung allein vor Kampfbeginn (K14-R Zeile 98) | „Bewegung braucht einen Kampf und eine gültige Richtung“; Sprint: „Diese Aktion benötigt einen Kampf“ | | |
| Run21 wie aufgezeichnet | K14: `KILLED COUNTED = 0`; A0-Originaltest verlangt und erhält 1 | | |

## Ergänzung für den Fachplan (Phase B, nach Veröffentlichung des Gegenreviews)

Belege zu [`recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md`](../../../../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md). Der Gegenreview selbst bleibt unverändert.

| Skript | Frage | Aufruf |
|---|---|---|
| `species_family.mjs` | Was sagen die vorhandenen Funktionen `kindOf`, `sameSpecies`, `namesKind` (mit `kind_words`) und `speciesAnchor` zu typischen Namenspaaren? | `ROOT=/tmp/k14/avereth-engine node species_family.mjs` |
| `arrival_floor.mjs` | Bucht `arrivalFloor` zwischen Orten verschiedener Gebiete außerhalb von Siedlungen die lokale Pauschale? | `xz -dc kampagnen/phase2/P2-R-24053-T1/20261210-034907Z-nt_p2_rogue/chat.jsonl.xz > /tmp/r53_chat.jsonl` und `ROOT=/tmp/k14/avereth-engine node arrival_floor.mjs /tmp/r53_chat.jsonl` |

Ergebnisse (K14 `11d7ab1b`):

- `sameSpecies` ist für alle Paare mit Zusatzwort falsch. `namesKind` mit `kind_words` ist wahr für wolf/grey wolf, wolf/grey she-wolf, wolf/alpha wolf, wolf/dire wolf, adder/large adder, adder/scarred adder, serpent/reed serpent, serpent/water snake, stag/young stag, arthropod/grey-green shell dam arthropod, feral dog/feral hound, boar/wild boar, lynx/scarred old lynx, rat/giant rat; falsch für wolf/wild dog, wolf/werewolf, wolf/wolfhound, snake/eel, stag/red deer. Körperbau (`speciesAnchor`): wolf, wild dog und feral dog teilen den Anker `wolf`; snake/serpent/adder `serpent`, eel `aquatic`; stag und red deer `deer`; werewolf und wolfhound ohne Anker.
- `arrivalFloor`: Alderwatch-Umland → Glassmere-, Ashbridge-, Thornheart-Umland, Dungeons und eine eigene Landschaft jeweils **15 Minuten** (lokale Pauschale), obwohl die Gebiete verschieden sind.
