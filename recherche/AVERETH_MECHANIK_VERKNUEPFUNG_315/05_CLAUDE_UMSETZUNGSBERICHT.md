# Avereth – Umsetzungsbericht Mechanik-Verknüpfung (.316 → .317)

**Stand:** 19.12.2026 · **Zwischenstand 1: gemeinsame Restmatrix vor der Umsetzung.** Der Schlussbericht ersetzt diesen Abschnitt.

Auftrag: [04_CLAUDE_UMSETZUNGSAUFTRAG.md](04_CLAUDE_UMSETZUNGSAUFTRAG.md). Ausgangspunkt A0 `experiment/211-openrouter-helper-single-runner` = `2449bca04f95fa7edb65c8144cbcb2e3bf3017f8` (4.3.0-c.6.6.316), main vor Beginn `2a1e5b04`. `test:quick` am Ausgangsstand: 233/233 in 22 Dateien, 8,0 s.

## Restmatrix (geprüft am Code `2449bca0`)

Legende: **B** = am .316-Code bestätigt · **T** = teilweise durch U37/.316 gelöst, Restfall offen · **U** = bereits umgesetzt · **A** = außerhalb dieses Auftrags. Paket = Teilpaket des Auftrags (1 Reise/Welt, 2 Kampf, 3 Charakter, 4 Aufträge/Handel/Bedienung). Doppelte Befunde stehen einmal; der Partner steht in Klammern.

| ID | Kurzbefund | .316 | Paket | Geplanter Anschluss |
|---|---|---|---|---|
| MV-01 | Unterorte ohne Atlasadresse kosten pauschal 60 min | B (Probe: Unterort → fernes Gebiet 60 statt 585 min, beide Richtungen) | 1 | `routes.js end()`: nächster kartierter Vorfahre als Anker plus ein lokaler Abschnitt; gleiche Zahl für Atlas, Composer, Buchung, PULSE |
| MV-05 | Atlas zeigt laufende Passage nur über `continue` und Dungeonziel | B | 1 | `atlas-model`: Gruppe `underway` in `ongoing`, Ziel auch aus `scene.passage` |
| MV-04 | Ziel (Intent) in der UI nicht aufgebbar | B | 1 | Systembefehl `#goal drop` über dieselben Intent-Events, Knopf an der Zielzeile; Passage/Weg bleibt unverändert |
| MV-17 (+GV-12) | keine Ankunfts-/Rastvorschau; Kurzrast meldet „voll“ | B | 1 | Ankunftszeit und Tagesabschnitt an Reisekarten; Erholungsvorschau aus `recoveryEvents`; „zu kurz für einen ganzen Punkt“ getrennt von „voll“ |
| MV-12 | HUD-Schritt in der Szene nie leise | B | 1 | Stealth-Schalter auch für den Szenenschritt außerhalb des Kampfes; vorhandener `manner`-Pfad in `moveStep` |
| MV-13 | gefährlicher Dungeon-Rückweg gesperrt, Grundtext teils deutsch | B | 1 | Weg bis zum ersten Gefahrenraum, dort Halt (E4); englischer Grund mit Handles |
| MV-15 (+GV-11) | Regionalpopulationen und lebend gesehene Gruppen fehlen in HUD/Atlas | T (C1: Berichte und Tote) | 1 | Feldnotiz aus tatsächlich gesehenen Gegnern mit Gruppengröße, Ort, Tag; keine unbekannten Werte, kein Spawnversprechen |
| GV-04 | Lernanteil macht eine gemischte Reise PULSE-frei | B (`pulse.js:203`) | 1 | `learning` nur, wenn alle Schritte reine Lern-/Verwaltungsschritte sind |
| GV-05 | freies Sammeln erntet fremde Dungeon-Ader (`nodes[0]`) | B (`living.js:1189`) | 1 | nur benannte oder einzige sichtbare Ader; sonst keine Aderbuchung |
| MV-08 | zuerst gewählte Nebenaktion geht verloren | T (B4: Schritt/Waffenwechsel + Angriff) | 2 | HUD-01 auf alle Nebenaktionen verallgemeinern; Hinweis bei reiner Nebenaktion |
| MV-09 | Waffen-/Munitionsbindung gelernter Skills nur bei NPC/Tresen | B (`combat.js:733/934`) | 2 | ein gemeinsames Prädikat für PC, NPC, Tresen und Atelier (E1) |
| MV-10 | Verfolgung erscheint als normaler Schritt | B | 2 | Fluchtstatus im HUD und Zeitleiste, Vorschau ohne Wurf |
| MV-11 | kein Loot nach verhandeltem Ende | B (`engine.js:1160`) | 2 | `lootEvents` auch nach Verhandlung; nur getötete, nicht geplünderte Gegner (E2) |
| MV-14 | Beute-Upgrade unbemerkt, Atelier sortiert nur ATK/MATK | T (B3/B5) | 2 | Sortierung nach Schutz, Hinweis auf anlegbares Upgrade; kein Auto-Ausrüsten |
| MV-19 | Sammelposten | T | 2/4 | Kampf: deutsche Reste, wirkungslose Schrittknöpfe, Kapitulierte (E6) · Bedienung: `#help` |
| GV-09 | Szenensprint ohne Rüstungs-STA | B | 2 | gleiche Rüstungskosten wie im Kampfsprint (G5) |
| CP316-01 | Sprint-Verfolgung umgeht Rüstungs-STA | B | 2 | Chase per Sprint bucht dieselbe STA einmal |
| MV-07 | Wachstumsannahme würfelt PULSE, „Later“ kostet einen Zug | B | 3 | reine Wachstumsentscheidung ohne PULSE/Zeit/RNG (E3/G4); `#class` kann wählen |
| GV-01 | Bogenpraxis zählt nicht für Precision | B | 3 | qualifizierte Waffenpraxis als Stilbeleg, ohne Doppelzählung (G1) |
| GV-02 | Mobility = schwächere Defense | B | 3 | budgetneutrale eigene agile Wirkung aus vorhandenen Primitiven (G2) |
| GV-03 | aufgeschobenes E-Angebot friert ein | B | 3 | bewusste Neuauswahl aus substanziell neuen Belegen, kein Reroll (G3) |
| GV-08 | kein Grund für ausbleibende PP | B | 3 | Endhinweis aus den tatsächlichen PP-Gates |
| GV-10 | Lernquellen/Steine ohne Grund | B | 3 | Ablehnungsgrund des Steins im Inventar, Lernquellen sichtbar |
| MV-02 | Feldarbeit nur im Auftragsblatt | B | 4 | `fieldOptions` im Quest-Pin über denselben `field.clear` |
| MV-03 | Teilabrechnung nur per Chat | B | 4 | Feld `partial` am `quest.turn_in`, Knopf mit Vorschau |
| MV-06 | Questziel zweimal hergeleitet | B | 4 | gemeinsame Zielfunktion für Reise-Tag und Pin |
| MV-16 | Proviant/Pfeile nie im Regal | B (`counter.js:20`) | 4 | Regalware mit bestehenden bzw. abgeleiteten Preisen (E5) |
| MV-18 | Rückfrageoptionen nur Text | B (`planner.js:937`) | 4 | strukturierte Optionen der letzten Rückfrage als Eingabehilfe, kein Auto-Senden |
| GV-06 | gesammelte Ressource ohne mechanischen Käufer | B | 4 | Ressourcenknoten mit Materialprofil, passender Ankauf |
| GV-07 | Verkauf einer gebundenen Lernquelle ohne Hinweis | B | 4 | Hinweis „benötigt für …“ und Bestätigung beim letzten Exemplar |
| CP316-02 | Ladenzeiten für ältere Händler ohne `trade` | B | 4 | `shopClosed` über `tradeOf`, private Deals bleiben |

Alle 33 Einträge sind am .316-Code nachvollzogen; keiner ist vollständig erledigt. U37-Schutzfälle (Feldarbeit/Attempt-Parität, Hold, Waffenwechsel-Reihenfolgen, Bounty-Abschnitte, Ladenzeiten typisierter Händler, Gebietsreise) bleiben unverändert und werden je Paket mitgeprüft.
