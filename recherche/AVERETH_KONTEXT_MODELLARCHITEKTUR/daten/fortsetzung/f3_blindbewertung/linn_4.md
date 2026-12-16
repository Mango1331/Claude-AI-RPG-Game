## Situation linn:4

### Zustand vor dem Zug (gekürzt)
Ort: Broken Leaves (loc.slatefold.broken_leaves), Uhr: Tag 1 10:30
Anwesend: Alaric (pc)
Spielfigur: Alaric, Stufe 1 rogue, HP 80 MP 60 STA 100, Gold 30
Inventar: small_pouch×1, obj.guild_plate×1, obj.slip.a_slate_crow_in_slatefold×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_dagger_r2, armor=starter_light_armor
Offene Aufträge: A slate crow in Slatefold [active]; Clear Glimmerdeep Grotto, level 1 [listed]; 3 hedge kobolds in Seal Heath [listed]; A glass fox in Seal Heath [listed]; 2 ice rams in Last Snows [listed]

### Eingabe des Spielers
I stalk the slate crows, checking the split stones for snail shells.

### Antwort des Erzählers
The split stones tell him where to look. Fresh shells first — two tablets wedged open with pale spirals, sticky with droppings that have not yet dried to chalk — and then the marks in the shale dust between them: three-toed prints, light but deep enough at the heel to say a bird that lands hard and takes off quick. They run along the base of an old cutting face and end at a flat shelf of rubble in the lee of the quarry wall.

He works toward it along the spoil bank, weight on the outside edges of his boots, one slab at a time. The wind is with him, carrying the ticking of loose slate away downslope.

On the shelf, two slate crows.

They are crow-shaped the way a maul is a hammer: the same grey-black as the rock they sit on, but with hooked beaks like broken slate edges and eyes the colour of rainwater. One is hammering at a snail wedged in a crack, striking with the beak in short, exact blows, chink, chink, chink. The other stands a pace off, head low, watching the slope — the sentry. Between them, scattered over the stone, lie a dozen opened shells and a curl of pale cast skin, dragged up here from somewhere below.

They are not big. Kite-sized, both of them, close enough now that he can hear the crack of the shell being worked and the click of talons adjusting on the stone. Forty paces, maybe less, over broken ground that will ring like a dropped dinner service under any careless foot. The sentry's head turns — a slow sweep across the shelf below, the spoil heaps, the far scree — and passes over the shadowed base of the bank where Alaric holds still without deciding to.

The hammering bird flips its snail, wedges it again, strikes. A fragment of shell skips off down the slate.

The dagger is at his belt, the bow on his shoulder, and forty paces of ringing rock between him and two birds that have not yet seen him.

### In allen Varianten gleich gebucht
- (nichts)

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — Extraktion FEHLGESCHLAGEN – nur die Grundbuchungen der Engine, Zug als unvollständig markiert; von der Engine abgewiesene Vorschläge: 1
- time.advanced {"minutes":15,"why":"search"}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 3
- entity.created {"entity":{"id":"mon.crow1","kind":"creature","name":null,"descriptors":["grey-black","crow-shaped","kite-sized","hooked beak","eyes the colour of rainwater","crow1"],"traits":"grey-black, crow-shaped, kite-sized, hooked beak, eyes the colour of rainwater","status":"alive","location":"realm.caelreth","created":{"turn":9,"minute":630},"source":{"kind":"narration","msg":18},"card":{},"species":"slat …(gekürzt)
- scene.entered {"id":"mon.crow1","band":"MEDIUM"}
- entity.updated {"id":"mon.crow1","set":{"habitat":"loc.slatefold.broken_leaves","life_stage":"adult"}}
- entity.updated {"id":"mon.crow1","set":{"anchor":"raptor","profile":{"model":"creature","anchor":"raptor","body_plan":"Raptor / predatory bird","level":2,"rank":"F","type":"normal","max_hp":22,"atk":9,"def":0,"mdef":0,"init":16,"attack":{"name":"Talons/Beak","damage_type":"physical","range":"ENGAGED"},"temperament":"skittish"}}}
- entity.created {"entity":{"id":"mon.crow2","kind":"creature","name":null,"descriptors":["grey-black","crow-shaped","kite-sized","hooked beak","eyes the colour of rainwater","crow2"],"traits":"grey-black, crow-shaped, kite-sized, hooked beak, eyes the colour of rainwater","status":"alive","location":"realm.caelreth","created":{"turn":9,"minute":630},"source":{"kind":"narration","msg":18},"card":{},"species":"slat …(gekürzt)
- scene.entered {"id":"mon.crow2","band":"MEDIUM"}
- entity.updated {"id":"mon.crow2","set":{"habitat":"loc.slatefold.broken_leaves","life_stage":"adult"}}
- entity.updated {"id":"mon.crow2","set":{"anchor":"raptor","profile":{"model":"creature","anchor":"raptor","body_plan":"Raptor / predatory bird","level":1,"rank":"F","type":"normal","max_hp":18,"atk":7,"def":0,"mdef":0,"init":15,"attack":{"name":"Talons/Beak","damage_type":"physical","range":"ENGAGED"},"temperament":"skittish"}}}
- scene.position {"id":"mon.crow1","band":"LONG","cover":"none"}
- scene.position {"id":"mon.crow2","band":"LONG","cover":"none"}
- scene.awareness {"id":"mon.crow2","level":"suspicious"}
- fact.asserted {"fact":{"s":"mon.crow2","p":"occupation","o":"sentry","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.crow1","p":"occupation","o":"hammering at a snail","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.crow1","p":"behavior","o":"hammering at a snail, striking with the beak in short, exact blows, chink, chink, chink","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.crow2","p":"behavior","o":"head low, watching the slope","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.crow2","p":"behavior","o":"head turns — a slow sweep across the shelf below, the spoil heaps, the far scree","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.crow1","p":"behavior","o":"flips its snail, wedges it again, strikes. A fragment of shell skips off down the slate.","until":null,"visibility":"public","importance":0.5,"hard":false}}
- time.advanced {"minutes":10,"why":"activity"}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 21
- entity.created {"entity":{"id":"mon.crow_1","kind":"creature","name":null,"descriptors":["hammering at a snail wedged in a crack","hooked beak like broken slate edges","eyes the colour of rainwater","kite-sized","crow_1"],"traits":"hammering at a snail wedged in a crack, hooked beak like broken slate edges, eyes the colour of rainwater, kite-sized","status":"alive","location":"realm.caelreth","created":{"turn":9 …(gekürzt)
- scene.entered {"id":"mon.crow_1","band":"MEDIUM"}
- entity.updated {"id":"mon.crow_1","set":{"habitat":"loc.slatefold.broken_leaves","life_stage":"adult"}}
- entity.updated {"id":"mon.crow_1","set":{"anchor":"raptor","profile":{"model":"creature","anchor":"raptor","body_plan":"Raptor / predatory bird","level":2,"rank":"F","type":"normal","max_hp":22,"atk":9,"def":0,"mdef":0,"init":16,"attack":{"name":"Talons/Beak","damage_type":"physical","range":"ENGAGED"},"temperament":"skittish"}}}
- entity.created {"entity":{"id":"mon.crow_2","kind":"creature","name":null,"descriptors":["standing a pace off","head low","watching the slope","sentry","crow_2"],"traits":"standing a pace off, head low, watching the slope, sentry","status":"alive","location":"realm.caelreth","card":{},"species":"slate crow","anchor":"raptor"}}
- scene.entered {"id":"mon.crow_2","band":"MEDIUM"}
- entity.updated {"id":"mon.crow_2","set":{"habitat":"loc.slatefold.broken_leaves","life_stage":"adult"}}
- entity.updated {"id":"mon.crow_2","set":{"anchor":"raptor","profile":{"model":"creature","anchor":"raptor","body_plan":"Raptor / predatory bird","level":1,"rank":"F","type":"normal","max_hp":18,"atk":7,"def":0,"mdef":0,"init":15,"attack":{"name":"Talons/Beak","damage_type":"physical","range":"ENGAGED"},"temperament":"skittish"}}}
- scene.position {"id":"mon.crow_1","band":"MEDIUM","cover":"none"}
- scene.position {"id":"mon.crow_2","band":"MEDIUM","cover":"none"}
- quest.progressed {"id":"quest.a_slate_crow_in_slatefold","objective":"DEFEAT 1 slate crow (seen at Broken Leaves)","status":"open"}
- quest.detailed {"id":"quest.a_slate_crow_in_slatefold","note":"The slate crows are on a rubble shelf in the lee of the quarry wall. The sentry watches the slope. The hammering bird works a snail in a crack. The quarry floor is forty paces away and ringing rock.","schedule":null}
- time.advanced {"minutes":30,"why":"activity"}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 0
- time.advanced {"minutes":15,"why":"search"}

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 4
- entity.created {"entity":{"id":"mon.slate_crow_1","kind":"creature","name":null,"descriptors":["grey-black","hooked beak like broken slate edge","eyes like rainwater","slate_crow_1"],"traits":"grey-black, hooked beak like broken slate edge, eyes like rainwater","status":"alive","location":"realm.caelreth","created":{"turn":9,"minute":630},"source":{"kind":"narration","msg":18},"card":{},"species":"slate crow","a …(gekürzt)
- scene.entered {"id":"mon.slate_crow_1","band":"MEDIUM"}
- entity.updated {"id":"mon.slate_crow_1","set":{"level":27}}
- entity.updated {"id":"mon.slate_crow_1","set":{"habitat":"loc.slatefold.broken_leaves","life_stage":"adult"}}
- entity.updated {"id":"mon.slate_crow_1","set":{"anchor":"raptor","profile":{"model":"creature","anchor":"raptor","body_plan":"Raptor / predatory bird","level":27,"rank":"E","type":"normal","max_hp":112,"atk":47,"def":5,"mdef":5,"init":35,"attack":{"name":"Talons/Beak","damage_type":"physical","range":"ENGAGED"},"temperament":"skittish"}}}
- entity.created {"entity":{"id":"mon.slate_crow_2","kind":"creature","name":null,"descriptors":["grey-black","hooked beak like broken slate edge","eyes like rainwater","slate_crow_2"],"traits":"grey-black, hooked beak like broken slate edge, eyes like rainwater","status":"alive","location":"realm.caelreth","created":{"turn":9,"minute":630},"source":{"kind":"narration","msg":18},"card":{},"species":"slate crow","a …(gekürzt)
- scene.entered {"id":"mon.slate_crow_2","band":"MEDIUM"}
- entity.updated {"id":"mon.slate_crow_2","set":{"level":18}}
- entity.updated {"id":"mon.slate_crow_2","set":{"habitat":"loc.slatefold.broken_leaves","life_stage":"adult"}}
- entity.updated {"id":"mon.slate_crow_2","set":{"anchor":"raptor","profile":{"model":"creature","anchor":"raptor","body_plan":"Raptor / predatory bird","level":18,"rank":"E","type":"normal","max_hp":79,"atk":33,"def":3,"mdef":3,"init":28,"attack":{"name":"Talons/Beak","damage_type":"physical","range":"ENGAGED"},"temperament":"skittish"}}}
- fact.asserted {"fact":{"s":"mon.slate_crow_1","p":"hammering","o":"a snail wedged in a crack, striking with the beak in short, exact blows","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.slate_crow_2","p":"watching","o":"the slope — the sentry","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.slate_crow_1","p":"working","o":"a snail, chink, chink, chink","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.slate_crow_2","p":"standing","o":"a pace off, head low","until":null,"visibility":"public","importance":0.5,"hard":false}}
- feature.set {"feature":{"id":"feat.1","at":"loc.slatefold.broken_leaves","name":"flat shelf of rubble","kind":"obstacle","hidden":false,"status":"active","trigger":"enter","stat":"AGI","difficulty":"moderate","harm":"sta","on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}
- feature.set {"feature":{"id":"feat.2","at":"loc.slatefold.broken_leaves","name":"spoil bank","kind":"obstacle","hidden":false,"status":"active","trigger":"enter","stat":"AGI","difficulty":"moderate","harm":"sta","on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}
- feature.set {"feature":{"id":"feat.3","at":"loc.slatefold.broken_leaves","name":"broken ground","kind":"hazard","hidden":false,"status":"active","trigger":"cross","stat":"AGI","difficulty":"hard","harm":"sta","on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}
- time.advanced {"minutes":15,"why":"activity"}

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"mon.crslate_crows_pair_1","kind":"creature","name":null,"descriptors":["kite-sized grey-black crows with hooked ","cr.slate_crows_pair 1"],"traits":"kite-sized grey-black crows with hooked slate-edged beaks; one hammering a snail, one sentry watching the slope","status":"alive","location":"realm.caelreth","created":{"turn":9,"minute":630},"source":{"kind":"narration","msg":18},"ca …(gekürzt)
- scene.entered {"id":"mon.crslate_crows_pair_1","band":"MEDIUM"}
- entity.created {"entity":{"id":"mon.crslate_crows_pair_2","kind":"creature","name":null,"descriptors":["kite-sized grey-black crows with hooked ","cr.slate_crows_pair 2"],"traits":"kite-sized grey-black crows with hooked slate-edged beaks; one hammering a snail, one sentry watching the slope","status":"alive","location":"realm.caelreth","created":{"turn":9,"minute":630},"source":{"kind":"narration","msg":18},"ca …(gekürzt)
- scene.entered {"id":"mon.crslate_crows_pair_2","band":"MEDIUM"}
- entity.updated {"id":"mon.crslate_crows_pair_1","set":{"habitat":"loc.slatefold.broken_leaves","life_stage":"adult"}}
- entity.updated {"id":"mon.crslate_crows_pair_2","set":{"habitat":"loc.slatefold.broken_leaves","life_stage":"adult"}}
- entity.updated {"id":"mon.crslate_crows_pair_1","set":{"group":"cr.slate_crows_pair"}}
- entity.updated {"id":"mon.crslate_crows_pair_2","set":{"group":"cr.slate_crows_pair"}}
- entity.updated {"id":"mon.crslate_crows_pair_1","set":{"anchor":"raptor","profile":{"model":"creature","anchor":"raptor","body_plan":"Raptor / predatory bird","level":2,"rank":"F","type":"normal","max_hp":22,"atk":9,"def":0,"mdef":0,"init":16,"attack":{"name":"Talons/Beak","damage_type":"physical","range":"ENGAGED"},"temperament":"skittish"}}}
- entity.updated {"id":"mon.crslate_crows_pair_2","set":{"anchor":"raptor","profile":{"model":"creature","anchor":"raptor","body_plan":"Raptor / predatory bird","level":1,"rank":"F","type":"normal","max_hp":18,"atk":7,"def":0,"mdef":0,"init":15,"attack":{"name":"Talons/Beak","damage_type":"physical","range":"ENGAGED"},"temperament":"skittish"}}}
- time.advanced {"minutes":30,"why":"activity"}

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"mon.crslate_crow_pair_1","kind":"creature","name":null,"descriptors":["kite-sized","grey-black like the rock","hooked beaks like broken slate","rainwater-coloured eyes","one hammering a snail, one sentry","cr.slate_crow_pair 1"],"traits":"kite-sized, grey-black like the rock, hooked beaks like broken slate, rainwater-coloured eyes, one hammering a snail, one sentry","status":"aliv …(gekürzt)
- scene.entered {"id":"mon.crslate_crow_pair_1","band":"MEDIUM"}
- entity.created {"entity":{"id":"mon.crslate_crow_pair_2","kind":"creature","name":null,"descriptors":["kite-sized","grey-black like the rock","hooked beaks like broken slate","rainwater-coloured eyes","one hammering a snail, one sentry","cr.slate_crow_pair 2"],"traits":"kite-sized, grey-black like the rock, hooked beaks like broken slate, rainwater-coloured eyes, one hammering a snail, one sentry","status":"aliv …(gekürzt)
- scene.entered {"id":"mon.crslate_crow_pair_2","band":"MEDIUM"}
- entity.updated {"id":"mon.crslate_crow_pair_1","set":{"habitat":"loc.slatefold.broken_leaves","life_stage":"adult"}}
- entity.updated {"id":"mon.crslate_crow_pair_2","set":{"habitat":"loc.slatefold.broken_leaves","life_stage":"adult"}}
- entity.updated {"id":"mon.crslate_crow_pair_1","set":{"group":"cr.slate_crow_pair"}}
- entity.updated {"id":"mon.crslate_crow_pair_2","set":{"group":"cr.slate_crow_pair"}}
- entity.updated {"id":"mon.crslate_crow_pair_1","set":{"threat":false}}
- entity.updated {"id":"mon.crslate_crow_pair_2","set":{"threat":false}}
- entity.updated {"id":"mon.crslate_crow_pair_1","set":{"anchor":"raptor","profile":{"model":"creature","anchor":"raptor","body_plan":"Raptor / predatory bird","level":2,"rank":"F","type":"normal","max_hp":22,"atk":9,"def":0,"mdef":0,"init":16,"attack":{"name":"Talons/Beak","damage_type":"physical","range":"ENGAGED"},"temperament":"skittish"}}}
- entity.updated {"id":"mon.crslate_crow_pair_2","set":{"anchor":"raptor","profile":{"model":"creature","anchor":"raptor","body_plan":"Raptor / predatory bird","level":1,"rank":"F","type":"normal","max_hp":18,"atk":7,"def":0,"mdef":0,"init":15,"attack":{"name":"Talons/Beak","damage_type":"physical","range":"ENGAGED"},"temperament":"skittish"}}}
- scene.position {"id":"mon.crslate_crow_pair_1","band":"LONG","cover":"none"}
- scene.position {"id":"mon.crslate_crow_pair_2","band":"LONG","cover":"none"}
- scene.awareness {"id":"mon.crslate_crow_pair_1","level":"unaware"}
- scene.awareness {"id":"mon.crslate_crow_pair_2","level":"unaware"}
- time.advanced {"minutes":30,"why":"activity"}