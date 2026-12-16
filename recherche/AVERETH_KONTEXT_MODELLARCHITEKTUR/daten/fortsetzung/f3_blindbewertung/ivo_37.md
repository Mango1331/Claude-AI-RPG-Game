## Situation ivo:37

### Zustand vor dem Zug (gekürzt)
Ort: Old Crown Catacombs › part 4 of level 1 (loc.old_crown_catacombs.l1_s4), Uhr: Tag 2 14:20
Anwesend: Alaric (pc)
Spielfigur: Alaric, Stufe 7 mage, HP 105 MP 134 STA 100, Gold 120
Inventar: small_pouch×1, obj.guild_plate×1, obj.loot.river_slime.gel.f×3, obj.loot.enc_t21.mon_creaturegrainimpsign.1×1, obj.t59.primer_of_ward×1, obj.loot.splitwater_pike.scale.f×5, obj.loot.splitwater_pike.tooth.f×2, obj.slip.the_gallery_warden×1, obj.loot.risen_bones.bone.f×3, obj.loot.risen_bones.dust.f×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_arcane_staff_r2, armor=starter_light_robes
Offene Aufträge: The Gallery Warden [active]; A bough spirit in Crownmeet [listed]; 2 reed serpents in Reedmere [listed]; A mud spirit in Reedmere [listed]

### Eingabe des Spielers
I head for the part 3 of level 1.

### Antwort des Erzählers
The way back was the way he had come, and he took it with the same care. Through the gap in the fallen rubble, bent and sidelong; through the round chamber, where the rocking one still rocked at its heel-to-heel rhythm and the other stood with its crooked shin, both of them turned to the unlit hearth-ring as if he had never passed among them at all. Up the half-turn stair he went on the wall side, past the loose shelf of stone, and it ticked once against the steps behind him and was still.

The passage opened onto the mourners' stair, and the lamplight of the painted hall rose to meet him, warmer now that he knew it from above rather than below. The iron knock was still keeping its time. Iron on stone, iron on stone, patient as a water-clock.

He came down the balustrade side again and the hall received him the way it had before — the red-and-ochre pillars, the long bars of lamplight, the grey drag-marks gone old in the dust. The tall shape stood where it had stood, facing the far end of the hall, and close up there was more to see of it than there had been from the top of the stair. It was armoured, or had been: plates gone dull, a long coat of scale and strap over something that had no flesh left to fit them, a helmet with a narrow visor that showed nothing but dark. In one hand it carried the source of the knock — an iron-shod staff, or the head of a halberd with its blade broken off short — and at the end of each slow beat it touched it to the floor and let it rest there, then lifted it again. It did not turn. It did not acknowledge the lamplight, the dust, or the man standing forty feet down its hall with a staff in his hand.

The knock came again. The tall shape stood its ground, facing the far door, and the hall waited.

### In allen Varianten gleich gebucht
- scene.moved {"at":"loc.old_crown_catacombs.l1_s3","location":"realm.valedorn_crown","place":"Old Crown Catacombs › part 3 of level 1","reset_present":true,"track_history":true}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}
- resource.changed {"id":"pc","resource":"mp","value":136,"why":"travel","fraction":2100}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2315}

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 3
- quest.detailed {"id":"quest.the_gallery_warden","note":"The Gallery Warden stands at the far end of the hall, facing the far door, with an iron-shod staff or halberd head. It does not acknowledge Alaric.","schedule":null}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"mon.cresentry","kind":"creature","name":null,"descriptors":["tall undead figure in dull plate and a l","cre.sentry"],"traits":"tall undead figure in dull plate and a long scale coat, narrow-visored helmet, carrying an iron-shod broken halberd head it knocks against the floor","status":"alive","location":"realm.valedorn_crown","created":{"turn":49,"minute":2315},"source":{"kind":"n …(gekürzt)
- scene.entered {"id":"mon.cresentry","band":"MEDIUM"}
- entity.updated {"id":"mon.cresentry","set":{"habitat":"loc.old_crown_catacombs","life_stage":"adult"}}
- entity.updated {"id":"mon.cresentry","set":{"threat":false}}
- entity.updated {"id":"mon.cresentry","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":5,"rank":"F","type":"normal","max_hp":54,"atk":19,"def":4,"mdef":1,"init":10,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s3"}}
- scene.position {"id":"mon.cresentry","band":"LONG","cover":"none"}
- fact.asserted {"fact":{"s":"mon.cresentry","p":"occupation","o":"sentry keeping a slow iron knock at the far end of the painted hall","until":null,"visibility":"public","importance":0.5,"hard":false}}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"mon.creaturetall_shape","kind":"creature","name":null,"descriptors":["armoured","plates dull","long coat of scale","strap","helmet with narrow visor","iron-shod staff or halberd head","creature.tall_shape"],"traits":"armoured, plates dull, long coat of scale, strap, helmet with narrow visor, iron-shod staff or halberd head","status":"alive","location":"realm.valedorn_crown","creat …(gekürzt)
- scene.entered {"id":"mon.creaturetall_shape","band":"MEDIUM"}
- entity.updated {"id":"mon.creaturetall_shape","set":{"habitat":"loc.old_crown_catacombs","life_stage":"adult"}}
- entity.updated {"id":"mon.creaturetall_shape","set":{"threat":false}}
- entity.updated {"id":"mon.creaturetall_shape","set":{"profile":{"model":"creature","anchor":"armored_beast","body_plan":"Armored Beast","level":5,"rank":"F","type":"normal","max_hp":126,"atk":23,"def":10,"mdef":3,"init":6,"attack":{"name":"Body strike/Bite","damage_type":"physical","range":"ENGAGED"},"temperament":"defensive"},"met_at":"loc.old_crown_catacombs.l1_s3"}}
- scene.position {"id":"mon.creaturetall_shape","band":"LONG","cover":"none"}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 3
- fact.asserted {"fact":{"s":"sentry","p":"voice","o":"iron on stone, patient as a water-clock","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"sentry","p":"manner","o":"slow, deliberate, unchanging","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"sentry","p":"occupation","o":"guardian","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"sentry","p":"interest","o":"the far door","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"sentry","p":"threat","o":"the tall unmoving sentry in the lamp-lit hall let Alaric pass without turning in his direction, but it did not acknowledge him or turn to face him, and it did not move from its position","since":{"turn":49,"minute":2315},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg":104,"because": …(gekürzt)
- fact.asserted {"fact":{"s":"sentry","p":"behavior","o":"it did not turn. It did not acknowledge the lamplight, the dust, or the man standing forty feet down its hall with a staff in his hand.","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"sentry","p":"behavior","o":"the knock came again. The tall shape stood its ground, facing the far door, and the hall waited.","until":null,"visibility":"public","importance":0.5,"hard":false}}

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"mon.csentry_l1s3","kind":"creature","name":null,"descriptors":["tall shape in dull plate and scale over ","c.sentry_l1s3"],"traits":"tall shape in dull plate and scale over fleshless frame, broken-bladed halberd head tapping the floor, facing the far door","status":"alive","location":"realm.valedorn_crown","created":{"turn":49,"minute":2315},"source":{"kind":"narration","msg":104} …(gekürzt)
- scene.entered {"id":"mon.csentry_l1s3","band":"MEDIUM"}
- entity.updated {"id":"mon.csentry_l1s3","set":{"habitat":"loc.old_crown_catacombs","life_stage":"adult"}}
- entity.updated {"id":"mon.csentry_l1s3","set":{"threat":false}}
- entity.updated {"id":"mon.csentry_l1s3","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":5,"rank":"F","type":"normal","max_hp":54,"atk":19,"def":4,"mdef":1,"init":10,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s3"}}
- scene.position {"id":"mon.csentry_l1s3","band":"LONG","cover":"none"}
- fact.asserted {"fact":{"s":"mon.csentry_l1s3","p":"guards","o":"the far door of the painted hall, tapping its halberd head and never turning","until":null,"visibility":"public","importance":0.5,"hard":false}}

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 2
- fact.asserted {"fact":{"s":"the tall shape","p":"stands","o":"facing the far door, unmoving, with an iron-shod staff in hand","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the iron-shod staff","p":"is_used_to_strike","o":"the floor in a slow, rhythmic knock","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the knock","p":"is_heard","o":"as iron on stone, patient as a water-clock","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"id":"thread.t47.1","text":"The tall unmoving sentry in the lamp-lit hall let Alaric pass without turning its head; the iron knock kept its own unhurried beat behind him","kind":"threat","status":"resolved","since":{"turn":47,"minute":2285},"updated":{"turn":49,"minute":2315},"source":{"kind":"narration","msg":100},"at":"loc.old_crown_catacombs.l1_s3","resolution":"The tall unmoving sen …(gekürzt)

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)