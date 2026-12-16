## Situation ivo:24

### Zustand vor dem Zug (gekürzt)
Ort: Adventurers' Guild hall, Alderwatch (loc.alderwatch.guild_hall), Uhr: Tag 2 06:00
Anwesend: Alaric (pc); Serra (npc.clerkalderwatch); Corbin (npc.corbin)
Spielfigur: Alaric, Stufe 4 mage, HP 105 MP 140 STA 100, Gold 30
Inventar: small_pouch×1, obj.guild_plate×1, obj.loot.river_slime.gel.f×3, obj.loot.enc_t21.mon_creaturegrainimpsign.1×1, obj.t59.primer_of_ward×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_arcane_staff_r2, armor=starter_light_robes
Offene Aufträge: The Gallery Warden [listed]; A splitwater pike in Crownmeet [listed]; A bough spirit in Crownmeet [listed]; 2 reed serpents in Reedmere [listed]; A mud spirit in Reedmere [listed]

### Eingabe des Spielers
"Tell Volker I went with the book, Corbin. But I'd love to show him that funny crossing near the top of the diagram next time I see him."

### Antwort des Erzählers
Corbin blinked, taking in the message one piece at a time, the way a man does when the words arrive in a different order than his habits want.

"Went with the book. And a crossing near the top—" He rubbed his jaw. "He'll like that. Or he'll say the print house blundered and the boy can't count. One of the two, and there's no telling which till you're in the door." He tucked his chin in something that was not quite a bow. "Afternoon, then. Cellar door on the lane behind the Mitre. Knock twice and don't mind the smell — he keeps pickling brine down there and calls it tradition."

He pulled the apron straight and let himself out into the cold river light, and his footsteps went off down the street toward the older quarter, unhurried, a man with one errand and the whole morning to get there.

The hall went on waking around the bench where Alaric stood. The woman with the sand bucket worked toward the hearth's far end. The front door let in the smell of the river and wet cobbles, and somewhere up the counter Serra's ledger began to click — slips being sorted, the day's paper stack arriving a handful at a time. Morning work, none of it his.

The grey primer sat under his arm, and the day's hours stood open in front of him.

### In allen Varianten gleich gebucht
- (nichts)

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 0
- scene.left {"id":"npc.corbin"}
- entity.updated {"id":"npc.corbin","set":{"at":"loc.alderwatch.guild_hall","away":{"where":null}}}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 3
- scene.left {"id":"npc.corbin"}
- entity.updated {"id":"npc.corbin","set":{"at":"loc.alderwatch.guild_hall","away":{"where":null}}}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 5
- scene.left {"id":"npc.corbin"}
- entity.updated {"id":"npc.corbin","set":{"at":"loc.alderwatch.guild_hall","away":{"where":null}}}
- thread.set {"thread":{"id":"thread.t14.1","text":"Master Volker offers ward lessons paid in copper and a day's labour, not gold: a first test lesson of one copper and one afternoon at his cellar door, and only if he is not bored will they discuss the second lesson's price","kind":"request","status":"resolved","since":{"turn":14,"minute":690},"updated":{"turn":32,"minute":1800},"source":{"kind":"narration","m …(gekürzt)
- place.created {"place":{"id":"loc.alderwatch.cellar_door_on_the_lane_behind_the_mitre","name":"cellar door on the lane behind the Mitre","kind":"site","parent":"loc.alderwatch","realm":"realm.valedorn_crown","tags":[],"known":"reported","reports":[]}}
- place.updated {"id":"loc.alderwatch.cellar_door_on_the_lane_behind_the_mitre","set":{},"report":{"how":"told","where":"behind the Mitre"}}
- feature.set {"feature":{"id":"feat.1","at":"loc.alderwatch.guild_hall","name":"cellar door","kind":"obstacle","hidden":false,"status":"active","trigger":"touch","stat":"AGI","difficulty":"moderate","harm":null,"on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}
- feature.set {"feature":{"id":"feat.2","at":"loc.alderwatch.guild_hall","name":"pickling brine","kind":"hazard","hidden":false,"status":"active","trigger":"enter","stat":"WIL","difficulty":"easy","harm":"sta","on":"feat.1","found":{"how":"seen"},"history":[{"what":"established"}]}}
- scene.awareness {"id":"npc.clerkalderwatch","level":"aware"}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 1
- scene.left {"id":"npc.corbin"}
- entity.updated {"id":"npc.corbin","set":{"at":"loc.alderwatch.guild_hall","away":{"where":null}}}
- fact.asserted {"fact":{"s":"npc.corbin","p":"agenda","o":"none","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.ended {"id":"f.npc_clerkalderwatch.occupation.8421255f.t3","until":{},"reason":"superseded by npc.clerkalderwatch occupation Guild clerk"}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"occupation","o":"Guild clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 1
- scene.left {"id":"npc.corbin"}
- entity.updated {"id":"npc.corbin","set":{"at":"loc.alderwatch.guild_hall","away":{"where":null}}}
- fact.asserted {"fact":{"s":"npc.corbin","p":"knows_how_to_find","o":"Volker's cellar door on the lane behind the Mitre and Key — knock twice","until":null,"visibility":"public","importance":0.5,"hard":false}}