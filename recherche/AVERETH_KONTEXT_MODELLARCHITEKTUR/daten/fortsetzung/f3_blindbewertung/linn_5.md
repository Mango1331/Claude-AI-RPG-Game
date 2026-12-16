## Situation linn:5

### Zustand vor dem Zug (gekürzt)
Ort: Broken Leaves (loc.slatefold.broken_leaves), Uhr: Tag 1 11:00
Anwesend: Alaric (pc); kite-sized, grey-black like the rock, hooked beaks like broken slate, rainwater-coloured eyes, one hammering a snail, one sentry (mon.crslate_crow_pair_1); kite-sized, grey-black like the rock, hooked beaks like broken slate, rainwater-coloured eyes, one hammering a snail, one sentry (mon.crslate_crow_pair_2)
Spielfigur: Alaric, Stufe 1 rogue, HP 80 MP 60 STA 100, Gold 30
Inventar: small_pouch×1, obj.guild_plate×1, obj.slip.a_slate_crow_in_slatefold×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_dagger_r2, armor=starter_light_armor
Offene Aufträge: A slate crow in Slatefold [active]; Clear Glimmerdeep Grotto, level 1 [listed]; 3 hedge kobolds in Seal Heath [listed]; A glass fox in Seal Heath [listed]; 2 ice rams in Last Snows [listed]

### Eingabe des Spielers
I sneak up behind the spoil heaps until the crows are within throwing range.

### Antwort des Erzählers
The spoil heaps run in long spines down toward the shelf, and he takes them one at a time, low along the crest where the shadow of the bank falls. The trick of slate country is rhythm: the wind comes in slow pushes along the rock faces, and under its push the loose shards tick and shift on their own, so anything he does inside that sound is nobody's sound. He moves when the wind moves. Between pushes he stands still, one boot planted, weight off the heels, while the crows' clicking talons and the chink of the hammering beak come across the shelf a little louder each time.

The sentry is the problem. Its head sweeps the slope in slow passes, and twice he freezes with half his weight committed on a slab that wants to tilt, and lets the wind carry him past it. The bird's rainwater eyes drag across the base of the bank, hold for a moment on a tumble of dark stone that is only dark stone, and move on.

The rubble shelf comes up on his right. He rounds the last heap on his hands and knees over cold shale, breath shallow, and eases up behind a split slab taller than his shoulder, its edge furred with pale snail shells wedged in the crack like teeth.

Ten paces. The hammering crow is a pace beyond the slab, head down over its snail, close enough that he can see the grey-black feathering is not feathering at all along its shoulders — flat, overlapping plates, slate laid on slate. The sentry stands off to the left, still watching the downhill slope, its back half-turned. Below the shelf, in the shade between two fallen cutting faces, something pale rests — the shed skin's thicker twin, or the owner of it, out of sight past the slab's shadow.

The dagger sits loose in his hand. The birds do not know he is there.

### In allen Varianten gleich gebucht
- scene.awareness {"id":"mon.crslate_crow_pair_1","level":"unaware"}
- scene.awareness {"id":"mon.crslate_crow_pair_2","level":"unaware"}
- scene.concealed {"ids":["pc"]}
- check.recorded {"label":"Stealth (AGI 6) vs Detection of kite-sized (PER 5)","actor_score":6,"opposition":5,"chance":54.55,"roll":34,"success":true,"note":null,"what":"local stealth","at":"loc.slatefold.broken_leaves"}

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 0
- scene.position {"id":"mon.crslate_crow_pair_1","band":"ENGAGED","cover":"none"}
- scene.position {"id":"mon.crslate_crow_pair_2","band":"SHORT","cover":"none"}
- scene.awareness {"id":"mon.crslate_crow_pair_1","level":"unaware"}
- scene.awareness {"id":"mon.crslate_crow_pair_2","level":"unaware"}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 0
- scene.position {"id":"mon.crslate_crow_pair_1","band":"SHORT","cover":"none"}
- scene.position {"id":"mon.crslate_crow_pair_2","band":"SHORT","cover":"none"}
- thread.set {"thread":{"text":"Something pale rests in the shade between two fallen cutting faces below the shelf — the shed skin's thicker twin, or its owner, out of sight","kind":"mystery","status":"open","updated":{},"at":"loc.slatefold.broken_leaves"}}
- scene.awareness {"id":"mon.crslate_crow_pair_1","level":"unaware"}
- scene.awareness {"id":"mon.crslate_crow_pair_2","level":"unaware"}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 0
- scene.position {"id":"mon.crslate_crow_pair_1","band":"SHORT","cover":"none"}
- scene.position {"id":"mon.crslate_crow_pair_2","band":"SHORT","cover":"none"}
- scene.awareness {"id":"mon.crslate_crow_pair_1","level":"unaware"}
- scene.awareness {"id":"mon.crslate_crow_pair_2","level":"unaware"}

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 2
- fact.asserted {"fact":{"s":"the rubble shelf","p":"comes_up_on_his_right","o":"cold shale, split slab taller than his shoulder","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the hammering crow","p":"is_a_pace_beyond_the_slab","o":"head down over its snail","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"below the shelf","p":"something_pale_rests","o":"in the shade between two fallen cutting faces","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the shed skin","p":"is_thicker_twin","o":"or the owner of it, out of sight past the slab's shadow","until":null,"visibility":"public","importance":0.5,"hard":false}}
- quest.progressed {"id":"quest.a_slate_crow_in_slatefold","objective":"DEFEAT 1 slate crow (seen at Broken Leaves)","status":"open"}
- feature.set {"feature":{"id":"feat.1","at":"loc.slatefold.broken_leaves","name":"slate plating","kind":"obstacle","hidden":false,"status":"active","trigger":"touch","stat":"PER","difficulty":"moderate","harm":null,"on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}
- feature.set {"feature":{"id":"feat.2","at":"loc.slatefold.broken_leaves","name":"shallow shade","kind":"obstacle","hidden":false,"status":"active","trigger":"enter","stat":"PER","difficulty":"easy","harm":null,"on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}