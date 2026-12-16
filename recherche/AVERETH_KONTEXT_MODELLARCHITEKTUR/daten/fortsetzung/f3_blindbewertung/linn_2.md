## Situation linn:2

### Zustand vor dem Zug (gekürzt)
Ort: Glassmere (loc.glassmere), Uhr: Tag 1 09:15
Anwesend: Alaric (pc); the old smith (npc.the_old_smith); broad woman, soot up both forearms, works the hearth, the old man's daughter (npc.psmith_woman)
Spielfigur: Alaric, Stufe 1 rogue, HP 80 MP 60 STA 100, Gold 50
Inventar: small_pouch×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_dagger_r2, armor=starter_light_armor
Offene Aufträge: A slate crow in Slatefold [listed]; Clear Glimmerdeep Grotto, level 1 [listed]; 3 hedge kobolds in Seal Heath [listed]; A glass fox in Seal Heath [listed]; 2 ice rams in Last Snows [listed]

### Eingabe des Spielers
I head for Adventurers' Guild hall, Glassmere.

### Antwort des Erzählers
The old smith takes the answer with a shrug, already turning a whetstone in his hands. "Doors open all day. Blades keep."

Out into the market crowd again, and the pull of the forge heat falls away behind. The lane down to the Guild runs along the water side of the hill, narrower than the market street, shaded by slate eaves that nearly touch overhead. A porter backs out of a doorway with a crate of herring, swearing cheerfully at a cart wheel; Alaric edges past the cart and keeps on. At the corner a grindstone turns in an open shopfront, and the apprentice there holds a disc up to the lake light as he passes, one eye shut, checking the angle of the morning against the glass.

The Guild door stands at the end of the lane, oak banded with iron, a board beside it showing the crossed-swords mark that every branch in Avereth carries. It swings open on a long hall that smells of lamp oil, boot leather and old paper. Morning light comes down through high windows onto a counter where a clerk with ink-stained cuffs is sorting slips into a ledger, and along the far wall the notice board hangs, thick with paper — fresh postings over faded ones, some curled at the corners.

Two adventurers occupy a bench near the hearth, a woman in a mail shirt rewrapping a bandage around her forearm and a heavyset man asleep sitting up against the wall, a tankard still in his hand. Neither looks up. Somewhere behind the counter a door opens and closes, and a kettle starts somewhere back of that.

The clerk glances up as Alaric comes in, gives the bow and the starter gear one flat look, and sets down the slip she was holding.

"Morning. Registering, taking work, or turning something in?"

### In allen Varianten gleich gebucht
- entity.updated {"id":"npc.the_old_smith","set":{"at":"loc.glassmere"}}
- entity.updated {"id":"npc.psmith_woman","set":{"at":"loc.glassmere"}}
- scene.moved {"at":"loc.glassmere.guild_hall","location":"loc.glassmere","place":"Adventurers' Guild hall, Glassmere","reset_present":true,"track_history":true}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"npc.clerk","kind":"npc","name":"clerk","source_ref":"npc.glassmere_clerk","descriptors":["clerk","ink-stained cuffs","sorts contract slips at the counter"],"traits":"ink-stained cuffs, sorts contract slips at the counter","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.clerk","band":null}
- entity.updated {"id":"npc.clerk","set":{"home":"loc.glassmere.guild_hall"}}
- scene.tactical {"id":"npc.clerk","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.clerk","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.clerk","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}},{"id":"bolt", …(gekürzt)
- board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.a_slate_crow_in_slatefold","quest.clear_glimmerdeep_grotto_level_1","quest.3_hedge_kobolds_in_seal_heath","quest.a_glass_fox_in_seal_heath","quest.2_ice_rams_in_last_snows"]}
- place.updated {"id":"loc.slatefold.broken_leaves","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A slate crow in Slatefold"}}
- place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto, level 1"}}
- place.updated {"id":"loc.seal_heath.glass_fox_rise","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 3 hedge kobolds in Seal Heath"}}
- place.updated {"id":"loc.seal_heath.message_hill","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A glass fox in Seal Heath"}}
- place.updated {"id":"loc.last_snows.bleak_halo","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 2 ice rams in Last Snows"}}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 0
- board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.a_slate_crow_in_slatefold","quest.clear_glimmerdeep_grotto_level_1","quest.3_hedge_kobolds_in_seal_heath","quest.a_glass_fox_in_seal_heath","quest.2_ice_rams_in_last_snows"]}
- place.updated {"id":"loc.slatefold.broken_leaves","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A slate crow in Slatefold"}}
- place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto, level 1"}}
- place.updated {"id":"loc.seal_heath.glass_fox_rise","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 3 hedge kobolds in Seal Heath"}}
- place.updated {"id":"loc.seal_heath.message_hill","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A glass fox in Seal Heath"}}
- place.updated {"id":"loc.last_snows.bleak_halo","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 2 ice rams in Last Snows"}}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 105
- entity.updated {"id":"npc.the_old_smith","set":{"away":{"where":null}}}
- entity.updated {"id":"npc.psmith_woman","set":{"name":"Smith","known_name":"","descriptors":["smith","broad woman, soot up both forearms, work","p.smith_woman"]}}
- entity.updated {"id":"npc.psmith_woman","set":{"away":{"where":null}}}
- entity.created {"entity":{"id":"npc.clerk","kind":"npc","name":"clerk","source_ref":"npc.clerk","descriptors":["clerk","ink-stained cuffs"],"traits":"ink-stained cuffs","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.clerk","band":null}
- entity.updated {"id":"npc.clerk","set":{"home":"loc.glassmere.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.clerk","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.adventurer_woman","kind":"npc","name":"adventurer woman","source_ref":"npc.adventurer_woman","descriptors":["adventurer","in a mail shirt"],"traits":"in a mail shirt","status":"alive","location":"loc.glassmere","card":{},"template":"adventurer"}}
- scene.entered {"id":"npc.adventurer_woman","band":null}
- fact.asserted {"fact":{"s":"npc.adventurer_woman","p":"occupation","o":"adventurer","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.adventurer_man","kind":"npc","name":"adventurer man","source_ref":"npc.adventurer_man","descriptors":["adventurer","heavyset man"],"traits":"heavyset man","status":"alive","location":"loc.glassmere","card":{},"template":"adventurer"}}
- scene.entered {"id":"npc.adventurer_man","band":null}
- fact.asserted {"fact":{"s":"npc.adventurer_man","p":"occupation","o":"adventurer","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.clerk","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.adventurer_woman","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.adventurer_man","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}},{"id":"bolt", …(gekürzt)
- board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.a_slate_crow_in_slatefold","quest.clear_glimmerdeep_grotto_level_1","quest.3_hedge_kobolds_in_seal_heath","quest.a_glass_fox_in_seal_heath","quest.2_ice_rams_in_last_snows"]}
- place.updated {"id":"loc.slatefold.broken_leaves","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A slate crow in Slatefold"}}
- place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto, level 1"}}
- place.updated {"id":"loc.seal_heath.glass_fox_rise","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 3 hedge kobolds in Seal Heath"}}
- place.updated {"id":"loc.seal_heath.message_hill","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A glass fox in Seal Heath"}}
- place.updated {"id":"loc.last_snows.bleak_halo","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 2 ice rams in Last Snows"}}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 2
- entity.created {"entity":{"id":"npc.glassmere_clerk","kind":"npc","name":null,"source_ref":"npc.glassmere_clerk","descriptors":["clerk","ink-stained cuffs, sorts slips into a le"],"traits":"ink-stained cuffs, sorts slips into a ledger at the Guild counter","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.glassmere_clerk","band":null}
- entity.updated {"id":"npc.glassmere_clerk","set":{"home":"loc.glassmere.guild_hall"}}
- scene.tactical {"id":"npc.glassmere_clerk","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.glassmere_clerk","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.glassmere_clerk","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.glassmere_clerk","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}},{"i …(gekürzt)
- board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.a_slate_crow_in_slatefold","quest.clear_glimmerdeep_grotto_level_1","quest.3_hedge_kobolds_in_seal_heath","quest.a_glass_fox_in_seal_heath","quest.2_ice_rams_in_last_snows"]}
- place.updated {"id":"loc.slatefold.broken_leaves","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A slate crow in Slatefold"}}
- place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto, level 1"}}
- place.updated {"id":"loc.seal_heath.glass_fox_rise","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 3 hedge kobolds in Seal Heath"}}
- place.updated {"id":"loc.seal_heath.message_hill","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A glass fox in Seal Heath"}}
- place.updated {"id":"loc.last_snows.bleak_halo","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 2 ice rams in Last Snows"}}

#### Variante E — Extraktion FEHLGESCHLAGEN – nur die Grundbuchungen der Engine, Zug als unvollständig markiert; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 5
- entity.created {"entity":{"id":"npc.guild_clerk","kind":"npc","name":null,"source_ref":"npc.guild_clerk","descriptors":[],"traits":"","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.guild_clerk","band":null}
- feature.set {"feature":{"id":"feat.1","at":"loc.glassmere.guild_hall","name":"notice board","kind":"obstacle","hidden":false,"status":"active","trigger":"enter","stat":null,"difficulty":"trivial","harm":null,"on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}
- fact.asserted {"fact":{"s":"npc.guild_clerk","p":"says","o":"Morning. Registering, taking work, or turning something in?","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.guild_clerk","about":"f.pc.appearance","stance":"knows"}
- board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.a_slate_crow_in_slatefold","quest.clear_glimmerdeep_grotto_level_1","quest.3_hedge_kobolds_in_seal_heath","quest.a_glass_fox_in_seal_heath","quest.2_ice_rams_in_last_snows"]}
- place.updated {"id":"loc.slatefold.broken_leaves","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A slate crow in Slatefold"}}
- place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto, level 1"}}
- place.updated {"id":"loc.seal_heath.glass_fox_rise","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 3 hedge kobolds in Seal Heath"}}
- place.updated {"id":"loc.seal_heath.message_hill","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A glass fox in Seal Heath"}}
- place.updated {"id":"loc.last_snows.bleak_halo","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 2 ice rams in Last Snows"}}

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 7
- entity.created {"entity":{"id":"npc.clerk","kind":"npc","name":"Clerk","source_ref":"npc.clerk","descriptors":["clerk","ink-stained cuffs"],"traits":"ink-stained cuffs","status":"alive","location":"loc.glassmere","card":{},"known_name":"","template":"commoner"}}
- scene.entered {"id":"npc.clerk","band":null}
- entity.updated {"id":"npc.clerk","set":{"home":"loc.glassmere.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.clerk","p":"occupation","o":"clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.heavy_man","kind":"npc","name":null,"source_ref":"npc.heavy_man","descriptors":["adventurer","heavyset man","asleep sitting up","tankard in hand"],"traits":"heavyset man, asleep sitting up, tankard in hand","status":"alive","location":"loc.glassmere","card":{},"template":"adventurer"}}
- scene.entered {"id":"npc.heavy_man","band":null}
- fact.asserted {"fact":{"s":"npc.heavy_man","p":"occupation","o":"adventurer","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.bandaged_woman","kind":"npc","name":null,"source_ref":"npc.bandaged_woman","descriptors":["adventurer","woman","mail shirt","rewrapping a bandage"],"traits":"woman, mail shirt, rewrapping a bandage","status":"alive","location":"loc.glassmere","card":{},"template":"adventurer"}}
- scene.entered {"id":"npc.bandaged_woman","band":null}
- fact.asserted {"fact":{"s":"npc.bandaged_woman","p":"occupation","o":"adventurer","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.ended {"id":"f.npc_clerk.occupation.f17378ca.t5","until":{},"reason":"superseded by npc.clerk occupation npc.clerk"}
- fact.asserted {"fact":{"s":"npc.clerk","p":"occupation","o":"npc.clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.clerk","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.heavy_man","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.bandaged_woman","about":"f.pc.appearance","stance":"knows"}
- offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strike","kind":"goods","qty":1,"price_gold":80,"profile":{"kind":"skill_source","source":"manual","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120}},{"id":"bolt", …(gekürzt)
- board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.a_slate_crow_in_slatefold","quest.clear_glimmerdeep_grotto_level_1","quest.3_hedge_kobolds_in_seal_heath","quest.a_glass_fox_in_seal_heath","quest.2_ice_rams_in_last_snows"]}
- place.updated {"id":"loc.slatefold.broken_leaves","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A slate crow in Slatefold"}}
- place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto, level 1"}}
- place.updated {"id":"loc.seal_heath.glass_fox_rise","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 3 hedge kobolds in Seal Heath"}}
- place.updated {"id":"loc.seal_heath.message_hill","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: A glass fox in Seal Heath"}}
- place.updated {"id":"loc.last_snows.bleak_halo","set":{"known":"reported"},"report":{"how":"written","where":"the Guild's notice: 2 ice rams in Last Snows"}}