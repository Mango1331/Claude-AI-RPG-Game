# Zielwahl- und Kiting-Simulation (User22-Gegenreview)

Echte .277-Produktpfade über die V2-Bibliothek der E-Kalibrierung; Varianten der Gegner-Zielwahl nur in einer isolierten Kopie (`U22_TARGET` in `src/party_line.js`). Zeilen einer Variante erscheinen nur, wenn sie vom Produkt abweichen. Prozentwerte je Lauf; Zählwerte über alle n Läufe. `nur Bewegung` = Gegnerzüge, in denen der Gegner nur näher kam und nicht angriff.

| Szenario | Variante | n | Sieg % | PC tot % | PC-LP-Verlust % | Gegnerzüge | auf PC | auf Begleiter | nur Bewegung | Runden |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| u22_chief_kite | product | 60 | 100 | 0 | 0 | 180 | 0 | 60 | 120 | 3 |
| u22_chief_kite | reach | 60 | 100 | 0 | 0 | 207 | 0 | 207 | 0 | 3.5 |
| u22_chief_kite | reach_threat | 60 | 100 | 0 | 0 | 207 | 0 | 207 | 0 | 3.5 |
| u22_chief_kite | sapient_reach | 60 | 100 | 0 | 0 | 207 | 0 | 207 | 0 | 3.5 |
| u22_chief_stand | product | 60 | 100 | 0 | 57 | 240 | 120 | 60 | 60 | 3 |
| u22_chief_solo_kite | product | 60 | 0 | 100 | 100 | 240 | 240 | 0 | 0 | 4 |
| u22_chief_solo_stand | product | 60 | 0 | 100 | 100 | 240 | 240 | 0 | 0 | 4 |
| u22_warrior_kite | product | 60 | 100 | 0 | 57 | 387 | 155 | 137 | 95 | 4.9 |
| u22_warrior_stand | product | 60 | 100 | 0 | 58 | 295 | 160 | 135 | 0 | 4.9 |
| u22_rogue_kite | product | 60 | 63 | 37 | 77 | 388 | 173 | 102 | 113 | 4.7 |
| u22_rogue_stand | product | 60 | 65 | 35 | 77 | 266 | 172 | 94 | 0 | 4.6 |
| u22_pair_kite | product | 60 | 100 | 0 | 0 | 287 | 0 | 200 | 87 | 2.5 |
| u22_pair_kite | reach | 60 | 100 | 0 | 0 | 291 | 0 | 231 | 60 | 2.5 |
| u22_pair_kite | reach_threat | 60 | 100 | 0 | 0 | 291 | 0 | 231 | 60 | 2.5 |
| u22_pair_kite | sapient_reach | 60 | 100 | 0 | 0 | 291 | 0 | 231 | 60 | 2.5 |
| u22_pair_stand | product | 60 | 100 | 0 | 5 | 314 | 28 | 198 | 88 | 2.4 |
| u22_wolf_kite | product | 60 | 100 | 0 | 0 | 60 | 0 | 60 | 0 | 1 |
| u22_wolf_stand | product | 60 | 100 | 0 | 0 | 60 | 0 | 60 | 0 | 1 |
| chief_duo_kite_L4 | product | 60 | 100 | 0 | 20 | 264 | 60 | 86 | 118 | 2.8 |
| chief_duo_kite_L4 | reach | 60 | 100 | 0 | 20 | 264 | 60 | 110 | 94 | 2.8 |
| chief_duo_kite_L4 | reach_threat | 60 | 100 | 0 | 20 | 264 | 60 | 110 | 94 | 2.8 |
| chief_duo_kite_L4 | sapient_reach | 60 | 100 | 0 | 20 | 264 | 60 | 110 | 94 | 2.8 |
| chief_duo_stand_L4 | product | 60 | 100 | 0 | 28 | 217 | 81 | 83 | 53 | 2.7 |

## Zusatz: Sprintvariante (Regelvariante, nur Entscheidungsgrundlage)

`U22_DASH=1` in der isolierten Kopie (`daten/variantenkopie_combat.diff`): Ein Nahkampfgegner, der nach einem Schritt sein Ziel nicht erreicht, geht einen zweiten Schritt statt anzugreifen. Das ist eine neue Kampfregel und keine Empfehlung ohne Nutzerentscheidung.

| Szenario | Zielwahl | n | Sieg % | PC tot % | PC-LP-Verlust % | Gegnerzüge | auf PC | auf Begleiter | nur Bewegung | Runden |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| u22_chief_kite | product + Sprint | 60 | 100 | 0 | 53 | 400 | 110 | 60 | 230 | 3.8 |
| u22_chief_stand | product + Sprint | 60 | 100 | 0 | 57 | 240 | 120 | 60 | 60 | 3 |
| u22_chief_solo_kite | product + Sprint | 60 | 0 | 100 | 100 | 240 | 240 | 0 | 0 | 4 |
| u22_warrior_kite | product + Sprint | 60 | 100 | 0 | 57 | 387 | 155 | 137 | 95 | 4.9 |
| u22_rogue_kite | product + Sprint | 60 | 63 | 37 | 77 | 388 | 173 | 102 | 113 | 4.7 |
| u22_pair_kite | product + Sprint | 60 | 100 | 0 | 1 | 322 | 4 | 200 | 118 | 2.5 |
| chief_duo_kite_L4 | product + Sprint | 60 | 100 | 0 | 20 | 288 | 60 | 86 | 142 | 2.8 |
| u22_chief_kite | reach + Sprint | 60 | 100 | 0 | 0 | 207 | 0 | 207 | 0 | 3.5 |
| u22_chief_stand | reach + Sprint | 60 | 100 | 0 | 57 | 240 | 120 | 60 | 60 | 3 |
| u22_chief_solo_kite | reach + Sprint | 60 | 0 | 100 | 100 | 240 | 240 | 0 | 0 | 4 |
| u22_warrior_kite | reach + Sprint | 60 | 100 | 0 | 57 | 387 | 155 | 137 | 95 | 4.9 |
| u22_rogue_kite | reach + Sprint | 60 | 63 | 37 | 77 | 388 | 173 | 102 | 113 | 4.7 |
| u22_pair_kite | reach + Sprint | 60 | 100 | 0 | 0 | 291 | 0 | 231 | 60 | 2.5 |
| chief_duo_kite_L4 | reach + Sprint | 60 | 100 | 0 | 20 | 264 | 60 | 110 | 94 | 2.8 |

## Zusatz: Solo-Mage gegen gleichstarke Nahkämpfer (Start SHORT)

| Szenario | Variante | n | Sieg % | PC tot % | PC-LP-Verlust % | Gegnerzüge | auf PC | nur Bewegung | Runden |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| u22_solo_l3_kite | product (.277) | 60 | 100 | 0 | 27 | 120 | 120 | 0 | 2 |
| u22_solo_l3_stand | product (.277) | 60 | 100 | 0 | 27 | 120 | 120 | 0 | 2 |
| u22_solo_pair_kite | product (.277) | 60 | 100 | 0 | 62 | 360 | 300 | 60 | 4 |
| u22_solo_pair_stand | product (.277) | 60 | 100 | 0 | 62 | 360 | 300 | 60 | 4 |
| u22_solo_l3_kite | product + Sprint | 60 | 100 | 0 | 27 | 120 | 120 | 0 | 2 |
| u22_solo_l3_stand | product + Sprint | 60 | 100 | 0 | 27 | 120 | 120 | 0 | 2 |
| u22_solo_pair_kite | product + Sprint | 60 | 100 | 0 | 62 | 420 | 300 | 120 | 4 |
| u22_solo_pair_stand | product + Sprint | 60 | 100 | 0 | 62 | 420 | 300 | 120 | 4 |
