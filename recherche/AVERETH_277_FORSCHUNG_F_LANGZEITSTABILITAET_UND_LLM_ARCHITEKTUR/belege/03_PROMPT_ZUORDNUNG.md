# Beleg 03 – Zuordnung der dynamischen Promptabschnitte zu Bausteinen (User22, .277)

Gemessen an den 56 physischen Requests von Planner, Narrator und Extractor im [User22-ST-Log](../../../testrun_10b/user-20261130-195255-277/originals/st_log_01.txt), geparst mit [`st_log_parse.py`](../werkzeuge/st_log_parse.py). „Zeichen“ ist das Mittel je Aufruf, in dem der Abschnitt vorkommt; „Anteil“ ist der Anteil der Aufrufe der Rolle mit diesem Abschnitt. Die Quellstellen sind die ersten Fundstellen des Abschnittskopfes im Produktcode .277 (`grep -F`); bei mehrdeutigen Köpfen (z. B. `HERE`) sind mehrere Stellen genannt, die erste ist nicht zwingend der Erzeuger. Narrator: nur der Engineblock (vorletzte Systemnachricht); Verlauf und Vertrag stehen in §3.1 des Berichts.

| Rolle | Abschnitt | Zeichen | Anteil | Fundstellen im Code |
|---|---|---:|---:|---|
| Narrator | `TRAVEL THIS TURN` | 568 | 100 % | src/context.js:1189 · src/context.js:1231 |
| Narrator | `(start)` | 437 | 100 % | src/ui/projection.js:54 · src/v4/commands.js:2310 |
| Narrator | `OFFICIAL GUILD OFFERS` | 903 | 48 % | src/context.js:861 |
| Narrator | `ACTIVE QUEST MEMORY` | 1170 | 36 % | src/context.js:938 |
| Narrator | `CURRENT INTERLOCUTORS` | 647 | 56 % | src/context.js:828 |
| Narrator | `RESOLVED THIS TURN` | 1272 | 28 % | src/context.js:1037 · src/context.js:1040 |
| Narrator | `LEVEL 1` | 664 | 52 % | – (Lore-/Inhaltstext) |
| Narrator | `FREE HELP` | 455 | 72 % | src/v4/catalog.js:439 · src/v4/extract.js:28 · src/v4/planner.js:273 |
| Narrator | `OUTPUT` | 318 | 100 % | src/context.js:1038 · src/context.js:360 |
| Narrator | `QUEST PLAY` | 821 | 36 % | src/context.js:754 · src/context.js:946 |
| Narrator | `PLAYER ACTIONS` | 397 | 72 % | src/v4/world.js:2767 · src/v4/world.js:2855 · src/v4/world.js:4103 |
| Narrator | `CORRECTIONS` | 343 | 68 % | src/context.js:1031 |
| Narrator | `DUNGEON` | 445 | 52 % | src/v4/pulse.js:21 · src/v4/world.js:491 · src/v4/world.js:853 |
| Narrator | `ROOMS` | 352 | 52 % | src/context.js:975 |
| Narrator | `KNOWN DUNGEONS NEAR ASHBRIDGE` | 550 | 32 % | – (Lore-/Inhaltstext) |
| Narrator | `ACTIVE SCENE` | 585 | 28 % | src/context.js:811 · src/display.js:275 · src/display.js:96 |
| Narrator | `ORDINARY WORLD FICTION` | 209 | 72 % | src/context.js:376 |
| Narrator | `WORLD ENVELOPE` | 265 | 52 % | src/v4/envelope.js:123 · src/v4/envelope.js:183 · src/v4/envelope.js:4 |
| Narrator | `REFERENCE ONLY` | 1661 | 8 % | src/v4/commands.js:1799 |
| Narrator | `CURRENT DUNGEON ACTORS` | 230 | 52 % | src/context.js:973 |
| Narrator | `COMBAT ACTIVE` | 683 | 16 % | src/context.js:281 |
| Narrator | `HERE NOW` | 131 | 68 % | src/context.js:836 |
| Narrator | `STATE NOW` | 306 | 28 % | src/context.js:381 · src/context.js:399 |
| Narrator | `COMBAT CHRONICLE` | 295 | 28 % | src/v4/combat_truth.js:204 · src/v4/combat_truth.js:85 · src/v4/combat_truth.js:98 |
| Narrator | `ESTABLISHED FACTS` | 193 | 36 % | src/context.js:926 |
| Narrator | `DUSKREACH` | 808 | 8 % | – (Lore-/Inhaltstext) |
| Narrator | `SNEAKING TRAVEL` | 515 | 12 % | src/v4/commands.js:597 |
| Narrator | `PARTY AGREEMENTS` | 186 | 32 % | src/context.js:852 |
| Narrator | `SETTLEMENT LIFE` | 141 | 40 % | src/v4/settlement.js:149 |
| Narrator | `PUBLIC POWER KNOWLEDGE` | 638 | 8 % | – (Lore-/Inhaltstext) |
| Narrator | `WHERE` | 47 | 100 % | src/v4/commands.js:1976 · src/v4/commands.js:73 · src/v4/turn.js:107 |
| Narrator | `KNOWN PEOPLE` | 551 | 8 % | src/context.js:848 |
| Narrator | `DUNGEON AHEAD` | 270 | 16 % | src/v4/pulse.js:122 · src/v4/pulse.js:21 · src/v4/world.js:491 |
| Narrator | `NOTHING TO BOOK` | 222 | 16 % | src/v4/runtime.js:1142 · src/v4/turn.js:106 · src/v4/turn.js:107 |
| Narrator | `THE ROAD` | 434 | 8 % | src/v4/pulse.js:395 · src/v4/pulse.js:396 · src/v4/pulse.js:397 |
| Narrator | `ADVENTURERS' GUILD` | 428 | 8 % | – (Lore-/Inhaltstext) |
| Narrator | `JURISDICTION BOUNDARY` | 427 | 8 % | – (Lore-/Inhaltstext) |
| Narrator | `CURRENCY / EVERYDAY ECONOMY` | 368 | 8 % | – (Lore-/Inhaltstext) |
| Narrator | `NOT HERE` | 603 | 4 % | src/context.js:1190 · src/context.js:1233 |
| Narrator | `THE WAY` | 462 | 4 % | src/v4/commands.js:915 · src/v4/commands.js:916 · src/v4/pulse.js:391 |
| Narrator | `PULSE` | 396 | 4 % | src/ui/model/background.js:3 · src/ui/model/rest.js:3 · src/v4/world.js:492 |
| Narrator | `RECENT GUILD SETTLEMENT` | 127 | 8 % | src/context.js:878 |
| Narrator | `GATE` | 181 | 4 % | src/v4/place_book.js:81 · src/v4/place_book.js:86 · src/v4/world.js:3047 |
| Narrator | `GO 1` | 162 | 4 % | – (Lore-/Inhaltstext) |
| Narrator | `LEVEL 1 CLEARED NOW` | 159 | 4 % | – (Lore-/Inhaltstext) |
| Planner | `GEAR MARKET` | 1818 | 100 % | src/v4/extract.js:171 · src/v4/items.js:180 · src/v4/items.js:189 |
| Planner | `BOARD` | 2580 | 43 % | src/v4/commands.js:1759 · src/v4/commands.js:587 · src/v4/firewall.js:356 |
| Planner | `RECENT` | 705 | 100 % | src/v4/extract.js:29 · src/v4/planner.js:63 · src/v4/runtime.js:346 |
| Planner | `KNOWN SKILLS` | 501 | 100 % | src/v4/planner.js:61 · src/v4/planner.js:82 · src/v4/planner.js:94 |
| Planner | `PLACES` | 494 | 100 % | src/v4/planner.js:121 · src/v4/planner.js:67 · src/v4/planner.js:94 |
| Planner | `OBJECTS` | 485 | 100 % | src/v4/extract.js:174 · src/v4/planner.js:61 · src/v4/planner.js:64 |
| Planner | `OFFERS` | 342 | 57 % | src/v4/interpret.js:130 · src/v4/interpret.js:24 · src/v4/planner.js:167 |
| Planner | `RECENT ROUTE` | 161 | 100 % | src/v4/planner.js:373 · src/v4/planner.js:67 · src/v4/planner.js:71 |
| Planner | `COMPLETED TODAY` | 446 | 29 % | src/v4/interpret.js:125 |
| Planner | `FREE HELP` | 125 | 100 % | src/v4/catalog.js:439 · src/v4/extract.js:28 · src/v4/planner.js:273 |
| Planner | `HERE` | 96 | 100 % | src/v4/domain.js:229 · src/v4/pulse.js:399 · src/v4/turn.js:107 |
| Planner | `PLAYER MESSAGE` | 90 | 100 % | src/v4/extract.js:221 · src/v4/runtime.js:223 · src/v4/runtime.js:307 |
| Planner | `QUESTS` | 543 | 14 % | src/v4/commands.js:1181 · src/v4/planner.js:116 · src/v4/planner.js:121 |
| Planner | `PRESENT` | 76 | 100 % | src/v4/extract.js:166 · src/v4/planner.js:82 · src/v4/world.js:2862 |
| Planner | `ALARIC` | 40 | 100 % | src/v4/combat_truth.js:37 · src/v4/trade.js:248 · src/v4/trade.js:256 |
| Planner | `OPEN DECISIONS` | 101 | 14 % | src/v4/interpret.js:140 |
| Planner | `CATALOG` | 8 | 100 % | src/v4/extract.js:159 · src/v4/extract.js:162 · src/v4/extract.js:163 |
| Extractor | `GEAR MARKET` | 1818 | 100 % | src/v4/extract.js:171 · src/v4/items.js:180 · src/v4/items.js:189 |
| Extractor | `REPLY` | 1512 | 100 % | src/v4/extract.js:226 · src/v4/runtime.js:89 · src/v4/world.js:3896 |
| Extractor | `PLACES` | 990 | 100 % | src/v4/planner.js:121 · src/v4/planner.js:67 · src/v4/planner.js:94 |
| Extractor | `PLACE ANCESTRY` | 904 | 100 % | src/v4/catalog.js:439 |
| Extractor | `BOARD` | 2683 | 29 % | src/v4/commands.js:1759 · src/v4/commands.js:587 · src/v4/firewall.js:356 |
| Extractor | `OBJECTS` | 757 | 100 % | src/v4/extract.js:174 · src/v4/planner.js:61 · src/v4/planner.js:64 |
| Extractor | `QUESTS` | 527 | 67 % | src/v4/commands.js:1181 · src/v4/planner.js:116 · src/v4/planner.js:121 |
| Extractor | `PLAYER ACTIONS` | 344 | 100 % | src/v4/world.js:2767 · src/v4/world.js:2855 · src/v4/world.js:4103 |
| Extractor | `KNOWN CONTRACTS` | 591 | 54 % | src/v4/interpret.js:127 · src/v4/planner.js:165 |
| Extractor | `QUEST OUTCOME CHECK` | 319 | 100 % | src/v4/extract.js:228 |
| Extractor | `FREE HELP` | 241 | 100 % | src/v4/catalog.js:439 · src/v4/extract.js:28 · src/v4/planner.js:273 |
| Extractor | `DUNGEON` | 389 | 54 % | src/v4/pulse.js:21 · src/v4/world.js:491 · src/v4/world.js:853 |
| Extractor | `LATER ENCOUNTER` | 306 | 67 % | src/v4/catalog.js:436 |
| Extractor | `KNOWN PERSON CONTINUITY` | 146 | 100 % | src/v4/catalog.js:439 |
| Extractor | `PARTY` | 219 | 62 % | src/v4/commands.js:2053 · src/v4/commands.js:616 · src/v4/party_actions.js:77 |
| Extractor | `OFFERS` | 384 | 33 % | src/v4/interpret.js:130 · src/v4/interpret.js:24 · src/v4/planner.js:167 |
| Extractor | `SNEAKING TRAVEL` | 1022 | 12 % | src/v4/commands.js:597 |
| Extractor | `PLAYER MESSAGE` | 116 | 100 % | src/v4/extract.js:221 · src/v4/runtime.js:223 · src/v4/runtime.js:307 |
| Extractor | `RECENT DEAD` | 328 | 33 % | src/v4/catalog.js:437 |
| Extractor | `RECENT COIN HANDOVERS` | 104 | 100 % | src/v4/catalog.js:439 |
| Extractor | `PRESENT` | 101 | 100 % | src/v4/extract.js:166 · src/v4/planner.js:82 · src/v4/world.js:2862 |
| Extractor | `COMBAT CHRONICLE` | 339 | 29 % | src/v4/combat_truth.js:204 · src/v4/combat_truth.js:85 · src/v4/combat_truth.js:98 |
| Extractor | `HERE` | 97 | 100 % | src/v4/domain.js:229 · src/v4/pulse.js:399 · src/v4/turn.js:107 |
| Extractor | `EXITS` | 192 | 50 % | src/v4/interpret.js:137 · src/v4/planner.js:71 · src/v4/sections.js:130 |
| Extractor | `REFERENCE ONLY` | 1706 | 4 % | src/v4/commands.js:1799 |
| Extractor | `DUNGEON AHEAD` | 396 | 17 % | src/v4/pulse.js:122 · src/v4/pulse.js:21 · src/v4/world.js:491 |
| Extractor | `GO 1` | 468 | 12 % | – (Lore-/Inhaltstext) |
| Extractor | `COMPLETED TODAY` | 446 | 12 % | src/v4/interpret.js:125 |
| Extractor | `NOTHING TO BOOK` | 267 | 17 % | src/v4/runtime.js:1142 · src/v4/turn.js:106 · src/v4/turn.js:107 |
| Extractor | `ALARIC` | 44 | 100 % | src/v4/combat_truth.js:37 · src/v4/trade.js:248 · src/v4/trade.js:256 |
| Extractor | `COMBAT` | 114 | 29 % | src/v4/combat_truth.js:85 · src/v4/runtime.js:1140 · src/v4/runtime.js:1310 |
| Extractor | `THE ROAD` | 297 | 8 % | src/v4/pulse.js:395 · src/v4/pulse.js:396 · src/v4/pulse.js:397 |
| Extractor | `PULSE` | 567 | 4 % | src/ui/model/background.js:3 · src/ui/model/rest.js:3 · src/v4/world.js:492 |
| Extractor | `THE WAY` | 506 | 4 % | src/v4/commands.js:915 · src/v4/commands.js:916 · src/v4/pulse.js:391 |
| Extractor | `THREADS` | 146 | 12 % | src/commands.js:427 · src/v4/catalog.js:426 · src/v4/world.js:1812 |
| Extractor | `GOALS` | 166 | 8 % | src/commands.js:415 · src/context.js:950 · src/v4/interpret.js:123 |
| Extractor | `JOURNEY READY` | 144 | 8 % | src/v4/catalog.js:254 · src/v4/interpret.js:124 · src/v4/interpret.js:52 |
| Extractor | `CATALOG` | 8 | 100 % | src/v4/extract.js:159 · src/v4/extract.js:162 · src/v4/extract.js:163 |
| Extractor | `OPEN DECISIONS` | 101 | 4 % | src/v4/interpret.js:140 |

Statische Teile siehe [`prompt_anatomie_user22_277.json`](../rohdaten/prompt_anatomie_user22_277.json) und [`spezifikationsgroessen_planner_extractor.json`](../rohdaten/spezifikationsgroessen_planner_extractor.json) (Zeichen je Befehls- bzw. Deltaspezifikation).
