# Simulator V2 · erzeugte Tabellen

Räumquote in % je Klasse **W/M/R** (Warrior/Mage/Rogue als Solist bzw. Anführer). Produkt .277 (`cd5a9536`, Prüfwerkzeuge `27bd6846`), Gegenproben zusätzlich gegen .276 (`d2a4ba58`). Profile: A entschlossen, V vorsichtig, K klassengerecht (Rogue mit Heimlichkeit), K0/A0 ohne Rast. Startband `v1`: Nahkämpfer SHORT, Mage MEDIUM; `MEDIUM`: alle Gegner MEDIUM.

## Gegenproben GPT-E-01–05

| Probe | .277 | .276 |
|---|---|---|
| offener erklärter Angriff (n 40): First Strike / PC-Angriff in Runde 0 | 0 / 0 | 40 / 40 |
| schnellere Großkatze, Mage erklärt Flame Lance (n 40): erste Aktion durch den Gegner / PC in Runde 0 | 40 / 0 | 0 / 40 |
| Hinterhalt nach Heimlichkeitsprobe (n 40, Chance 83,9 %): gelungen / Hinterhalt / Opening-Krit / Hinterhalt ohne Probe | 31 / 31 / 31 / 0 | 31 / 31 / 31 / 0 |
| geordneter Zug Mage (Schritt weg, dann Lanze) | move:minor, attack:major | – |
| eine Gruppe über zwei Bänder (R2-06): Bänder · eine Gruppe · im Kampf | ['SHORT', 'MEDIUM'] · True · 2 | [None, None] · True · 0 |
| verborgener Angreifer, Dreiergruppe (n 27 gelungene Proben): Hinterhalt · alarmierte Mitglieder treten nach der Eröffnung bei | 27 · 27 | – |
| Heimlichkeit mit eigener Gruppe (K1.3): nur Begleiter anwesend · Probe gegen | automatisch · Stealth (AGI 26) vs Detection of a goblin-like (PER 5) | Wurf · Stealth (AGI 26) vs Detection of Doran (PER 5) |
| zusätzlich angegriffenes Ziel einer anderen Gruppe: Gegner im Kampf vorher → nachher | 1 → 3 (Wolf B joins the fight with its group) | – |
| Kreatur eröffnet (Rast unterbrochen, n 30): First Strike / Kreatur in Runde 0 | 0 / 0 | 30 / 30 |
| Begleiter: XP-Anteile normal | {'pc': 520, 'npc.brenna': 520, 'npc.doran': 520, 'npc.sera': 520} | – |
| Begleiter wartet (nicht im Kampf) | {'pc': 694, 'npc.brenna': 693, 'npc.doran': 693} (wartend: npc.sera) | – |
| Begleiter bei 3 LP an vorderster Front (n 25): tot · tot mit XP-Anteil · tot mit PP · Partystatus | 11 · 0 · 0 · ['left'] | – |
| Flucht Alarics mit Begleiter gegen drei stärkere Goblins (n 20): entkommen · Pool > 0 (vor der Flucht besiegt) · Begleiter mit XP-Anteil · Begleiter mit PP · Alaric mit PP · Begleiterzustand danach | 20 · 1 · 1 · 0 · 0 · Modus ['wait'], entkommen [False], tot 0 | – |
| eigene Levelaufstiege über vier Kämpfe (Start {'pc': 11, 'npc.doran': 6, 'npc.brenna': 11}) | Ende {'pc': 12, 'npc.doran': 8, 'npc.brenna': 12}, Aufstiege [[0, 'npc.doran', 7], [1, 'pc', 12], [1, 'npc.brenna', 12], [1, 'npc.doran', 8]], 9 eigene Punktbuchungen | – |
| PP: Leistungsfaktor P1…P5 | {'1': 1, '2': 1, '3': 1.05, '4': 1.15, '5': 1.2} | – |
| PP je qualifizierter Nutzung (ppAward, Klassenaffinität) | W {'warrior.cleave': 18, 'warrior.guard': 15, 'mage.flame_lance': 9, 'mage.arcane_ward': 15, 'rogue.piercing_thrust': 12, 'rogue.evasive_step': 15, 'warrior.basic_attack': 18} · M {'warrior.cleave': 9, 'warrior.guard': 12, 'mage.flame_lance': 18, 'mage.arcane_ward': 18, 'rogue.piercing_thrust': 12, 'rogue.evasive_step': 12, 'warrior.basic_attack': 9} · R {'warrior.cleave': 12, 'warrior.guard': 12, 'mage.flame_lance': 9, 'mage.arcane_ward': 12, 'rogue.piercing_thrust': 18, 'rogue.evasive_step': 15, 'warrior.basic_attack': 12} | – |
| PP Warrior qualifiziert · gegen L5 (nicht qualifiziert) · Übertrag 70+18 PP | [('warrior.cleave', 18, {'prof': 3, 'pp': 18}), ('warrior.heavy_slash', 18, {'prof': 2, 'pp': 18})] · [] · [('warrior.cleave', {'prof': 3, 'pp': 70}, {'prof': 4, 'pp': 13}), ('warrior.heavy_slash', {'prof': 2, 'pp': 70}, {'prof': 3, 'pp': 38})] | – |
| PP defensiv (Guard unter Angriff) | [{'skill': 'warrior.guard', 'gained': 15, 'why': 'a defense under attack in enc.t1'}, {'skill': 'warrior.heavy_slash', 'gained': 18, 'why': 'an attack on a foe in enc.t1'}] | – |
| Level 29 + 2.910 XP | [{'level': 30, 'rank': 'D'}] | – |

## Experiment Z – Zerlegung alter gegen neuen Simulator (gleiche Etagen und Slotziehungen)

D0 V1 unverändert · D1 V2-Produktpfade mit V1-Politik und V1-PP · D2 mit Produkt-PP · D3 mit Klassenstrategie K · D4 K auf den neuen Kandidatenetagen (Klamm/Feste/Gruft K2).

| Fall | Etage | Gefolge | D0 | D1 | D2 | D3 | D4 |
|---|---|---|---|---|---|---|---|
| F_solo_L11_A | tierbau | ohne | 32/100/37 | 23/98/40 | 23/98/40 | 32/100/90 | 100/100/100 |
| F_solo_L11_A | tierbau | mit | 28/32/17 | 25/27/23 | 25/27/22 | 0/33/67 | 100/100/100 |
| F_solo_L11_A | goblinfeste | ohne | 83/100/55 | 92/95/67 | 92/95/67 | 95/93/98 | 100/100/100 |
| F_solo_L11_A | goblinfeste | mit | 68/100/47 | 85/85/60 | 85/85/60 | 90/93/97 | 100/100/100 |
| F_solo_L11_A | gruft | ohne | 77/97/68 | 73/98/65 | 73/98/65 | 60/100/100 | 100/100/100 |
| F_solo_L11_A | gruft | mit | 75/97/60 | 73/98/62 | 73/98/62 | 60/100/100 | 100/100/100 |
| F_solo_L11_V | tierbau | ohne | 0/37/0 | 0/35/0 | 0/35/0 | – | – |
| F_solo_L11_V | tierbau | mit | 0/2/0 | 0/8/0 | 0/8/0 | – | – |
| F_solo_L11_V | goblinfeste | ohne | 40/98/22 | 53/77/42 | 53/77/42 | – | – |
| F_solo_L11_V | goblinfeste | mit | 22/98/3 | 28/55/12 | 28/55/12 | – | – |
| F_solo_L11_V | gruft | ohne | 48/67/48 | 50/77/48 | 50/77/48 | – | – |
| F_solo_L11_V | gruft | mit | 43/67/43 | 48/77/38 | 48/77/38 | – | – |
| F_solo_L11_A_stealth | tierbau | ohne | 78/93/83 | 62/97/63 | 62/97/63 | 72/100/90 | 100/100/100 |
| F_solo_L11_A_stealth | tierbau | mit | 47/53/15 | 38/23/12 | 35/23/12 | 28/53/67 | 100/100/100 |
| F_solo_L11_A_stealth | goblinfeste | ohne | 98/100/97 | 97/100/97 | 97/100/97 | 95/98/98 | 100/100/100 |
| F_solo_L11_A_stealth | goblinfeste | mit | 82/98/88 | 75/93/92 | 75/93/92 | 95/98/97 | 100/100/100 |
| F_solo_L11_A_stealth | gruft | ohne | 98/100/97 | 100/100/98 | 100/100/98 | 100/100/100 | 100/100/100 |
| F_solo_L11_A_stealth | gruft | mit | 98/100/95 | 100/100/97 | 100/100/97 | 98/100/100 | 100/100/100 |
| E_solo_L26_A | tierbau | ohne | 60/100/53 | 40/100/45 | 40/100/45 | 40/100/100 | 100/100/100 |
| E_solo_L26_A | tierbau | mit | 20/83/33 | 13/73/25 | 13/73/25 | 10/35/95 | 100/100/100 |
| E_solo_L26_A | goblinfeste | ohne | 80/100/40 | 88/90/55 | 88/90/55 | 60/100/100 | 100/100/100 |
| E_solo_L26_A | goblinfeste | mit | 30/100/38 | 40/70/53 | 40/70/53 | 48/100/100 | 100/100/100 |
| E_solo_L26_A | gruft | ohne | 55/98/50 | 50/73/50 | 50/73/50 | 50/73/100 | 100/100/100 |
| E_solo_L26_A | gruft | mit | 55/98/50 | 50/73/50 | 50/73/50 | 50/73/100 | 100/100/100 |
| F_party3_L10_V0 | tierbau | ohne | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 |
| F_party3_L10_V0 | tierbau | mit | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 |
| F_party3_L10_V0 | goblinfeste | ohne | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 |
| F_party3_L10_V0 | goblinfeste | mit | 88/100/100 | 95/100/100 | 95/100/100 | 93/100/100 | 100/100/100 |
| F_party3_L10_V0 | gruft | ohne | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 |
| F_party3_L10_V0 | gruft | mit | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 |

**Mittlere Veränderung der Räumquote je Schritt (Punkte, über alle Zellen und Klassen; Spannweite):**

| Schritt | Ursache | Zellen | Mittel | Min | Max |
|---|---|---|---|---|---|
| D0→D1 | (1) Produktpfade (Initiative statt neutralem Einstieg, echter Hinterhalt, Gruppenbindung, Kampfende/XP) + (2) individuelles Begleiterwachstum in Gruppenzellen | 90 | -1,6 | -43 | 20 |
| D1→D2 | (3) tatsächliche PP-Buchungen statt pauschaler 18 PP | 90 | -0,0 | -3 | 0 |
| D2→D3 | (4) Klassenstrategie statt V1-Politik | 72 | 9,2 | -38 | 70 |
| D3→D4 | (5) neue Kandidatenetagen (O-A2/A4/A7) | 72 | 14,9 | 0 | 100 |
| D0→D1 nur Solo | (1) ohne Begleitereffekt | 72 | -2,2 | -43 | 20 |

(2) Begleiterwachstum, kontrafaktisch gemessen (D2-Gruppenzellen): Summe (gekoppeltes Level − tatsächliches Level) über beide Begleiter im Mittel 0,01 Level je Expedition (Spannweite 0–0,13).
(3) PP je geräumter F-Etage (Solo, D2): Produkt 118,3 PP / 0,83 Beförderungen gegenüber V1-Regel 126,9 PP / 0,88 Beförderungen.
(3) PP je geräumter E-Etage (Solo L26, D2): Produkt 0 PP / 0 Beförderungen gegenüber V1-Regel 19,6 PP / 0 Beförderungen.

## Experiment C – Kalibrierung F, starker Solist (n = 40 je Zelle, Startband v1)

| Etage | Spannen | Level | A | V | K | K0 (ohne Rast) | K: Tod · Rückzug · Rasten · Unterbrechungen · Endlevel (Kampf+Quest) · Beförderungen |
|---|---|---|---|---|---|---|---|
| klamm | F_L | 11 | – | – | 100/100/100 | – | 0·0·2·0·15·1,0 / 0·0·2·0·15·0,2 / 0·0·2·0·15·0,9 |
| klamm | F_K | 11 | 100/100/100 | 100/100/43 | 100/100/100 | 88/100/68 | 0·0·2·0·15,8·1 / 0·0·2·0·15,8·0,8 / 0·0·2·0·15,4·1 |
| klamm | F_K | 13 | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/93 | 0·0·2·0·16,2·0,1 / 0·0·1,6·0·16,2·0 / 0·0·2·0·16,2·0,1 |
| klamm | F_H | 11 | 98/100/100 | 33/100/38 | 100/100/100 | 0/65/60 | 0·0·2,0·0·16·1 / 0·0·2,1·0·16·1 / 0·0·2·0·16·1 |
| klamm | F_H | 13 | 100/100/100 | 95/100/53 | 100/100/100 | 95/100/90 | 0·0·2·0·17·0,7 / 0·0·1,7·0·17·0 / 0·0·2·0·16,8·0,7 |
| feste | F_L | 11 | – | – | 100/100/100 | – | 0·0·2,8·0,03·15,7·1 / 0·0·2,5·0,03·15,7·0,2 / 0·0·1,9·0·15,2·1 |
| feste | F_K | 11 | 98/100/68 | 80/100/30 | 100/100/100 | 0/0/0 | 0·0·3,1·0,03·16·1 / 0·0·3,3·0,03·16·0,8 / 0·0·2,5·0,03·16·1 |
| feste | F_K | 13 | 100/100/100 | 100/100/75 | 100/100/100 | 0/5/0 | 0·0·3,0·0,03·17,0·0,1 / 0·0·2,4·0,03·17,0·0 / 0·0·2,0·0·16,4·0,1 |
| feste | F_H | 11 | 100/88/70 | 60/73/23 | 100/83/95 | 0/0/0 | 0·0·3,3·0,07·16,9·1 / 18·0·3,4·0,07·16,9·0,9 / 5·0·2,7·0,05·16,7·1 |
| feste | F_H | 13 | 100/100/65 | 73/100/23 | 100/98/100 | 0/0/0 | 0·0·3,1·0,03·17·0,4 / 3·0·3,0·0,03·17·0 / 0·0·2,5·0·17·0,7 |
| gruft | F_L | 11 | – | – | 100/100/100 | – | 0·0·1,9·0,07·15,0·1,0 / 0·0·1,6·0,03·15,0·0,1 / 0·0·1,2·0·14,8·0,8 |
| gruft | F_K | 11 | 100/100/100 | 70/100/5 | 100/100/95 | 0/8/33 | 0·0·2,3·0,03·15,5·1 / 0·0·1,8·0·15,5·0,5 / 5·0·1,2·0·15,2·1 |
| gruft | F_K | 13 | 100/100/100 | 100/100/53 | 100/100/100 | 0/48/60 | 0·0·2,0·0,03·16,7·0,2 / 0·0·1,5·0·16,7·0 / 0·0·1,2·0·16,4·0,1 |
| gruft | F_H | 11 | 98/100/73 | 38/93/3 | 83/100/80 | 0/0/10 | 18·0·2,4·0,07·16,1·1 / 0·0·1,9·0,07·16,1·0,7 / 20·0·1,4·0,03·15,7·1 |
| gruft | F_H | 13 | 100/100/100 | 73/100/25 | 100/100/98 | 0/8/50 | 0·0·2,4·0,07·16,8·0,5 / 0·0·1,7·0,07·16,8·0 / 3·0·1,2·0·16,8·0,6 |

**Unsicherheit (95 %-Wilson-Intervall der Räumquote, K, F_K):**

| Etage | Level | Warrior | Mage | Rogue |
|---|---|---|---|---|
| klamm | 11 | 100 (91–100) | 100 (91–100) | 100 (91–100) |
| klamm | 13 | 100 (91–100) | 100 (91–100) | 100 (91–100) |
| feste | 11 | 100 (91–100) | 100 (91–100) | 100 (91–100) |
| feste | 13 | 100 (91–100) | 100 (91–100) | 100 (91–100) |
| gruft | 11 | 100 (91–100) | 100 (91–100) | 95 (83–99) |
| gruft | 13 | 100 (91–100) | 100 (91–100) | 100 (91–100) |

**Startband MEDIUM (alle Gegner auf MEDIUM, K, F_K) gegen v1:**

| Etage | Level | v1 | MEDIUM |
|---|---|---|---|
| klamm | 11 | 100/100/100 | 100/100/100 |
| klamm | 13 | 100/100/100 | 100/100/100 |
| feste | 11 | 100/100/100 | 98/100/100 |
| feste | 13 | 100/100/100 | 100/100/100 |
| gruft | 11 | 100/100/95 | 83/100/93 |
| gruft | 13 | 100/100/100 | 100/100/100 |

## Weitere Profile (F_K, Startband v1; n = 40)

| Etage | Level | A (Rast) | AT Tränke vor Rast | AN Notfalltrank | A0 ohne Rast | K | K Warrior/Mage mit Heimlichkeit · Rogue ohne |
|---|---|---|---|---|---|---|---|
| klamm | 11 | 100/100/100 | 100/100/100 | 100/100/98 | 73/100/10 | 100/100/100 | 100/100/100 |
| klamm | 13 | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/83 | 100/100/100 | 100/100/100 |
| feste | 11 | 98/100/68 | 93/98/48 | 98/100/73 | 0/0/0 | 100/100/100 | 100/98/100 |
| feste | 13 | 100/100/100 | 100/100/98 | 100/100/93 | 0/5/0 | 100/100/100 | 100/100/100 |
| gruft | 11 | 100/100/100 | 100/100/93 | 100/100/85 | 0/20/0 | 100/100/95 | 100/100/98 |
| gruft | 13 | 100/100/100 | 100/100/100 | 100/100/98 | 0/60/0 | 100/100/100 | 100/100/100 |

## Experiment C – Varianten der F-Kandidaten (F_K, je genau eine Änderung; n = 40)

| Variante | Etage | L11 K | L11 A | L13 K | L13 A | K L11: Rasten · Tod |
|---|---|---|---|---|---|---|
| Kandidat | klamm | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 | – |
| ohne_gefolge | klamm | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 | 2·0 / 2·0 / 2·0 |
| gross | klamm | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 | 3,0·0 / 3,1·0 / 2,4·0 |
| sechs | klamm | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 | 2·0 / 2·0 / 2·0 |
| vier | klamm | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 | 1,5·0 / 1,5·0 / 1,2·0 |
| baer_boss | klamm | 0/48/48 | 23/93/33 | 50/100/98 | 15/100/50 | 1·100 / 1,0·53 / 1,0·53 |
| kette | klamm | 88/100/68 | 73/100/23 | 100/100/93 | 100/100/83 | 0·13 / 0,0·0 / 0·33 |
| Kandidat | feste | 100/100/100 | 98/100/68 | 100/100/100 | 100/100/100 | – |
| ohne_gefolge | feste | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 | 3,1·0 / 3,3·0 / 2,5·0 |
| fern_gefolge | feste | 75/95/95 | 88/88/68 | 100/100/98 | 100/100/90 | 3,1·25 / 3,3·5 / 2,5·5 |
| gross | feste | 100/100/100 | 98/100/70 | 100/100/100 | 100/100/98 | 3,8·0 / 3,6·0 / 2,8·0 |
| sechs | feste | 100/100/100 | 100/100/85 | 100/100/100 | 100/100/100 | 3,5·0 / 3,8·0 / 2,7·0 |
| vier | feste | 100/93/100 | 98/95/70 | 100/100/100 | 100/100/73 | 2,1·0 / 2,5·8 / 2,0·0 |
| kette | feste | 3/33/30 | 50/48/15 | 45/78/30 | 90/83/58 | 1,1·98 / 1,4·68 / 0,7·70 |
| Kandidat | gruft | 100/100/95 | 100/100/100 | 100/100/100 | 100/100/100 | – |
| ohne_gefolge | gruft | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 | 2,3·0 / 1,8·0 / 1,2·0 |
| fern_gefolge | gruft | 13/80/88 | 45/60/63 | 50/95/95 | 93/88/78 | 2,3·88 / 1,8·20 / 1,2·13 |
| gross | gruft | 100/100/88 | 100/100/100 | 100/100/85 | 100/100/100 | 3,5·0 / 3,3·0 / 1,9·13 |
| sechs | gruft | 100/100/100 | 100/100/98 | 100/100/100 | 100/100/100 | 2,5·0 / 2,1·0 / 1,4·0 |
| vier | gruft | 93/100/100 | 100/100/90 | 100/100/100 | 100/100/100 | 1,8·8 / 1,2·0 / 1,1·0 |
| kette | gruft | 83/100/78 | 98/100/98 | 100/100/85 | 100/100/100 | 1,5·18 / 1,2·0 / 0,5·23 |

## Angemessen entwickelte, nicht starke F-Solisten (F fine, P2; F_K)

| Etage | L7 K | L7 A | L9 K | L9 A |
|---|---|---|---|---|
| klamm | 58/65/65 | 38/70/35 | 100/100/100 | 68/100/80 |
| feste | 35/23/78 | 43/55/3 | 75/55/93 | 68/88/38 |
| gruft | 23/65/35 | 15/53/0 | 50/95/83 | 60/100/35 |

## Gruppen F (Anführer L10 fine P2; Begleiter laut Zusammensetzung; n = 40)

| Zusammensetzung | Etage | Spannen | K0 Räumung | K Räumung | Begleitertode (K0) | PC-Schadensanteil (K0, Mittel) | Begleiter-Levelgewinn (K0) | Begleiter-PP (K0) |
|---|---|---|---|---|---|---|---|---|
| p3_W | klamm | F_K | 100 (91–100) | 100 | 0 | 0,36 | 3,95 | 130,5 |
| p3_W | klamm | F_H | 100 (91–100) | 100 | 0 | 0,36 | 4 | 136,3 |
| p3_W | feste | F_K | 100 (91–100) | 100 | 0 | 0,35 | 4 | 169,9 |
| p3_W | feste | F_H | 100 (91–100) | 100 | 0 | 0,34 | 4 | 180,4 |
| p3_W | gruft | F_K | 100 (91–100) | 100 | 0 | 0,31 | 3,45 | 144 |
| p3_W | gruft | F_H | 100 (91–100) | 100 | 0 | 0,33 | 4 | 148,3 |
| p3_M | klamm | F_K | 100 (91–100) | 100 | 0 | 0,23 | 3,95 | 167,8 |
| p3_M | klamm | F_H | 100 (91–100) | 100 | 0 | 0,25 | 4 | 174,6 |
| p3_M | feste | F_K | 100 (91–100) | 100 | 0 | 0,36 | 4 | 179,1 |
| p3_M | feste | F_H | 100 (91–100) | 100 | 0 | 0,36 | 4 | 179,9 |
| p3_M | gruft | F_K | 100 (91–100) | 100 | 0 | 0,33 | 3,45 | 181,3 |
| p3_M | gruft | F_H | 100 (91–100) | 100 | 0 | 0,32 | 4 | 182,1 |
| p3_R | klamm | F_K | 100 (91–100) | 100 | 0 | 0,55 | 3,95 | 124,2 |
| p3_R | klamm | F_H | 100 (91–100) | 100 | 0 | 0,53 | 4 | 130,5 |
| p3_R | feste | F_K | 100 (91–100) | 100 | 0 | 0,48 | 4 | 165,6 |
| p3_R | feste | F_H | 100 (91–100) | 100 | 0 | 0,48 | 4 | 173,7 |
| p3_R | gruft | F_K | 100 (91–100) | 100 | 0 | 0,49 | 3,45 | 143,1 |
| p3_R | gruft | F_H | 100 (91–100) | 100 | 0 | 0,49 | 4 | 145,3 |
| p4_W | klamm | F_K | 100 (91–100) | 100 | 0 | 0,26 | 3 | 178,2 |
| p4_W | klamm | F_H | 100 (91–100) | 100 | 0 | 0,26 | 3 | 188,1 |
| p4_W | feste | F_K | 100 (91–100) | 100 | 0 | 0,26 | 3 | 241,5 |
| p4_W | feste | F_H | 100 (91–100) | 100 | 0 | 0,26 | 3,67 | 246,4 |
| p4_W | gruft | F_K | 100 (91–100) | 100 | 0 | 0,23 | 3 | 203,4 |
| p4_W | gruft | F_H | 100 (91–100) | 100 | 0 | 0,23 | 3 | 209,2 |
| p3_weak | klamm | F_K | 100 (91–100) | 100 | 0 | 0,39 | 4 | 136,7 |
| p3_weak | klamm | F_H | 100 (91–100) | 100 | 0 | 0,38 | 4 | 144,8 |
| p3_weak | feste | F_K | 100 (91–100) | 100 | 0 | 0,37 | 4 | 176,6 |
| p3_weak | feste | F_H | 98 (87–100) | 100 | 0 | 0,36 | 5,74 | 190,7 |
| p3_weak | gruft | F_K | 100 (91–100) | 100 | 0 | 0,35 | 4 | 145,9 |
| p3_weak | gruft | F_H | 100 (91–100) | 100 | 0 | 0,37 | 4,10 | 154,9 |
| p3_strong | klamm | F_K | 100 (91–100) | 100 | 0 | 0,30 | 2 | 109,8 |
| p3_strong | klamm | F_H | 100 (91–100) | 100 | 0 | 0,31 | 2,20 | 132,8 |
| p3_strong | feste | F_K | 100 (91–100) | 100 | 0 | 0,29 | 2,50 | 132,2 |
| p3_strong | feste | F_H | 100 (91–100) | 100 | 0 | 0,29 | 4 | 167,1 |
| p3_strong | gruft | F_K | 100 (91–100) | 100 | 0 | 0,23 | 2 | 113,8 |
| p3_strong | gruft | F_H | 100 (91–100) | 100 | 0 | 0,25 | 3 | 144 |

## Experiment C – Kalibrierung E, starker Solist (n = 30 je Zelle)

| Etage | Spannen | Level | A | K | K0 | K: Tod · Rasten · Endlevel · Anteil mit D-Übertritt (L30+) im Kampf |
|---|---|---|---|---|---|---|
| klamm | E_K | 26 | 100/100/100 | 100/100/100 | 27/87/100 | 0·2·31·100% / 0·2·31·100% / 0·1,6·31·100% |
| klamm | E_K | 28 | 100/100/100 | 100/100/100 | 97/100/100 | 0·2·32·100% / 0·2·32·100% / 0·1,6·32·100% |
| klamm | E_H | 26 | 100/100/97 | 100/100/100 | 0/0/100 | 0·2·31,6·100% / 0·2,2·31,6·100% / 0·1,6·31,1·100% |
| klamm | E_H | 28 | 100/100/100 | 100/100/100 | 0/27/100 | 0·2·32,4·100% / 0·2,0·32,4·100% / 0·1,6·32·100% |
| feste | E_K | 26 | 100/100/83 | 100/100/100 | 0/0/0 | 0·3,2·32·100% / 0·3,2·32·100% / 0·2,6·32·100% |
| feste | E_K | 28 | 100/100/97 | 100/100/100 | 0/0/0 | 0·2,8·32·100% / 0·3,0·32·100% / 0·2,5·32·100% |
| feste | E_H | 26 | 70/77/23 | 97/87/90 | 0/0/0 | 3·3,4·32,0·97% / 13·3,5·31,7·87% / 10·2,6·31,8·90% |
| feste | E_H | 28 | 90/93/70 | 100/100/97 | 0/0/0 | 0·3,3·32,9·100% / 0·3,3·32,9·100% / 3·2,5·32,8·100% |
| gruft | E_K | 26 | 100/100/100 | 93/97/100 | 0/0/80 | 7·2,3·31,2·93% / 3·2,4·31,4·97% / 0·1,2·30,5·53% |
| gruft | E_K | 28 | 100/100/100 | 100/100/100 | 0/0/100 | 0·2,4·32,1·100% / 0·2,5·32,1·100% / 0·1,1·32·100% |
| gruft | E_H | 26 | 97/77/53 | 23/70/100 | 0/0/33 | 77·1,7·28,7·23% / 30·2,1·30,4·70% / 0·1,3·31,5·97% |
| gruft | E_H | 28 | 100/100/93 | 63/87/100 | 0/0/53 | 37·1,7·31,1·63% / 13·2,3·32,1·97% / 0·1,1·32,1·100% |

## E-Varianten (K, L26; dev = L25 E fine P3)

| Etage | E_L | E_K ohne Gefolge | E_K Startband MEDIUM | E_K dev L25 |
|---|---|---|---|---|
| klamm | 100/100/100 | 100/100/100 | 100/100/100 | 100/100/100 |
| feste | 100/100/100 | 100/100/100 | 100/100/97 | 100/100/100 |
| gruft | 100/100/100 | 93/100/100 | 47/97/73 | 80/93/100 |

## Gruppen E (K0, ohne Rast; n = 30)

| Zusammensetzung | Etage | Spannen | Räumung (95 %) | Begleitertode | PC-Schadensanteil | Begleiter-Levelgewinn |
|---|---|---|---|---|---|---|
| p3_W | klamm | E_K | 100 (89–100) | 0 | 0,38 | 4 |
| p3_W | klamm | E_H | 100 (89–100) | 0 | 0,37 | 4 |
| p3_W | feste | E_K | 100 (89–100) | 0 | 0,34 | 4 |
| p3_W | feste | E_H | 100 (89–100) | 0 | 0,33 | 4 |
| p3_W | gruft | E_K | 100 (89–100) | 0 | 0,34 | 3,60 |
| p3_W | gruft | E_H | 100 (89–100) | 0 | 0,36 | 4 |
| p4_W | klamm | E_K | 100 (89–100) | 0 | 0,25 | 3 |
| p4_W | klamm | E_H | 100 (89–100) | 0 | 0,26 | 3 |
| p4_W | feste | E_K | 100 (89–100) | 0 | 0,26 | 3 |
| p4_W | feste | E_H | 100 (89–100) | 0 | 0,26 | 3 |
| p4_W | gruft | E_K | 100 (89–100) | 0 | 0,23 | 3 |
| p4_W | gruft | E_H | 100 (89–100) | 0 | 0,25 | 3 |
| p3_weak | klamm | E_K | 100 (89–100) | 0 | 0,40 | 4 |
| p3_weak | klamm | E_H | 100 (89–100) | 0 | 0,39 | 4 |
| p3_weak | feste | E_K | 100 (89–100) | 0 | 0,38 | 4 |
| p3_weak | feste | E_H | 93 (79–98) | 0 | 0,37 | 4 |
| p3_weak | gruft | E_K | 100 (89–100) | 0 | 0,41 | 4 |
| p3_weak | gruft | E_H | 100 (89–100) | 0 | 0,41 | 4 |

## Oberkante des Vergleichsbands: K ohne Notfalltrank (KP), mit Rast (Räumquote %; Tod % in Klammern)

| Etage | Spannen | Level | Warrior | Mage | Rogue | Rasten W/M/R |
|---|---|---|---|---|---|---|
| klamm | F_K | 11 | 100 (0) | 100 (0) | 100 (0) | 2/2/2 |
| klamm | F_K | 13 | 100 (0) | 100 (0) | 100 (0) | 2/1,6/2 |
| klamm | F_H | 11 | 100 (0) | 100 (0) | 100 (0) | 2,0/2,1/2 |
| klamm | F_H | 13 | 100 (0) | 100 (0) | 100 (0) | 2/1,7/2 |
| klamm | E_K | 26 | 100 (0) | 100 (0) | 100 (0) | 2/2/1,6 |
| klamm | E_K | 28 | 100 (0) | 100 (0) | 100 (0) | 2/2/1,6 |
| klamm | E_H | 26 | 100 (0) | 100 (0) | 100 (0) | 2/2,2/1,6 |
| klamm | E_H | 28 | 100 (0) | 100 (0) | 100 (0) | 2/2,0/1,6 |
| feste | F_K | 11 | 100 (0) | 100 (0) | 100 (0) | 3,1/3,3/2,5 |
| feste | F_K | 13 | 100 (0) | 100 (0) | 100 (0) | 3,0/2,4/2,0 |
| feste | F_H | 11 | 100 (0) | 100 (0) | 100 (0) | 3,3/3,4/2,7 |
| feste | F_H | 13 | 100 (0) | 100 (0) | 100 (0) | 3,1/3,0/2,5 |
| feste | E_K | 26 | 100 (0) | 100 (0) | 100 (0) | 3,2/3,2/2,6 |
| feste | E_K | 28 | 100 (0) | 100 (0) | 100 (0) | 2,8/3,0/2,5 |
| feste | E_H | 26 | 100 (0) | 100 (0) | 100 (0) | 3,4/3,5/2,6 |
| feste | E_H | 28 | 100 (0) | 100 (0) | 100 (0) | 3,3/3,3/2,5 |
| gruft | F_K | 11 | 100 (0) | 100 (0) | 100 (0) | 2,3/1,8/1,2 |
| gruft | F_K | 13 | 100 (0) | 100 (0) | 100 (0) | 2,0/1,5/1,2 |
| gruft | F_H | 11 | 95 (5) | 100 (0) | 98 (3) | 2,5/1,9/1,4 |
| gruft | F_H | 13 | 100 (0) | 100 (0) | 100 (0) | 2,4/1,7/1,2 |
| gruft | E_K | 26 | 100 (0) | 100 (0) | 100 (0) | 2,4/2,4/1,2 |
| gruft | E_K | 28 | 100 (0) | 100 (0) | 100 (0) | 2,4/2,5/1,1 |
| gruft | E_H | 26 | 97 (3) | 100 (0) | 100 (0) | 2,7/2,5/1,3 |
| gruft | E_H | 28 | 100 (0) | 100 (0) | 100 (0) | 2,4/2,4/1,1 |

## Grenzproben: schwerere Spannen (F_HH 9–11/11–12/12–13, E_HH 24–26/26–27/27–28) und Kette (keine Rast vor Wächter und Boss)

| Etage | Profil | Level | A | V | K | KP | KP Kette auf F_H/E_H |
|---|---|---|---|---|---|---|---|
| klamm | F_HH | 11 | 63/100/73 | 28/100/3 | 63/100/100 | 100/100/100 | 5/80/63 |
| klamm | F_HH | 13 | 98/100/100 | 40/100/33 | 100/100/100 | 100/100/100 | 65/100/90 |
| klamm | E_HH | 26 | 73/100/87 | – | 67/100/100 | 100/100/100 | 0/20/100 |
| klamm | E_HH | 28 | 97/100/83 | – | 97/100/100 | 100/100/100 | 0/50/100 |
| feste | F_HH | 11 | 70/80/25 | 20/78/0 | 60/18/88 | 83/85/98 | 0/5/0 |
| feste | F_HH | 13 | 88/100/48 | 35/75/3 | 73/65/98 | 98/100/100 | 13/43/8 |
| feste | E_HH | 26 | 33/63/0 | – | 40/43/83 | 77/67/100 | 0/0/47 |
| feste | E_HH | 28 | 83/77/10 | – | 93/70/90 | 100/97/100 | 0/0/63 |
| gruft | F_HH | 11 | 50/98/40 | 20/68/0 | 48/55/53 | 50/100/98 | 80/100/65 |
| gruft | F_HH | 13 | 98/100/85 | 38/98/3 | 80/100/88 | 98/100/100 | 98/100/80 |
| gruft | E_HH | 26 | 70/73/27 | – | 0/3/97 | 67/97/100 | 33/57/100 |
| gruft | E_HH | 28 | 80/60/53 | – | 0/23/100 | 100/100/100 | 87/97/100 |

| Gruppe (K0, ohne Rast) | Etage | Spannen | Räumung (95 %) | Begleitertode |
|---|---|---|---|---|
| p3_W | klamm | F_HH | 100 (91–100) | 0 |
| p3_weak | klamm | F_HH | 100 (91–100) | 0 |
| p3_W | klamm | E_HH | 100 (89–100) | 0 |
| p3_weak | klamm | E_HH | 100 (89–100) | 0 |
| p3_W | feste | F_HH | 88 (74–95) | 0 |
| p3_weak | feste | F_HH | 73 (57–84) | 0,10 |
| p3_W | feste | E_HH | 100 (89–100) | 0,03 |
| p3_weak | feste | E_HH | 63 (46–78) | 0,23 |
| p3_W | gruft | F_HH | 100 (91–100) | 0 |
| p3_weak | gruft | F_HH | 100 (91–100) | 0 |
| p3_W | gruft | E_HH | 100 (89–100) | 0 |
| p3_weak | gruft | E_HH | 90 (74–97) | 0,10 |

## Rückzug aus aussichtslosen Kämpfen (F_K-Varianten, L11; n = 40)

| Variante | Etage | Klasse | KP: Räumung · Tod · Rückzug | KR (Rückzug unter 20 % LP auch mit Tränken): Räumung · Tod · Rückzug |
|---|---|---|---|---|
| baer_boss | klamm | warrior | 35 · 65 · 0 | 35 · 58 · 8 |
| baer_boss | klamm | mage | 100 · 0 · 0 | 100 · 0 · 0 |
| baer_boss | klamm | rogue | 90 · 10 · 0 | 90 · 10 · 0 |
| fern_gefolge | gruft | warrior | 18 · 83 · 0 | 18 · 80 · 3 |
| fern_gefolge | gruft | mage | 88 · 13 · 0 | 88 · 13 · 0 |
| fern_gefolge | gruft | rogue | 88 · 13 · 0 | 88 · 5 · 8 |
| kette | feste | warrior | 3 · 98 · 0 | 3 · 43 · 55 |
| kette | feste | mage | 33 · 68 · 0 | 33 · 60 · 8 |
| kette | feste | rogue | 30 · 70 · 0 | 30 · 8 · 63 |

## Experiment K-Ablation – Beitrag der Bausteine der Klassenstrategie (n = 30; Räumquote %, Tod %)

| Etage | Spannen | Level | Klasse | A | K | noEmergency | noDefensive | weakest | noTopUp | noAdvance | noKite | noEvasive | K2 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| gruft | E_K | 26 | warrior | 100 (0) | 93 (7) | 100 (0) | 93 (7) | 93 (7) | 80 (20) | 93 (7) | – | – | 100 (0) |
| gruft | E_K | 26 | mage | 100 (0) | 97 (3) | 100 (0) | 97 (3) | 97 (3) | 60 (40) | – | 97 (3) | – | 100 (0) |
| gruft | E_K | 26 | rogue | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | – | – | 100 (0) | 100 (0) |
| feste | E_H | 26 | warrior | 70 (30) | 97 (3) | 100 (0) | 97 (3) | 97 (3) | 90 (10) | 93 (7) | – | – | 100 (0) |
| feste | E_H | 26 | mage | 77 (23) | 87 (13) | 100 (0) | 87 (13) | 87 (13) | 70 (30) | – | 87 (13) | – | 100 (0) |
| feste | E_H | 26 | rogue | 23 (77) | 90 (10) | 100 (0) | 90 (10) | 90 (10) | 83 (17) | – | – | 83 (17) | 100 (0) |
| feste | F_K | 11 | warrior | 97 (3) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 90 (10) | 100 (0) | – | – | 100 (0) |
| feste | F_K | 11 | mage | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 73 (27) | – | 100 (0) | – | 100 (0) |
| feste | F_K | 11 | rogue | 70 (30) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 90 (10) | – | – | 93 (7) | 100 (0) |
| klamm | F_K | 11 | warrior | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | – | – | 100 (0) |
| klamm | F_K | 11 | mage | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | – | 100 (0) | – | 100 (0) |
| klamm | F_K | 11 | rogue | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | – | – | 100 (0) | 100 (0) |
| gruft | F_K | 11 | warrior | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 87 (13) | 100 (0) | – | – | 100 (0) |
| gruft | F_K | 11 | mage | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | 100 (0) | – | 100 (0) | – | 100 (0) |
| gruft | F_K | 11 | rogue | 100 (0) | 93 (7) | 100 (0) | 93 (7) | 93 (7) | 87 (13) | – | – | 83 (17) | 100 (0) |

## Rangübertritte während der Expedition (K mit Rast, alle Läufe)

| Band | Etage | Spannen | Level | Klasse | Übertritt F→E bzw. E→D (Anteil) | im Kampf Nr. (Mittel) | häufigster Abschnitt |
|---|---|---|---|---|---|---|---|
| F→E | klamm | F_K | 11 | warrior | 75 % | 5 | – |
| F→E | klamm | F_K | 11 | mage | 75 % | 5 | – |
| F→E | klamm | F_K | 11 | rogue | 40 % | 5 | – |
| F→E | klamm | F_K | 13 | warrior | 100 % | 4,0 | – |
| F→E | klamm | F_K | 13 | mage | 100 % | 4,0 | – |
| F→E | klamm | F_K | 13 | rogue | 100 % | 4,2 | – |
| F→E | klamm | F_H | 11 | warrior | 100 % | 5 | – |
| F→E | klamm | F_H | 11 | mage | 100 % | 5 | – |
| F→E | klamm | F_H | 11 | rogue | 98 % | 5 | – |
| F→E | klamm | F_H | 13 | warrior | 100 % | 4 | – |
| F→E | klamm | F_H | 13 | mage | 100 % | 4 | – |
| F→E | klamm | F_H | 13 | rogue | 100 % | 4 | – |
| F→E | feste | F_K | 11 | warrior | 100 % | 5 | – |
| F→E | feste | F_K | 11 | mage | 100 % | 5 | – |
| F→E | feste | F_K | 11 | rogue | 100 % | 5 | – |
| F→E | feste | F_K | 13 | warrior | 100 % | 3,5 | – |
| F→E | feste | F_K | 13 | mage | 100 % | 3,5 | – |
| F→E | feste | F_K | 13 | rogue | 100 % | 3,8 | – |
| F→E | feste | F_H | 11 | warrior | 100 % | 5 | – |
| F→E | feste | F_H | 11 | mage | 82 % | 5 | – |
| F→E | feste | F_H | 11 | rogue | 95 % | 5 | – |
| F→E | feste | F_H | 13 | warrior | 100 % | 3 | – |
| F→E | feste | F_H | 13 | mage | 100 % | 3 | – |
| F→E | feste | F_H | 13 | rogue | 100 % | 3,5 | – |
| F→E | gruft | F_K | 11 | warrior | 52 % | 5 | – |
| F→E | gruft | F_K | 11 | mage | 52 % | 5 | – |
| F→E | gruft | F_K | 11 | rogue | 18 % | 5 | – |
| F→E | gruft | F_K | 13 | warrior | 100 % | 3,9 | – |
| F→E | gruft | F_K | 13 | mage | 100 % | 3,9 | – |
| F→E | gruft | F_K | 13 | rogue | 100 % | 4,8 | – |
| F→E | gruft | F_H | 11 | warrior | 82 % | 5 | – |
| F→E | gruft | F_H | 11 | mage | 100 % | 5 | – |
| F→E | gruft | F_H | 11 | rogue | 50 % | 5 | – |
| F→E | gruft | F_H | 13 | warrior | 100 % | 3,5 | – |
| F→E | gruft | F_H | 13 | mage | 100 % | 3,5 | – |
| F→E | gruft | F_H | 13 | rogue | 98 % | 4,4 | – |
| E→D | klamm | E_K | 26 | warrior | 100 % | 5 | leitwolf |
| E→D | klamm | E_K | 26 | mage | 100 % | 5 | leitwolf |
| E→D | klamm | E_K | 26 | rogue | 100 % | 5 | leitwolf |
| E→D | klamm | E_K | 28 | warrior | 100 % | 4 | baer |
| E→D | klamm | E_K | 28 | mage | 100 % | 4 | baer |
| E→D | klamm | E_K | 28 | rogue | 100 % | 4 | baer |
| E→D | klamm | E_H | 26 | warrior | 100 % | 5 | leitwolf |
| E→D | klamm | E_H | 26 | mage | 100 % | 5 | leitwolf |
| E→D | klamm | E_H | 26 | rogue | 100 % | 5 | leitwolf |
| E→D | klamm | E_H | 28 | warrior | 100 % | 3,9 | baer |
| E→D | klamm | E_H | 28 | mage | 100 % | 3,9 | baer |
| E→D | klamm | E_H | 28 | rogue | 100 % | 4,0 | baer |
| E→D | feste | E_K | 26 | warrior | 100 % | 5 | kriegsherr |
| E→D | feste | E_K | 26 | mage | 100 % | 5 | kriegsherr |
| E→D | feste | E_K | 26 | rogue | 100 % | 5 | kriegsherr |
| E→D | feste | E_K | 28 | warrior | 100 % | 2,8 | krieger |
| E→D | feste | E_K | 28 | mage | 100 % | 2,8 | krieger |
| E→D | feste | E_K | 28 | rogue | 100 % | 2,8 | krieger |
| E→D | feste | E_H | 26 | warrior | 97 % | 5 | kriegsherr |
| E→D | feste | E_H | 26 | mage | 87 % | 5 | kriegsherr |
| E→D | feste | E_H | 26 | rogue | 90 % | 5 | kriegsherr |
| E→D | feste | E_H | 28 | warrior | 100 % | 2,5 | trupp |
| E→D | feste | E_H | 28 | mage | 100 % | 2,5 | trupp |
| E→D | feste | E_H | 28 | rogue | 100 % | 2,5 | trupp |
| E→D | gruft | E_K | 26 | warrior | 93 % | 5 | gruftherr |
| E→D | gruft | E_K | 26 | mage | 97 % | 5 | gruftherr |
| E→D | gruft | E_K | 26 | rogue | 53 % | 5 | gruftherr |
| E→D | gruft | E_K | 28 | warrior | 100 % | 3,4 | geist |
| E→D | gruft | E_K | 28 | mage | 100 % | 3,4 | geist |
| E→D | gruft | E_K | 28 | rogue | 100 % | 4,4 | gruftherr |
| E→D | gruft | E_H | 26 | warrior | 23 % | 5 | gruftherr |
| E→D | gruft | E_H | 26 | mage | 70 % | 5 | gruftherr |
| E→D | gruft | E_H | 26 | rogue | 97 % | 5 | gruftherr |
| E→D | gruft | E_H | 28 | warrior | 63 % | 2,8 | geist |
| E→D | gruft | E_H | 28 | mage | 97 % | 2,9 | geist |
| E→D | gruft | E_H | 28 | rogue | 100 % | 3,7 | geist |

## Fortschritt während einer Expedition (K mit Rast, Kandidatenspannen, nur geräumte Läufe; Mittel ± SD)

| Band | Etage | Klasse | Start | Kampf-XP | Quest-XP (W3-a) | Endlevel | Kampfrunden | Zeit (Std.) | Tränke Kampf | PP | Beförderungen | Taten (feats) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F | klamm | warrior | 11 | 5110 ± 156 | 1500 | 15,8 ± 0,4 | 14,2 | 8,1 | 0 | 113 | 1 | 0 |
| F | klamm | mage | 11 | 5110 ± 156 | 1500 | 15,8 ± 0,4 | 10,4 | 6,2 | 0 | 95 | 0,78 | 0 |
| F | klamm | rogue | 11 | 4933 ± 204 | 1500 | 15,4 ± 0,5 | 7,2 | 6,2 | 0 | 112 | 1 | 0 |
| F | feste | warrior | 11 | 5924 ± 109 | 1500 | 16 ± 0 | 21,3 | 12,3 | 0,63 | 118 | 1 | 0 |
| F | feste | mage | 11 | 5924 ± 109 | 1500 | 16 ± 0 | 16,8 | 10,9 | 0,68 | 99 | 0,78 | 0 |
| F | feste | rogue | 11 | 5734 ± 275 | 1500 | 16 ± 0 | 14,7 | 7,8 | 0,15 | 128 | 1 | 0 |
| F | gruft | warrior | 11 | 5202 ± 446 | 1500 | 15,5 ± 0,5 | 19,4 | 11,1 | 0,68 | 116 | 1 | 0 |
| F | gruft | mage | 11 | 5202 ± 446 | 1500 | 15,5 ± 0,5 | 12,1 | 7,6 | 0 | 98 | 0,47 | 0 |
| F | gruft | rogue | 11 | 4599 ± 420 | 1500 | 15,2 ± 0,4 | 9,2 | 4,4 | 0,45 | 117 | 1 | 0 |
| E | klamm | warrior | 26 | 12687 ± 499 | 3450 | 31 ± 0 | 14,5 | 8,4 | 0 | 0 | 0 | 0 |
| E | klamm | mage | 26 | 12687 ± 499 | 3450 | 31 ± 0 | 12,6 | 7,6 | 0 | 0 | 0 | 0 |
| E | klamm | rogue | 26 | 12171 ± 356 | 3450 | 31 ± 0 | 6,6 | 4,9 | 0 | 0 | 0 | 0 |
| E | feste | warrior | 26 | 14961 ± 118 | 3450 | 32 ± 0 | 20,9 | 12,9 | 0,60 | 0 | 0 | 0 |
| E | feste | mage | 26 | 14961 ± 118 | 3450 | 32 ± 0 | 16,4 | 11,0 | 0 | 0 | 0 | 0 |
| E | feste | rogue | 26 | 14961 ± 118 | 3450 | 32 ± 0 | 15,3 | 8,0 | 0 | 0 | 0 | 0 |
| E | gruft | warrior | 26 | 13230 ± 1278 | 3450 | 31,5 ± 0,5 | 18,5 | 12,3 | 1,10 | 0 | 0 | 0 |
| E | gruft | mage | 26 | 13198 ± 1264 | 3450 | 31,5 ± 0,5 | 15,6 | 10,5 | 0,50 | 0 | 0 | 0 |
| E | gruft | rogue | 26 | 11028 ± 985 | 3450 | 30,5 ± 0,5 | 7,9 | 3,2 | 0 | 0 | 0 | 0 |
