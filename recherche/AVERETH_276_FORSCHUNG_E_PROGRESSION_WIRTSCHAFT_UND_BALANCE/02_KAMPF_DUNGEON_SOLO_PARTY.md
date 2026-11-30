# Beleg 02 · Kampf, Dungeon, Solo- und Gruppenbalance (Offline-Experimente auf .276)

**Forschung E · 30.11.2026 · Claude.** Produktstand `d2a4ba580d5c4f5113994746bf5f48b801e61443` (4.3.0-c.6.6.276), nur gelesen. Alle Kämpfe laufen durch die Produktfunktionen; die Simulationsbibliothek ergänzt nur Ablauf, Rast und Spielerpolitik. [Hauptbericht](../AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Rohdaten](daten/dungeon_results.json) · [Erzeugte Tabellen](daten/TABELLEN_DUNGEON.md) · [Reproduktion](README.md#reproduktion)

Kennzeichen: **IST** Code/Content · **NAT** natürlicher Spielbeleg · **SIM** eigene Offline-Simulation · **RECH** Rechnung · **HYP** Vorschlag.

## 1. Was die Simulation tut – und was nicht

| Baustein | Quelle |
|---|---|
| Figur, Level, Punkte, Klasse E | `tools/sim/combat.mjs character()` (Produktsimulator, F/E L1–29), Werte-Gewichte `tools/sim/balance/engine.mjs` (ausgewogen) |
| Ausrüstung | `itemProfile` über `E.gear()`: Starter (F common 10), fine, superior; E fine/common |
| Begleiter | `materialise` mit Vorlage `adventurer` (trainiert), wie Doran/Brenna/Sera/Tam in User21; Werte identisch zum User21-Export geprüft (Mage L3: 90 HP/120 MP; Warrior L3: 115 HP) |
| Gegner | `scaleCreature`, Rollen und Levelfenster je Etage nach `living.js spansFor`/`floorRun` (Anzahl und Level je Zyklus aus Spannen), Typ nach `rules.living.role_type` |
| Kampf | `initEncounter`/`runCombat` mit Partylinie, NPC-/Kreaturzügen (`npcTurn`, `lineTarget`), Haupt-/Nebenaktion, Tränke über `itemAction` |
| XP | Pool `defeat_xp` der Besiegten, gleich geteilt per `splitPool` auf Überlebende |
| Rast | `rules.recovery` (10 % HP, 15 % MP, 25 % STA je Stunde) bis Schwelle; ein PULSE-Fenster je Rastzug nach `rules.pulse` Dungeonzeile (15 %, relative Serie, Gefahr 30 %); Gefahr = nächster freier Minion der Ebene kommt (Paket B) |
| **Nicht abgebildet** | Hinterhalt/Stealth-Eröffnung (Rogue-Stärke!), Gelände/Deckung außer Sidestep, Verhandlung/Kapitulation, Flucht des Spielers, fremde Gruppen in derselben Etage, Fallen, First Strike (Eröffnung als `engage`), Erzählung |

**Spielerpolitik (taktisch):** Trank oder Verteidigung unter 40 % HP; Ressourcentrank unter 15 %; Flächenangriff bei zwei oder mehr Gegnern; sonst stärkster zulässiger Einzelangriff auf das schwächste Ziel. Rastpolitik „needed“: rasten, wenn HP < 70 % oder Hauptressource < 50 %, bis +20/+30 Prozentpunkte (höchstens 8 h je Rast). Varianten in §6.

**Profile:** *rookie* = Startkit, P1. *developed* = AoE-Kit, P2/P3, zwei gelernte Pooltechniken P2, F-fine-Ausrüstung. *strong* = wie developed, P3, superior Waffe, fine Rüstung. *E* = E-fine, P4, normale E-Klasse.

**Stichprobe:** 60 Expeditionen je Zelle (E-Ebenen 40), jede mit eigener Zyklusziehung der Slots. Deterministisch und reproduzierbar. Die Ergebnisse kippen oft scharf (ein Gegner mehr: 100 → 0 %); Einzelzellen sind deshalb Richtungen, keine Erfolgsquoten des freien Spiels.

## 2. Validierung am natürlichen User21-Lauf (NAT ↔ SIM)

| | User21 (natürlich, Glimmerdeep F1) | SIM (gleiche Gruppe, 60 Zyklen) |
|---|---|---|
| Gruppe | PC Mage L1, Doran Mage L3, Brenna Warrior L3, Sera/Tam Rogue L3 | identisch materialisiert |
| Kämpfe | 3 (3 Käfer L2–4, 2 Schleime L4–5, Königin L6 Boss 120 HP / ATK 22) | 3 je Zyklus |
| Runden gesamt | 2 + 2 + 1 = 5 (Boss in Runde 1) | Ø 4,4 |
| Schaden an der Gruppe | 5 + 3 + 11 + 19 = 38 HP von ~485 | End-HP PC 100 % |
| XP je Person | 108 + 108 + 180 = 396 (Pool 1.980 /5) | Ø 361–465 |
| Rast | keine | keine nötig |

Die Simulation trifft den natürlichen Verlauf in Größenordnung und Struktur. Ursache des schnellen Bosstods (IST): Fünf Akteure verursachen in einer Runde 47 + 19 + 23 + 19 + 36 = 144 Schaden; der Boss hat 120 HP und genau einen Zug pro Runde. Er greift den letzten Angreifer bzw. den nächsten Gegner an (`lineTarget`), nicht gezielt den Schwächsten.

### 2b. Validierung an den fünf natürlichen Solo-Räumungen (Experiment V)

Natürlich (Beleg 06): Fünf Mage-Läufe (User08, 12, 15, 18, 20) räumten eine F1-Etage **solo ab L1/L2**, mit **1–2 Rasten** (120–300 Spielminuten), tiefster HP-Stand 15–64 von ~80, keine Tränke, Ende auf **L5** vor der Abgabe. Entscheidend: Sie stiegen **innerhalb der Etage** auf (L1 → L3 nach dem ersten Kampf, Doppelaufstiege in 12 von 33 Fällen).

Die Grundmatrix (A) hält das Level je Expedition fest. Mit Aufstieg zwischen den Kämpfen (`grow`: tatsächlich gewonnene XP, Produktschwellen, keine Auffüllung) ergibt sich für einen **L1-Rookie-Mage solo mit Rast** ([Rohdaten](daten/grow_results.json)):

| Etage | festes Level | mit Aufstieg | Rasten / Std. (mit Aufstieg) | Endlevel | natürlich |
|---|---|---|---|---|---|
| Glimmerdeep F1 | 63 % | **100 %** | 1,4 / 7,2 | 6,0 | (nur Gruppe User21) |
| Old Crown F1 | 63 % | **88 %** | 1,6 / 8,8 | 5,0 | 3/3 geräumt (User08, 18, 20) |
| Mossback F1 | 13 % | **40 %** | 2,0 / 12,2 | 5,0 | 2/2 geräumt (User12, 15) |

Ohne Rast scheitert der Rookie in allen Varianten (0 %), auch natürlich wurde vor der Wächterbegegnung meist gerastet. Warrior/Rogue-Rookies (nicht natürlich belegt): Glimmerdeep 47/20 %, Old Crown 57/15 %, Mossback 13/2 %.

**Bewertung:** Die Simulation reproduziert das natürliche Muster (Rastzahl, Endlevel) und ist eher **pessimistisch** (Mossback 40 % gegen 2/2 natürliche Räumungen: natürliche Spieler eröffnen mit First Strike, wählen Distanz und investieren fast alle Punkte in INT). Für die Modellvergleiche zählt die Richtung; absolute Quoten sind untere Schätzungen. Unter M1 räumt der L1-Mage Glimmerdeep weiter zu 100 % (2,6 Rasten, Endlevel 7,2), Old Crown 88 %, Mossback 35 %.

**Konsequenz für das Nutzerziel:** Schon ein **L1-Neuling** schafft eine F1-Etage solo – genau mit Rast als zentraler Ressource. Ein „starker, angemessen entwickelter F-Rank“ liegt deutlich darüber; für ihn sind die heutigen F1-Etagen **zu leicht**. Das Ziel betrifft daher weniger die F1-Etagen als **fehlende Etagen für die obere F-Hälfte** (§3, Befund 3).

## 3. Solo auf dem heutigen Content (Experiment A)

Räumquote der ganzen F1-Etage in %, **ohne Rast / mit Rast (+2 Tränke)**, in Klammern mittlere Zahl der Rasten / Raststunden bei Rastpolitik:

| Glimmerdeep F1 | L1 rookie | L3 rookie | L5 rookie | L5 developed | L7 developed | L7 strong | L9 developed |
|---|---|---|---|---|---|---|---|
| Warrior | 0/15 (1,4/6 h) | 12/48 (0,7/2 h) | 62/88 | 100/100 (0,1/0 h) | 100/100 | 100/100 | 100/100 |
| Mage | 0/72 (1,6/8 h) | 47/100 (1,2/5 h) | 100/100 | 100/100 (0,3/1 h) | 100/100 | 100/100 | 100/100 |
| Rogue | 0/0 | 0/33 | 17/75 | 88/100 (0,4/1 h) | 100/100 | 100/100 | 100/100 |

| Mossback F1 | L1 rookie | L3 rookie | L5 rookie | L5 developed | L7 developed | L7 strong | L9 developed |
|---|---|---|---|---|---|---|---|
| Warrior | 0/2 | 0/25 | 12/73 | 57/93 (0,9/3 h) | 98/100 (0,5/1 h) | 100/100 | 100/100 |
| Mage | 0/10 | 0/63 | 33/100 | 45/98 (1,4/6 h) | 98/100 (0,9/3 h) | 100/100 | 100/100 |
| Rogue | 0/0 | 0/3 | 2/43 | 10/87 (1,4/6 h) | 50/100 (1,2/4 h) | 68/100 | 95/100 |

| Old Crown F1 | L1 rookie | L3 rookie | L5 rookie | L5 developed | L7 developed | L7 strong | L9 developed |
|---|---|---|---|---|---|---|---|
| Warrior | 0/17 | 12/62 | 78/90 | 100/100 | 100/100 | 100/100 | 100/100 |
| Mage | 0/67 | 60/100 | 100/100 | 100/100 | 100/100 | 100/100 | 100/100 |
| Rogue | 0/3 | 0/35 | 22/78 | 92/100 | 100/100 | 100/100 | 100/100 |

**Befunde (SIM):**

1. **Ein angemessen entwickelter F-Solist schafft die heutigen F1-Etagen schon ab L5–7.** Ab „developed L7“ braucht er bei Glimmerdeep und Old Crown praktisch **keine Rast und keinen Trank** (0–0,3 Rasten, ~0 Tränke). Das Nutzerziel „Rast und Tränke spielen eine sinnvolle Rolle“ ist für diesen Spielertyp heute **nicht erfüllt**; nur Mossback F1 (Goblins, Wächter L4–8) verlangt mittlere Rast.
2. **Für Neulinge (L1–3) entscheidet die Rast.** Ohne Rast 0–60 %, mit Rast 15–100 %. Ressourcenmanagement wirkt heute also fast nur am unteren Rand des F-Bands.
3. **Strukturursache (IST):** `rules.living.role_spans` legt Rollenfenster auf **0–60 % des Rangbands**: F-Minions L1–5, Wächter L4–8, Boss L5–9. Die obere F-Hälfte (L10–14) hat **keine Dungeonetage**; gleiches gilt für E (Minion 15–19, Wächter 18–22, Boss 20–24; L25–29 ohne passende Etage). Ein „starker F-Rank“ ist für alle vorhandenen F-Etagen überlevelt.
4. **Klassen:** Mage ist solo am stärksten (Reichweite: Nahkämpfer müssen erst schließen), Rogue am schwächsten. Seine echte Stärke (Hinterhalt mit garantiertem Krit ×1,5, Schleichen) ist hier nicht abgebildet; diese Lücke war schon in .262 offen.
5. **Tränke** (F-Heiltrank 30 HP) helfen messbar weniger als Rast: Bei L5 rookie Warrior Glimmerdeep 62 % → 82 % mit drei Tränken, 88 % mit Rast. Ein F-Trank heilt bei L7 (~175 HP) nur noch ~17 % – sein relativer Wert fällt innerhalb von F mit jedem Level.

## 4. Gruppengröße (Experiment D)

Räumquote · Kampfrunden der ganzen Etage · End-HP des PC (ohne Rast; Begleiter auf PC-Level mit Vorlagenausrüstung):

| Glimmerdeep F1 | solo | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Warrior L3 | 20 · 16,7 · 13 % | 100 · 8,7 · 59 % | 100 · 6,4 · 93 % | 100 · 5,1 · 97 % | 100 · 4,0 · 97 % |
| Mage L3 | 47 · 11,0 · 30 % | 100 · 7,7 · 83 % | 100 · 6,2 · 97 % | 100 · 5,4 · 98 % | 100 · 4,3 · 100 % |
| Rogue L3 | 0 | 95 · 8,6 · 34 % | 100 · 6,5 · 49 % | 100 · 4,9 · 63 % | 100 · 3,9 · 72 % |

| Mossback F1 | solo | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Warrior L3 | 0 | 65 · 10,6 · 30 % | 100 · 7,2 · 72 % | 100 · 6,2 · 81 % | 100 · 5,1 · 81 % |
| Mage L3 | 0 | 62 · 9,2 · 32 % | 98 · 7,6 · 80 % | 100 · 6,4 · 90 % | 100 · 5,5 · 98 % |
| Rogue L3 | 0 | 43 · 10,3 · 26 % | 90 · 7,3 · 32 % | 97 · 6,0 · 40 % | 100 · 5,2 · 45 % |

(Old Crown und L6: [Tabellen](daten/TABELLEN_DUNGEON.md).)

**Befunde:**

1. **Der zweite Kämpfer ist der größte Einzelhebel** (0–20 % → 65–100 %). Ab drei Personen ist jede F1-Etage auch für L3-Neulinge ohne Rast nahezu sicher; ab vier praktisch gefahrlos. Das deckt sich mit User21 und mit .261/.262.
2. **Warum (IST + RECH):**
   - *Aktionsökonomie:* Ein Boss hat einen Zug pro Runde, die Gruppe vier bis fünf. Das quadratische Lanchester-Gesetz (Kampfkraft ∝ Qualität × Anzahl²) beschreibt die Größenordnung.
   - *Zielwahl der Gegner (`lineTarget`):* Gegner greifen ihren letzten Angreifer oder den nächstgelegenen Gegner an. Nahkampfbegleiter stehen mit den Gegnern auf einer Linienposition; der Fernkämpfer-PC wird praktisch nie getroffen. Dadurch entsteht ohne Regel eine natürliche „Tank“-Rolle.
   - *Fokusfeuer:* Der PC fokussiert das schwächste Ziel, Begleiter verteilen ihre Angriffe nach Vergeltung/Nähe. Fokusfeuer ist hier **nicht** der treibende Faktor (Variante „stärkster zuerst“ ändert 0 Prozentpunkte, §6).
   - *Ressourcen:* Die Gruppe verteilt den Schaden auf ~4× mehr HP; Begleiter regenerieren bei der Rast gleich.
3. **XP je Person sinkt mit der Gruppengröße** (Glimmerdeep L6: 1.844 → 928 → 619 → 465 → 371). Der Lohn wird ebenfalls geteilt. Die Gruppe kompensiert das nur, wenn sie schwierigere Inhalte wählt (Beleg 05).

## 5. Sechs Balancemodelle im Vergleich (Experiment B)

Alle Modelle sind **Analysevarianten einer Etage**: gleiche Rollenfenster, keine Anpassung an PC oder Gruppe, keine PULSE-Änderung. Mittel über die drei F1-Etagen.

| Modell | Umsetzung in der Simulation |
|---|---|
| M0 Ist | heutige Slots |
| M1 verteilt | jede Minion-Begegnung ein zweites Mal in einem weiteren Abschnitt (gleiche Art und Spanne) |
| M1b klein, viele | vier Minion-Abschnitte mit je 1–2 Gegnern statt zwei mit 2–4 |
| M2 stärker | Minions als Elite (1–2), Wächter/Boss am oberen Ende ihrer Spanne |
| M3 Rollen | jede Minion-Gruppe mit einem Fernkämpfer (Goblin-Schamane-Körperplan), Wächter/Boss mit zwei Gefolgsleuten |
| M4 Ressource | M1 plus zwei kleine umherziehende Gruppen (Begegnungsdichte ↑, Rast bleibt so billig wie heute) |
| M5 Boss-Gefolge | Wächter/Boss mit zwei Minions der Etage im selben Kampf |
| M6 Kombination | M1 mit kleineren Zusatzgruppen (1–2) plus M5 |

**Solo, „strong“ L7 – ohne Rast / mit Rast** (Räumquote W/M/R; mit Rast zusätzlich Rasten · Stunden · Tränke · Tod):

| Modell | ohne Rast W/M/R | mit Rast W/M/R | Rasten | Std. | Tränke | Tod W/M/R |
|---|---|---|---|---|---|---|
| M0 Ist | 100/100/92 | 100/100/100 | 0,3 | 0,9 | 0,0 | 0/0/0 |
| M1 verteilt | 67/77/53 | 100/100/100 | 1,2 | 3,6 | 0,0 | 0/0/0 |
| M1b klein, viele | 100/100/86 | 100/100/100 | 0,6 | 1,5 | 0,0 | 0/0/0 |
| M2 stärker | 97/96/83 | 100/100/100 | 0,3 | 1,0 | 0,1 | 0/0/0 |
| M3 Rollen | 62/70/20 | 98/97/91 | 1,1 | 4,3 | 0,6 | 2/3/9 |
| M4 Ressource | 27/69/0 | 100/100/100 | 1,6 | 4,5 | 0,0 | 0/0/0 |
| M5 Boss-Gefolge | 93/86/72 | 99/96/93 | 0,3 | 0,9 | 0,4 | 1/4/7 |
| M6 Kombination | 66/73/36 | 99/97/89 | 1,0 | 2,8 | 0,3 | 1/3/11 |

**Solo, „developed“ L5 mit Rast** (W/M/R): M0 99/100/96 · M1 100/100/93 · M3 79/72/44 · M5 88/79/53 · M6 87/76/49; Rasten 0,7 → 1,8 (M1) → 2,4 (M4).

**Gruppen:** Gruppe aus 3 und 4 (developed L6) räumt in **jedem** Modell zu 100 %, ohne Rast, End-HP nahe 100 %. Runden für die Viergruppe: M0 4,1 · M1 6,8 · M4 9,0 · M6 6,8. Rookie-Viergruppe L3 ohne Rast: 95–100 %, nur M3 (Rogue-PC 77 %) und M5/M6 (84–88 %) fordern sie spürbar; mit Rast alle ≥ 95 %. Die natürliche User21-Gruppe räumt in allen Modellen 98–100 % (M3: Begleitertod in 15 % der Mossback-Zyklen).

**E-Ebenen (Richtungsprobe):** solo E24 mit Rast (W/M/R) Old Crown E2: M0 70/100/50, M1 38/98/78, M5 0/18/0, M6 0/5/0. Viergruppe E20: in allen Modellen 100 %. **Boss-Gefolge macht E-Etagen solo unschaffbar** – für F/E-Solo-Ziele ungeeignet in voller Stärke.

### Bewertung der Modelle (HYP auf SIM-Basis)

| Modell | Trifft Nutzerziel „starker Solist mit Rast/Tränken, Gruppe leicht“? | Klassen | Risiken |
|---|---|---|---|
| M1 verteilt | **Ja, am direktesten.** Ohne Rast scheitert der Solist oft, mit Rast sicher; 1–2 Rasten je Etage. Gruppe bleibt mühelos. | alle; Rogue am stärksten gefordert | mehr Züge/Abschnitte, mehr Modellaufrufe; Rast bleibt billig (U3-A), daher „Zeit“ statt Gefahr |
| M1b klein, viele | schwach: Kleingruppen sind leichter, nur mehr Rundenzeit | – | Länge ohne Spannung |
| M2 stärker | **Nein.** Kaum Effekt solo, gar keiner in Gruppen (Aktionsökonomie) | – | kein pauschaler Buff (ENT-33) |
| M3 Rollen | teilweise: verlangt Tränke und Taktik, differenziert Klassen | **Rogue** bricht ein (Nahkampf gegen Fernkämpfer ohne Hinterhalt) | Rogue-Schwäche erst nach Stealth-Abbildung beurteilbar |
| M4 Ressource | ja, stärker als M1; ohne Rast scheitern Warrior/Rogue fast immer | alle | sehr lange Etagen; Gefahr „Langeweile durch Länge“ |
| M5 Boss-Gefolge | teilweise: Tränke werden im Bosskampf relevant; Tod möglich | Rogue am stärksten betroffen | auf E-Etagen solo unschaffbar |
| M6 Kombination | **Ja, ausgewogen:** Rast ~1×, Tränke 0,3–1,4, Gruppe weiter sicher | Rogue 89 % strong / 49 % developed | wie M1 + M5; Dosis entscheidend |

**Empfehlung (HYP):** Für künftige oder neu etablierte Etagen **M1 als Grundrichtung**, punktuell **M5 in abgeschwächter Form (ein Gefolgsmann) nur beim Etagenboss**, und **M3 nur dort, wo die Art es trägt** (Schamanen bei Goblins, Geister bei Gräbern). M2 verwerfen. Bestehende Etagen behalten ihre Schwierigkeit (E-Fachentscheidung „Bestehende Dungeonprofile … behalten ihre Schwierigkeit“); neue Varianten entstehen über neue Etagen/Dungeons oder ausdrückliche Nutzerentscheidung.

## 6. Sensitivität gegenüber Spielerentscheidungen (Experiment H)

Solo „developed“ L5, Mittel der drei F1-Etagen; Räumquote · Tod · Rasten · Std. · Tränke ([Rohdaten](daten/sensitivity_results.json)):

| Variante | M0 Warrior | M0 Rogue | M1 Warrior | M1 Mage | M1 Rogue |
|---|---|---|---|---|---|
| Referenz | 100 · 0 · 0,4 · 1,4 · 0,3 | 100 · 0 · 1,0 · 3,7 · 0,4 | 99 · 1 · 1,4 · 4,3 · 0,3 | 100 · 0 · 1,8 · 6,8 · 0,3 | 93 · 7 · 2,0 · 8,0 · 0,6 |
| Rast erst < 40 % HP | 87 · 13 | 75 · 25 | 85 · 15 | 81 · 19 | 58 · 42 |
| Rast schon < 90 % HP | 100 · 0 · 1,3 · 3,2 | 100 · 0 · 1,6 · 5,2 | 100 · 0 · 2,6 · 6,4 | 100 · 0 · 2,7 · 9,3 | 100 · 0 · 3,1 · 10,4 |
| Einzelziel- statt AoE-Kit | 99 | 95 | 99 | 98 | 86 |
| Werte defensiv | 99 | 98 | 97 | 100 | 98 |
| Start ENGAGED | 99 · 0,1 Rasten | 98 | 99 | 99 | 97 |
| Fokus stärkster Gegner | ±0 | ±0 | ±0 | ±0 | ±0 |

**Befund:** Die wichtigste Spielerentscheidung ist **die Rastdisziplin**. Wer zu spät rastet, stirbt in M1 bei 15–42 % der Expeditionen; wer früh rastet, verliert nur Zeit. Genau diese Abwägung ist das gewünschte Ressourcenmanagement. Build-Entscheidungen (Kit, Werte, Startdistanz) verschieben um wenige Prozentpunkte; Fokusfeuer im heutigen Gegnerverhalten praktisch nicht.

## 7. Rast, PULSE und die Grenze ressourcenorientierter Modelle

- **IST/SIM:** Bei der festgelegten Dungeon-PULSE-Chance (U3-A/ENT-59: 15 %, Gefahr 30 % der offenen Fenster) wird eine Rast in **1–10 %** der Expeditionen unterbrochen (M0: < 1 %, M4: 5–10 %). Rast kostet also vor allem Spielzeit, kaum Risiko.
- **Folge:** „Ressourcenmanagement“ entsteht unter den geltenden Regeln über **Begegnungsdichte zwischen den Rasten** und **Bosskämpfe aus vollem Vorrat**, nicht über gefährliche Rast. Ein stärkerer Rastdruck bräuchte eine PULSE-/Rastregeländerung – ausdrücklich nicht Gegenstand dieser Forschung.
- **Mögliche regelkonforme Hebel (HYP, nicht beauftragt):** (a) Etagen ohne ruhigen Abschnitt zwischen zwei Begegnungen (Paarbegegnung), (b) Bossverstärkung durch Nachrücken nach Runden statt von Beginn an (`addCombatant`, existierender Engineweg), (c) sichtbare Zeitfolgen des Etagenzyklus (fremde Gruppen räumen Slots, Reset nach 3/4 Tagen) – existiert bereits, wirkt aber kaum auf eine einzelne Expedition.

## 8. Eignung der Modelle für Klassen und spätere Spezialisierungen (HYP)

| Klasse / Richtung | Stärkt | Leidet unter | Hinweis |
|---|---|---|---|
| Warrior (offense/defense) | M1, M5 (Flächenschlag gegen Gefolge, Rüstung gegen Abnutzung) | M3 (Fernkämpfer) | Defense-Richtung trägt Solo-Abnutzung am besten |
| Mage (arcane/control) | M1, M4 (Reichweite, MP-Regeneration auch beim Reisen) | M5 auf E | bereits stärkster Solist; Gefahr der Dominanz |
| Rogue (precision/mobility) | – (Hinterhalt nicht simuliert) | M3, M5, M6 | **Vor jeder Etagenänderung Rogue-Eröffnung aus Stealth natürlich prüfen**; sonst wird Rogue solo entwertet |
| spätere Spezialisierung | Rollen (M3) erzeugen Bedarf an Reichweite/Schutz/Kontrolle | – | M3 ist das Modell, das Spezialisierung belohnt – erst nach Rogue-Prüfung |

## 9. Grenzen

Keine Stealth-/Hinterhaltseröffnung, keine Spielerflucht, kein Gelände, keine Fallen, keine anderen Gruppen; Begleiter mit Vorlagenausrüstung; ein Policy-Spieler, kein Mensch. Die Modelle M1–M6 sind Inhaltsvarianten zur Analyse, keine Produktwerte. Natürliches Spiel kann die Kippunkte deutlich verschieben (Rogue, Eröffnung, Rückzug).
