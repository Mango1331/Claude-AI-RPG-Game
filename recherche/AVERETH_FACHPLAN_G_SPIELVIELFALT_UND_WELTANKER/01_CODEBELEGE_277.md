# Fachplan G · Beleg 01 – Codebelege am Produkt .277 (`cd5a9536`)

[Fachplan G](../AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md) · [Belegordner](README.md)

Gelesen am technisch abgenommenen .277-Produkt `cd5a9536642524b8cb8e47140aae1e6258445928` (Pfade relativ zu `avereth-engine/`). Nur lesend; keine Änderung am Produkt. Zeilennummern zum Zeitpunkt des Lesens.

## Orte, Weltbestand, Wissen

| Fundstelle | Befund | Bedeutung für G |
|---|---|---|
| `src/v4/domain.js:649` `seedPlaces` | Startbaum aus Reichen, Inhaltssiedlungen, Gildenhallen und Inhalts-Dungeons (mit `near`, `where`, Klassifikation); .277 setzt alle unbekannten Orte auf `known: 'unknown'` | Ankerorte gehören hierher (Weltbestand von Beginn an, organisch unbekannt) |
| `src/v4/domain.js:129` Fold `place.created` | wirft bei vorhandener ID | Ankerorte nie doppelt; stabile IDs |
| `src/v4/known.js:29` `reportPlace`, `:68` `boardPlaceEvents` | Bericht: `unknown → reported`; Board meldet Vertragsorte | Entdeckung durch Bericht, Karte, Board ohne neuen Mechanismus |
| `src/v4/guild.js:1252` `bookBoard`, `:1272` | legt Habitate als neue Orte `realm.<slug>` mit `population` an oder ergänzt `population` | Grund, warum Wert nicht an Board-/Erzählorte gebunden werden darf (FG01); Zuordnungspunkt des Reichsvorrats |
| `src/v4/domain.js:391` `populationAt`, `src/v4/population.js:23` `creatureContract` | Population ist Ortsattribut; Mitgliedschaft explizit | Populationsbesonderheit als gebundene Einzelkreatur in einer Population |

## Funde, Suche, Lager

| Fundstelle | Befund | Bedeutung für G |
|---|---|---|
| `src/v4/commands.js:1093` Suche | PER gegen `moderate`; Erfolg findet verborgene Merkmale/Wege, sonst erzählte „concrete discovery“; gleiche Suche ohne Änderung würfelt nicht neu | Umlandsuche und verborgene Ankerinhalte über dieselbe Probe |
| `src/v4/features.js:254` `searchFinds`, `:35` `featuresAt` | findet nur verborgene Features eines Ortes | Erweiterung um Anker im Umfang (auch Fachplan D §6.3) |
| `src/v4/features.js:262` `groundAccess` | Bodenzugriff, verschlossene Behälter | offene Inhalte über vorhandenes TAKE |
| `src/v4/camp.js:23` `campInspection`, `:54` `campLine`, `:108` `visibleSupply` | erzählte Lagerinhalte über Wortlisten geprüft, Wertvolles (Münzen, verzaubert, selten …) ausgeschlossen | Ankerlager mit Engine-Bestand; erzählte Lager unverändert |
| `src/v4/world.js:3459` `objectNew`, `:3501` `itemTraits` | erzählte Objekte erhalten ein Profil aus Namenswörtern (Qualität „enchanted/legendary“ = exceptional) | Schutzfall §3.6 / Paket G-K3 |

## Ausrüstung, Effekte, Kampf

| Fundstelle | Befund | Bedeutung für G |
|---|---|---|
| `src/passives.js:161` `effectSources` | Passive + Klassenmerkmal | einzige Erweiterungsstelle für Unikatmerkmale |
| `src/passives.js:170` `passiveTotals`, `:282` `combatPassive`, `:257` `passiveSnapshot`, `:81` `effectErrors` | Gesamtgrenzen, Kampfschnappschuss, geschlossenes Vokabular | Grenzen gelten automatisch für jede Quelle |
| `src/derived.js:90` `deriveCharacter` | Ausrüstungswerte + `passiveTotals` | Merkmal wirkt über denselben Pfad |
| `src/combat.js:31` `characterCombatant` | Schnappschuss aus `deriveCharacter` + `passiveSnapshot` | Kampf liest Merkmal ohne weitere Änderung |
| `src/engine.js:748` `refreshCombatGear` | Ausrüstungswechsel im Kampf baut Schnappschuss neu | Merkmalswechsel mitten im Kampf ohne Zusatzlogik |
| `src/v4/commands.js:1828` PC-Ausrüsten | Item aus Einzelfeldern (`atk/matk/def/mdef/requires_rank`) gebaut | **verliert `trait`** (FG03 rot) |
| `src/party.js:217` `bindPartyEquipment`, Party-Ausrüsten (`{...p}`) | Profil wird kopiert | Merkmal bleibt erhalten (zu testen) |
| `src/v4/loot.js` NPC-Ausrüstung (`items.push`), `gearTraits` | Profil aus Werten neu gebaut | **verliert `trait`/`provenance`** bei Beute getragener Stücke |
| `src/v4/items.js:241` `itemProfile`, `:397` `itemTraits` | Profil aus Basis × Qualität × Rang | Unikat = normales Profil + `trait` |
| `src/v4/trade.js:442` `bookPurchase`, `:570` `bookSale` | Profil der Angebotszeile bzw. des Objekts | Merkmal bleibt am Objekt |

## Angebote, Lernen, Belohnung, Dungeons

| Fundstelle | Befund | Bedeutung für G |
|---|---|---|
| `src/v4/items.js:417` `openEquipmentStock` | Engine-Angebote eines anwesenden Schmieds je Tag (fine/superior/exceptional), deterministisch, verbrauchte Ware bleibt weg | Muster für Spezialisten und Anfertigungsangebote |
| `src/v4/growth.js:167` `teachingCommitment`, `:180` `teacherNow`, `:135` `trainingOfferWhy` | Lehrzusage aus gekaufter Ausbildung oder Fakt `teaches`; Disziplin und E-Technik geprüft | Meisterbedingung als zusätzliche Prüfung an genau dieser Stelle |
| `src/v4/loot.js:50` `lootEvents`, `src/v4/special_rewards.js:42` `specialReward` | Bossloot, Erstsieg-Trophäe | bleibt; Trophäe = Eingabe der Anfertigung; Gründungsmerkmal „feste Erstbelohnung“ |
| `src/v4/living.js:167` `establishEvents`, `:137` `floorRun`, `:661` `cycleEvents` | Dungeon bei erstem Kontakt etabliert; Zyklus-Ziehungen im `dungeon.reset` gebucht | Muster für `anchor.established`; Ort späterer Zyklusmerkmale |
| `src/v4/feats.js:27` `fightFeats`, `:99` `classQuality` | Feats getrennt von Klassenqualität | Taten in `career.deeds` (D/E) ohne Klassenwirkung |
| `src/v4/ownership.js:13` `STATE_KINDS` | Zustandsarten mit Eigentümer | neue Art `anchors` (Engine) |
| `src/context.js:770` `buildContext` | Engine-Block | Anlasszeilen §9.2 |
| `src/v4/settlement.js:17` `settlementSize` | Größe aus `sub`, Gewerbe nach Größe | Siedlungseigenart ergänzt, ersetzt nicht |
| `src/v4/pulse.js:68` `draw`, `src/util.js:59` `hash32` | Würfe per Modulo | neue Ziehungen gleiche Lesart (TECH-18) |
