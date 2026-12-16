## Situation mara:0

### Zustand vor dem Zug (gekürzt)
Ort: public roadside verge outside Ashbridge (loc.ashbridge.verge), Uhr: Tag 1 09:00
Anwesend: Alaric (pc)
Spielfigur: Alaric, Stufe 1 warrior, HP 85 MP 60 STA 100, Gold 50
Inventar: small_pouch×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_longsword_r2, armor=starter_heavy_armor
Offene Aufträge: A river slime in Ashbridge March [listed]; Clear Mossback Warrens, level 1 [listed]; 2 thorn runners in Copper Sedge [listed]; 2 grain imps in Gate Vale [listed]; An iron adder in Copper Sedge [listed]

### Eingabe des Spielers
I head for Adventurers' Guild hall, Ashbridge.

### Antwort des Erzählers
The verge gave way to packed clay, then to cobblestone where the toll road reached the first houses. Ashbridge announced itself by smell before sight — tallow and wet hides from the tanneries below the slope, sharp vinegar of the bone-glue boilers drifting off the riverside yards. Carters nodded past with racks of scraped skins; a dog trotted behind one, checking the wheels.

The river came into view through the lane's end, brown and quick, and the bridge spanned it in one grey shoulder of stone. Somewhere along its parapet, among the crush of morning foot traffic, stood the blackened old beam — every returning hunter who crossed touched it, and Alaric saw the habit more than once: a callused hand flicking out to the scorched wood without the owner ever breaking stride. The toll man at the bridge's mouth took his coin from the carters, not from every walker.

Across the river the streets widened. The Guild hall stood two blocks up from the far landing, a long low building of dark timber with a stone base, its doors thrown open against the morning warmth. A painted board hung above the lintel: sword, bow and staff crossed over an open scroll, fresh enough that the scroll's white still caught the light.

Inside, the smell of beeswax and old paper replaced the tanneries. Morning light fell through high windows onto a wide floor — a hearth burning low at one end, a few tables where two hunters in scarred leather were breaking fast on bread and onions, and, along the far wall, the notice board: five papers pinned in a neat row, none of them creased or weathered. A clerk looked up from the front desk, a young woman with ink-stained fingers and a guild ledger open before her.

"Morning," she said. "New in town, or here for the board?"

### In allen Varianten gleich gebucht
- scene.moved {"at":"loc.ashbridge.guild_hall","location":"loc.ashbridge","place":"Adventurers' Guild hall, Ashbridge","reset_present":true,"track_history":true}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}
- board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.a_river_slime_in_ashbridge_march","quest.clear_mossback_warrens_level_1","quest.2_thorn_runners_in_copper_sedge","quest.2_grain_imps_in_gate_vale","quest.an_iron_adder_in_copper_sedge"]}
- place.updated {"id":"loc.ashbridge.umland.millers_run","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A river slime in Ashbridge March"}}
- place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: Clear Mossback Warrens, level 1"}}
- place.updated {"id":"loc.copper_sedge.red_hurdles","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 2 thorn runners in Copper Sedge"}}
- place.updated {"id":"loc.gate_vale.the_long_musters","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 2 grain imps in Gate Vale"}}
- place.updated {"id":"loc.copper_sedge.rust_reeds","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: An iron adder in Copper Sedge"}}

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 7
- fact.asserted {"fact":{"s":"clerk","p":"says","o":"Morning. New in town, or here for the board?","until":null,"visibility":"public","importance":0.5,"hard":false}}
- feature.set {"feature":{"id":"feat.1","at":"loc.ashbridge.guild_hall","name":"notice board","kind":"obstacle","hidden":false,"status":"active","trigger":"enter","stat":"PER","difficulty":"easy","harm":null,"on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"npc.clerkashbridgeguild","kind":"npc","name":null,"descriptors":["clerk","young woman, ink-stained fingers, guild ","clerk.ashbridge.guild"],"traits":"young woman, ink-stained fingers, guild ledger at the front desk","status":"alive","location":"loc.ashbridge","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.clerkashbridgeguild","band":null}
- entity.updated {"id":"npc.clerkashbridgeguild","set":{"home":"loc.ashbridge.guild_hall"}}
- scene.tactical {"id":"npc.clerkashbridgeguild","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.clerkashbridgeguild","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.clerkashbridgeguild","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.clerkashbridgeguild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":3,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}} …(gekürzt)

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"npc.guild_clerk_ashbridge","kind":"npc","name":null,"source_ref":"npc.guild_clerk_ashbridge","descriptors":["clerk","young woman with ink-stained fingers at "],"traits":"young woman with ink-stained fingers at the front desk, guild ledger open","status":"alive","location":"loc.ashbridge","created":{"turn":3,"minute":555},"source":{"kind":"narration","msg":6},"card":{},"template":" …(gekürzt)
- scene.entered {"id":"npc.guild_clerk_ashbridge","band":null}
- entity.updated {"id":"npc.guild_clerk_ashbridge","set":{"home":"loc.ashbridge.guild_hall"}}
- scene.tactical {"id":"npc.guild_clerk_ashbridge","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.guild_clerk_ashbridge","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.guild_clerk_ashbridge","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.guild_clerk_ashbridge","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":3,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120 …(gekürzt)

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 184
- entity.created {"entity":{"id":"npc.clerk","kind":"npc","name":null,"descriptors":["clerk","young woman with ink-stained fingers"],"traits":"young woman with ink-stained fingers","status":"alive","location":"loc.ashbridge","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.clerk","band":null}
- entity.updated {"id":"npc.clerk","set":{"home":"loc.ashbridge.guild_hall"}}
- scene.tactical {"id":"npc.clerk","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.clerk","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.hunter1","kind":"npc","name":null,"descriptors":["hunter","in scarred leather","hunter1"],"traits":"in scarred leather","status":"alive","location":"loc.ashbridge","card":{},"template":"hunter"}}
- scene.entered {"id":"npc.hunter1","band":null}
- fact.asserted {"fact":{"s":"npc.hunter1","p":"occupation","o":"hunter","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.hunter2","kind":"npc","name":null,"descriptors":["hunter","in scarred leather","hunter2"],"traits":"in scarred leather","status":"alive","location":"loc.ashbridge","card":{},"template":"hunter"}}
- scene.entered {"id":"npc.hunter2","band":null}
- fact.asserted {"fact":{"s":"npc.hunter2","p":"occupation","o":"hunter","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.ended {"id":"f.npc_clerk.occupation.f17378ca.t3","until":{},"reason":"superseded by npc.clerk occupation npc.clerk"}
- fact.asserted {"fact":{"s":"npc.clerk","p":"occupation","o":"npc.clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.hunter1","p":"eating","o":"bread and onions","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.hunter2","p":"eating","o":"bread and onions","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.clerk","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.hunter1","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.hunter2","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.clerk","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":3,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}},{"id":"bolt", …(gekürzt)

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 2
- entity.created {"entity":{"id":"npc.clerk","kind":"npc","name":"clerk","descriptors":["clerk","young woman with ink-stained fingers","guild ledger open before her"],"traits":"young woman with ink-stained fingers, guild ledger open before her","status":"alive","location":"loc.ashbridge","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.clerk","band":null}
- entity.updated {"id":"npc.clerk","set":{"home":"loc.ashbridge.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.clerk","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.clerk","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.clerk","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":3,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}},{"id":"bolt", …(gekürzt)

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 2
- entity.created {"entity":{"id":"npc.p_clerk","kind":"npc","name":null,"descriptors":["clerk","young woman with ink-stained fingers","p_clerk"],"traits":"young woman with ink-stained fingers","status":"alive","location":"loc.ashbridge","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.p_clerk","band":null}
- entity.updated {"id":"npc.p_clerk","set":{"home":"loc.ashbridge.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.p_clerk","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.p_clerk","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.p_clerk","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":3,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}},{"id":"bolt …(gekürzt)