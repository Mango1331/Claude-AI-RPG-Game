## Situation linn:10

### Zustand vor dem Zug (gekürzt)
Ort: Adventurers' Guild hall, Glassmere (loc.glassmere.guild_hall), Uhr: Tag 1 12:00
Anwesend: Alaric (pc); ink-stained cuffs, sorts slips into a ledger at the Guild counter (npc.glassmere_clerk); Wetherby (npc.wetherby); Finch (npc.finch)
Spielfigur: Alaric, Stufe 2 rogue, HP 80 MP 60 STA 100, Gold 67
Inventar: small_pouch×1, obj.guild_plate×1, obj.loot.slate_crow.feather.f×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_dagger_r2, armor=starter_light_armor
Offene Aufträge: Clear Glimmerdeep Grotto, level 1 [listed]; 3 hedge kobolds in Seal Heath [listed]; A glass fox in Seal Heath [listed]; 2 ice rams in Last Snows [listed]

### Eingabe des Spielers
"Put me on the pairing board, please. I'll wait here and mend my glove until someone comes."

### Antwort des Erzählers
"Done." The clerk takes a scrap of paper, writes on it in a quick hand, and pins it to a smaller board behind the counter — a slate with a column of names in chalk, some crossed out. "Alaric, Novice, after a second for Seal Heath. Anyone asks, we point them here." She sets the feathers and the talon to one side of the counter, out of the traffic of the desk, and slides a small paper wrap toward them without touching them further. "These'll sit here while you wait. Yours till you say otherwise."

He takes a bench near the window, where the light is good, and gets out the glove. The seam along the palm has opened in a crooked line from the morning's climbing. He strips thread from the roll in his pouch, wettes the end, and works the needle through — in, pull, in, pull — while the hall goes about its day around him.

The carrier boy finishes reading the board and goes out again, doors swinging. A farmer in a grey coat comes in with a lameness complaint about a ewe, learns this is the adventurers' desk and not the beast-warden's, and leaves again. Wetherby and Finch finish their loaf, brush crumbs from their knees, and go out with a nod to nobody in particular. The clerk's pen scratches on. Once the door opens and stays open — a woman in riding leathers, mud to the knee — but she goes straight to the counter, hands over a slip, takes her pouch of coin, and is gone before the latch settles.

An hour, and the seam is closed, knots buried, the palm pulled back into shape though the leather there will always show the mend. He flexes it. It holds. The chalk board behind the counter still carries his name alone, uncrossed.

Outside, the light on the lake has gone from white to gold; the afternoon is putting on years.

### In allen Varianten gleich gebucht
- (nichts)

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 3
- entity.updated {"id":"npc.glassmere_clerk","set":{"name":"Clerk","known_name":"","descriptors":["clerk","ink-stained cuffs, sorts slips into a le"]}}
- scene.left {"id":"npc.wetherby"}
- entity.updated {"id":"npc.wetherby","set":{"at":"loc.glassmere.guild_hall","away":{"where":null}}}
- scene.left {"id":"npc.finch"}
- entity.updated {"id":"npc.finch","set":{"at":"loc.glassmere.guild_hall","away":{"where":null}}}
- object.created {"object":{"id":"obj.t36.primer_of_strike","name":"Primer of Strike","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","profile":{"kind":"skill_source","title":"manual","rank":"F","fn":"strike","tags":[],"aspects":[],"value_gold":120},"holder":{"entity":"npc.glassmere_clerk"},"marks":[],"for_quests":[]}}
- object.created {"object":{"id":"obj.t36.primer_of_bolt","name":"Primer of Bolt","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","profile":{"kind":"skill_source","title":"manual","rank":"F","fn":"bolt","tags":[],"aspects":[],"value_gold":120},"holder":{"entity":"npc.glassmere_clerk"},"marks":[],"for_quests":[]}}
- object.created {"object":{"id":"obj.t36.primer_of_guard","name":"Primer of Guard","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","profile":{"kind":"skill_source","title":"manual","rank":"F","fn":"guard","tags":[],"aspects":[],"value_gold":120},"holder":{"entity":"npc.glassmere_clerk"},"marks":[],"for_quests":[]}}
- object.created {"object":{"id":"obj.t36.primer_of_ward","name":"Primer of Ward","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","profile":{"kind":"skill_source","title":"manual","rank":"F","fn":"ward","tags":[],"aspects":[],"value_gold":120},"holder":{"entity":"npc.glassmere_clerk"},"marks":[],"for_quests":[]}}
- object.created {"object":{"id":"obj.t36.primer_of_mend","name":"Primer of Mend","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","profile":{"kind":"skill_source","title":"manual","rank":"F","fn":"mend","tags":[],"aspects":[],"value_gold":120},"holder":{"entity":"npc.glassmere_clerk"},"marks":[],"for_quests":[]}}
- object.moved {"id":"obj.loot.slate_crow.talon.f","to":{"entity":"npc.glassmere_clerk"}}
- fact.asserted {"fact":{"s":"npc.glassmere_clerk","p":"voice","o":"quick, efficient speech","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.ended {"id":"f.npc_glassmere_clerk.occupation.195ccc4e.t5","until":{},"reason":"superseded by npc.glassmere_clerk occupation npc.glassmere_clerk"}
- fact.asserted {"fact":{"s":"npc.glassmere_clerk","p":"occupation","o":"npc.glassmere_clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.glassmere_clerk","p":"manner","o":"businesslike, no-nonsense","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.glassmere_clerk","p":"interest","o":"adventurers' business","until":null,"visibility":"public","importance":0.5,"hard":false}}
- time.advanced {"minutes":60,"why":"narration"}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 0
- object.moved {"id":"obj.loot.slate_crow.feather.f_t15","to":{"loc":"loc.glassmere.guild_hall"}}
- object.moved {"id":"obj.loot.slate_crow.talon.f","to":{"loc":"loc.glassmere.guild_hall"}}
- scene.left {"id":"npc.wetherby"}
- entity.updated {"id":"npc.wetherby","set":{"at":"loc.glassmere.guild_hall","away":{"where":null}}}
- scene.left {"id":"npc.finch"}
- entity.updated {"id":"npc.finch","set":{"at":"loc.glassmere.guild_hall","away":{"where":null}}}
- time.advanced {"minutes":60,"why":"narration"}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 1
- fact.asserted {"fact":{"s":"npc.glassmere_clerk","p":"pinned_a_pairing_note","o":"Alaric, Novice, after a second for Seal Heath, on the chalk board behind the counter","until":null,"visibility":"public","importance":0.5,"hard":false}}
- object.moved {"id":"obj.loot.slate_crow.feather.f_t15","to":{"loc":"loc.glassmere.guild_hall"}}
- object.moved {"id":"obj.loot.slate_crow.talon.f","to":{"loc":"loc.glassmere.guild_hall"}}
- scene.left {"id":"npc.wetherby"}
- entity.updated {"id":"npc.wetherby","set":{"at":"loc.glassmere.guild_hall","away":{"where":null}}}
- scene.left {"id":"npc.finch"}
- entity.updated {"id":"npc.finch","set":{"at":"loc.glassmere.guild_hall","away":{"where":null}}}
- time.advanced {"minutes":60,"why":"narration"}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 0
- object.moved {"id":"obj.loot.slate_crow.feather.f_t15","to":{"loc":"loc.glassmere.guild_hall"},"qty":1,"split":"obj.loot.slate_crow.feather.f_t15_36"}
- object.moved {"id":"obj.loot.slate_crow.talon.f","to":{"loc":"loc.glassmere.guild_hall"}}
- object.moved {"id":"obj.loot.slate_crow.feather.f_t15","to":{"entity":"pc"}}
- time.advanced {"minutes":60,"why":"activity"}

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 6
- object.moved {"id":"obj.loot.slate_crow.feather.f_t15","to":{"loc":"loc.glassmere.guild_hall"}}
- object.moved {"id":"obj.loot.slate_crow.talon.f","to":{"loc":"loc.glassmere.guild_hall"}}
- entity.updated {"id":"npc.glassmere_clerk","set":{"name":"Clerk","known_name":"","descriptors":["clerk","ink-stained cuffs, sorts slips into a le"]}}
- fact.asserted {"fact":{"s":"npc.glassmere_clerk","p":"armed","o":"pen","until":null,"visibility":"public","importance":0.5,"hard":false}}
- scene.left {"id":"npc.wetherby"}
- entity.updated {"id":"npc.wetherby","set":{"at":"loc.glassmere.guild_hall","away":{"where":null}}}
- scene.left {"id":"npc.finch"}
- entity.updated {"id":"npc.finch","set":{"at":"loc.glassmere.guild_hall","away":{"where":null}}}
- feature.set {"feature":{"id":"feat.1","at":"loc.glassmere.guild_hall","name":"chalk board","kind":"obstacle","hidden":false,"status":"active","trigger":"touch","stat":null,"difficulty":"moderate","harm":null,"on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}
- scene.position {"id":"npc.glassmere_clerk","band":"SHORT","cover":"partial"}
- scene.awareness {"id":"npc.glassmere_clerk","level":"aware"}
- fact.asserted {"fact":{"s":"npc.glassmere_clerk","p":"voice","o":"quick, precise speech","until":null,"visibility":"public","importance":0.5,"hard":false}}
- time.advanced {"minutes":60,"why":"narration"}

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 1
- entity.updated {"id":"npc.glassmere_clerk","set":{"name":"Clerk","known_name":"","descriptors":["clerk","ink-stained cuffs, sorts slips into a le"]}}
- object.created {"object":{"id":"obj.t36.f_rank_slate_crow_feather","name":"F-Rank Slate Crow Feather","kind":"resource","stack":true,"qty":1,"unit":"feather","use":"consumable","holder":{"entity":"pc"},"marks":[],"for_quests":[]}}
- object.created {"object":{"id":"obj.t36.f_rank_slate_crow_talon","name":"F-Rank Slate Crow Talon","kind":"resource","stack":true,"qty":1,"unit":"talon","use":"consumable","holder":{"entity":"pc"},"marks":[],"for_quests":[]}}
- object.created {"object":{"id":"obj.t36.f_rank_slate_crow_feather_2","name":"F-Rank Slate Crow Feather","kind":"resource","stack":true,"qty":2,"unit":"feather","use":"consumable","holder":{"entity":"pc"},"marks":[],"for_quests":[]}}
- object.moved {"id":"obj.loot.slate_crow.talon.f","to":{"entity":"pc"}}
- object.moved {"id":"obj.loot.slate_crow.feather.f_t15","to":{"entity":"pc"}}
- time.advanced {"minutes":60,"why":"narration"}
- fact.asserted {"fact":{"s":"npc.glassmere_clerk","p":"voice_manner_interest","o":"quick, efficient penmanship","until":null,"visibility":"public","importance":0.5,"hard":false}}

#### Variante G — Extraktion FEHLGESCHLAGEN – nur die Grundbuchungen der Engine, Zug als unvollständig markiert; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)