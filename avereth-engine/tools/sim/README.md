# Avereth Adventure Simulation Lab

Gemeinsame, mechanische Simulationsengine für Kampf, Reise, Wirtschaft, Quests, Ausrüstung, Fähigkeiten und Progression.
Branch `experiment/adventure-simulation-lab`, Grundlage A0 .314 `10653b2d` mit PULSE II (Engine `4.3.0-c.6.6.314`; bis
`be46ba08` auf .311 `5beeb9e7`).

**Entwicklerwerkzeug, kein Produktcode.** `src/`, `content/` und `tests/` bleiben unverändert. Kein LLM, kein OpenRouter,
kein Narrator, kein SillyTavern, keine Netzwerkzugriffe. Node ≥ 22, keine Abhängigkeiten.

Bericht, Etappenstand und Bedienung auf `main`: `recherche/AVERETH_ADVENTURE_SIMULATION_LAB/`.

## Aufbau

| Ordner | Zuständigkeit | Herkunft |
|---|---|---|
| `core/` | Gemeinsames Fundament: Engine-Adapter mit Content-Varianten im Speicher, Meta-Block, Seeds, Profile, Buchungsjournal, Runner, Statistik | neu (Tactical D9, Wirtschaft U13, Reise §5) |
| `tactics/` | Kampf: Aufbau, Kern- und Spielzugpfad, Policies L0–L2, Gegnerverhalten, `fight(situation)`, Kreuzprobe, Export `avereth-econ-combat-v1` | neu nach Tactical-Fachplan; Vorlagen `experiment/tactical-simulation-lab` `c1cfa4ab` und Simulator V2 (.277) |
| `travel/` | Reise: Atlasrouten, Profile, PULSE-Spur; dazu die Bindung an den gemeinsamen Zustand | übernommen von `experiment/travel-simulation-lab` `6ebfb4ec` |
| `econ/` | Wirtschaft: Produktadapter, Markt, Strategien, Effektbepreisung, Schnellmodus mit vorläufigen Kampfbändern, Gegenproben G1–G7 | übernommen von `experiment/economy-simulation-lab` `3bb2f4cf` |
| `progression/` | Entwicklung zwischen den Kämpfen (Punkte, Angebote, Antworten), Klassenevolution, Ausrüstungseffekte, Build-Vergleich, Ward-Probe | neu; Klassenforschung `experiment/class-skill-development` `33f9180a` als fachliche Vorlage |
| `adventure/` | Gemeinsame Abenteuerschleife: Gildenauftrag über Brett und Schalter des Produkts, Einkauf, Reise, Jagd und Kampf, Erholung, Abgabe, Aufstieg; Zustandsprüfung nach jedem Schritt | neu |
| `combat.mjs`, `balance/` | bestehender Kampf-Harness (10B) und Balance-Matrix, unverändert; Doku in [COMBAT_HARNESS.md](COMBAT_HARNESS.md) | A0 |

Grundsatz: **Ein Abenteurer ist ein echter Engine-Zustand.** Jedes Modul ändert ihn nur über Engine-Ereignisse, die Engine-
Funktionen erzeugen (`applyEvent`). Das Buchungsjournal ordnet jedes Ereignis einer Ursache zu. Gold, XP, Zeit und
Ressourcen werden dadurch genau einmal gebucht.

## Bedienung

Im Verzeichnis `avereth-engine`:

```bash
node tools/sim/cli.mjs tasks                                   # registrierte Aufgaben
node tools/sim/cli.mjs run tools/sim/configs/e1_character.json --out sim-out/e1
node tools/sim/cli.mjs run tools/sim/configs/e2_crosscheck.json --workers auto   # Kreuzprobe Kern- gegen Spielzugpfad
node tools/sim/cli.mjs run tools/sim/configs/e2_fight_baseline.json --workers auto
node tools/sim/cli.mjs run tools/sim/configs/e3_journeys.json --workers auto     # Reisen auf dem Zustand
node tools/sim/cli.mjs run tools/sim/configs/e4_career.json --workers auto       # Wirtschaftslaufbahnen auf dem Zustand
node tools/sim/cli.mjs run tools/sim/configs/e4_fast.json --workers auto         # Schnellmodus (statistischer Kampf)
node tools/sim/cli.mjs run tools/sim/configs/e5_builds.json --workers auto       # Build-Vergleich bei gleichem Budget
node tools/sim/cli.mjs run tools/sim/configs/e5_ward.json --workers auto         # Ward gegen Angriff (Klassen-Fachplan §1)
node tools/sim/cli.mjs run tools/sim/configs/e5_career.json --workers auto       # Laufbahnen mit Entwicklung
node tools/sim/cli.mjs run tools/sim/configs/e6_adventure.json --workers auto    # gemeinsame Abenteuerschleife
node tools/sim/cli.mjs run tools/sim/configs/e7_rise.json --workers auto         # F→E: Kaufstrategien, Risiko, Gruppen, Klassen
node tools/sim/cli.mjs run tools/sim/configs/e7_risk.json --workers auto         # vorsichtig gegen riskant, Rücksprung und Ende
node tools/sim/cli.mjs run tools/sim/configs/e7_spirit.json --workers auto       # Geister gegen Eber und Goblins (Todesursache)
node tools/sim/cli.mjs run tools/sim/configs/e8_views.json --workers auto        # reine Gilde (wait) gegen gemischt (lab), vorab festgelegt
node tools/sim/cli.mjs run tools/sim/configs/e8_u36.json --workers auto          # U36-Plausibilität: zwei Startsets, drei Abgaben, Folgekampf
node tools/sim/cli.mjs run tools/sim/configs/e8_catch.json --workers auto        # Lebendfang über die Feldwahl des Produkts gegen nur Jagden
node tools/sim/cli.mjs run tools/sim/configs/e8_mix.json --workers auto          # kleiner Mix: Jagd, Fang, Vertreiben
node tools/sim/cli.mjs run tools/sim/configs/e9_pulse.json --workers auto         # .314: Reise mit PULSE II, Kampf, Aufträge, Abgabe
node tools/sim/cli.mjs run <config.json> --workers auto       # Worker-Threads
node tools/sim/cli.mjs replay <config.json> --case <id> --rep <n> --out row.json   # eine Zeile erneut, mit allen Kampfprotokollen
node tools/sim/cli.mjs test                                    # alle Werkzeugtests (tools/sim/**/*.test.mjs)
```

Ausgabe je Lauf: `results.jsonl` (eine Zeile je Fall × Variante × Wiederholung; `spec` = die wirksamen Fallschlüssel),
`cases.json` (die aufgelösten Fälle), `summary.json` (mit `runner`: Zeilen, gültig, fehlerhaft, vollständig, erste
Fehler), `meta.json` (Engine-Version, Commit, `source_sha256` über `src`/`content`, `tool_sha256` über `tools/sim`,
Content-Hash, Variante, Konfiguration, Node), `perf.json` (Laufzeit, nur hier), optional `REPORT.md`. Zwei Läufe
derselben Konfiguration sind bytegleich. Fehlerhafte Zeilen bleiben in den Ergebnissen; der Bericht beginnt dann mit
einem Warnkopf, Vergleiche gelten als unvollständig, und `cli.mjs run` endet mit Exitcode 2.

**Zurückverfolgen** (`replay`): dieselbe Zeile auf ihrem Seed (Fall, Wiederholung, Variante) noch einmal, mit
`trace: 'all'` für jeden Kampf der Laufbahn (Reise, Ort, Folgekampf: Wahl, Erklärung, ausgeführte Aktionen,
Gegneraktionen). Das Ergebnis gleicht der Zeile der Reihe; `trace` ändert keinen Paarschlüssel.

**Zellen und Paare** ([core/cells.mjs](core/cells.mjs), Gegenreview ASL-01): Jede Zusammenfassung gruppiert nach Fall
und Variante (`spec`). Was zusammengelegt wird, nennt der Bericht (`pool`, Spalte „setup“). Paare bilden nur Zeilen
gleicher Variante, Wiederholung und gleichen Falls bis auf die Vergleichsachse; fehlende und mehrdeutige Partner werden
gezählt, nie still verworfen.

### Konfiguration

```json
{
  "task": "core.rest",
  "reps": 5,
  "seed_base": 0,
  "defaults": { "level": 6, "hours": 3, "profile": "natürlich" },
  "grid": { "cls": ["warrior", "mage", "rogue"] },
  "cases": [ { "id": "optional", "start": { "hp": 0.3 } } ],
  "variants": [ null, { "id": "regen20", "patches": [ { "target": "rules.json:recovery.per_hour_pct.hp", "set": 20 } ] } ]
}
```

- **Fälle:** `defaults` ⊕ Rasterpunkt aus `grid` ⊕ Eintrag aus `cases`.
- **Seeds:** aus dem Fallschlüssel ohne Variante. Alle Varianten eines Falls würfeln gleich (gepaarter Vergleich).
  `pair_ignore` nennt Fallschlüssel, die den Seed nicht ändern (etwa `path`: Spielzug- und Kernpfad auf denselben Würfeln).
  Ein Paar gilt nur auf demselben Seed (ASL-R01, `core/cells.mjs pairsOf`): eine Reihe, die ihre Referenz auf anderem
  Seed trifft, bleibt draußen und erscheint als `seed_mismatch` mit **Konfigurationsfehler** im Bericht (Achse fehlt in
  `pair_ignore`).
- **Konfigurationsprüfung (ASL-R04):** vor dem ersten Job prüft `checkCases` (`core/runner.mjs`) jeden Fall jeder
  Aufgabe gegen `COMMON_KEYS` (`id`, `pair`, `key`, `label`, `profile`, `profile_overrides`) und die Schlüssel der
  Aufgabe (`task.keys`, dazu `task.check` für Werte). Ein unbekannter Schlüssel bricht den Lauf mit
  `config: <Aufgabe> does not take "<Schlüssel>"` ab; nichts fällt still auf einen Standard zurück.
- **Varianten:** `patches` ändern Content-Werte im Speicher, bevor die Engine sie liest (`set`, `mul`, `add`;
  Pfad `<datei>.json:<pfad>` mit `[id=wolf]`, `[*]`, `[3]`). Ganze Zahlen bleiben ganz. `lab` setzt registrierte
  Laborparameter für Mechaniken, die das Produkt nicht hat; sie erscheinen im Meta-Block mit `product: false`.
- **Profile:** `anfänger`, `natürlich` (Standard), `vorsichtig`, `erfahren`, `draufgänger` mit den Achsen `tactics`,
  `risk`, `economy` ([core/profiles.mjs](core/profiles.mjs)); `profile_overrides` ändert einzelne Werte.

### Fundament (`core/`)

| Datei | Inhalt |
|---|---|
| `engine.mjs` | Content laden mit Variante, Quell-, Werkzeug- und Content-Hash, Commit |
| `variants.mjs` | Patch-Sprache, Laborparameter |
| `character.mjs` | Charakter und Gefährten über Engine-Schritte (V2-Port) |
| `journal.mjs` | Buchungsjournal mit Invarianten und Rücksprung; optionaler Beobachter je gebuchtem Ereignis (wie `emit` → `watch` im Produkt) |
| `adventurer.mjs` | das Objekt, das alle Module weiterreichen; `shadowAdventurer` für Vorschauen (eigener Zustand, eigenes Journal, Zähler kopiert) |
| `profiles.mjs` | die fünf gemeinsamen Profile |
| `rng.mjs`, `stats.mjs` | Seeds und Ströme; Wilson, McNemar (exakt, im Logarithmus), Quantilbänder |
| `cells.mjs` | Zellen je Fall und Variante, Setup-Spalte, gepaarte Zeilen (ASL-01) |
| `runner.mjs`, `worker.mjs`, `tasks.mjs` | Fälle, Varianten, Wiederholungen, Worker, Aufgabenregister |
| `meta.mjs` | Meta-Block, Schema-Namen, gemeinsame Schlüssel |

### Kampf (`tactics/`)

`fight(adventurer, situation, {path, policy, behaviour})` trägt eine Kampfsituation auf dem Zustand des Abenteurers aus.
Ergebnis: Ausgang (Sieg, Tod, Flucht), Runden, Spielminuten, Ressourcen danach, verbrauchte Gegenstände, XP und
Gruppenanteile wie `endEncounterEvents` sie bucht, Beute wie `lootEvents` sie bucht. Nichts wird aufgefüllt.
Dazu (Gegenreview ASL-05) Startdistanz `start_band`, Eröffnung `opening`, erster Akteur `first_actor` und `executed`,
die tatsächlich ausgeführten eigenen Aktionen nach Art (`move (no attack)` = eine Angriffserklärung, die die Engine
nur als Annäherung ausgeführt hat). Jeder Entscheidungsdatensatz (`trace`, vollständig mit `trace: 'all'`) nennt Wahl,
angenommene Erklärung (`booked`), Ablehnungen und Ersatz, die ausgeführten Aktionen (`executed`) und die Zahl der
Gegneraktionen bis zu seiner nächsten Entscheidung (`foe_acts`). Der Kernpfad (`path: 'core'`) läuft vollständig auf
einem Schatten des Abenteurers: Zustand, Journal, Zähler und Ströme des Aufrufers bleiben unverändert.

| Datei | Inhalt |
|---|---|
| `situation.mjs` | Gegner in die Szene setzen: Anker (Monster, Elite, Boss) über `creature.new`, Personen über `person.new` mit Haltung −100 und Szenenmarke `threat` |
| `play.mjs` | Spielzugpfad: jede Aktion über `playerTurn` (HUD-Intent), Kampfdauer wie die Runtime (`combatClock`); abgelehnte Erklärungen buchen nichts |
| `core.mjs` | Kernpfad: `initEncounter` → `runCombat` auf einer Kopie, schnell; Eröffnungen wie der Spielzugpfad (Annäherung, Gegnereröffnung, Teilnehmerreihenfolge); `fork()` für Vorausschau |
| `view.mjs` | was der Spieler sieht (Informationsstufen L0–L2; L3 nie als Profil) |
| `policies.mjs` | `novice` (L0, Fehlgriffe), `heuristic` (L1/L2) mit den Risikowerten des Profils; Variante `turn_aware` (`profile_overrides: {tactics: {turn_aware: true}}`, ASL-09): Flächenangriff nur auf eine Gruppe in Reichweite, ein Trank zählt nur, wenn er einen handlungsfähigen Zug hinzufügt (sonst Flucht trotz Resttrank). Die alte Heuristik bleibt Standard |
| `fight.mjs` | Ablauf, Ablehnung → bis zu drei Neuwahlen → HUD-konformer Ersatz, L2-Prüfung über Kopien mit neuen Würfeln |
| `behaviour.mjs` | Gegnerverhalten als **Laborvariante**: `product` (keine Absichten), `morale`, `surrender`; bucht `combat.intent` |
| `chain.mjs` | Begegnungsketten auf einem Abenteurer; Rast nur nach Profil, gebucht als Zeit plus `recoveryEvents` |
| `crosscheck.mjs` | Kern- gegen Spielzugpfad je Kategorie (Eröffnung, Gruppen, Gegenstände, Ressourcen, XP); Beute nur Spielzugpfad |
| `tasks.mjs` | Runner-Aufgaben `tactics.fight`, `tactics.chain`, `tactics.crosscheck`; Export `econ_combat.json` |

Fallschlüssel der Aufgaben (flach, damit Raster gehen): `cls`, `level`, `kit`, `stats`, `gear`, `potions`, `companions`,
`evolution` für den Abenteurer; `foes` (Liste) oder `foe`/`npc` mit `count`, `gap` (Gegnerlevel = Level + gap) und
`type` für die Gegner; `band`, `opening` (`foe`), `behaviour`; `path` (`play` oder `core`); `chain`, `rest` für Ketten.

`tactics.fight` schreibt `econ_combat.json` (Schema `avereth-econ-combat-v1`, nur Produktzellen des Spielzugpfads) und
`econ_combat_lab.json` (Varianten, Overlays, Kernpfad). Das Wirtschaftslabor liest die Datei mit
`node tools/sim/econ/sim/run.mjs matrix --combat <econ_combat.json>`.

Kernpfad-Ergebnisse gelten nur für Kategorien, die die Kreuzprobe bestehen. Beute bucht nur der Spielzugpfad.

### Reise (`travel/`)

`journey(abenteurer, {to, prefer, travel, danger, deadlineMinute})` reist auf dem Zustand des Abenteurers
([travel/journey.mjs](travel/journey.mjs)); `simulate(fall)` des Reiselabors ([travel/README.md](travel/README.md))
bleibt für reine Planwerte.

| Schritt | Engine | Labor |
|---|---|---|
| Plan | `travelPlan` auf seinem Wissen (Produkt: zu Fuß) | Reisemittel, Reittier, AGI-Tempo über den Profilplaner des Reiselabors (`atlas.mjs`, `profiles.mjs`), markiert `travel-profile`; die Gruppe geht im Tempo des langsamsten Mitglieds |
| PULSE | `roadPulse` ab dem bisherigen Fortschritt, gebucht als `pulse.rolled`; verbraucht nur die Fenster der zurückgelegten Minuten | – |
| Zeit | `travelTimeEvents` (MP/STA der Reisenden, keine HP), am Halt mit `passageAt` | – |
| Halt | Ort des Halts wie `world.js bookOnTheWay` beim PULSE-Halt (bekanntes Gebiet des Wegabschnitts, sonst die Reichsstraße; `haltPlace`, gespiegelt, da nicht exportiert), `arrivalEvents`; Gefahr → `fight()` auf dem Spielzugpfad gegen die Gruppe von PULSE II (`d.encounter.group`: Körperbau oder NPC-Typ, Anzahl, Art der Population); Level der Welt (Population, sonst Gebiet, sonst Contentregel; Banditen `encounterHumanLevel`); Prüfung je Halt mit `fitsDanger` des Produkts (`halt.match`); Hindernis | ganze Gruppe greift an, `count` ist die Obergrenze des Produkts (`pulse-group-full`); jede Gefahr wird ausgefochten, kein Ausweichen oder Verhandeln (`danger-fought`); Eröffnung und Distanz (`road-opening`); anonyme Gruppe auf unbesuchtem Abschnitt: Artwort zum Körperbau (`pulse-anonymous`); Gefahr ohne Gruppe: Halt ohne Kampf (`danger-without-group`, in .314 nicht vorgekommen); Hindernis kostet `obstacleMinutes` (`obstacle-delay`) |
| Entscheidung | Rast als `recoveryEvents` + Zeit | Profil: Umkehr nach Flucht oder unter `turnBackAt` ohne Trank, sonst Rast unter `restBelow` |
| Weiter, Umkehr | `travelPlan` aus der gespeicherten Passage ab dem Halteort (Rest oder Rückweg), `arrivalEvents` | – |

Fallschlüssel von `travel.journey`: der Abenteurer, `profile`, `from` (Startort ohne Zeit), `to`, `prefer`;
Varianten `mode`, `animals`, `agi`, `base_kph`; `danger_behaviour` (Verhaltensüberlagerung der Gegner); `deadline`
(Minuten ab Start), `obstacle_minutes`. Jedes Ergebnis nennt seine Laborannahmen (`assumptions`). Seit .314 entfallen
die Labortabelle `DANGER`, `danger_level` und `danger_offset`: die Gegner wählt PULSE II, ihre Level die Welt, nie am
Spieler skaliert. Der Adapter `atlas.mjs` prüft den Hash von `routes.js` (.314: nur die acht Wegbezeichnungen übersetzt).


### Wirtschaft (`econ/`)

`career(abenteurer, model, {strategy, home, deathPolicy, maxJobs, stopLevel, market})` spielt eine Strategie des
Wirtschaftslabors auf dem Zustand des Abenteurers ([econ/career.mjs](econ/career.mjs)); Handel über
[econ/shop.mjs](econ/shop.mjs). Der bisherige Wirtschaftssimulator (`econ/sim/`) bleibt als **Schnellmodus**.

| Schritt | Engine (Produktweg) | Labor |
|---|---|---|
| Kauf, Verkauf | HUD-Handelsweg: `counterOffers` → `tradeDraft` → `boundTradeCommand` → Handler `offer.accept` (`bookPurchase`, `acceptBid`/`bookSale`) auf einer Kopie, seine Ereignisse ins Journal | Laborplatz am Atlas-Markt der Stadt mit je einem Händler für smith, armor, arcane, herbs, loot und einer Wirtin (`lab-market`); Fußweg in der Stadt `town-walk` |
| Anlegen | `previewOutfit` (HUD-Ausrüstungsplan); Rangsperre `rankRefusal` | Auswahl nach dem LE-Proxy des Wirtschaftslabors (`le-proxy`, WIRT-GPT-06) |
| Herberge | Angebot über denselben Handelsweg, Preis aus `priceOf('service:lodging'/'meal')` | Das Angebot selbst stellt das Labor wie eine Erzählung (`lab-lodging`) |
| Auftrag | `contractReward`, `coinMove`, `awardXp` mit `splitPool`, Anteile der Gefährten über `settleQuest` | Auftragsbrett aus der Familientabelle `work_board` auf der Gebietsgefahr (`work-board`, WIRT-GPT-04); Orte: Umland der Stadt und Nachbarumländer nach Reisezeit; Gegner am Ort aus der Reisetabelle `DANGER.wild` (`site-foes`) |
| Reise, Kampf | `journey()` mit PULSE, `fight()` auf dem Spielzugpfad | – |
| Tod | – | `reload` (ENT-470): Journal zurück auf den Stand vor dem Auftrag, verlorene Eingaben und Minuten zählen; `end`: Laufbahn endet (WIRT-GPT-02) |
| Aufstieg | nach jedem Auftrag `develop()` (siehe Progression): Punkte über `assignStat`, Entwicklungsangebote und Antworten über die Engine-Handler | Build: Punkteschlüssel, Klassenrichtung, Annahme oder Ablehnung |

Eingaben sind eine Laborzählung: Entscheidungen im Kampf, Handel, Reiseabschnitte und Halte, Rast, Arbeit am Ort,
Rücksprung, dazu je Auftrag der Eingabenaufwand aus den Aufnahmen (`activities.guild_quest.overhead_inputs`,
`inputs-overhead`). Fallschlüssel von `econ.career`: `cls`, `level`, `potions`, `stats`, `strategy`,
`strategy_overrides`, `profile` (sonst das der Strategie), `companions` (sonst die Zahl der Strategie), `home`,
`death_policy`, `max_jobs`, `stop_level`, `max_minutes`, `build` (siehe Progression), `market` (`plain` oder `master`: Meister als Fachhändler, dann
bietet der Tresen der Stadt sein besseres Stück des nächsten Rangs an). `econ.fast` ruft `econ/sim/lab.mjs` auf
(`strategy`, `cls`, `variant_market` V0–V6, `max_inputs`, `stop_level`, `death_policy`); seine Zeilen tragen
`status_detail: 'fast'`. Auftragsanfertigung, Auktion, Reisehändler und Regionalbörsen gibt es nur dort, weil das
Produkt sie nicht hat.

### Progression (`progression/`)

Zwischen den Kämpfen entwickelt sich der Abenteurer mit den Schritten der Engine ([progression/develop.mjs](progression/develop.mjs)).
XP, Level und PP buchen Kampf (`combat.js`) und Auftrag (`awardXp`) dort, wo sie entstehen.

| Schritt | Engine | Labor |
|---|---|---|
| Punkte | `assignStat` über `spendPoints` | Gewichte des Builds (`balanced`, `offensive`, `defensive`, `favored` oder eigene) |
| Angebote | die Kette aus `runtime.js withGrowth`: `developmentFeats`, `deedEvidence`, `passiveDrafts`/`offerPassives`, `skillEvidence`, `skillDrafts`/`offerSkills`, `classDrafts`/`offerClass` | ohne Forge-Aufruf: Es gelten die deterministischen Ersatznamen der Engine |
| Antworten | Handler `development.accept` / `development.decline` (`previewOnCopy`) | Build-Politik: Klassenrichtung; Passive und Fähigkeiten annehmen oder ablehnen |
| Ausrüstungseffekte | `profile.effects` eines Stücks, gelesen von `passives.js` | `<slot>Effect` in der Ausrüstungsangabe setzt einen Effekt aus dem Pool des Contents; `gearGold` bepreist mit `priceOf` |

Klassenrichtung: Die E-Linien unterscheiden sich nach Klasse und nach dem, was er getan hat. `own` ist die erste
nicht-defensive Linie in der Reihenfolge der Engine, `defense` die Verteidigung; jede andere Richtung gilt genau, sonst
die eigene Linie ([core/character.mjs](core/character.mjs) `classOption`). Die Zeile hält fest, was angeboten und was
genommen wurde.

Aufgaben ([progression/tasks.mjs](progression/tasks.mjs)):
- `progression.build`: Build-Vergleich bei gleichem Budget. Gleiches Level gibt jedem Build dieselben Punkte; ab Level 15
  die Klassenevolution in seiner Richtung. Ausrüstung als Satz (`rank: 'auto'` = Rang des Levels), Gold nach `priceOf`.
  Ein Kampf über das gemeinsame Gateway, gepaart über `build` und `gear` (`pair_ignore`), McNemar gegen die Referenz
  (`reference: {build, gear}` in der Konfiguration). Der Bericht prüft das Punktebudget je Lage.
- `progression.ward`: Klassen-Fachplan §1. Ward zuerst gegen den direkten Angriff zuerst, gleicher Start und Seed, die
  Gegner handeln vor seiner ersten Wahl. Getrennt berichtet: sichtbar (vor und im Kampf), bezahlbar, gewählt, abgelehnt,
  Ersatz, ausgeführt, absorbiert, HP an der nächsten eigenen Entscheidung und am Ende. `then: 'attack'` ist die
  Wolfsprobe der Klassenforschung (danach immer der Angriff auf den ersten lebenden Gegner), `then: 'profile'` lässt
  das Profil entscheiden, etwa einen Rückzug.
- `econ.career` mit `build`: Laufbahnen, die sich entwickeln (`developments`, `class` in der Zeile).

Fallschlüssel `progression.build`: `cls`, `level`, `kit`, `potions`, `profile`, `build`, `gear`, dazu die Lageschlüssel
von `tactics.fight`. `progression.ward`: `cls`, `level`, `kit`, `stats`, `potions`, `profile`, `count`, `foe`, `gap`,
`band`, `first`, `then`, `ward`, `attack`.

Nicht abgebildet: Passive brauchen Belege außerhalb des Kampfes (gewürfelte Proben, `state.deeds`), die das Labor nicht
erzeugt; Lernziele mit Lehrer, Buch oder Stein (`finalizeGrowth`) ebenso.

### Abenteuer (`adventure/`)

`adventure(abenteurer, model, {strategy, home, build, deathPolicy, maxContracts, stopLevel, maxDays, fallback})`
([adventure/loop.mjs](adventure/loop.mjs)) ordnet die Module zu einer Schleife: Auftrag → Einkauf → Reise → Kampf oder
Rückzug → Ressourcen und Erholung → Belohnung → Aufstieg → von vorn. Nach jedem Schritt prüft
[adventure/invariants.mjs](adventure/invariants.mjs) den Zustand; eine Verletzung wird mit dem Schritt gemeldet, nie
repariert.

| Schritt | Engine (Produktweg) | Labor |
|---|---|---|
| Auftrag | Gilde des Produkts ([adventure/guild.mjs](adventure/guild.mjs)): Halle der Stadt aus dem Content, `guild.register` und Karte über `nativePay`, Tagesbrett `boardFor` → `engineBoard` → `postBoard`, `quest.accept`, `quest.turn_in`, `quest.abandon`, `guild.promote` | Wahl unter den Aushängen: eine Weltjagd (DEFEAT mit Jagdgebiet), mit `kinds: ["hunt","catch","drive"]` auch ein Lebendfang (Familie `capture`) und ein Vertreiben (Familie `drive`), Levelfenster nach dem Arbeitswunsch der Strategie, dann der Lohn. Andere Arten brauchen die Erzählung und bleiben hängen (gezählt). Ohne spielbaren Auftrag: ein Tag Warten auf das nächste Brett, dann das Brett des Wirtschaftslabors (`fallback: 'lab'`, markiert) |
| Fang (ASL-08) | Ankunft am Ort: die Beobachter der Engine (`watchWindows` → `bringEvents`) setzen das Tier in die Szene; Feldwahl `fieldOptions`, `#field catch …` über `nativeAction` (leichte AGI-Probe, 10 Minuten, Gewahrsam); das Tier reist mit; Ankunft in der Halle: `latchEvents` (Ziel erfüllt, Gewahrsam der Gilde); Abgabe `quest.turn_in` | bis zu `catch_tries` Versuche am Ort (`field-tries`), dann ohne Tier heim; der Beobachter des Journals ist nur bei einem Fangauftrag an |
| Vertreiben | Annahme: die Beobachter (`dutyEvents`) buchen die Besetzung; Ankunft am Ort: die Besetzer in der Szene; Feldwahl `#field drive …` je anwesendem Besetzer (leichte WIL-Probe, Erfolg: er flieht lebend), ohne Anwesende `#field stand` (Wache bis zur Rückkehr oder zum Fensterende); am Fensterende urteilt die Engine (`windowEvents`): erfüllt, dann Abgabe `quest.turn_in`; Fenster vorbei ohne Erfolg: `impossibleEvents` setzt den Auftrag auf gescheitert (kein Lohn, keine Strafe) | bis zu `drive_tries` misslungene Proben am Ort (`field-tries`), dann heim; das Rundenende des Produkts (`windowEvents`, `impossibleEvents`, `slipMarks`) läuft beim Betreten der Halle (`endTurn`) |
| Einkauf, Nacht | `town()` aus `econ/career.mjs` | wie Etappe 4 |
| Reise | `journey()` | – |
| Jagd und Kampf | `fight()`; gezählt wird mit `defeatTally` der Engine | Gruppen der Vertragsart (Art auf ihrem Körperbau, Level im Fenster, 1–3 je Kampf; `hunt-groups`) bis die Engine genug Tötungen zählt; Rückzugsregeln des Profils |
| Belohnung | `quest.turn_in` (`completeContract`: Lohn, Quest-XP, Anteile, Anrechnung) | – |
| Aufstieg | `develop()` aus Etappe 5; Beförderung, wenn `promotion()` sie erlaubt | – |
| Tod | – | Rücksprung auf den Stand vor dem ganzen Zyklus (`reload`) oder Ende (`end`) |

Zustandsprüfungen: Börse = Startgold + gebuchte Münzbewegungen und nie unter 0; jeder Auftrag höchstens einmal
abgeschlossen und je Referenz höchstens eine Gutschrift; HP, MP und STA in ihren Grenzen; XP im Band des Levels; kein
offener Kampf zwischen den Schritten; Gegenstände mit ganzer, nicht negativer Menge und bekanntem Halter; Journal mit
einer Zeile je Ereignis.

Fallschlüssel `adventure.run`: `cls`, `level`, `kit`, `gear`, `potions`, `strategy`, `strategy_overrides`, `profile`,
`profile_overrides`, `companions`, `build`, `home`, `death_policy`, `max_contracts`, `stop_level`, `max_days`, `market`,
`fallback` (`lab` oder `wait`), `idle_days`, `retries`, `max_fights`, `avoid_after` (Standard 2: eine Jagd, auf der er
zweimal starb, gibt er ab; `"never"` = beharrlicher Belastungsfall), `max_reloads` (20, vor dem Rücksprung geprüft),
`danger_behaviour` (Reisegefahr wie `travel.journey`; Gegner von PULSE II), `encounter` (Gegnerzahl der
Jagd: `"quota"` = bisherige Regel 1 bis min(3, Rest), `{fixed: n}` = festes markiertes Szenario), `stop_turn_ins`
(Ende nach n erledigten Aufträgen), `kinds` (`["hunt"]` Standard; `"catch"` Lebendfang, `"drive"` Vertreiben), `catch_tries` (3), `drive_tries` (3),
`trace` (`replay`), `follow_up` (ein Folgekampf im Endzustand ohne Rast und Auffüllung:
`{anchor, species, offset, count, band, opening}`), `label` (Name der Reihe). Jeder andere Schlüssel wird mit der
zuständigen Aufgabe abgelehnt (Reisemittel und AGI: `travel.journey`); nichts fällt still auf einen Standard zurück.

Zeile (Auszug): `start` (Fähigkeiten, Ausrüstung, Tränke, Werte am Start), `kit`, `gear_setup`, `danger`, `encounter`,
`buy` (Kaufstrategie), `fight_policy` (Kampfprofil); Einheiten getrennt (ASL-02): `attempts` (Versuche, Tode
eingeschlossen), `attempts_kept`, `quests` (Gildenaufträge nach ID), `turned_in`, `lab_contracts`; `effort` (Versuche,
Tode, Rücksprünge, verlorene Eingaben und Minuten, verworfene Käufe, Verkäufe und Nächte); `first_death`, `at_e`
(Gold und Tag beim ersten Erreichen von E), `encounters` (`[Auftrag, Ort, Gegner, Ausgang, Level, zurückgenommen,
Abstand, Elite]`: Level und Gegnerlevel bei Kampfbeginn, Abstand = höchstes Gegnerlevel − sein Level, Elite mit `*` am
Gegner und gezählt, ASL-R03); `inputs` mit `inputs_by` je Art (`trade`, `equip`, `fight`, `travel`, `rest`,
`contract`, `site`, `field`, `reload`; `field` = Feldwahl samt misslungener Proben, ASL-R02) und `effort.lost_by`;
`failed` (von der Engine gescheiterte Aufträge); `road_pulse` (Gefahrenkämpfe der Straße gegen die Gruppe von PULSE II,
übereinstimmend nach `fitsDanger`, Anzahl und Fenster, anonym, je Land und Familie; der Bericht fasst sie zusammen);
`contract_log` mit `pay`/`xp` als persönlichem Nettoanteil und `pay_gross`/`xp_gross` als Gruppenbrutto (ASL-03),
`reached` und `home` (ASL-04); `by_source` (Gilde, Laborbrett: Versuche, behalten, erledigt, Lohn, Quest-XP),
`board.distinct`/`distinct_hunts`/`seen_again` (Angebote nach ID statt Aushänge), `idle_minutes` (ASL-08); `end`
(HP, MP, STA, Tränke, Level bis E) und `follow_up` (ASL-10).

**Reihen (Etappe 7).** Mit `pair_ignore: ["strategy", "market", "strategy_overrides", "label"]` laufen alle Reihen
einer Klasse und Wiederholung auf demselben Seed. `reference: {label}` in der Konfiguration vergleicht jede Reihe gepaart
mit der Referenz (gleicher Seed, gleiche Todesregel): Tage und Eingaben bis Rang E als Differenz, Anteil schneller,
Tode, McNemar für „Rang E erreicht“. Der Bericht fasst außerdem je Reihe (über die Klassen) und je Klasse (nur
Solo-Reihen) zusammen. Jede Zeile trägt `gear_gold` (Engine-Preis `priceOf` der getragenen Ausrüstung, Startausrüstung
0), `gear_ranks` (Rang je Waffe, Rüstung, Nebenhand) und `potions_left`.
`e7_rise.json`: bis Level 15, Kaufstrategien `beobachtet`, `sofortkaeufer`, `zielsparer`, Risiko `vorsichtig`,
`draufgaenger`, Gruppen `gruppe1`, `gruppe2`, drei Klassen, gepaart mit `sofortkaeufer`.
`e7_risk.json`: bis Level 15, `vorsichtig`, `sofortkaeufer`, `draufgaenger`, `riskant` (Arbeitswunsch 6–8 Level über
dem eigenen, keine Tränke) mit Rücksprung und mit Ende, gepaart mit `vorsichtig`.
`e7_spirit.json` (`tactics.fight`): Geister (Anker `spirit`, magischer Fernangriff) gegen Eber und Goblins gleichen
Levels, ein und zwei Gegner, L5 und L10, drei Klassen, gleiche Seeds je Gegnerart.
`e8_views.json` (ASL-08): zwei vorab festgelegte Ansichten je Klasse, `guild-only` (`fallback: wait`, darf am fehlenden
Angebot scheitern) und `mixed` (`fallback: lab`), gleiche Seeds. Nie nachträglich filtern.
`e8_catch.json` (ASL-08): Jagden allein gegen Jagden und Lebendfang, F → E, drei Klassen, gleiche Seeds; der Bericht
trennt die Aufträge nach Art (`contract_log[].kind`, `field` mit Versuchen und Proben).
`e9_pulse.json` (.314): kurze gemeinsame Abenteuersimulation mit Reise, PULSE II, Kampf, Jagd, Fang, Vertreiben und
Abgabe, drei Klassen, drei Wiederholungen. Funktionsbeleg, keine Messreihe.
`e8_mix.json` (Abschlusskorrektur): kleiner gemischter Lauf, Jagden allein gegen Jagd, Fang und Vertreiben, drei
Klassen, drei Wiederholungen, gleiche Seeds. Plausibilitätskontrolle, keine Messreihe.
`e8_u36.json` (ASL-10): Krieger L1, Quick Slash + Cleave gegen Cleave + Guard, Ende nach drei Abgaben, dann ein
Folgekampf gegen drei Gegner (Anker `boar` als „ice ram“, Annahme) im Endzustand. Plausibilitätskontrolle, kein Ziel.
