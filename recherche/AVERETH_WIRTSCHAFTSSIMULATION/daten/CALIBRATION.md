# Kalibrierung aus Aufnahmen (automatisch erzeugt)

Quelle: `runs.json`. Endstände: 246, davon 137 mit mindestens 20 Eingaben.
Werte als Median (p25–p75). Beobachtung, kein Sollwert.

| Kohorte | Läufe | Eingaben | Endlevel | XP/Eingabe | Quest-XP-Anteil | Einnahmen/100 | davon Quests/100 | Ausgaben/100 | Endgold | Tod |
|---|---|---|---|---|---|---|---|---|---|---|
| C0 | 9 | 33 (27–36) | 6 (5–7) | 61.3 (49.83–71.67) | 0.14 (0.05–0.37) | 541.67 (181.82–753.19) | 264.71 (181.82–541.67) | 85.29 (69.7–100) | 116 (87–280) | 0.0 |
| C1 | 113 | 61 (32–75) | 3 (2–4) | 9.01 (3.73–16.28) | 0.5 (0.3–0.66) | 115.38 (46.05–213.33) | 106.06 (39.47–187.5) | 53.23 (36.23–90.91) | 70 (53–120) | 0.097 |
| C2 | 11 | 39 (25–47) | 4 (2.5–4) | 16.38 (11.67–22.03) | 0.37 (0.19–0.62) | 76.92 (69.09–279.55) | 76.92 (64.09–277.27) | 64.52 (48–93.07) | 60 (59.5–151) | 0.0 |
| C3 | 4 | 41.5 (37–47.75) | 6 (4.5–7.25) | 40.48 (24.73–53.83) | 0.62 (0.46–0.77) | 516.22 (361.49–619.57) | 499.24 (361.49–593.01) | 184.73 (145.27–202.5) | 204.5 (130–262.75) | 0.25 |

## Eingaben bis Level

| Kohorte | L3 | L5 | L7 | L9 | L11 | L13 | L15 |
|---|---|---|---|---|---|---|---|
| C0 | 13 (12–17) n=9 | 23 (20–24.25) n=8 | 24 (19.75–30.25) n=4 | – | – | – | – |
| C1 | 25 (20–35) n=67 | 40 (27–52) n=25 | 51.5 (30.5–60.5) n=8 | 52 (40.5–58.5) n=3 | – | – | – |
| C2 | 22 (17.5–30.5) n=8 | 29 (24.5–33.5) n=2 | – | – | – | – | – |
| C3 | 18 (16.75–19.25) n=4 | 35 (28–36) n=3 | 44.5 (44.25–44.75) n=2 | – | – | – | – |

## Gold und Level an Eingabe-Checkpoints

**C0**: @10: L 1 (1–1), Gold 30 (30–30) (n=9); @20: L 1 (1–2), Gold 30 (30–34) (n=9); @30: L 7 (6–7), Gold 112 (111–182) (n=5)

**C1**: @10: L 1 (1–1), Gold 30 (30–30) (n=109); @20: L 1 (1–1), Gold 60 (30–70) (n=113); @30: L 2 (1–2), Gold 65 (47.5–85.5) (n=88); @40: L 2 (1–3), Gold 65 (46–106.5) (n=71); @60: L 3 (2–4), Gold 94 (59.5–132.5) (n=59); @80: L 2 (2–2), Gold 77 (57–95) (n=13); @100: L 2 (2–2.25), Gold 70 (52.75–87.5) (n=12); @120: L 2 (2–2.25), Gold 70 (56–90) (n=12)

**C2**: @10: L 1 (1–1), Gold 30 (30–39.75) (n=10); @20: L 1 (1–2), Gold 60 (59.25–60) (n=10); @30: L 2 (1.5–2.5), Gold 60 (44.5–62) (n=7); @40: L 2 (1–2), Gold 60 (60–62) (n=5); @60: L 3.5 (2.75–4.25), Gold 90 (75–105) (n=2)

**C3**: @10: L 1 (1–1), Gold 30 (23.75–32.75) (n=4); @20: L 2.5 (1.75–3), Gold 69 (61.5–96.25) (n=4); @30: L 4 (3.25–4.25), Gold 128 (111.25–136.75) (n=4); @40: L 4.5 (4.25–4.75), Gold 192 (157.5–226.5) (n=2)

## Geldflüsse je 100 Eingaben (gepoolt)

**C0**: quest:guild +357.1, sale +181.5, income:other +10.5, loot:coins +7, service:bath -0.3, service:meal -1.4, service:lodging -6.6, quest:share_out -42.9, registration -62.7

**C1**: quest:guild +116.4, sale +9.8, income:other +3.1, loot:coins +0.6, service:travel -0.1, consumable:restore -0.1, supplies -0.1, service:bath -0.2, goods:other -0.3, service:other -1, skill_source -1.7, quest:share_out -2, service:meal -2.5, payment:other -2.5, service:healing -2.9, expense:other -3.4, service:lodging -5, gear -6.1, registration -30.3

**C2**: quest:guild +287.6, loot:coins +1.1, income:other +1.1, payment:other -0.4, supplies -0.6, service:other -0.9, service:lodging -1.5, service:meal -2.4, quest:share_out -15.5, skill_source -17.2, registration -42.9

**C3**: quest:guild +476.9, sale +11.6, service:other -1.7, supplies -5.2, goods:other -7.5, consumable:restore -11, service:lodging -12.1, quest:share_out -38.7, registration -46.2, skill_source -46.2

## Quests

| Kohorte | n | Lohn | XP | Questlevel − PC-Level bei Annahme | Level-Ups während Quest | Eingaben Annahme→Abschluss |
|---|---|---|---|---|---|---|
| C0 | 10 | – | – | 1.5 (0–2) | 4.5 (3.25–5.75) | 16 (11.75–18) |
| C1 | 171 | 40 (35–60) | 225 (115–225) | 0 (0–0) | 1 (1–1) | 7 (5–14) |
| C2 | 21 | 30 (30–90) | 115 (115–450) | 0 (0–0) | 1 (1–2) | 7 (5–11) |
| C3 | 9 | 115 (45–135) | 565 (225–600) | 0 (0–3) | 2 (1–2) | 8 (5–13) |

**C0** nach Familie/Typ: ?/dangerous n=3 Lohn – XP – qL 4; ?/minor n=2 Lohn – XP – qL 1; ?/standard n=5 Lohn – XP – qL 3

**C1** nach Familie/Typ: ?/dangerous n=3 Lohn 150 XP – qL 5; ?/minor n=88 Lohn 35 XP – qL 1; ?/standard n=30 Lohn 80 XP – qL 3; reach/minor n=23 Lohn 40 XP 115 qL 1; reach/standard n=1 Lohn – XP 600 qL 4; recover/minor n=18 Lohn 50 XP 170 qL 2; recover/standard n=8 Lohn 60 XP 375 qL 2

**C2** nach Familie/Typ: capture/standard n=1 Lohn 155 XP 600 qL 4; escort/standard n=1 Lohn 475 XP 1800 qL 12; head/standard n=1 Lohn 145 XP 600 qL 4; hunt/minor n=14 Lohn 30 XP 115 qL 1; hunt/standard n=1 Lohn 45 XP 150 qL 1; interrupt/standard n=2 Lohn 305 XP 1200 qL 8; open/standard n=1 Lohn 55 XP 150 qL 1

**C3** nach Familie/Typ: escort/standard n=2 Lohn 95 XP 525 qL 3.5; head/standard n=1 Lohn 145 XP 600 qL 4; hunt/minor n=2 Lohn 30 XP 115 qL 1; interrupt/standard n=1 Lohn 135 XP 600 qL 4; recover/minor n=1 Lohn 115 XP 565 qL 5; rescue/standard n=1 Lohn 135 XP 900 qL 6; supply/minor n=1 Lohn 45 XP 225 qL 2

## Klassen und Spielweise

**C0** Klassen: mage n=9 XP/Eing 61, Einn/100 542, Kämpfe/100 10.5, Tod 0.0

**C0** Quelle: archive n=4 XP/Eing 70, Quests/100 2.8, Einn/100 209; user n=5 XP/Eing 52, Quests/100 3.7, Einn/100 615

**C1** Klassen: mage n=33 XP/Eing 12, Einn/100 150, Kämpfe/100 5.5, Tod 0.18; rogue n=46 XP/Eing 6, Einn/100 79, Kämpfe/100 3.2, Tod 0.04; warrior n=34 XP/Eing 10, Einn/100 104, Kämpfe/100 5.2, Tod 0.09

**C1** Quelle: ai_natural n=80 XP/Eing 6, Quests/100 1.5, Einn/100 82; ai_user_sim n=26 XP/Eing 15, Quests/100 4.0, Einn/100 174; user n=7 XP/Eing 72, Quests/100 5.6, Einn/100 505

**C2** Klassen: mage n=4 XP/Eing 22, Einn/100 243, Kämpfe/100 4.6, Tod 0.0; rogue n=3 XP/Eing 12, Einn/100 143, Kämpfe/100 6.8, Tod 0.0; warrior n=4 XP/Eing 15, Einn/100 62, Kämpfe/100 4.9, Tod 0.0

**C2** Quelle: ai_natural n=11 XP/Eing 16, Quests/100 2.6, Einn/100 77

**C3** Klassen: mage n=1 XP/Eing 56, Einn/100 678, Kämpfe/100 8.7, Tod 0.0; rogue n=2 XP/Eing 22, Einn/100 291, Kämpfe/100 6.8, Tod 0.5; warrior n=1 XP/Eing 53, Einn/100 600, Kämpfe/100 7.5, Tod 0.0

**C3** Quelle: ai_natural n=4 XP/Eing 40, Quests/100 5.5, Einn/100 516

## Ausrüstung

| Kohorte | Läufe mit Ausrüstungskauf | Läufe mit Ausrüstungswechsel | Endgold ≥140 (F fein) | ≥260 (F überragend) | ≥480 (F außergewöhnlich) |
|---|---|---|---|---|---|
| C0 | 0/9 | 0 | 0.44 | 0.33 | 0.0 |
| C1 | 7/113 | 7 | 0.21 | 0.04 | 0.01 |
| C2 | 0/11 | 0 | 0.27 | 0.18 | 0.09 |
| C3 | 0/4 | 0 | 0.75 | 0.5 | 0.0 |

## Segmente nach Spielweise

| Segment | n | Eingaben | Endlevel | XP/Eingabe | Einnahmen/100 | Ausgaben/100 | Endgold | Spielmin/Eingabe | Realmin/Eingabe | Eingaben bis L5 | L9 | L11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| user_human | 7 | 36 (29.5–67) | 8 (7–10) | 72.03 (59.42–85.2) | 504.62 (403.7–560.47) | 95.24 (59.82–156.47) | 212 (155–247.5) | 21.5 (21.22–24.61) | 3.29 (2.12–5.07) | 25.5 (22–26.75) n=6 | 52 (40.5–58.5) n=3 | 66 (66–66) n=1 |
| ai_user_sim_C1 | 26 | 33 (25.5–67.5) | 3.5 (2.25–4.75) | 15.33 (9.78–20.23) | 174.23 (110.36–237.76) | 62.56 (44.83–86.22) | 76 (65–142.75) | 21.18 (13.19–28.7) | – | 41 (41–56) n=7 | – | – |
| ai_natural_C1 | 80 | 67 (36.75–76) | 3 (2–4) | 6.49 (2.08–13) | 82.43 (22.91–161.07) | 48.92 (32.43–85.27) | 62.5 (43.75–96.25) | 24.88 (17.29–39.01) | – | 41.5 (35.75–52.75) n=12 | – | – |
| ai_natural_C2 | 11 | 39 (25–47) | 4 (2.5–4) | 16.38 (11.67–22.03) | 76.92 (69.09–279.55) | 64.52 (48–93.07) | 60 (59.5–151) | 18.9 (10.79–26.03) | – | 29 (24.5–33.5) n=2 | 96 (96–96) n=1 | – |
| ai_knowing_C3 | 4 | 41.5 (37–47.75) | 6 (4.5–7.25) | 40.48 (24.73–53.83) | 516.22 (361.49–619.57) | 184.73 (145.27–202.5) | 204.5 (130–262.75) | 31.23 (24.98–33.6) | – | 35 (28–36) n=3 | – | – |

Geldflüsse je 100 Eingaben, gepoolt je Segment:

- **user_human**: quest:guild +466.3, sale +31.7, loot:coins +7.6, service:bath -1.8, service:healing -8.8, service:lodging -15.5, payment:other -22, skill_source -35.2, registration -41.1
- **ai_user_sim_C1**: quest:guild +181.5, sale +18.9, loot:coins +0.6, consumable:restore -0.1, service:bath -0.2, goods:other -0.3, service:meal -1.8, service:healing -2.1, service:lodging -5.9, registration -45.5
- **ai_natural_C1**: quest:guild +80.8, sale +6.5, income:other +4, loot:coins +0.2, consumable:restore -0.1, service:travel -0.1, service:bath -0.1, supplies -0.1, goods:other -0.4, service:other -1.3, payment:other -1.8, quest:share_out -2.5, service:healing -2.6, service:meal -2.8, service:lodging -4.1, expense:other -4.3, gear -7.8, registration -26.5
- **ai_natural_C2**: quest:guild +287.6, loot:coins +1.1, income:other +1.1, payment:other -0.4, supplies -0.6, service:other -0.9, service:lodging -1.5, service:meal -2.4, quest:share_out -15.5, skill_source -17.2, registration -42.9
- **ai_knowing_C3**: quest:guild +476.9, sale +11.6, service:other -1.7, supplies -5.2, goods:other -7.5, consumable:restore -11, service:lodging -12.1, quest:share_out -38.7, registration -46.2, skill_source -46.2

## Lange Läufe

| Pfad | Kohorte | Build | Quelle | Klasse | Eingaben | Level | XP | Endgold | Quests | Kämpfe | Tod | Ausr.-Käufe | Wechsel |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| archiv/user-20261104-162404/originals/events.json | C0 | 155 | archive | mage | 33 | 7 | 2365 | 87 | 1 | 3 | 0 | 0 | 0 |
| archiv/user-20261105-050449/originals/events.json | C0 | 157 | archive | mage | 34 | 7 | 2310 | 280 | 1 | 3 | 0 | 0 | 0 |
| archiv/user-20261106-072640/originals/events.json.gz | C0 | 159 | archive | mage | 38 | 8 | 3290 | 112 | 1 | 4 | 0 | 0 | 0 |
| archiv/user-20261118-011503/originals/phase_c_events.json | C0 | 202 | archive | mage | 20 | 4 | 780 | 30 | 0 | 2 | 0 | 0 | 0 |
| user-20261122-161817-205/originals/events.json | C0 | 205 | user | mage | 29 | 6 | 1500 | 472 | 1 | 3 | 0 | 0 | 0 |
| user-20261126-085419-218/originals/avereth-events.json | C0 | 218 | user | mage | 47 | 10 | 5495 | 380 | 2 | 5 | 0 | 0 | 0 |
| user-20261128-163231-265/originals_266/avereth-events.json.gz | C0 | 266 | user | mage | 36 | 6 | 1794 | 182 | 2 | 4 | 0 | 0 | 0 |
| user-20261129-173129-270/originals/events.json | C0 | 270 | user | mage | 23 | 5 | 1410 | 60 | 0 | 3 | 0 | 0 | 0 |
| user-20261130-195255-277/originals/events.json | C0 | 277 | user | mage | 27 | 5 | 1061 | 116 | 1 | 3 | 0 | 0 | 0 |
| user-20261202-141141-283/originals/events.json | C1 | 283 | user | mage | 21 | 2 | 115 | 75 | 1 | 1 | 1 | 0 | 0 |
| user-20261202-204327-283/originals/events.json | C1 | 283 | user | mage | 27 | 6 | 2025 | 132 | 2 | 2 | 0 | 0 | 0 |
| openrouter-20261204-abc-reisearchitektur/B-284-seed285/avereth-events.json.gz | C1 | 284 | ai_natural | rogue | 32 | 3 | 300 | 59 | 1 | 0 | 0 | 0 | 0 |
| openrouter-20261204-abc-reisearchitektur/B-284-seed286/avereth-events.json.gz | C1 | 284 | ai_natural | rogue | 38 | 3 | 520 | 120 | 2 | 3 | 0 | 0 | 0 |
| openrouter-20261204-abc-reisearchitektur/A-285-seed285/avereth-events.json.gz | C1 | 285 | ai_natural | rogue | 37 | 1 | 0 | 46 | 0 | 0 | 0 | 0 | 0 |
| openrouter-20261204-abc-reisearchitektur/A-285-seed286/avereth-events.json.gz | C1 | 285 | ai_natural | rogue | 25 | 1 | 0 | 40 | 0 | 0 | 0 | 0 | 0 |
| openrouter-20261204-abc-reisearchitektur/C-open-seed285/avereth-events.json.gz | C1 | 285 | ai_natural | rogue | 36 | 1 | 60 | 0 | 0 | 1 | 0 | 1 | 1 |
| openrouter-20261204-abc-reisearchitektur/C-open-seed286/avereth-events.json.gz | C1 | 285 | ai_natural | rogue | 35 | 1 | 0 | 16 | 0 | 0 | 0 | 0 | 0 |
| openrouter-20261204-abc2-langlauf/A2-seed285/avereth-events.json.xz | C1 | 285 | ai_natural | rogue | 149 | 4 | 810 | 60 | 2 | 4 | 0 | 0 | 0 |
| openrouter-20261204-abc2-langlauf/A2-seed286/avereth-events.json.xz | C1 | 285 | ai_natural | rogue | 144 | 3 | 550 | 114 | 1 | 6 | 0 | 0 | 0 |
| openrouter-20261204-abc2-langlauf/C2-seed285-abbruch/avereth-events.json.xz | C1 | 285 | ai_natural | rogue | 44 | 2 | 250 | 70 | 1 | 2 | 0 | 0 | 0 |
| openrouter-20261204-abc2-langlauf/C2-seed285b/avereth-events.json.xz | C1 | 285 | ai_natural | rogue | 158 | 2 | 175 | 10 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261204-abc2-langlauf/C2-seed286/avereth-events.json.xz | C1 | 285 | ai_natural | rogue | 154 | 2 | 115 | 53 | 1 | 0 | 0 | 0 | 0 |
| openrouter-20261204-abc2-langlauf/CM-seed285/avereth-events.json.xz | C1 | 285 | ai_natural | rogue | 147 | 3 | 460 | 117 | 2 | 2 | 0 | 0 | 0 |
| openrouter-20261204-abc2-langlauf/CM-seed286/avereth-events.json.xz | C1 | 285 | ai_natural | rogue | 141 | 3 | 405 | 85 | 1 | 3 | 0 | 0 | 0 |
| openrouter-20261205-opt-reise/C2-seed289/avereth-events.json.xz | C1 | 285 | ai_natural | rogue | 152 | 2 | 175 | 70 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261205-opt-reise/C2-seed290-abbruch145/avereth-events.json.xz | C1 | 285 | ai_natural | rogue | 137 | 2 | 295 | 78 | 1 | 2 | 0 | 0 | 0 |
| openrouter-20261205-opt-reise/K1-seed287-explorativ/avereth-events.json.xz | C1 | 285 | ai_natural | rogue | 143 | 3 | 560 | 100 | 2 | 3 | 0 | 0 | 0 |
| openrouter-20261205-opt-reise/K1-seed288-explorativ/avereth-events.json.xz | C1 | 285 | ai_natural | rogue | 146 | 3 | 400 | 55 | 2 | 1 | 0 | 0 | 0 |
| openrouter-20261205-opt-reise/K2-seed289/avereth-events.json.xz | C1 | 285 | ai_natural | rogue | 147 | 2 | 274 | 58 | 0 | 3 | 0 | 0 | 0 |
| openrouter-20261205-opt-reise/K2-seed290/avereth-events.json.xz | C1 | 285 | ai_natural | rogue | 155 | 1 | 0 | 19 | 0 | 0 | 0 | 1 | 0 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/A0-24042/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 75 | 4 | 835 | 73 | 2 | 3 | 0 | 1 | 1 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/A0-24046/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 64 | 5 | 1060 | 97 | 2 | 5 | 0 | 0 | 0 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/A0-24049/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 62 | 7 | 2220 | 122 | 2 | 5 | 0 | 0 | 0 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/K1-24041b/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 69 | 2 | 285 | 75 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/K1-24042/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 70 | 5 | 1054 | 59 | 3 | 4 | 0 | 2 | 1 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/K1-24046/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 52 | 1 | 0 | 30 | 0 | 0 | 0 | 0 | 0 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/K1-24049/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 67 | 3 | 465 | 60 | 1 | 3 | 0 | 0 | 0 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/K2-24041/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 79 | 1 | 0 | 13 | 0 | 0 | 0 | 0 | 0 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/K2-24042/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 76 | 5 | 1155 | 149 | 1 | 2 | 0 | 1 | 0 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/K2-24046/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 26 | 2 | 175 | 65 | 1 | 2 | 1 | 0 | 0 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/K2-24049/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 76 | 4 | 845 | 94 | 2 | 5 | 0 | 0 | 0 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/K3-24041b/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 73 | 2 | 175 | 47 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/K3-24042/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 26 | 2 | 235 | 55 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/K3-24042b/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 63 | 5 | 1390 | 122 | 3 | 2 | 0 | 0 | 0 |
| openrouter-20261207-claude-k1-abschluss/kampagnen/K3-24046b/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 69 | 5 | 1320 | 265 | 5 | 4 | 0 | 0 | 0 |
| openrouter-20261207-codex-ab-architektur/ausgang/A0-19013-r1/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 67 | 2 | 250 | 60 | 1 | 2 | 0 | 0 | 0 |
| openrouter-20261207-codex-ab-architektur/ausgang/A0-19014/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 50 | 4 | 640 | 72 | 2 | 2 | 0 | 0 | 0 |
| openrouter-20261207-codex-ab-architektur/ausgang/A0-19015/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 53 | 1 | 0 | 24 | 0 | 0 | 0 | 0 | 0 |
| openrouter-20261207-codex-ab-architektur/ausgang/A0-19018-r1/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 78 | 1 | 0 | 30 | 0 | 0 | 0 | 0 | 0 |
| openrouter-20261207-codex-ab-architektur/ausgang/B0-19013/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 73 | 3 | 440 | 105 | 2 | 3 | 0 | 0 | 0 |
| openrouter-20261207-codex-ab-architektur/ausgang/B0-19014-r1/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 75 | 3 | 575 | 56 | 1 | 4 | 0 | 0 | 0 |
| openrouter-20261207-codex-ab-architektur/ausgang/B0-19015-r1/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 76 | 4 | 600 | 49 | 1 | 3 | 0 | 0 | 0 |
| openrouter-20261207-codex-ab-architektur/ausgang/B0-19018/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 58 | 1 | 0 | 28 | 0 | 0 | 0 | 0 | 0 |
| openrouter-20261207-codex-ab-architektur/folgeprobe/B1-19018-folge/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 74 | 4 | 722 | 80 | 2 | 3 | 0 | 0 | 0 |
| openrouter-20261207-codex-ab-architektur/gegenprobe/A1-19015/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 59 | 3 | 420 | 0 | 0 | 1 | 0 | 0 | 0 |
| openrouter-20261207-codex-ab-architektur/gegenprobe/A1-19018/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 57 | 2 | 290 | 0 | 2 | 1 | 0 | 2 | 1 |
| openrouter-20261207-codex-ab-architektur/gegenprobe/B1-19015/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 26 | 1 | 0 | 30 | 0 | 1 | 1 | 0 | 0 |
| openrouter-20261207-codex-ab-architektur/gegenprobe/B1-19018/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 67 | 4 | 967 | 147 | 3 | 5 | 0 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/gegenproben/P2-K13-R-24061/20261210-040642Z-nt_p2_rogue/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 77 | 5 | 1000 | 96 | 2 | 2 | 0 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/gegenproben/P2-K13-W-24063/20261210-041603Z-nt_p2_warrior/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 73 | 1 | 90 | 14 | 0 | 2 | 0 | 0 | 1 |
| openrouter-20261210-architektur-naturtest/kampagnen/gegenproben/P2-K14-M-24069/20261210-045642Z-nt_p2_mage/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 27 | 3 | 515 | 75 | 1 | 3 | 1 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/gegenproben/X-D-31103/20261210-023112Z-nt_d_hunt/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 20 | 2 | 210 | 30 | 0 | 3 | 0 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/gegenproben/X-D-31104/20261210-023738Z-nt_d_hunt/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 22 | 2 | 175 | 60 | 1 | 2 | 1 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/phase1/P1-D-31007-T1/20261210-014924Z-nt_d_hunt/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 20 | 1 | 0 | 45 | 0 | 0 | 0 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/phase1/P1-D-31009/20261210-013136Z-nt_d_hunt/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 21 | 2 | 175 | 60 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/phase1/P1-E-31008/20261210-013156Z-nt_e_dungeon/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 22 | 1 | 0 | 30 | 0 | 0 | 0 | 0 | 1 |
| openrouter-20261210-architektur-naturtest/kampagnen/phase1/P1-G-31012/20261210-013952Z-nt_g_object/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 22 | 2 | 225 | 75 | 1 | 0 | 0 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/phase1/P1-G-31015/20261210-014323Z-nt_g_object/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 22 | 3 | 405 | 85 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/phase2/P2-M-24042/20261210-031149Z-nt_p2_mage/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 60 | 5 | 1235 | 192 | 3 | 4 | 0 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/phase2/P2-M-24051-T1/20261210-043007Z-nt_p2_mage/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 76 | 3 | 355 | 68 | 1 | 4 | 0 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/phase2/P2-M-24059/20261210-034807Z-nt_p2_mage/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 76 | 3 | 555 | 53 | 1 | 4 | 0 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/phase2/P2-R-24046/20261210-031219Z-nt_p2_rogue/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 66 | 4 | 885 | 190 | 3 | 2 | 0 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/phase2/P2-R-24053-T1/20261210-034907Z-nt_p2_rogue/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 77 | 2 | 175 | 60 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/phase2/P2-W-24041/20261210-031119Z-nt_p2_warrior/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 28 | 2 | 175 | 65 | 1 | 2 | 1 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/phase2/P2-W-24049/20261210-031949Z-nt_p2_warrior/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 42 | 4 | 805 | 142 | 2 | 2 | 0 | 0 | 0 |
| openrouter-20261210-architektur-naturtest/kampagnen/phase2/P2-W-24057-T1/20261210-041847Z-nt_p2_warrior/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 71 | 4 | 925 | 27 | 0 | 8 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/abgebrochen/M3-M-32059/20261210-195951Z-nt_p2_mage_hud/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 37 | 5 | 1405 | 55 | 1 | 4 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/abgebrochen/M3-R-32061/20261210-200022Z-nt_p2_rogue_hud/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 41 | 2 | 210 | 65 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/phase1/M1-G-31012/20261210-152123Z-nt_g_object_hud/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 22 | 1 | 0 | 30 | 0 | 0 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/phase3/M3-M-32045/20261210-163143Z-nt_p2_mage_hud/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 74 | 3 | 350 | 96 | 2 | 2 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/phase3/M3-M-32051/20261210-172852Z-nt_p2_mage_hud/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 73 | 2 | 290 | 82 | 2 | 1 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/phase3/M3-M-32059-T1/20261210-202437Z-nt_p2_mage_hud/avereth-events.json.xz | C1 | 287 | ai_natural | mage | 74 | 5 | 1205 | 213 | 3 | 5 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/phase3/M3-R-32043/20261210-163033Z-nt_p2_rogue_hud/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 76 | 4 | 685 | 178 | 2 | 4 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/phase3/M3-R-32049-T1/20261210-172952Z-nt_p2_rogue_hud/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 33 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/phase3/M3-R-32053/20261210-183420Z-nt_p2_rogue_hud/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 57 | 6 | 1575 | 165 | 3 | 5 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/phase3/M3-R-32061-T1/20261210-202508Z-nt_p2_rogue_hud/avereth-events.json.xz | C1 | 287 | ai_natural | rogue | 78 | 2 | 175 | 74 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/phase3/M3-W-32041-T1/20261210-172921Z-nt_p2_warrior_hud/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 57 | 4 | 800 | 158 | 3 | 2 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/phase3/M3-W-32041/20261210-161552Z-nt_p2_warrior_hud/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 35 | 2 | 285 | 0 | 1 | 1 | 0 | 1 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/phase3/M3-W-32047-T1/20261210-180429Z-nt_p2_warrior_hud/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 33 | 3 | 475 | 60 | 1 | 4 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/phase3/M3-W-32057/20261210-191856Z-nt_p2_warrior_hud/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 72 | 4 | 925 | 143 | 2 | 4 | 0 | 0 | 0 |
| openrouter-20261210-mechanik-naturtest/kampagnen/phase3/M3-W-32063/20261210-212047Z-nt_p2_warrior_hud/avereth-events.json.xz | C1 | 287 | ai_natural | warrior | 75 | 5 | 1395 | 155 | 3 | 5 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/abgebrochen/N2-W-42001/20261211-020107Z-nu_free_w/avereth-events.json.xz | C1 | 287 | ai_user_sim | warrior | 33 | 4 | 605 | 65 | 1 | 2 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/abgebrochen/N3-R-42005/20261211-032133Z-nu_free_r_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | rogue | 25 | 3 | 395 | 59 | 1 | 2 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/abgebrochen/P3-M-43003-N8-T3/20261211-070959Z-nu_free_m_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | mage | 33 | 2 | 190 | 50 | 1 | 2 | 1 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/abgebrochen/P3-M-43003-N8/20261211-063949Z-nu_free_m_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | mage | 31 | 3 | 305 | 72 | 1 | 3 | 1 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/abgebrochen/P3-M-43003/20261211-061947Z-nu_free_m_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | mage | 31 | 2 | 190 | 65 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/abgebrochen/P3-R-43002-N8/20261211-063929Z-nu_free_r_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | rogue | 28 | 3 | 570 | 60 | 1 | 2 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/abgebrochen/P3-R-43002/20261211-061927Z-nu_free_r_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | rogue | 27 | 2 | 175 | 80 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/abgebrochen/P3-W-43001/20261211-061907Z-nu_free_w_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | warrior | 20 | 2 | 175 | 65 | 1 | 2 | 1 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase1_nutzerprofil/N1-B-41001/20261211-005602Z-nu_s_recover/avereth-events.json.xz | C1 | 287 | ai_user_sim | rogue | 23 | 2 | 290 | 100 | 2 | 1 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase1_nutzerprofil/N1-B-41003/20261211-004506Z-nu_s_recover/avereth-events.json.xz | C1 | 287 | ai_user_sim | warrior | 22 | 4 | 710 | 110 | 2 | 1 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase1_nutzerprofil/N1-H-41003/20261211-005622Z-nu_s_hunt/avereth-events.json.xz | C1 | 287 | ai_user_sim | mage | 20 | 3 | 320 | 48 | 1 | 2 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase1_nutzerprofil/N1-H-41004/20261211-004731Z-nu_s_hunt/avereth-events.json.xz | C1 | 287 | ai_user_sim | warrior | 20 | 3 | 355 | 65 | 1 | 2 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase2/N2-M-42003/20261211-020147Z-nu_free_m/avereth-events.json.xz | C1 | 287 | ai_user_sim | mage | 77 | 4 | 895 | 69 | 1 | 6 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase2/N2-R-42002/20261211-020127Z-nu_free_r/avereth-events.json.xz | C1 | 287 | ai_user_sim | rogue | 70 | 5 | 1040 | 136 | 2 | 4 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase2/N2-W-42001-T1/20261211-021110Z-nu_free_w/avereth-events.json.xz | C1 | 287 | ai_user_sim | warrior | 71 | 7 | 2135 | 315 | 3 | 6 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase2/N3-M-42006/20261211-032153Z-nu_free_m_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | mage | 33 | 4 | 930 | 145 | 2 | 4 | 1 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase2/N3-R-42005-T1/20261211-033227Z-nu_free_r_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | rogue | 22 | 2 | 175 | 70 | 1 | 2 | 1 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase2/N3-W-42004/20261211-032113Z-nu_free_w_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | warrior | 68 | 5 | 1320 | 96 | 1 | 7 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase2/N4-M-42009/20261211-035414Z-nu_free_m_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | mage | 73 | 6 | 1515 | 186 | 4 | 4 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase2/N4-R-42008/20261211-035354Z-nu_free_r_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | rogue | 30 | 1 | 60 | 48 | 0 | 1 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase2/N6-R-42008/20261211-050932Z-nu_free_r_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | rogue | 49 | 4 | 655 | 106 | 2 | 2 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase2/N6-R-42010-T1/20261211-051536Z-nu_free_r_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | rogue | 75 | 4 | 950 | 294 | 3 | 4 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase3/P3-M-43003-N8-T1/20261211-064752Z-nu_free_m_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | mage | 60 | 6 | 1590 | 166 | 3 | 4 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase3/P3-R-43002-N8-T1/20261211-064710Z-nu_free_r_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | rogue | 61 | 3 | 595 | 59 | 1 | 4 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase3/P3-R-43002-N8-T3/20261211-070824Z-nu_free_r_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | rogue | 66 | 7 | 2110 | 240 | 4 | 6 | 0 | 0 | 0 |
| openrouter-20261211-nutzertest/kampagnen/phase3/P3-W-43001-N8/20261211-063909Z-nu_free_w_v3/avereth-events.json.xz | C1 | 287 | ai_user_sim | warrior | 75 | 5 | 1490 | 190 | 3 | 5 | 0 | 0 | 0 |
| user-20261212-025145-287/originals/events_02.json | C1 | 287 | user | mage | 69 | 10 | 4630 | 178 | 3 | 7 | 0 | 0 | 1 |
| user-20261212-092111-287/originals/events_02.json | C1 | 287 | user | warrior | 65 | 8 | 3363 | 242 | 3 | 5 | 0 | 0 | 0 |
| user-20261213-083903-288/snapshot_03/originals/events.json | C1 | 288 | user | mage | 91 | 11 | 6555 | 558 | 6 | 13 | 0 | 0 | 0 |
| user-20261214-180151-290/snapshot_02/avereth-events-[_Avereth Engine Test v4.png_,_Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms_] (1).json | C1 | 290 | user | mage | 32 | 8 | 3053 | 253 | 2 | 4 | 0 | 0 | 0 |
| user-20261215-024428-290/avereth-events-[_Avereth Engine Test v4.png_,_Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms_].json | C1 | 290 | user | mage | 36 | 10 | 4501 | 212 | 2 | 4 | 0 | 0 | 0 |
| openrouter-20261216-ui-naturtest/kampagnen/ivo.gz | C2 | 298 | ai_natural | mage | 110 | 9 | 3955 | 325 | 5 | 8 | 0 | 0 | 0 |
| openrouter-20261217-naturtest-305/kampagnen/phase_a/bero-a.gz | C2 | 305 | ai_natural | warrior | 40 | 4 | 655 | 60 | 1 | 3 | 0 | 0 | 0 |
| openrouter-20261217-naturtest-305/kampagnen/phase_a/bero-b.gz | C2 | 305 | ai_natural | warrior | 62 | 4 | 895 | 60 | 1 | 3 | 0 | 0 | 0 |
| openrouter-20261217-naturtest-305/kampagnen/phase_a/ivo-b.gz | C2 | 305 | ai_natural | mage | 39 | 4 | 775 | 59 | 1 | 4 | 0 | 0 | 0 |
| openrouter-20261217-naturtest-305/kampagnen/phase_a/ivo-c.gz | C2 | 305 | ai_natural | mage | 50 | 2 | 175 | 62 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261217-naturtest-305/kampagnen/phase_a/tavi-a.gz | C2 | 305 | ai_natural | rogue | 44 | 3 | 535 | 40 | 1 | 3 | 0 | 0 | 0 |
| openrouter-20261217-naturtest-305/kampagnen/phase_a/tavi-b.gz | C2 | 305 | ai_natural | rogue | 21 | 2 | 235 | 60 | 1 | 2 | 0 | 0 | 0 |
| openrouter-20261217-naturtest-305/kampagnen/phase_a/tavi-e.gz | C2 | 305 | ai_natural | rogue | 29 | 6 | 1800 | 505 | 1 | 0 | 0 | 0 | 0 |
| openrouter-20261217-naturtest-305/kampagnen/phase_b/B3-reise.gz | C2 | 305 | ai_natural | warrior | 20 | 1 | 0 | 50 | 0 | 0 | 0 | 0 | 0 |
| openrouter-20261217-naturtest-305/kampagnen/phase_b/B5b-dungeon.gz | C2 | 305 | ai_natural | warrior | 20 | 3 | 355 | 60 | 1 | 1 | 0 | 0 | 0 |
| openrouter-20261217-naturtest-305/kampagnen/phase_b/B6-fortsetzen.gz | C2 | 305 | ai_natural | mage | 31 | 4 | 750 | 240 | 2 | 0 | 0 | 0 | 0 |
| openrouter-20261218-naturtest-307k/kampagnen/A1-krieger-r.gz | C3 | 307 | ai_natural | warrior | 53 | 8 | 2815 | 261 | 3 | 4 | 0 | 0 | 0 |
| openrouter-20261218-naturtest-307k/kampagnen/A2-schurke.gz | C3 | 307 | ai_natural | rogue | 37 | 3 | 570 | 76 | 1 | 3 | 1 | 0 | 0 |
| openrouter-20261218-naturtest-307k/kampagnen/A3-magier-r3.gz | C3 | 307 | ai_natural | mage | 46 | 7 | 2575 | 268 | 3 | 4 | 0 | 0 | 0 |
| openrouter-20261218-naturtest-307k/kampagnen/A4-ersatz.gz | C3 | 307 | ai_natural | rogue | 37 | 5 | 1030 | 148 | 2 | 2 | 0 | 0 | 0 |
