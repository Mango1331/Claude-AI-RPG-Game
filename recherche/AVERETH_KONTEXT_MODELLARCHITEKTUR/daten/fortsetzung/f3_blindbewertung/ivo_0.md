## Situation ivo:0

### Zustand vor dem Zug (gekürzt)
Ort: public roadside verge outside Alderwatch (loc.alderwatch.verge), Uhr: Tag 1 09:00
Anwesend: Alaric (pc)
Spielfigur: Alaric, Stufe 1 mage, HP 80 MP 72 STA 100, Gold 50
Inventar: small_pouch×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_arcane_staff_r2, armor=starter_light_robes
Offene Aufträge: A river slime in Alder Vale [listed]; The Gallery Warden [listed]; A splitwater pike in Crownmeet [listed]; 2 grain imps in Crownmeet [listed]; A bough spirit in Crownmeet [listed]

### Eingabe des Spielers
I head for Adventurers' Guild hall, Alderwatch.

### Antwort des Erzählers
The verge gave way to packed ruts and then to the west road proper, and Alderwatch grew out of the morning: first the old watchtower lifting above the orchard line, its stone dark with alder-bark dye centuries deep, then the tiled roofs crowded inside the wall. The gate stood open. A cider wagon rolled through ahead of him, barrels breathing their sour-sweetness into the cold air, and the wardens at the lodge barely glanced up from their brazier.

Inside, the morning had its own noise. Hammers from a cooper's yard, the bell of the temple ringing the hour, a woman calling after a boy with a bolt of dark cloth over his shoulder. The streets ran toward the river, and the joiners' shops along them thumped and sawed. A dyer's steam drifted across the lane, smelling of wet wool and bark.

The Guild hall sat where two streets met, a broad timber-framed building with the Guild's mark cut into the lintel and light falling through high windows onto a stone floor swept clean. A clerk worked behind the counter, sorting slips into a ledger. Two other people stood ahead of him at the board — a broad-shouldered man reading with his arms crossed, a younger woman in a leather apron copying something into a notebook — and a board beside them carried five notices pinned in a neat row, their papers crisp and new. The ink of the nearest ones was still just shapes across the room.

The clerk looked up, saw a face she didn't know, and set her pen down.

"Morning. New in town?" She nodded toward the counter. "Registration's twenty gold, if you're after that. Board's free to read either way."

### In allen Varianten gleich gebucht
- scene.moved {"at":"loc.alderwatch.guild_hall","location":"loc.alderwatch","place":"Adventurers' Guild hall, Alderwatch","reset_present":true,"track_history":true}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}
- board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.a_river_slime_in_alder_vale","quest.the_gallery_warden","quest.a_splitwater_pike_in_crownmeet","quest.2_grain_imps_in_crownmeet","quest.a_bough_spirit_in_crownmeet"]}
- place.updated {"id":"loc.alderwatch.umland.bell_vale","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A river slime in Alder Vale"}}
- place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: The Gallery Warden"}}
- place.updated {"id":"loc.crownmeet.petitioners_bank","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A splitwater pike in Crownmeet"}}
- place.updated {"id":"loc.crownmeet.three_banners","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 2 grain imps in Crownmeet"}}
- place.updated {"id":"loc.crownmeet.wax_shade","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A bough spirit in Crownmeet"}}

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 3
- entity.created {"entity":{"id":"npc.clerkalderwatch","kind":"npc","name":null,"descriptors":["clerk","guild clerk behind the counter, sorting ","clerk.alderwatch"],"traits":"Guild clerk behind the counter, sorting slips into a ledger","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.clerkalderwatch","band":null}
- entity.updated {"id":"npc.clerkalderwatch","set":{"home":"loc.alderwatch.guild_hall"}}
- scene.tactical {"id":"npc.clerkalderwatch","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.clerkalderwatch","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.clerkalderwatch","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":3,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}},{ …(gekürzt)

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 2
- entity.created {"entity":{"id":"npc.clerk","kind":"npc","name":"clerk","descriptors":["clerk","sorting slips into a ledger"],"traits":"sorting slips into a ledger","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.clerk","band":null}
- entity.updated {"id":"npc.clerk","set":{"home":"loc.alderwatch.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.clerk","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.board_watcher","kind":"npc","name":"board_watcher","descriptors":["board watcher","broad-shouldered man reading with his ar","board_watcher"],"traits":"broad-shouldered man reading with his arms crossed","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.board_watcher","band":null}
- fact.asserted {"fact":{"s":"npc.board_watcher","p":"occupation","o":"board watcher","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.board_apprentice","kind":"npc","name":"board_apprentice","descriptors":["board apprentice","younger woman in a leather apron copying","board_apprentice"],"traits":"younger woman in a leather apron copying something into a notebook","status":"alive","location":"loc.alderwatch","created":{"turn":3,"minute":555},"source":{"kind":"narration","msg":6},"card":{},"template":"hedge_ma …(gekürzt)
- scene.entered {"id":"npc.board_apprentice","band":null}
- fact.asserted {"fact":{"s":"npc.board_apprentice","p":"occupation","o":"board apprentice","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.ended {"id":"f.npc_clerk.occupation.f17378ca.t3","until":{},"reason":"superseded by npc.clerk occupation npc.clerk"}
- fact.asserted {"fact":{"s":"npc.clerk","p":"occupation","o":"npc.clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.clerk","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.board_watcher","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.board_apprentice","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.clerk","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":3,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}},{"id":"bolt …(gekürzt)

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 5
- entity.created {"entity":{"id":"npc.clerk","kind":"npc","name":null,"descriptors":["clerk"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.clerk","band":null}
- entity.updated {"id":"npc.clerk","set":{"home":"loc.alderwatch.guild_hall"}}
- scene.tactical {"id":"npc.clerk","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.clerk","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.broad_shouldered_man","kind":"npc","name":null,"descriptors":["broad_shouldered_man"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.broad_shouldered_man","band":null}
- scene.tactical {"id":"npc.broad_shouldered_man","relevant":true,"threat":false}
- entity.created {"entity":{"id":"npc.younger_woman","kind":"npc","name":null,"descriptors":["younger_woman"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.younger_woman","band":null}
- scene.tactical {"id":"npc.younger_woman","relevant":true,"threat":false}
- fact.ended {"id":"f.npc_clerk.occupation.f17378ca.t3","until":{},"reason":"superseded by npc.clerk occupation npc.clerk"}
- fact.asserted {"fact":{"s":"npc.clerk","p":"occupation","o":"npc.clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"alderwatch_guild_hall","p":"board","o":"free to read","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"alderwatch_guild_hall","p":"board","o":"five notices pinned in a neat row, their papers crisp and new","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"alderwatch_guild_hall","p":"board","o":"the ink of the nearest ones was still just shapes across the room","until":null,"visibility":"public","importance":0.5,"hard":false}}
- time.advanced {"minutes":5,"why":"narration"}
- knowledge.gained {"who":"npc.clerk","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.broad_shouldered_man","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.younger_woman","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.clerk","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":3,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}},{"id":"bolt …(gekürzt)

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 2
- entity.created {"entity":{"id":"npc.p1","kind":"npc","name":null,"descriptors":["clerk","p1"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.p1","band":null}
- entity.updated {"id":"npc.p1","set":{"home":"loc.alderwatch.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.p1","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- offer.created {"offer":{"id":"offer.t6.1","seller":"npc.p1","at":"loc.alderwatch.guild_hall","status":"open","canon":false,"turn":3,"lines":[{"id":"l1","what":"registration","kind":"service","service":"other","qty":1,"price_gold":20,"said":"Registration's twenty gold, if you're after that.","terms":"unverified","condition":null,"evidence":{"source_reference":{"message":6,"text_hash":"57271267"},"ranges":[{"star …(gekürzt)
- knowledge.gained {"who":"npc.p1","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.p1","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":3,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}},{"id":"bolt"," …(gekürzt)

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 2
- entity.created {"entity":{"id":"npc.p1","kind":"npc","name":null,"descriptors":["clerk","p1"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.p1","band":null}
- entity.updated {"id":"npc.p1","set":{"home":"loc.alderwatch.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.p1","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.p1","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.p1","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":3,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}},{"id":"bolt"," …(gekürzt)

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 8
- entity.created {"entity":{"id":"npc.clerk","kind":"npc","name":"clerk","descriptors":["clerk"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.clerk","band":null}
- entity.updated {"id":"npc.clerk","set":{"home":"loc.alderwatch.guild_hall"}}
- scene.tactical {"id":"npc.clerk","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.clerk","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.clerk","p":"armed","o":"pen","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.man","kind":"npc","name":null,"descriptors":["broad-shouldered man","man"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.man","band":null}
- scene.tactical {"id":"npc.man","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.man","p":"occupation","o":"broad-shouldered man","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.man","p":"armed","o":"arms crossed","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.woman","kind":"npc","name":null,"descriptors":["younger woman","woman"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.woman","band":null}
- scene.tactical {"id":"npc.woman","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.woman","p":"occupation","o":"younger woman","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.woman","p":"armed","o":"notebook","until":null,"visibility":"public","importance":0.5,"hard":false}}
- feature.set {"feature":{"id":"feat.1","at":"loc.alderwatch.guild_hall","name":"Guild board","kind":"obstacle","hidden":false,"status":"active","trigger":"enter","stat":"PER","difficulty":"easy","harm":null,"on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}
- fact.asserted {"fact":{"s":"npc.clerk","p":"says","o":"Morning. New in town?","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.clerk","p":"says","o":"Board's free to read either way.","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.clerk","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.man","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.woman","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.clerk","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":3,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}},{"id":"bolt …(gekürzt)

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 1
- entity.created {"entity":{"id":"npc.clerk_alderwatch","kind":"npc","name":null,"descriptors":["clerk","guild hall clerk at the counter, sorting","clerk_alderwatch"],"traits":"Guild hall clerk at the counter, sorting slips into a ledger","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.clerk_alderwatch","band":null}
- entity.updated {"id":"npc.clerk_alderwatch","set":{"home":"loc.alderwatch.guild_hall"}}
- scene.tactical {"id":"npc.clerk_alderwatch","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.clerk_alderwatch","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.clerk_alderwatch","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.clerk_alderwatch","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":3,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}}, …(gekürzt)