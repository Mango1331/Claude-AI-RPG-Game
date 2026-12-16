## Situation ivo:49

### Zustand vor dem Zug (gekürzt)
Ort: Old Crown Catacombs (loc.old_crown_catacombs), Uhr: Tag 2 15:45
Anwesend: Alaric (pc); robed in temple grey, warded oak staff, stool and jug, watching the stair mouth (npc.templewardenstair)
Spielfigur: Alaric, Stufe 8 mage, HP 89 MP 108 STA 100, Gold 120
Inventar: small_pouch×1, obj.guild_plate×1, obj.loot.river_slime.gel.f×3, obj.loot.enc_t21.mon_creaturegrainimpsign.1×1, obj.t59.primer_of_ward×1, obj.loot.splitwater_pike.scale.f×5, obj.loot.splitwater_pike.tooth.f×2, obj.slip.the_gallery_warden×1, obj.loot.risen_bones.bone.f×3, obj.loot.risen_bones.dust.f×1, obj.loot.armoured_sentry.bone.f×2, obj.loot.armoured_sentry.dust.f×1, obj.loot.restless_skeleton.bone.f×3, obj.loot.restless_skeleton.dust.f×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_arcane_staff_r2, armor=starter_light_robes
Offene Aufträge: The Gallery Warden [active]; A bough spirit in Crownmeet [listed]; 2 reed serpents in Reedmere [listed]; A mud spirit in Reedmere [listed]

### Eingabe des Spielers
"Alaric, back as promised. Four skeletons and the one with the broken halberd. But the seal's still shut. Who did I miss?"

### Antwort des Erzählers
"Alaric." The warden said it once, as if fitting the name to the dust-covered man with the staff, and made a small note on the tablet. "Five down, then. That's better than the first two managed."

The warden set the tablet against the stair-head post and folded grey arms.

"You missed the Warden. Or it missed you." A nod back toward the dark of the stair. "The sentry with the broken halberd — that's the doorkeeper. It stands at the far door of the painted hall and faces it, and behind that door is what your slip calls the true guardian. The Gallery Warden itself. The seal won't drop while it stands." The warden's voice flattened a little. "It doesn't chase. It lets you come to it. Whether that's courtesy or a trap, the Guild's report doesn't say, and I don't know that anyone's come back to tell."

A pause, then the warden tapped the post with one knuckle.

"One more thing. That second stair — the damaged one. The Guild's sending masons tomorrow morning to shore it up, which means the wardens close the lower galleries from dawn while they work. Today's your day for it, if you mean to go back down. After that it's shut some days, maybe a week."

Beyond the chapel wall, out in the cloister yard, a cart rolled past and the afternoon bell rang the three-quarter hour from the temple across the lane — the ordinary city going about its business, indifferent to what stood behind the far door of the painted hall.

### In allen Varianten gleich gebucht
- (nichts)

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.updated {"id":"npc.templewardenstair","set":{"name":"Temple Warden","known_name":"Warden","descriptors":["temple warden","robed in temple grey, warded oak staff, "]}}
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"voice_manner_interest","o":"slow, careful speech","until":null,"visibility":"public","importance":0.5,"hard":false}}
- quest.detailed {"id":"quest.the_gallery_warden","note":"The doorkeeper sentry with the broken halberd stands at the far door of the painted hall. The Gallery Warden itself is behind that door. The seal will not drop while the doorkeeper stands.","schedule":null}
- thread.set {"thread":{"text":"The Gallery Warden is behind the far door of the painted hall, guarded by the doorkeeper sentry with the broken halberd.","kind":"sign","status":"open","updated":{},"at":"loc.old_crown_catacombs.l1_s3","recall_at":"loc.old_crown_catacombs.l1_s3"}}
- thread.set {"thread":{"id":"thread.t14.1","text":"Master Volker offers ward lessons paid in copper and a day's labour, not gold: a first test lesson of one copper and one afternoon at his cellar door, and only if he is not bored will they discuss the second lesson's price","kind":"request","status":"open","since":{"turn":14,"minute":690},"updated":{"turn":61,"minute":2385},"source":{"kind":"narration","msg": …(gekürzt)
- time.advanced {"minutes":5,"why":"narration"}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2390}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 1
- quest.detailed {"id":"quest.the_gallery_warden","note":"The sentry with the broken halberd is the doorkeeper: it stands at the far door of the painted hall facing it, and behind that door is the Gallery Warden itself. The seal will not drop while it stands. The Gallery Warden does not chase — it lets visitors come to it.","schedule":null}
- quest.detailed {"id":"quest.the_gallery_warden","note":"The Guild is sending masons tomorrow morning to shore up the damaged second stair; Today is the last day to go back down for a while.","schedule":null}
- time.advanced {"minutes":2,"why":"narration"}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2387}

#### Variante C — übernommen (nach Notfall-Wiederholung); von der Engine abgewiesene Vorschläge: 5
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"armed","o":"staff","until":null,"visibility":"public","importance":0.5,"hard":false}}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 1
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"voice","o":"slow, careful speech","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.ended {"id":"f.t60.m128.d3_2.1","until":{},"reason":"superseded by npc.templewardenstair occupation temple warden"}
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"occupation","o":"temple warden","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"interest","o":"the Gallery Warden","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"agenda","o":"none","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"regard","o":"Alaric: trust, gratitude, respect","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"evidence","o":"the warden said it once, as if fitting the name to the dust-covered man with the staff, and made a small note on the tablet. 'Five down, then. That's better than the first two managed.'","since":{"turn":61,"minute":2385},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","ms …(gekürzt)
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"evidence","o":"'One more thing. That second stair — the damaged one. The Guild's sending masons tomorrow morning to shore it up, which means the wardens close the lower galleries from dawn while they work. Today's y","since":{"turn":61,"minute":2385},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind": …(gekürzt)
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"evidence","o":"'You missed the Warden. Or it missed you.'","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"evidence","o":"'The sentry with the broken halberd — that's the doorkeeper. It stands at the far door of the painted hall and faces it, and behind that door is what your slip calls the true guardian. The Gallery War","since":{"turn":61,"minute":2385},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind": …(gekürzt)
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"evidence","o":"'It doesn't chase. It lets you come to it. Whether that's courtesy or a trap, the Guild's report doesn't say, and I don't know that anyone's come back to tell.'","since":{"turn":61,"minute":2385},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg":130,"because":null}} …(gekürzt)
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"evidence","o":"the warden tapped the post with one knuckle","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"evidence","o":"the warden set the tablet against the stair-head post and folded grey arms","until":null,"visibility":"public","importance":0.5,"hard":false}}

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 2
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"voice","o":"flat, measured tone","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"manner","o":"deliberate, cautious","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"agenda","o":"ensure Alaric understands the danger ahead","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"id":"thread.t55.1","text":"Thin, sweet bell-like notes, three or four, rang through the tomb chamber of part 3 with no fixed direction, then stopped","kind":"sign","status":"resolved","since":{"turn":55,"minute":2355},"updated":{"turn":61,"minute":2385},"source":{"kind":"narration","msg":118},"at":"loc.old_crown_catacombs.l1_s3","recall_at":"loc.old_crown_catacombs.l1_s3","resolution": …(gekürzt)
- thread.set {"thread":{"id":"thread.t48.1","text":"At the niche where the walker stopped, someone scratched a small crude crown and three tally strokes into the seal, soft-edged but under a season old; the dust beyond lies untouched and the passage runs on into the dark.","kind":"sign","status":"resolved","since":{"turn":48,"minute":2300},"updated":{"turn":61,"minute":2385},"source":{"kind":"narration","msg": …(gekürzt)

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 2
- quest.detailed {"id":"quest.the_gallery_warden","note":"The warden at the stair-head says the sentry with the broken halberd is the doorkeeper: it stands at the far door of the painted hall facing it, and behind that door is the true guardian, the Gallery Warden itself; the seal will not drop while the sentry stands.","schedule":null}
- quest.detailed {"id":"quest.the_gallery_warden","note":"The Gallery Warden does not chase; it lets visitors come to it, per the warden — whether courtesy or a trap, the Guild's report does not say.","schedule":null}