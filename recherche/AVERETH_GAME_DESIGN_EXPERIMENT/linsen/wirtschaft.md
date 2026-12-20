# GD1 · Linse „Wirtschaft“ – Geld, Ausrüstung, Beute, Gegenstände

**Stand:** Produkt A0 4.3.0-c.6.6.324 (`/home/user/Claude-AI-RPG-Game/avereth-engine`), Planungsdokumente main (`scratchpad/main-docs`). Nur lesend geprüft. Alle Proben liegen unter `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/wirtschaft/` (p01–p08, Abschnitt 9). Kein Modellaufruf, keine Produktänderung.

**Kurzurteil aus Spielersicht:** Avereths Wirtschaft ist technisch sauber gebucht, aber spielerisch dünn. Gold kommt zu 92–98 % aus Gildenaufträgen. Ab etwa Stufe 6 ist Geld keine Entscheidung mehr, sondern ein Zähler. Wirklich teuer sind nur eine Waffe im E-Rang, Lernsteine und Meisterstücke. Beute ist fast reines Verkaufsgut: 1–4 % eines Auftrags je Kampf, ohne eigene Verwendung. Den Kreislauf „Jagen → Material → Ausrüstung“ gibt es nicht. Oberhalb von E bricht jede Preisreihe anders weg. Am meisten Spaß bei wenig Regelaufwand verspricht deshalb, **Beute mit Ausrüstung zu verbinden**: Das Material bestimmt, welche Wirkung ein bestelltes Stück bekommt, und die Art des Tötens bestimmt die Qualität des Materials. Dazu kommt **ein einziges Goldmaß je Rang**, damit das bis S trägt.

---

## 1 Wie es wirklich funktioniert

### 1.1 Einnahmen

| Quelle | Regel im Code | Größenordnung (Engine-Werte) |
|---|---|---|
| Start | `content/gear.json bootstrap.gold` = 50; Gildengebühr `rules.json guild.registration_fee_gold` = 20 | 30 G nach der Anmeldung |
| Gildenaufträge | `src/v4/quests/core.js:101–125 contractReward`: Lohnband nach Auftragsstufe `rules.json guild.reward.pay_bands` [bis Stufe, min, max] = [3,30,80] [7,90,180] [11,200,350] [14,350,600] [17,350,450] [21,400,550] [25,500,650] [29,600,800]; F/E-Raten `core.js:60–75` (Jagd 100 %, Räumung 110 %, Ziel 115 %, Fang 72 %, Treiben 68 % …, je Ring +3–6 %) | Jagd Ring 1, Umfang 0,5: L1 55 · L5 140 · L9 285 · L13 490 · **L15 355** · L20 425 · L29 625 G (Probe p02) |
| Kreaturenbeute | `src/v4/loot.js:55` Wert = `value_gold × 3^Rangindex`; `loot.js:143–148` Material je Körperplan (`content/monsters.json loot.anchors`) | Wolf F: Fell 8, Reißzahn 2 (1–3 Stück); Bär F: Fell 15, Klaue 3 (2–4) |
| Ankauf | `src/v4/counter.js:156–180 resale`: Material 75 % des Richtwerts (`:179`), Ausrüstung/Waren 50 % von min(Richtwert, Kaufpreis); Käufer: Beuteaufkäufer („loot“: tanner, furrier, Aufkäufer, `counter.js:33`), Gildenclerk (nur Monsterressourcen, `:163`), Kräuterhandel (Gift, Kraut), Arkanhandel (Kristall) | Wolf F je Kill ≈ 10 G, Eber ≈ 9, Bär ≈ 17 (p02) |
| Börsen | humanoide Monster `purse_gold` (Goblin 0–4, Oger 0–12), Personen `purse_cp_by_template` (Bürger 0–6, Bandit 0–12, Abenteurer 5–30) `loot.js:150, 189` | U37: 8 G Beutegold im gesamten Lauf |
| Sonderbeute | `special_rewards.js`; Tabelle `monsters.json loot.special.tiers`: Elite 25 %, Wächter erster Sieg 100 % (Wiederholung 35 %), Boss 100 % (60 %); Qualität fine/superior, selten exceptional; Material-Fund = 25 G „trade material, no effect“ | wenige Male je Rang |
| Ebenenfund | `loot.js:215–233`, `gear.json equipment_effects.floor_chance` 0,2 je Dungeonebene und Kampagne; Floodwatch/Night’s Due fest | einmalig |

**Belegte Verteilung:** Wirtschaftssimulation (`recherche/AVERETH_WIRTSCHAFTSSIMULATION/README.md` Kurzfazit 1): je 100 Eingaben ≈ 506 G Einnahmen, davon 466 aus Aufträgen, 40 aus Beute/Verkauf; Netto ≈ 381 G Überschuss. Fährte-Laufbahn „Spur, Sofortkäufer“ (`AVERETH_GESAMTBALANCING_F_E_CODEX/FRONTIER_II/F2-kasse.md`): Aufträge 5.305 G, verkaufte Ausrüstung 595 G, Rohstoffe **352 G** (≈ 5,5 %). U37 (`testrun_10b/user-20261218-221805-315/REVIEW.md` Z. 24): 50 − 20 + **8 Beutegold** + 620 Quest = 658 G.

### 1.2 Ausgaben

| Senke | Regel | Preise (Engine, p01/p08) |
|---|---|---|
| Waffen | `items.js:583 gearRetailPrice`: F-Liste `gear.json instances.weapon_prices.F` fine 140 / superior 260 / exceptional 480, common 80; E = F × 2,5 (`market_factors.E`); D+ nach Formel `valueOf` | F 80/140/260/480 · E 200/350/650/1200 |
| Schutz (Rüstung, Schild) | Richtwertkurve × F/E-Pilotfaktor fine 1,3 / superior 1,8 / exceptional 2,4 (`items.js:550–553`) | F Kettenhemd 64/94/158/250 · Leder 48/73/130/211 |
| Effektaufschlag | `items.js:554`: +40 G (bedingter Effekt), +75 G (dauernd), +140 G (Werkstattmuster), in E ×2 | Split Second E-Dolch 650 + 280 = **930 G** (U37) |
| Tränke | `items.js valueOf` 0,8 G/HP; `rules.json fe.economy.potion` = 1 | F Heilung 24, Mana 20, Ausdauer 15 · E 74/62/46 |
| Lehrmittel | `fe_market.js:70–88` (nur Arkanhandel) | Manual F 120 / E 240 · Skill Stone F 400 / E 800 |
| Dienste und Vorräte | `content/prices.json` | Bett 7, Mahlzeit 3, Bad 2, Wäsche 1, Wundversorgung 6 (30 % HP, `rules.json recovery.treatment_pct`) · Fackel 1, Ration 1, Pfeil 1, Seil 2 |
| Munition | `gear.json ammunition`; Rückgewinnung 50 % (common) × Gelände | Köcher 10–200, bessere Pfeile 3/6/12 |
| Gefährten | `party_rewards.js`: gleiche Anteile, halber Lohn oder fester Betrag | variabel |

**Es gibt keinen Unterhalt.** Rast ist überall kostenlos (`rules.json recovery.per_hour_pct` HP 10 %/h, MP 15 %/h, STA 50 %/h). Die bezahlte Herberge macht die Rast nur sicher (PULSE zieht in einer Unterkunft nichts Feindliches, `src/v4/pulse.js:183`). In der Fährte-Laufbahn kosten Unterkunft und Verpflegung **90 G über die ganze Karriere** (F2-kasse.md), also ≈ 1,6 % der Einnahmen.

### 1.3 Gegenstände, Qualität, Rang

- Qualität aus Namenswörtern (`gear.json instances.quality`): crude 0,75 / common 1 / fine 1,25 / superior 1,5 / exceptional 1,85 Leistung. F-Waffen (Markt): ATK 6/10/14/18/22, E (Handtabelle `e_weapon_values`): 8/14/20/25/31.
- Effekte: 14 F/E-Varianten (`gear.json equipment_effects.pool`), höchstens eine je Stück, superior 25 %, exceptional 100 % (`gear.js:68`). Werte sind **flach** (+2 Wert, +8 STA, +10 HP/MP, 4–5 % Widerstand, 5 % Kostenreduktion) und skalieren nicht mit dem Rang.
- Rangschloss: Ein Stück über dem eigenen Power-Rang darf man tragen, verkaufen und behalten, aber nicht benutzen (`items.js:726 rankRefusal`).
- Tränke sind seit Fährte (.315) eine **Nebenaktion** (`rules.json fe.belt`, `combat.js:1773`). Die Heilung beträgt 16 % der maximalen HP je Standardgabe (`fe.economy.healPct` 0,16, `items.js:749–755`), skaliert also mit der Figur. Der Text in `gear.json item_effects` („in a fight it is his main action“) ist veraltet.
- „Handwerk“: Der Planner kennt `activity craft` mit Materialverbrauch (`commands.js:1903–1911`, `world.js:3262–3266`). Die Engine verbraucht nur das Material. Was entsteht, erzählt die Geschichte; der Extractor legt es über den Namen an. Ein solches Stück bekommt die **Referenzkurve ohne Marktabgleich** (`items.js:436–446`; „only recorded, not aligned“). Probe: „fine wolf-fang dagger“ ATK 8, „runed bone sword“ (exceptional) ATK 12 – beide schwächer als der Startdolch mit ATK 10 (Abschnitt 9, p08b).
- Feilschen: Ein erzählter Nachlass ändert den Engine-Preis nicht (ENT-505). Ein Feilschwurf ist als „Stufe 4“ vorgemerkt und nicht gebaut.

---

## 2 Entscheidungen des Spielers – echte und scheinbare

### Echte Entscheidungen (heute vorhanden)

1. **Lehrmittel gegen Waffe** (ab ≈ L6): Manual 120 G plus mehrere Lesetermine, Stein 400 G sofort, oder ein Werkstattmuster für 270–400 G (FE-econ.md, „Eine Wahl für 400 Gold“). Der stärkste Machtsprung im F-Rang, eine echte Abwägung von Zeit und Geld.
2. **Die eine E-Waffe** (L15+): 930 G (Split Second, U37) bzw. Meisterstück 1.480 G. Das einzige Sparziel, das sich wie ein RPG-Kauf anfühlt.
3. **Leicht gegen schwer** (Stilwechsel der Rüstung): Ein Wechsel von leichter Rüstung (DEF 2) auf ein feines Kettenhemd (DEF 7, 94 G) dreht im Kampf gegen vier Wölfe L8 die Siegquote von 0 % auf 100 % (p04). Rüstung zählt gegen viele schwache Treffer weit mehr als die Waffe.
4. **Tränke** (seit belt): Ein Heiltrank für 24 G macht aus einer verlorenen Elite-Eber-Begegnung (2 % Sieg) eine gewonnene (98 %), drei Tränke kippen 4 Wölfe von 0 % auf 99 % (p04). Diese Entscheidung ist stark, aber nur in den ersten F-Stufen teuer.
5. **Bogenstart und Munition**: Pfeile kosten 1 G, die Rückgewinnung hängt vom Gelände ab. Eine kleine, gut verständliche Zusatzentscheidung (MUNITION_318).

### Scheinentscheidungen und Leerläufe

| Scheinentscheidung | Beleg |
|---|---|
| **Beute verkaufen** – immer alles, überall 75 %, keine Verwendung | `counter.js:179`; U36: 14 Federn und 6 Klauen ≈ 23 G Wert gegen 525 G für einen Fang (REVIEW U36 Z. 90/188) |
| **Wohin verkaufen** – Aufkäufer und Gildenclerk zahlen gleich | `counter.js:163, 179` |
| **Herberge** – 7 G bei 300–700 G Kasse; Rast ist ohnehin gratis | `prices.json`, `pulse.js:183` |
| **Feilschen** – ein erzähltes Gespräch ohne Wirkung | ENT-505; U37-20: 862 G im Beutel, Dolch 930 G, kein Verhandlungsweg |
| **Feine Waffe statt Startwaffe** – +4 ATK (140 G) ändert die Rundenzahl gegen drei Wölfe L8 nicht | p03: 7,00 Runden mit common, fine und superior; gegen den Elite-Eber −0,7 Runden und −10 % HP-Verlust |
| **Selbst gefertigte Ausrüstung** – erzählt gefertigte Stücke sind schwächer als Marktware gleichen Namens | `items.js:436–446`, p08b |
| **Geld sparen oder ausgeben in spätem E** – nichts mehr zu kaufen | F2-kasse.md: ab L22 kaufen 26/192 Sofortkäufer überhaupt noch Ausrüstung; Kasse wächst um ≈ 2.260 G |

**Diagnose:** Nach den ersten drei bis vier Aufträgen (ca. L5–6) ist Geld für alles Alltägliche überreichlich vorhanden: Ein Trank kostet dann 5–15 % eines Auftrags. Entscheidungen gibt es nur noch bei den wenigen Großanschaffungen. Bei U36 blieb Geld bis L14 gänzlich ungenutzt („759 Gold … Noch kein E-Aufstieg oder Handel“, REVIEW Z. 165). In der Wirtschaftssimulation zeigen 246 Kampagnen nach .287 **keinen einzigen Ausrüstungskauf** (README Kurzfazit 1); mit dem Fährte-Markt kaufen fast alle wieder (F2-kasse.md).

---

## 3 Wechselwirkungen mit anderen Systemen

| Verbindung | Heute | Bewertung |
|---|---|---|
| Kampf ↔ Gold | Gold kauft Tränke (Nebenaktion, sehr wirksam) und Ausrüstung (Wirkung schwellenhaft) | Kampfausgänge sind nahezu binär: 2 % gegen 98 % durch einen Trank (p04). Gold wirkt nur, wo es eine Schwelle verschiebt. |
| Kampf ↔ Beute | Automatische Beute nach Sieg; Art und Weise des Siegs ändern nichts | **Ungenutzt**: Fläche gegen Einzelziel, Fernkampf gegen Nahkampf und Hinterhalt hinterlassen dieselben Felle |
| Beute ↔ Aufträge | SUPPLY verlangt nur Proviant (`quests/families/field.js:127–133`) | Monsterteile sind für die Gilde wertlos |
| Beute ↔ Ausrüstung | keine Verbindung; `craft` verbraucht nur Material | **größte Lücke** |
| Gold ↔ Lernen | Manual, Stein, Lehrzeit (`fe_market.js`) | gut, die beste vorhandene Senke |
| Gold ↔ Rast/PULSE | Herberge = sichere Rast | schwach (Rast im Gildenhaus ist ebenfalls sicher) |
| Gold ↔ Atlas/Wissen | keine | U37-21 wünscht Gefahrenwissen für freie Jagd |
| Gold ↔ Party | Anteile, halber Lohn, fester Betrag | funktioniert und senkt die Einnahmen (WIRT-GPT-07) |
| Ausrüstung ↔ Passive | Effekte teilen die gemeinsamen Caps, belegen keinen Platz (Kanon §8) | gut gelöst |
| Ausrüstung ↔ Rang | Rangschloss; Effekte nur F/E | höherrangige Beute wird zum Sparziel, verliert aber oberhalb von E ihre Effekte |
| Werte ↔ Stufe | Waffenanteil am Rohschaden: L1 41 %, L8 25 %, L14 19 %, L22 14 % mit Startwaffe (p08c) | Die Waffe verliert mit dem Level an Gewicht. Ein flacher +2-Effekt sinkt von 5 % (L8) auf ≈ 2,5 % (L22). |

---

## 4 Skalierung über die Ränge (was ist jenseits von E definiert?)

**Freigegeben sind nur F und E** (PROG-02: D+ zurückgestellt). Die Formeln laufen technisch weiter. Probe p02/p07 zeigt, wohin:

| Rang (Mittelstufe) | Auftrag Jagd | Wolf-Kill Ankauf | Schwert fine / exc. | ATK fine / exc. | Heiltrank |
|---|---:|---:|---:|---:|---:|
| F (L8) | 285 | 10 | 140 / 480 | 14 / 22 | 24 |
| E (L22) | 510 | 28 | 350 / 1.200 | 20 / 31 | 74 |
| D (L37) | **700** | 82 | 420 / **580** | 21 / **29** | 150 |
| C (L52) | 700 | 244 | 702 / 962 | 27 / 37 | 255 |
| B (L67) | 700 | 730 | 1.056 / 1.472 | 33 / 46 | 384 |
| A (L82) | 700 | 2.188 | 1.482 / 2.090 | 39 / 55 | 543 |
| S (L97) | 700 | **6.562** | 1.980 / 2.772 | 45 / 63 | 726 |

Fünf Bruchstellen, jede mit eigener Ursache:
1. **Lohn friert ab L29 ein**: `bands.find(...) || bands.at(-1)` (`core.js:103`) gibt jedem Auftrag über L29 das Band [29, 600, 800]. Die Raten gelten nur bis L29 (`core.js:111`).
2. **Beute wächst ×3 je Rang** (`monsters.json loot.rank_value_factor` 3): Ein S-Wolf bringt 9,4 Aufträge.
3. **D-Waffen-Inversion**: D exceptional ATK 29 < E 31, Preis 580 < 1.200 (bekannt aus Forschung E §7 und Wirtschaftssimulation Kurzfazit 5).
4. **Effekte enden bei E**: `gear.js:22` erlaubt nur F/E, `gear.js:62` prägt Stücke anderer Ränge ohne Effekt. Ein D-Exceptional ist effektlos.
5. **Prozentheilung nur F/E** (`items.js:753`): Ab D heilt der Trank pauschal (D: 75 HP).

Dazu kommt die **F→E-Delle**: L14 490 G → L15 355 G (PROG-12, zurückgestellt). In Einheiten eines Goldmaßes G(R) = 285 × 2,5^R (ENT-112, ×2,5) liegen F- und E-Ausrüstung exakt gleich (fine 0,49 G, exceptional 1,68 G), der E-Lohn aber nur bei 0,72 G (p07). Ab D fallen alle Reihen auseinander (0,01–0,39 G).

**Fazit:** Es gibt zwei handkalibrierte Ränge und keine gemeinsame Kurve. Jede neue Mechanik dieser Linse muss deshalb ihre Rangregel selbst mitbringen.

---

## 5 Schwachstellen mit Belegen

| ID | Schwachstelle | Beleg | Schwere |
|---|---|---|---|
| W1 | **Gold verliert ab ≈ L6 seine Bedeutung**; bis E-Ende häufen sich je nach Spielweise 1.550–5.700 G | U36 759 G ungenutzt; Fährte-Endkasse (Mediane je Variante und Spielweise) 1.551–5.714 G, Sofortkäufer im A0-Stand ≈ 3.400 G (F2-kasse.md); 246 Kampagnen ohne Ausrüstungskauf nach .287 (WIRTSCHAFTSSIMULATION) | hoch |
| W2 | **Beute ist Verkaufsgut ohne Spannung**: 1–4 % eines Auftrags je Kampf, keine Verwendung | p02/p08: 4 Wölfe = 40 G Ankauf gegen 380 G Auftrag; Rohstoffe 5,5 % der Einnahmen (F2-kasse.md) | hoch |
| W3 | **Kein Kreislauf Jagd → Material → Ausrüstung**; erzählte Fertigung erzeugt schwächere Stücke als der Markt | `commands.js:1903`, `items.js:436–446`, p08b | hoch |
| W4 | **Skalierung über E bricht an fünf Stellen** | Abschnitt 4, p02/p07 | hoch (vor D) |
| W5 | **Auftragslohn ist vom Aufwand entkoppelt**: 525 G und 2.700 XP für 350 Reiseminuten und eine 90,9-%-Probe, gegenüber 145 G für eine Dungeonkönigin | U36 REVIEW Z. 188; Fährte senkt Fang auf 72 % (core.js:61), der Grundfehler bleibt: Wurf und Risiko zählen nicht | mittel |
| W6 | **Kleine Ausrüstungsschritte wirken kaum**; flache Effekte schrumpfen mit dem Level | p03 (Wölfe: 7,00 Runden für alle Waffenqualitäten); p08c Waffenanteil 25 % → 14 % | mittel |
| W7 | **Feilschen ist wirkungslos**, obwohl der Spieler es gerade bei knapper Kasse will | ENT-505; U37-20 | mittel |
| W8 | **F→E-Einkommensdelle** −28 % beim Aufstieg | p02: L14 490 → L15 355; PROG-12 | niedrig–mittel |
| W9 | **Unterhalt und Dienste ohne Gewicht** (bewusst, Kanon); damit fehlt jede kleine Alltagsentscheidung um Geld | 90 G Lebenshaltung je Karriere (F2-kasse.md) | niedrig |
| W10 | **Verbrauchsgüter sind einförmig**: drei Tränke, eine Schriftrolle (ohne Engine-Preis, `priceOf` null für `attack`), Pfeile; keine Öle, Bomben, Vorbereitungsgüter | `gear.json item_effects`, p01 | mittel |
| W11 | **Spannung zwischen Kanon und Code**: Kanon §8 „Keine Preisaufschläge für Effekte“, der Code addiert 40/75/140 G (×2 in E) seit Fährte .315 | `02_DESIGN_KANON.md` Z. 340; `items.js:554` | niedrig (klären) |
| W12 | **Kampfergebnis nahezu deterministisch** (Varianz ±10 %): Gold kippt Schwellen und verbessert nicht stufenlos | p03/p04: viele Szenarien mit festen Runden (7,00 / 8,0), Siegquoten 0 % oder 99 % | mittel (Kampflinse) |

---

## 6 Kanon-Schranken und frühere Entscheidungen

| Schranke | Quelle | Folge für diese Linse |
|---|---|---|
| Keine Traglast, keine Waffenhaltbarkeit, kein Hunger/Durst | ENT-01, Kanon §4/§10 | keine Reparatur- oder Versorgungssenke |
| Keine Zwangssenken, keine Unterhaltspflicht, kein Scaling nach PC-Level oder Vermögen, keine Preisdeckel, keine globale Marktsimulation | ENT-109 (E-W1), U1 der Wirtschaftssimulation | Senken nur freiwillig und attraktiv |
| Keine endlichen Lager, Bank, Kredit, Tausch, NPC-Börsen | ENT-23 | Nachfrage nur als veröffentlichte, deterministische Notiz |
| Kein Engine-Shop als Fallback, keine Pflicht-Verhandlungsphase | ENT-36 | Feilschen nur freiwillig |
| Feilschen ändert den Engine-Preis nicht; der Feilschwurf ist „Stufe 4“ | ENT-505 | Ein Wurf wäre die zulässige Form |
| Ankauf 75 % Material, 50 % sonst; Preise dynamisch über die Ränge | ENT-486 | Änderungen am Satz brauchen eine neue Nutzerentscheidung |
| Auftragsarbeit bei Handwerkern, Material und Trophäen angerechnet; keine Rezeptbuchpflicht, kein Grind, keine Reparatur-/Verschleißschleife; später erlernbares Schmieden/Verzaubern | ENT-153, ENT-497, HANDEL-08 | Kernstück meiner Vorschläge ist damit im Kanon bereits gewollt |
| Rangfaktor ≈ ×2,5 als Orientierung; keine rückwirkenden Wertänderungen | ENT-112 | Goldmaß ×2,5; alte Angebote und Stücke behalten ihre Werte |
| Kein Lootbox-Mechanismus; Merkmale bei Entstehung fest, kein Neuwürfeln | ENT-22, PROG-15 | Identifizierung, Neuwürfeln, Zufallsaffixe ausgeschlossen |
| Keine parallele Bonusengine; Effekte über die Passivmechanik | Kanon §8 | neue Effekte nur aus vorhandenen Primitiven |
| Automatisches Loot, keine Trophäenpflicht als Jagdbeweis | Kanon §4/§10 | Material-Gesuche als Beschaffung, nie als Beweis |
| Spielerhoheit, bedeutsame Entscheidungen, keine zusätzlichen Pflichtbestätigungen | Kanon §1 | keine Zwischenschritte wie Identifizieren |
| D+ zurückgestellt; vor D Wirtschaftsfachplan auf Basis natürlicher E-Kaufkraft | PROG-02, HANDEL-09 | Vorschläge mit Rangregel, keine D-Freigabe |

---

## 7 Frühere Arbeiten und ihre Ergebnisse

| Arbeit | Ergebnis, das hier zählt |
|---|---|
| **Wirtschaftssimulation** (18.12., `AVERETH_WIRTSCHAFTSSIMULATION`) | Spieler kaufen kaum Ausrüstung; Quests 92–98 %; Gold häuft sich; keine gemeinsame Rangkurve; Empfehlung Auftragsarbeit (stärkste freiwillige Senke, 71–73 % des E-Einkommens), Ortsstufen, Reisehändler, Wochenauktion (Siegquote 3 % bei Kalendertakt); Materialanrechnung „bis 30 %“ (04 §4). U1–U13 übernommen. |
| **Gesamtbalancing F/E – Fährte/Frontier** (.315 auf A0) | `rules.fe.economy`: Markt mit E-Ware, Effektaufschläge, Lehrmittel, Prozentheilung, Trank als Nebenaktion. Tränke Spur: 339 gekauft, 178 getrunken (vorher .314: 200/8). Endkasse sinkt von 5.714 auf ≈ 3.400 G, bleibt aber hoch. „Am Ende des zweiten Rangs gibt es wieder zu wenig zu kaufen.“ „Ein pauschaler weiterer Trankaufschlag erreicht den späten Überschuss kaum.“ |
| **Ausrüstungsforschung** (.309) | Qualität bestimmt Grundwerte, Herkunft einzelne Wirkung; 14 Varianten, 2 Unikate, 20 % Ebenenfund. Zehn Build-Anproben (04_Wege_und_Builds.md) als Ideenvorrat; Sets und aktive Fähigkeiten als Option zurückgestellt. |
| **Munition .318** | Pfeil 1 G, Qualitäten mit +1/+2/+3, Effekte mit `per_rank` und Rangbonus: **das einzige bereits rangskalierte Effektsystem** in den Daten. |
| **Handelsarchitektur** (.303/.304) | Ein Engine-Preis, ein Angebotsbuch. Prototyp `haggle.js`: Feilschwurf je (Seed, Händler, Ware, Tag), swipefest, aber per Edit sondierbar; U4/H9 offen. |
| **Forschung E** (276) | Waffen ×1,4 je Rang tragen bis S; D-Tabelle Pflicht; Rast billig, Tränke natürlich ungenutzt (vor belt); Einkommensdelle. |
| **Fable-Review Wirtschaft** | Buchungsgrenzen solide (M1–M13); Fehler lagen beim Lesen. Spielerisch keine Aussage. |

**Was neu ist in diesem Bericht:** (a) die Messung, dass ein 24-G-Trank heute mehr Kampfwert kauft als jede Waffe bis 480 G; (b) der Befund zur erzählten Fertigung, die schwächere Stücke erzeugt; (c) die Verbindung von Tötungsart und Materialqualität, ganz aus vorhandenen Kampfprotokollen lesbar; (d) Material als **Schlüssel** für eine Wirkung statt als Rabatt; (e) die Tabelle aller Bruchstellen ab D in einem Goldmaß.

---

## 8 Chancen

Sortiert nach Spaß pro Regelaufwand. Jede Chance ist als **Problem · Mechanik · Regelaufwand · Spaßgewinn · Skalierung · Vorbild · Test** beschrieben.

### C1 · Material als Schlüssel: „Bring mir drei Reißzähne“ (Auftragsarbeit mit Effektwahl)
- **Problem:** W2, W3. Beute hat keinen Zweck, und ENT-153/497 wollen Handwerk ohne Grind.
- **Mechanik:** Ein Ausrüstungshändler (Schmied, Rüstungsmacher, Arkanhandel) nimmt einen Auftrag an: Grundart und Qualität wie im Markt, Preis = heutiger `priceOf` des fertigen Stücks einschließlich Effektaufschlag. **Drei Einheiten eines Schlüsselmaterials** wählen die Wirkung aus einer kleinen thematischen Tabelle. Material und Wirkung stammen aus den vorhandenen 14 Varianten:
  - Fell/Haut/Pelz → Second Wind (+8 STA) oder Ferryman’s Due (+10 HP) auf Rüstung
  - Reißzahn/Klaue/Hauer/Kralle → First Blood oder Rampart auf Waffen
  - Chitin/Schuppenplatte → Breakwater oder Bridge Guard auf Rüstung/Schild
  - Essenz/Grabstaub/Kern/Kristall → Deepglass, Scholar’s Stitch oder Stillwater auf Fokus/Robe
  - Gift → (später: neue Wirkung)
  Der **Rang des Materials** setzt den Rang des Stücks (also kein E-Stück aus F-Wölfen). Das Material wird bei Annahme verbraucht. Lieferzeit 0,5–2 Tage wie U9.
- **Regelaufwand:** mittel. Eine Tabelle (Materialschlüssel → zwei bis drei Effekt-IDs) und ein Angebotsweg über das vorhandene Angebotsbuch. `mintGear` kennt bereits feste Effekte (`pattern`, `unique.effect`, `gear.js:67`).
- **Spaßgewinn:** hoch. Jede Jagd bekommt ein Ziel („Ich brauche Eberhauer für mein First-Blood-Schwert“), Beute wird beim Aufheben interessant, freie Jagd (U37-21) wird zur echten Alternative zum Auftrag.
- **Skalierung:** automatisch über den Rang des Materials (E-Tiere geben E-Schlüssel). Voraussetzung ab D: Effekte mit `per_rank` wie bei der Munition (`gear.json ammunition.effects[].per_rank`) und `equipment_effects.ranks` über F/E hinaus.
- **Vorbild:** Monster Hunter (Waffenbaum aus Monsterteilen), Witcher 3 (Schmied + Material), Pathfinder: Kingmaker (Sondermaterial), Darkest Dungeon (Trinkets aus Fundorten).
- **Test:** p07: Drei Schlüsselteile kosten 1–3 Kills je Art (Wolf-Reißzahn 2, Eber-Hauer 2, Bär-Klaue 1); seltene Organe (Gift, Kern, Essenz) 6 Kills, also magische Schlüssel seltener. Damit kein Grind (ENT-153). In U36 hätten die vier Krähen (6 Krallen) zwei Schlüssel ergeben. Folgetest: Laufbahnsimulation der Fährte mit Strategie „Schlüsseljäger“ (Anteil gewählter statt zufälliger Wirkungen, Gold je Rang).

### C2 · Sauberer Fang: Die Tötungsart bestimmt die Materialqualität
- **Problem:** W2, W12. Beute ist immer gleich; Flächenangriffe haben keinen Preis außer Kosten.
- **Mechanik (eine Regel, aus vorhandenen Kampfprotokollen):** Wird eine Kreatur von einer Aktion getötet, die mehrere verschiedene Ziele trifft, ist ihr Material **crude**. Stirbt sie durch einen Einzelzieltreffer und wurde nie von einer Flächenaktion erfasst, ist es **fine**, sonst common. Die Qualität skaliert den Richtwert (vorhandene Faktoren 1 / 1,25 …) und setzt im Auftrag C1 die **Höchstqualität** des Stücks: crude → common, common → fine, fine → superior; Boss-Trophäe → exceptional.
- **Regelaufwand:** klein. Die Kampfprotokolle enthalten bereits je Treffer Ziel, `hp_before`, `hp_after` (combat.js `strikes`).
- **Spaßgewinn:** mittel bis hoch. Es entsteht eine echte taktische Wahl: sicher mit Cleave gegen das Rudel oder sauber mit Einzelschüssen für Prachtfelle. Bogen und Hinterhalt bekommen einen Wert außerhalb des Schadens.
- **Probe p05** (80 Kämpfe je Zeile, L8):

  | Build | 3 Wölfe L8: Sieg / fine / crude | Eber L8 fine | Bär L9 fine |
  |---|---|---|---|
  | Warrior Cleave + Wake Cut | 100 % / 0 % / **100 %** | 100 % | 100 % |
  | Rogue Fan of Blades | 100 % / 0 % / **100 %** | 100 % | – |
  | Rogue Long Lunge + Piercing Thrust | **23 %** / 100 % / 0 % | 100 % | 100 % |
  | Rogue Bogen (Reedline + Power Shot) | **60 %** / 100 % / 0 % | 100 % | 100 % |
  | Mage Forked Ember | 3 % / 100 % / 0 % | 100 % | 100 % |

  Gegen Rudel tauschen Flächen-Builds Sicherheit gegen Qualität, Einzelziel-Builds Qualität gegen Risiko, Tränke (C5) und Hinterhalt werden zum Mittel, beides zu bekommen. Gegen Einzeltiere entsteht keine Strafe.
- **Skalierung:** ranglos (Regel), der Wert folgt dem Rang des Materials.
- **Vorbild:** Red Dead Redemption 2 (Fellqualität je Waffe), Far Cry, Monster Hunter (Fangen gegen Töten, Brechen von Teilen).
- **Test:** p05 erweitern auf echte Spielpolitik (Cleave bei ≥ 2 Gegnern); Anteil der Spieler, die vor einem Rudel bewusst wechseln, im persönlichen Test beobachten.

### C3 · Ein Goldmaß je Rang („Abenteurerpreise wachsen, Alltagspreise nicht“)
- **Problem:** W4, W8. Fünf getrennte Rangformeln.
- **Mechanik:** Ein Wert G(R) je Rang (Vorschlag gemäß ENT-112: G(F) = 285, ×2,5 je Rang). Jede Abenteurerreihe ist ein fester Bruchteil davon: Auftrag Mitte 1,0 G (F) / 0,9–1,0 G (E statt 0,72), Waffe fine 0,49 G, exceptional 1,68 G, Heiltrank 0,08–0,10 G, Materialwert je Kill 0,03–0,05 G. **Alltagspreise** (Bett, Mahlzeit, Ration, Standardpfeil) bleiben fest: Für einen S-Rang-Helden wird die Welt billig, das fühlt sich wie Aufstieg an (wie in D&D: Das Gasthaus kostet für Stufe 1 und 20 dasselbe).
- **Regelaufwand:** klein als Regel (eine Tabelle ersetzt `rank_value_factor` 3, `bands.at(-1)` und die Generik ab D). Die Umstellung ist mittel und betrifft nur nicht freigegebene Ränge.
- **Spaßgewinn:** indirekt, aber Voraussetzung: Ohne gemeinsame Kurve zerstört D jede Kaufentscheidung (S-Wolf = 9 Aufträge).
- **Skalierung:** ist die Skalierung.
- **Vorbild:** JRPG-Preisstufen (Dragon Quest), Battle Brothers (Lohn- und Ausrüstungskurven aus einer Gewinnerwartung).
- **Test:** p07 zeigt: F/E-Ausrüstung liegt schon exakt auf ×2,5 (0,49 G / 1,68 G), nur der E-Lohn (0,72 G) und alles ab D weichen ab. Nächster Schritt: Fährte-Laufbahn L15–44 mit G-Tabelle und Messung „Kasse in G“ je Phase.

### C4 · Kundschafterwissen für Gold („Gerüchte am Tresen“)
- **Problem:** U37-21 (Atlas ohne Gefahreninformation), W9 (kein Alltagsgrund für Kleingeld).
- **Mechanik:** Ein Dienst „Auskunft“ (vorhandene Dienstart `other` bzw. eine neue `information`) beim Gildenclerk oder Wirt kostet ≈ 0,05 G und markiert im Atlas für ein Gebiet die bekannte Populationsspanne (Arten, Stufenfenster, Rudel oder Einzeltier). Die Daten liegen in PULSE/Habitaten. Nur tatsächlich Bekanntes wird gezeigt, keine Garantie, kein Spawn.
- **Regelaufwand:** klein bis mittel (Dienstzeile, Wissenseintrag im Atlas).
- **Spaßgewinn:** mittel. Planbare freie Jagd, Wahl des Gebiets nach Schlüsselmaterial (C1).
- **Skalierung:** Preis als Bruchteil von G(R) des Gebietsrangs.
- **Vorbild:** Battle Brothers (Gerüchte in der Taverne für ein Getränk), Witcher (Anschlagbrett), Darkest Dungeon (Kundschaften).
- **Test:** Wie oft wählt der Spieler danach eine freie Jagd statt eines Auftrags? Atlas-Probe mit vorhandenen Habitatdaten.

### C5 · Gut versorgt: Herberge mit Mahlzeit gibt eine Barriere für den nächsten Kampf
- **Problem:** W9, Herberge ohne Gewicht; keine Vorbereitung vor gefährlichen Gängen.
- **Mechanik:** Wer in einer bezahlten Unterkunft mit Mahlzeit rastet, beginnt den **nächsten Kampf** mit einer Barriere von 12 % der maximalen HP (Primitive `barrier`, `combat.js:943–945, 554–562`). Kein Zwang: Rast im Freien bleibt kostenlos.
- **Regelaufwand:** klein (ein Zustand „versorgt“ bis zum nächsten Kampf).
- **Spaßgewinn:** mittel. Echte Wahl zwischen Lager am Jagdgebiet und Rückweg in die Stadt vor dem Elite-Gegner; Gasthäuser werden Orte mit Funktion.
- **Probe p06** (150 Kämpfe je Zeile, Warrior L8 gegen Elite-Eber L10): ohne alles 2 % Sieg; Barriere 8 % → 77 %, 12 % → 91 %, 16 % → 98 %; ein Trank 98 %; Barriere 12 % + Trank 100 % bei 22 % Rest-HP. Gegen 4 Wölfe wirkt keine Barriere (dort zählt Rüstung). Damit ergänzt die Barriere den Trank, ersetzt aber keine Rüstung.
- **Skalierung:** Prozent der maximalen HP, also automatisch. Preis bleibt Alltagspreis (C3); in höheren Rängen wird es ein reiner Komfort, die Entscheidung liegt dann bei Ort und Zeit.
- **Vorbild:** Monster Hunter (Kantine), Kingdom Come (satt und ausgeruht), Darkest Dungeon (Taverne).
- **Test:** p06 erweitern auf E und Gruppen; Spieltest: Wird die Stadtrückkehr vor dem Boss gewählt?

### C6 · Feilschwurf als einmalige Entscheidung je Händler, Ware und Tag
- **Problem:** W7, U37-20 („68 G fehlen, kein Verhandeln“).
- **Mechanik:** Am Tresen „Feilschen“ mit drei Bitten: −10 % (einfach, DS 3), −20 % (mittel, DS 6), −30 % (schwer, DS 10). Probe mit PER nach der vorhandenen Formel Chance = Wert / (Wert + DS) (Belege U36/U37: 30/33 = 90,9 %, 5/8 = 62,5 %). Scheitern: Diese Ware kostet bei diesem Händler heute +10 %. Einmal je (Händler, Ware, Tag), deterministisch wie der Prototyp `haggle.js` (swipefest). Kein erzählter Preis, nur Engine-Zeile (bleibt im Rahmen von ENT-505).
- **Rechnung (930-G-Dolch):** Rogue PER 19: −10 % 86 % / −20 % 76 % / −30 % 66 %, Erwartungswert +67 / +119 / +151 G. Warrior PER 5: +23 / +33 / +31 G. Daraus entsteht ein kleines Risikospiel; PER bekommt eine soziale Verwendung.
- **Regelaufwand:** klein (ein Wurf, ein Zuschlag, eine Sperre je Tag).
- **Spaßgewinn:** mittel; gerade bei knapper Kasse ein spürbarer Moment.
- **Skalierung:** Prozent, also ranglos.
- **Vorbild:** Blades in the Dark (Risiko wählen), Kingdom Come (Feilschen), Pillars of Eternity.
- **Test:** Korpus X8c der Handelsarchitektur (8 Feilschzüge) gegen den Wurf nachspielen; prüfen, ob Edit-Sondierung (§8 Nr. 8) bei einer festen Tagesgrenze ausreicht.

### C7 · Klingenöle: Pfeileffekte für Nahkampf und Fokus
- **Problem:** W10, einförmige Verbrauchsgüter, keine Vorbereitung gegen bestimmte Gegner.
- **Mechanik:** Ein Öl (Verbrauchsgut) legt für einen Kampf eine vorhandene Munitionswirkung auf die Nahkampfwaffe: Piercing (DEF −2 beim Treffer), Frost (temp_def −2 am Ziel), Barbed (+10 % eingehender Schaden, +5 je Rang, Deckel 25). Preis wie Pfeilqualität × Losgröße.
- **Regelaufwand:** klein bis mittel (Munitionseffektpfad auch für `weapon` statt nur `ammo`).
- **Spaßgewinn:** mittel. Witcher-Gefühl, Vorbereitung auf Panzerbestien und Elite.
- **Skalierung:** über die vorhandenen `per_rank`-Werte der Munition.
- **Vorbild:** Witcher (Öle), Monster Hunter (Schleifsteine, Beschichtungen), Divinity (Pfeilspitzen/Öle).
- **Test:** p03/p04 mit Öl gegen Elite-Eber und Panzerbestie; Kosten pro gewonnenem Kampfprozent gegen Trank vergleichen.

### C8 · Nachfrage-Aushang: ein Käufer zahlt heute mehr für eine Materialklasse
- **Problem:** W2, „wohin verkaufen“ ist keine Entscheidung.
- **Mechanik:** Je Tag und Siedlung zahlt ein Käufer für **eine** Materialklasse 150 % statt 75 % (deterministisch aus Seed, Ort, Tag). Sichtbar am Brett und im Atlas. Keine Marktsimulation (ENT-23), nur eine Notiz.
- **Regelaufwand:** sehr klein.
- **Spaßgewinn:** niedrig bis mittel; lenkt Jagdrouten, ergänzt C1, wo der Schlüssel nicht gebraucht wird.
- **Skalierung:** Prozent.
- **Vorbild:** Monster Hunter (Händlerangebote), Elite Dangerous (Nachfrage), Stardew Valley (Tagesangebote).
- **Test:** Erlösanteil der Rohstoffe in der Fährte-Laufbahn mit und ohne Aushang (heute 5,5 %).

### C9 · Stiftungen: große freiwillige Weltinvestitionen ab D
- **Problem:** W1 ab spätem E, W4 (Gold ohne Ziel).
- **Mechanik:** Gold in einen Weltanker investieren: Fährverbindung finanzieren (öffnet eine Route), Werkstatt eines Meisters ausbauen (Auftragsarbeit eine Qualitätsstufe höher), Gildenaußenposten stiften (sichere Rast und Brett im Gebiet). Einmal gebucht, dauerhaft, an einen Ort gebunden. Preise als Vielfache von G(R).
- **Regelaufwand:** mittel bis groß (Weltanker, Ereignis je Stiftung).
- **Spaßgewinn:** hoch in späten Rängen: sichtbare Spuren des Helden in der Welt.
- **Skalierung:** G(R).
- **Vorbild:** Darkest Dungeon (Weiler), Mount & Blade, Kingmaker (Baronie), Suikoden (Burg).
- **Test:** Zuerst mit der Weltlinse abstimmen (Anker, PULSE). Geldbedarf: Fährte-Überschuss ab L22 ≈ 2.260 G, also wäre eine Stiftung zu 3–4 G(E) ein realistisches Sparziel.

### C10 · Erzählte Fertigung an den Marktwerten ausrichten (Falle schließen)
- **Problem:** W3. Wer heute selbst fertigt, erhält ein schwächeres Stück.
- **Mechanik:** Ausrüstung, die als Ergebnis einer gebuchten `craft`-Aktivität entsteht, erhält das Marktprofil (`balance: true`, wie Angebot und Beute) und höchstens die Qualität des eingesetzten Materials (C2). Langfristig geht Fertigung in C1 auf (ENT-497).
- **Regelaufwand:** sehr klein.
- **Spaßgewinn:** niedrig (verhindert Frust).
- **Skalierung:** wie Markt.
- **Test:** p08b gegen den korrigierten Pfad.

### Verworfene Ideen (mit Grund)

| Idee | Grund |
|---|---|
| Haltbarkeit und Reparatur als Goldsenke | ENT-01, ENT-153 („keine Reparatur-/Verschleißschleife“); ein klassischer Bürokratiefaktor |
| Hunger, Unterhalt, Lebenshaltungssteuer | ENT-01, ENT-109 (keine Unterhaltspflicht) |
| Identifizieren gegen Gebühr (Diablo) | Kanon §1 (keine künstlichen Zwischenschritte); nah an ENT-22 |
| Zufallsaffixe, Neuwürfeln beim Schmied | ENT-22, PROG-15 |
| Bank, Zinsen, Kredit, Börse | ENT-23 |
| Wochenauktion als Hauptsenke | Siegquote 3 % im Kalendertakt (WIRTSCHAFTSSIMULATION Kurzfazit 7); allenfalls Hauptstadt-Extra (U10) |
| Tränke pauschal verteuern | Fährte: erreicht den späten Überschuss kaum (README „Offene Nutzerentscheidungen“); trifft nur den Anfänger |
| Preise nach Vermögen oder Stufe des Helden | ENT-109; versteckte Anpassung (Kanon §10) |
| Unterschiedliche Ankaufssätze je Händler als einzige Änderung | Kleinkram ohne Spannung; C8 erreicht das Gleiche mit sichtbarem Ziel |
| Lohn für Fang/Treiben weiter senken | behandelt das Symptom; besser Risiko und Wurf in den Lohn (Questlinse) oder Fang als freiwillige Zusatzaufgabe mit Aufschlag |
| Material als Rabatt bis 30 % (bestehender Kandidat) | rechnerisch zu schwach: Ausrüstung kostet in F 0,3–1,7 Aufträge, 30 % davon ersetzen 1–3 Kills Beute. Spannender ist Material als Wirkungsschlüssel (C1); ein kleiner Rabatt kann daneben bleiben. |

### Konkreter Spielablauf (simuliert mit Engine-Zahlen, p08)

**Rogue L9 mit Bogen in Ashbridge – heute:**
1. Auftrag „Rudel an der Mühle“, 4 Wölfe, Ring 1: **380 G, 1.553 XP** (`contractReward`).
2. Kampf: gewonnen; Beute 4 Wolfsfelle, ≈ 8 Reißzähne.
3. Verkauf beim Gildenclerk: 4 × 6 + 8 × 2 = **40 G**. Keine Wahl, kein Grund, etwas zu behalten.
4. Kasse steigt; der nächste sinnvolle Kauf ist in E.

**Dieselbe Szene mit C1 + C2 + C5:**
1. Gleicher Auftrag, 380 G.
2. Vor dem Aufbruch: Gasthaus mit Mahlzeit (10 G) → Barriere 12 %. Kundschafterauskunft (C4) zeigt: Rudel aus 4, L8–9.
3. Kampf: Der Rogue zielt einzeln (Bogen, p05: alle Kills fine) statt Fan of Blades (sicherer Sieg, aber alle Felle crude). Ein Trank als Nebenaktion fängt das höhere Risiko ab (p04: 1 Trank kippt 2 % → 98 % gegen den Elite-Eber).
4. Ergebnis: 4 feine Felle, ≈ 8 feine Reißzähne.
5. Beim Bogner: Drei feine Reißzähne + 300 G → **superior F-Kurzbogen mit First Blood** (Engine-Preis mit Effektaufschlag; Materialqualität fine erlaubt bis superior). Alternative: Drei feine Felle + 205 G → superior Leder mit Second Wind.
6. Entscheidungen in dieser Schleife: Fläche oder Präzision, Gasthaus oder Lager, Bogen oder Rüstung, welches Gebiet für welchen Schlüssel. Heute: keine davon.

Im E-Rang wiederholt sich dieselbe Schleife mit E-Wölfen und E-Preisen (E superior Dolch mit Rampart 730 G, p08). Ab D braucht sie nur C3 und rangskalierte Effekte.

### Empfehlung (Reihenfolge)

1. **C1 + C2 zusammen als ein kleiner Fachplan** (Material als Schlüssel, Qualität aus der Tötungsart) – höchster Spaß je Regel, im Kanon bereits gewollt (ENT-153/497).
2. **C3 als Pflichtbaustein vor jeder D-Freigabe** – eine Tabelle statt fünf Bruchstellen.
3. **C5 und C6** als kleine Ergänzungen für den persönlichen Test (Herberge mit Wirkung, Feilschwurf).
4. **C10 sofort** als kleiner Fehlerschutz.
5. C4, C7, C8 nach Rückmeldung; C9 erst mit D.

---

## 9 Proben

Alle Skripte unter `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/wirtschaft/`, ausgeführt mit Node 22 aus `avereth-engine` gegen unveränderte Produktmodule.

| Skript | Was | Ergebnis |
|---|---|---|
| `p01_prices.mjs` | `gearOfferProfile`/`priceOf` je Grundart × Qualität × Rang F–S; Tränke und Schriftrolle | Waffen F 48/80/140/260/480, E 120/200/350/650/1.200, D 200/300/420/500/**580**; D exc. ATK 29 < E 31. Tränke F 24/20/15, E 74/62/46, S 726. Schriftrolle: `priceOf` null (kein Engine-Preis). |
| `p02_scaling.mjs` | `contractReward` je Stufe 1–104; Ankaufswert je Kill (Wolf, Eber, Bär) F–S | Lohn L14 490 → L15 355 (Delle), ab L30 konstant 700. Wolf-Kill F 10 … S 6.562 G. |
| `p03_gear_value.mjs` | 120 Kämpfe je Zeile, Warrior L8/L12 (Longsword-Stil), Waffe common–exceptional, Kettenhemd common–exceptional | 3 Wölfe L8: Runden 7,00 für alle Waffen bis superior, exc. 6,75; HP-Verlust 86 % mit Startrüstung, 63–46 % mit Kettenhemd. Elite-Eber L9: common 96 % Sieg, fine 100 %, superior −1,6 Runden. |
| `p04_potions.mjs` | 150 Kämpfe je Zeile, Trank als Nebenaktion (belt) bei ≤ 40 % HP | 4 Wölfe L8: 0/1/2 Tränke 0 %, 3 Tränke 99 %; feines Kettenhemd 100 %; superior Schwert 0 %. Elite-Eber L10: 0 Tränke 2 %, 1 Trank 98 %. Mage L8 gegen 3 Wölfe: 3 % → 99 % mit 1 Trank. |
| `p04b_mage_check.mjs` | Gegenprobe: Mage-Aktionen mit Startstab/superior Stab | gleiche Aktionsfolge; der Unterschied 3 % → 0 % liegt im Würfelrauschen, nicht verwertet. |
| `p05_clean_kill.mjs` | Prototyp-Regel „Sauberer Fang“ (v3: Fläche = Treffer auf > 1 Ziel) über 80 Kämpfe je Zeile, sechs Builds | Tabelle in C2: Flächen-Builds 100 % crude gegen Rudel, Einzelziel 100 % fine, aber Siegquote 23 % (Long Lunge) bzw. 60 % (Bogen) gegen 3 Wölfe. v1 (≥ 4 Treffer = crude) verworfen: Sie bestrafte große Tiere (Bär 100 % crude). |
| `p06_inn_barrier.mjs` | Barriere 8/12/16 % maxHP zu Kampfbeginn, mit und ohne Trank | Elite-Eber: 2 % → 77/91/98 %; mit Trank 100 %. 4 Wölfe: keine Wirkung. |
| `p07_keys_and_curve.mjs` | Erwartete Kills für 3 Schlüsselteile je Körperplan; alle Reihen in G(R) = 285 × 2,5^R | Schlüssel in 1–3 Kills (Organe 6). F/E-Ausrüstung liegt exakt auf der Kurve (0,49 G / 1,68 G); E-Lohn 0,72 G; ab D 0,01–0,39 G. |
| `p08_playthrough.mjs` | Engine-Zahlen für den Spielablauf | L9-Rudeljagd 380 G/1.553 XP; SUPPLY-Notiz L9 245 G (volles Lohnband, ohne Rate: als Material-Gesuch zu großzügig); 4 Wölfe Ankauf 40 G; superior F-Kurzbogen 260, mit First Blood 300; superior Leder 130, mit Second Wind 205; superior E-Dolch 650/730 (Rampart)/930 (Split Second). |
| p08b (Einzeiler im Verlauf) | `itemProfile` erzählter Fertigungsnamen | „fine wolf-fang dagger“ ATK 8 (Markt fine 14), „masterwork boar-tusk spear“ ATK 10 (Markt 18), „runed bone sword“ ATK 12 (Markt 22). |
| p08c (Einzeiler) | `raw_text` Quick Slash L1–L29 gegen Wolf gleicher Stufe | Rohschaden 24/39/52/70/86; Anteil ATK 10: 41 → 12 %; PC maxHP 85 → 575, Wolf ATK 9 → 64. |
| Preis Lehrmittel (Einzeiler) | `itemProfile` Manual/Stone | F 120/400, E 240/800; Köcher fine 40; Pfeil superior 6 G (+2). |

**Grenzen der Proben:** Die Kampfsimulation verwendet die einfache Politik von `tools/sim/combat.mjs` (erste ausführbare Fähigkeit, offener Kampf ohne Hinterhalt), keine Gruppe, keine Rast zwischen Kämpfen. Die Ergebnisse zeigen Größenordnungen und Schwellen, keine Siegquoten im freien Spiel. Die Regeln in C1, C2, C5 und C6 sind Prototypen im Skript, nicht im Produkt.
