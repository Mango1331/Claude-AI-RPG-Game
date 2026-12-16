## Situation pilot:4

### Zustand vor dem Zug (gekürzt)
Ort: Bell Vale (loc.alderwatch.umland.bell_vale), Uhr: Tag 1 10:15
Anwesend: Alaric (pc); pale grey-white foam lumps the size of a man's head, rolling along the gravel shallows against the current (mon.creriverslimebellvale_1); pale grey-white foam lumps the size of a man's head, rolling along the gravel shallows against the current (mon.creriverslimebellvale_2)
Spielfigur: Alaric, Stufe 3 mage, HP 80 MP 44 STA 100, Gold 30
Inventar: small_pouch×1, obj.guild_plate×1, obj.slip.a_river_slime_in_alder_vale×1, obj.loot.river_slime.gel.f×3
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_arcane_staff_r2, armor=starter_light_robes
Offene Aufträge: A river slime in Alder Vale [active]; The Gallery Warden [listed]; A splitwater pike in Crownmeet [listed]; 2 grain imps in Crownmeet [listed]; A bough spirit in Crownmeet [listed]

### Eingabe des Spielers
I head for Adventurers' Guild hall, Alderwatch.

### Antwort des Erzählers
The road back ran easier with the sun high. Carts came the other way now, orchard men hauling early picking crates down to the presses, and the ford at Bell Vale was behind him before the sweat on his neck had dried. The walk took an hour of hedgerows and apple windfalls and the river flashing through the willows, and the walls of Alderwatch rose up out of the vale with the old west watchtower standing grey and squat against the sky where the road met them.

The gate let him through with a nod from a bored sentry. Inside, the morning markets had filled the air with the smell of wet timber and crushed fruit, barrels on every corner, and the Guild hall doors stood open at the end of the street where the traffic thinned.

The hall smelled of beeswax and old paper. Two other adventurers — a woman in oiled leather, a greybeard with a crossbow slung backwards over his shoulder — stood at the far end of the counter, talking low with someone out of sight past the partition. The board on the near wall held its slips, some edges curling with the damp. The same clerk from the morning sat behind the counter, a thick ledger open before her; she looked up as the door's hinge creaked, and there was nothing in her face yet but the ordinary waiting of someone at a front desk.

The contract slip in his pouch sat warm against the river slime gel.

### In allen Varianten gleich gebucht
- scene.moved {"at":"loc.alderwatch.guild_hall","location":"loc.alderwatch","place":"Adventurers' Guild hall, Alderwatch","reset_present":true,"track_history":true}
- intent.set {"intent":{"id":"intent.2","goal":"reach Adventurers' Guild hall, Alderwatch","place":"loc.alderwatch.guild_hall","status":"done","updated":{},"quote":"I go to Adventurers' Guild hall, Alderwatch","why":"he arrived at Adventurers' Guild hall, Alderwatch"}}
- scene.entered {"id":"npc.clerkalderwatch","band":null}
- time.advanced {"minutes":60,"why":"travel","travellers":["pc"]}
- resource.changed {"id":"pc","resource":"mp","value":50,"why":"travel","fraction":1200}

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 2
- (keine zusätzliche Buchung)

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 2
- (keine zusätzliche Buchung)

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 5
- entity.updated {"id":"npc.clerkalderwatch","set":{"name":"clerk","known_name":null,"descriptors":["clerk","guild clerk behind the counter, sorting ","clerk.alderwatch"]}}
- fact.ended {"id":"f.npc_clerkalderwatch.occupation.8421255f.t3","until":{},"reason":"superseded by npc.clerkalderwatch occupation Guild clerk"}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"occupation","o":"Guild clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"voice","o":"ordinary waiting of someone at a front desk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"manner","o":"ordinary waiting of someone at a front desk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"interest","o":"ordinary waiting of someone at a front desk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"regard","o":"pc","until":null,"visibility":"public","importance":0.5,"hard":false}}

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.updated {"id":"npc.clerkalderwatch","set":{"name":"clerk","known_name":null,"descriptors":["clerk","guild clerk behind the counter, sorting ","clerk.alderwatch"]}}
- entity.created {"entity":{"id":"npc.adventurer_woman","kind":"npc","name":"adventurer woman","source_ref":"npc.adventurer_woman","descriptors":["adventurer","in oiled leather"],"traits":"in oiled leather","status":"alive","location":"loc.alderwatch","card":{},"template":"adventurer"}}
- scene.entered {"id":"npc.adventurer_woman","band":null}
- fact.asserted {"fact":{"s":"npc.adventurer_woman","p":"occupation","o":"adventurer","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.adventurer_elder","kind":"npc","name":"adventurer elder","source_ref":"npc.adventurer_elder","descriptors":["adventurer","greybeard with a crossbow slung backward"],"traits":"greybeard with a crossbow slung backwards over his shoulder","status":"alive","location":"loc.alderwatch","created":{"turn":9,"minute":675},"source":{"kind":"narration","msg":20},"card":{},"template":"adv …(gekürzt)
- scene.entered {"id":"npc.adventurer_elder","band":null}
- fact.asserted {"fact":{"s":"npc.adventurer_elder","p":"occupation","o":"adventurer","until":null,"visibility":"public","importance":0.5,"hard":false}}
- quest.ready {"id":"quest.a_river_slime_in_alder_vale","note":"The contract slip in his pouch sat warm against the river slime gel."}
- knowledge.gained {"who":"npc.adventurer_woman","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.adventurer_elder","about":"f.pc.appearance","stance":"knows"}

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 2
- entity.updated {"id":"npc.clerkalderwatch","set":{"name":"clerk","known_name":null,"descriptors":["clerk","guild clerk behind the counter, sorting ","clerk.alderwatch"]}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"armed","o":"none","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"knows","o":"pc","until":null,"visibility":"public","importance":0.5,"hard":false}}
- quest.ready {"id":"quest.a_river_slime_in_alder_vale","note":"DEFEAT 1 river slime (seen at Bell Vale): 2/1 defeated ✓ · counts: grown slime kind, level 1+, killed in his fights anywhere in Alderwatch countryside · READY for turn-in"}