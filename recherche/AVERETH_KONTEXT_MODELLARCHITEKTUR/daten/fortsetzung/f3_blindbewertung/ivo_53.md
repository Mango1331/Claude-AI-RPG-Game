## Situation ivo:53

### Zustand vor dem Zug (gekürzt)
Ort: Adventurers' Guild hall, Alderwatch (loc.alderwatch.guild_hall), Uhr: Tag 2 18:50
Anwesend: Alaric (pc); Serra (npc.clerkalderwatch); Lisbet Keeling (npc.lisbet_keeling)
Spielfigur: Alaric, Stufe 8 mage, HP 121 MP 180 STA 100, Gold 120
Inventar: small_pouch×1, obj.guild_plate×1, obj.loot.river_slime.gel.f×3, obj.loot.enc_t21.mon_creaturegrainimpsign.1×1, obj.t59.primer_of_ward×1, obj.loot.splitwater_pike.scale.f×5, obj.loot.splitwater_pike.tooth.f×2, obj.slip.the_gallery_warden×1, obj.loot.risen_bones.bone.f×3, obj.loot.risen_bones.dust.f×1, obj.loot.armoured_sentry.bone.f×2, obj.loot.armoured_sentry.dust.f×1, obj.loot.restless_skeleton.bone.f×3, obj.loot.restless_skeleton.dust.f×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_arcane_staff_r2, armor=starter_light_robes
Offene Aufträge: The Gallery Warden [active]; A bough spirit in Crownmeet [listed]; 2 reed serpents in Reedmere [listed]; A mud spirit in Reedmere [listed]

### Eingabe des Spielers
I head for the gate of Old Crown Catacombs.

### Antwort des Erzählers
Lisbet drained her cup and shouldered her crossbow without ceremony, and they went out into the lamplighter's evening together.

The road west ran through the orchards first, the apple rows black against a sky going from copper to grey, then along a rutted cart track where the last cider dray of the day rattled past them toward the wharves. She talked as she walked, spare and unasked: which galleries flooded in spring, where the masons' scaffolding would be, how many steps down to the painted hall — "and count them going in, because the dark plays with you coming out." She kept her crossbow strung across her back and her hand never far from it.

The ruined chapel showed itself as a broken tooth against the last light — roofless walls, weeds in the nave, the stair-mouth in its floor yawning darker than the dusk around it. A cold smell came up out of it, stone and old earth and something faintly sweet beneath, like flowers left too long in a sealed room.

By the stair-head, wrapped in a grey temple cloak against the evening chill, sat a warden on a three-legged stool, a shuttered lamp at his feet and a staff across his knees. He heard them on the gravel and raised the lamp's shutter a finger's width, light spilling over their faces.

"Guild?" His voice was old and unhurried. His eyes found the plate at Alaric's belt, then Lisbet's bow. "Two of you, this hour. The masons come at dawn, so the lower galleries are yours till then." He settled back on the stool. "You'll be after the Warden, I'd guess — the whole town's after the Warden this week." A dry sound, not quite a laugh. "It's let three parties past that door. None of them came back up the whole way. Go down knowing that."

He moved the lamp aside to clear the stair, and waited, saying nothing more.

### In allen Varianten gleich gebucht
- (nichts)

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 2
- overreach.noted {"kind":"travel","what":"the reply took Alaric to Old Crown Catacombs without a step of his"}
- entity.created {"entity":{"id":"npc.warden_chapel","kind":"npc","name":null,"source_ref":"npc.warden_chapel","descriptors":["temple warden","old warden in a grey temple cloak on a t"],"traits":"old warden in a grey temple cloak on a three-legged stool by the stair-head, shuttered lamp and staff","status":"alive","location":"loc.alderwatch","created":{"turn":65,"minute":2570},"source":{"kind":"narration","msg":14 …(gekürzt)
- scene.entered {"id":"npc.warden_chapel","band":null}
- scene.tactical {"id":"npc.warden_chapel","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.warden_chapel","p":"occupation","o":"temple warden","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.warden_chapel","p":"armed","o":"staff","until":null,"visibility":"public","importance":0.5,"hard":false}}
- quest.detailed {"id":"quest.the_gallery_warden","note":"A temple warden sits at the stair-head of the ruined chapel; the masons come at dawn, so the lower galleries are theirs till then; he has let three parties past that door this week and none came back up the whole way","schedule":null}
- knowledge.gained {"who":"npc.warden_chapel","about":"f.pc.appearance","stance":"knows"}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 8
- entity.created {"entity":{"id":"npc.warden","kind":"npc","name":null,"descriptors":["warden","old","unhurried"],"traits":"old, unhurried","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.warden","band":null}
- fact.asserted {"fact":{"s":"npc.warden","p":"occupation","o":"warden","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.warden","p":"armed","o":"staff","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.ended {"id":"f.npc_warden.occupation.914cff2c.t65","until":{},"reason":"superseded by npc.warden occupation temple warden"}
- fact.asserted {"fact":{"s":"npc.warden","p":"occupation","o":"temple warden","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.warden","about":"f.pc.appearance","stance":"knows"}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 1
- scene.entered {"id":"npc.templewardenstair","band":null}
- entity.updated {"id":"npc.templewardenstair","set":{"at":"loc.alderwatch.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"armed","o":"staff","until":null,"visibility":"public","importance":0.5,"hard":false}}
- overreach.noted {"kind":"travel","what":"the reply took Alaric to Old Crown Catacombs without a step of his"}
- quest.detailed {"id":"quest.the_gallery_warden","note":"The temple warden at the stair-head says the masons come at dawn, so the lower galleries are free for them till then; he has let three parties past the door this week, and none of them came back up the whole way.","schedule":null}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 5
- overreach.noted {"kind":"travel","what":"the reply took Alaric to Old Crown Catacombs without a step of his"}
- entity.created {"entity":{"id":"mon.creagallery_warden","kind":"creature","name":null,"descriptors":["restless skeleton","painted hall","cracked crown","tattered robes","staff of bone","crea.gallery_warden"],"traits":"restless skeleton, painted hall, cracked crown, tattered robes, staff of bone","status":"alive","location":"loc.alderwatch","created":{"turn":65,"minute":2570},"source":{"kind":"narration","msg":14 …(gekürzt)
- scene.entered {"id":"mon.creagallery_warden","band":"MEDIUM"}
- entity.updated {"id":"mon.creagallery_warden","set":{"level":17}}
- entity.updated {"id":"mon.creagallery_warden","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}}
- entity.updated {"id":"mon.creagallery_warden","set":{"profile":{"model":"creature","anchor":"spirit","body_plan":"Spirit","level":17,"rank":"E","type":"normal","max_hp":168,"atk":63,"def":3,"mdef":24,"init":18,"attack":{"name":"Magical discharge","damage_type":"magical","range":"MEDIUM"},"temperament":"aggressive"}}}
- scene.position {"id":"npc.clerkalderwatch","band":"MEDIUM","cover":"partial"}
- scene.awareness {"id":"npc.clerkalderwatch","level":"aware"}
- scene.awareness {"id":"npc.lisbet_keeling","level":"aware"}
- scene.awareness {"id":"mon.creagallery_warden","level":"unaware"}
- fact.asserted {"fact":{"s":"warden","p":"occupation","o":"temple warden","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"warden","p":"voice","o":"old and unhurried","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"warden","p":"manner","o":"unhurried","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"id":"thread.t48.1","text":"At the niche where the walker stopped, someone scratched a small crude crown and three tally strokes into the seal, soft-edged but under a season old; the dust beyond lies untouched and the passage runs on into the dark.","kind":"sign","status":"resolved","since":{"turn":48,"minute":2300},"updated":{"turn":65,"minute":2570},"source":{"kind":"narration","msg": …(gekürzt)
- thread.set {"thread":{"id":"thread.t55.1","text":"Thin, sweet bell-like notes, three or four, rang through the tomb chamber of part 3 with no fixed direction, then stopped","kind":"sign","status":"resolved","since":{"turn":55,"minute":2355},"updated":{"turn":65,"minute":2570},"source":{"kind":"narration","msg":118},"at":"loc.old_crown_catacombs.l1_s3","recall_at":"loc.old_crown_catacombs.l1_s3","resolution": …(gekürzt)

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"npc.warden","kind":"npc","name":"Warden","source_ref":"npc.warden1","descriptors":["warden"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.warden","band":null}
- fact.asserted {"fact":{"s":"npc.warden","p":"occupation","o":"warden","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.warden","about":"f.pc.appearance","stance":"knows"}

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"npc.pwarden1","kind":"npc","name":null,"descriptors":["warden","old","staff","p.warden1"],"traits":"old, staff","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.pwarden1","band":null}
- scene.tactical {"id":"npc.pwarden1","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.pwarden1","p":"occupation","o":"warden","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.pwarden1","p":"armed","o":"staff","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.pwarden1","about":"f.pc.appearance","stance":"knows"}