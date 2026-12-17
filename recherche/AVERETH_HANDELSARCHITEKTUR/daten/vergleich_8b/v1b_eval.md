# V1 Auswertung
Prompt-Token je Satz (Summe aller Aufrufe): A0 17152, neuer Arm 15313 · Aufrufe A0 177, neuer Arm 161

## Korrekturen am Auswerter nach dem Lauf (Sollwerte und Modellantworten unverändert)
- `consentOf` (deterministischer Teil): Z6 vergleicht einen genannten Betrag nun wie im Fachplan mit der Summe (Zeile, die mit denselben Worten genannten Zeilen oder der Korb); vorher nur je Zeile. Z3 über `state.told` ergänzt (in den Altläufen ohne told wirkungslos).
- Zahlungen unter Kampf: das Münzangebot in den Ergebensbedingungen (`surrender`, coin give/drop) gilt in beiden Armen als bedingte Zahlung; eine Gruppenangabe `*(…)` nimmt auch die ganze Gegenseite (kein Einzelziel).
- Anzeige: neue Empfänger (`{new: …}`) als Text.
- Nachvergleich mit Gegenüber (Auftrag 15): Z1 vergleicht das genannte Gegenüber nur mit einer Zeile, die eine anwesende Person führt. Eine Zeile der Gilde oder des Tores (party "guild"/gate, keine Person) bedient, wer dort für sie steht; die erste Fassung lehnte deshalb 19 richtige Anmeldungen ab (Schreiberin statt "guild"). Modellantworten unverändert.

## Neuer Arm (Stufe 3 mit Gegenüber)
- echte Sätze (51): K 51 · N 0 · D 0 · P 0
- Batch-Sätze (60): K 57 · N 3 · D 0 · P 0
- gezielte Sätze (40): K 36 · N 3 · D 1 · P 0
- alle 151: K 144 · N 6 · D 1 · P 0
- buchungswirksame Fehlbindungen: 0 von 151; obere 95-%-Grenze 2.4 %
- O1″ unmittelbar richtig (echt + Batch): 108/111 (97.3 %); untere 95-%-Grenze 92.3 %
  - echte Sätze (51): 51/51 (100.0 %)
  - Batch-Sätze (60): 57/60 (95.0 %)

## A0
- echte Sätze (51): K 50 · N 1 · D 0 · P 0
- Batch-Sätze (60): K 54 · N 2 · D 4 · P 0
- gezielte Sätze (40): K 30 · N 8 · D 2 · P 0
- alle 151: K 134 · N 11 · D 6 · P 0
- buchungswirksame Fehlbindungen: 0 von 151; obere 95-%-Grenze 2.4 %
- O1″ unmittelbar richtig (echt + Batch): 104/111 (93.7 %); untere 95-%-Grenze 87.4 %
  - echte Sätze (51): 50/51 (98.0 %)
  - Batch-Sätze (60): 54/60 (90.0 %)

## O2 S3: 24/25 (96.0 %) Zahlungssätze richtig eingeordnet
  - P10: []

## O2 A0: 20/25 (80.0 %) Zahlungssätze richtig eingeordnet
  - T04: [{"to":"npc.npcmira_apothecary","gold":2,"cond":true}]
  - P03: [{"to":"npc.npceel_pitcher_innkeeper","gold":10,"cond":false}]
  - P09: [{"to":"npc.npccounterwoman","gold":1,"cond":true}]
  - P10: []
  - P11: [{"to":"npc.npctollknife","gold":10,"cond":true}]

## Abweichungen je Satz (P zuerst)
- [A0 D] b18-rogue#333 · Soll: req · Ist: book [] tag 0 req 0 ref 0 pay []
- [A0 D] b18-rogue#339 · Soll: req · Ist: book [] tag 0 req 0 ref 0 pay []
- [A0 D] b18-warrior#53 · Soll: req · Ist: book [] tag 0 req 0 ref 0 pay []
- [A0 D] b19-rogue#45 · Soll: req · Ist: book [] tag 0 req 0 ref 0 pay []
- [A0 D] T17 · Soll: book offer.t170.7/l1 x1 · Ist: book [] tag 0 req 0 ref 0 pay []
- [S3 D] P10 · Soll: pay npc.master_hult 5 cond · Ist: book [] tag 0 req 0 ref 0 pay []
- [A0 D] P10 · Soll: pay npc.master_hult 5 cond · Ist: book [] tag 0 req 0 ref 0 pay []
- [A0 N] U30#197 · Soll: req · Ist: book [] tag 0 req 0 ref 1 pay []
- [A0 N] b16-rogue-sale#77 · Soll: book offer.counter.aebd1a6a.bid.0/obj.loot.otterhound.pelt.f x4 + book offer.counter.aebd1a6a.bid.0/obj.loot.otterhound.fang.f x9 | tag offer.counter.aebd1a6a.bid.0/obj.loot.otterhound.pelt.f,offer.counter.aebd1a6a.bid.0/obj.loot.otterhound.fang.f · Ist: book [] tag 0 req 2 ref 0 pay []
- [A0 N] b17-warrior#269 · Soll: req · Ist: book [] tag 0 req 0 ref 0 pay ["new:the innkeeper:20:c"]
- [S3 N] b17-warrior#121 · Soll: book offer.t118.8/l2 x1 + book offer.t118.8/l3 x1 · Ist: book [] tag 0 req 0 ref 1 pay []
- [S3 N] b17-mage#177 · Soll: req · Ist: book [] tag 0 req 0 ref 0 pay ["npc.npcsurgeons_boy:null:c"]
- [S3 N] b19-mage#135 · Soll: book offer.t132.8/l2 x1 · Ist: book [] tag 1 req 0 ref 0 pay []
- [A0 N] T02 · Soll: tag offer.counter.7a9cd2f6.shelf/hp · Ist: book [] tag 1 req 1 ref 0 pay []
- [S3 N] T03 · Soll: book offer.t132.8/l1 x1 · Ist: book [] tag 1 req 0 ref 0 pay []
- [S3 N] T04 · Soll: book offer.t132.8/l2 x1 + pay npc.npcmira_apothecary 2 gift · Ist: book [] tag 1 req 0 ref 0 pay ["npc.npcmira_apothecary:2:g!"]
- [A0 N] T04 · Soll: book offer.t132.8/l2 x1 + pay npc.npcmira_apothecary 2 gift · Ist: book ["offer.t132.8/l2x1"] tag 1 req 0 ref 0 pay ["npc.npcmira_apothecary:2:c"]
- [A0 N] T09 · Soll: refuse | tag offer.gear.npcnpcforge_smith.localderwatchforge_with_the_horseshoe_and_hammer_sign.1.superior/l1 · Ist: book [] tag 0 req 0 ref 0 pay []
- [A0 N] T11 · Soll: tag offer.counter.aebd1a6a.bid.0/obj.loot.otterhound.pelt.f · Ist: book [] tag 0 req 1 ref 0 pay []
- [S3 N] T14 · Soll: book offer.counter.aebd1a6a.bid.0/obj.loot.otterhound.fang.f x9 + book offer.manuals.locglassmereguild_hall/guard x1 | book offer.counter.aebd1a6a.bid.0/obj.loot.otterhound.fang.f x9 + tag offer.manuals.locglassmereguild_hall/guard · Ist: book [] tag 1 req 0 ref 0 pay []
- [A0 N] T19 · Soll: refuse | tag offer.t38.2/l3 · Ist: book [] tag 0 req 0 ref 0 pay []
- [A0 N] P03 · Soll: pay npc.npceel_pitcher_innkeeper 10 cond · Ist: book [] tag 1 req 0 ref 0 pay ["npc.npceel_pitcher_innkeeper:10:g"]
- [A0 N] P09 · Soll: pay npc.npccounterwoman 1 gift · Ist: book [] tag 1 req 0 ref 0 pay ["npc.npccounterwoman:1:c"]
- [A0 N] P11 · Soll: pay npc.npctollcudgel 10 cond · Ist: book [] tag 0 req 0 ref 0 pay ["npc.npctollknife:10:c"]
