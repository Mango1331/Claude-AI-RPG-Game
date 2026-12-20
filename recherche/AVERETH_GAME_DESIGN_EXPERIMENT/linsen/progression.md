# Avereth – Linse „Progression“ (Charakterentwicklung F→E und darüber hinaus)

Rolle: Senior Game Designer und RPG-Spieler. Reine Mechanik-Analyse, keine Produktintegration, keine Änderungen an Quellen. Alle Proben liefen gegen eine Kopie unter `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/progression/engine_copy/` (Skripte in `.../progression/probes/`).

Kennzeichnung: **[Code]** = so ist es implementiert, **[Doku]** = Absicht laut Forschung/Fachplan/Kanon, **[Probe]** = selbst gemessen.

---

## Kurzfazit

Avereth hat drei gute Wachstumsachsen (Level/Attribute, Skill-Meisterschaft mit belegbasierter Evolution, Passive/Klasse aus Taten). Sie laufen aber **nicht im gleichen Takt**: Level kommen schnell und gebündelt (U37: 16 Level-ups aus 19 XP-Ereignissen), die Meisterschaft bleibt durch ein levelgekoppeltes PP-Gate stehen (U37: nach L10 keine PP mehr, beide Hauptskills auf P3), und die interessanten Momente (Evolution, Klasse, Passive) hängen an diesem stehenden Strang. Ergebnis: **Level-ups sind „+5 Punkte, die man meist in dasselbe Attribut legt“**, und zwischen L5 und L14 passiert im Spieltest kein einziges Entwicklungsangebot. Die E-Klasse ist zur Hälfte eine Scheinentscheidung (Swift = keine Klasse; Iron Rogue = Keen Rogue; Iron Mage ist ein Zählfehler). Jenseits von E ist nichts definiert, und alle flachen Boni (Trait +8, core +2, HP +20) verlieren bis L104 80–90 % ihres Werts.

Die wirkungsvollsten Hebel mit wenig Regelaufwand: (C1) PP-Gate an den eigenen Rang binden, (C2) Meilenstein-Angebot alle 5 Level, (C4) alle flachen Budgets mit der schon vorhandenen Rangkonstante 0,75 skalieren, (C5) E-Klasse mit Signaturtechnik und reparierten Richtungen.

---

## 1. Wie es wirklich funktioniert

### 1.1 XP und Level [Code]
- Ränge: F 1–14, E 15–29, D 30–44, C 45–59, B 60–74, A 75–89, S 90–104 (`derived.js` `rankOf`).
- XP bis zum nächsten Level = 100 × Level (`content/rules.json:43`, `xp_to_next_per_level: 100`).
- Kampf-XP (`src/progression.js:23` `defeatXp`): Level × 12 × Rangabstandfaktor (−2: 0,25 / −1: 0,5 / 0: 1 / +1: 2 / +2: 4 / +3: 8) × Typ (normal 1, elite 1,5, boss 2,5) × Stärke × 5.
- Quest-XP (`progression.js:79` `questXp`): empfohlenes Level × 15 × Typ (minor 1,5, standard 2, dangerous 3, major 5) × 5.
- Testfaktor `xp_multiplier` (meta, `testXpFactor`); U37 spielte mit ×1,5.
- Level-up (`progression.js:51` `awardXp`): Schleife über mehrere Level, Event `level.up` mit `free_points` 5, `favored` leer (Z. 65: nur wenn `favored_growth_per_level > 0`, ist aber 0, `rules.json:45`), keine Auffüllung (`refill_on_level_up: false`, `rules.json:46`).
- Was ein Level mechanisch bringt (`derived.js:180–182`): Max-HP = 50 + 5 × Level + 5 × VIT; Max-MP = 8 × INT + 4 × WIL; STA fest 100. Plus die 5 Punkte. **Sonst nichts** – keine Skillstufe, kein Passive, kein Angebot.
- Anzeige: `display.js:131` „LEVEL UP → Level N (+5 free Stat Points) · spend them with #assign …“. `#assign` ist im Kampf gesperrt (ENT-357).

**[Probe P2] Kurve:** kumuliert L15 = 10.500 XP, L30 = 43.500, L45 = 99.000, L60 = 177.000, L75 = 277.500, L90 = 400.500. Weil sowohl Bedarf als auch Kill-XP linear im Level sind, gibt ein normaler Gegner gleichen Levels **immer 0,6 Level** (1,67 Kills je Level) – auf jedem Rang identisch. Ein Standardvertrag auf eigenem Level gibt 1,5 Level. Der erste E-Gegner (L15, Rangabstand +1) gibt 1.800 XP = 1,29–1,8 Level bei PC L10–14 („Rangsprung-Jackpot“).

### 1.2 Attribute [Code]
- 5 freie Punkte je Level, 0 Favored-Wachstum (Kanon §5, seit .195 „5+0“).
- Wirkungen: Hauptwert skaliert Technikschaden (z. B. Heavy Slash 10 + 1,5 STR, Razor Cut 6 + 1,5 AGI, Flame Lance 16 + 2,375 INT; `content/classes.json`). VIT → HP. INT → MP **und** Magieschaden. PER → Krit (+1 Pp je 5 Punkte über 5, gedeckelt +12, `fe_combat.js:53`) und Initiative (0,5 × PER). WIL → MP (4/Punkt) und resolve. STA hängt an keinem Attribut.

### 1.3 Skill-Meisterschaft [Code]
- P1–P5, Kostenfaktor 1 / 0,95 / 0,95 / 0,925 / 0,9, Kraftfaktor 1 / 1 / 1,05 / 1,15 / 1,2 (`rules.json` ~Z. 120–135).
- PP je Beförderung 50 / 75 / 100 nach Komplexität C1/C2/C3 (`f_balance.promotion_progress`, `rules.json:239`; `skills.js:297` `promotionPp`).
- PP je qualifizierendem Kampf = 12 × höchste Klassenaffinität (meist 1,5 → 18), max. einmal je Skill und Kampf (`skills.js` `ppAward`).
- **Gate** (`skills.js:450/522/563`): offensive F-Skills zählen nur gegen Gegner ≥ PC-Level − 4, sonst ≥ PC-Level − 2.
- Übung: 12 × Affinität je Skill und Spieltag bei ≥ 60 min (`growth.js` `dayClaim`, LP-Kappe self 40 / Lehrer 60).
- **[Probe P2]** Kämpfe bis P5 bei Affinität 1,5: C1 12, C2 17, C3 23; bei 1,0: 17 / 25 / 34.

### 1.4 Evolution und Rang [Code]
- Evolution: P5 + ein Muster in 2 qualifizierenden Kämpfen (`rules.json` growth `evolution_fights: 2`). Schritte crowd, closing, cover, reach, riposte, layered (`skill_composer.js` `STEPS`); Komplexität +1, max. C3.
- Rangschritt F→E „Ascendant X“ (`skill_composer.js:244`, `scaleToE` Z. 215): Basis × e/f (z. B. 12→18), Koeffizienten unverändert. Wird in `skill_growth.js` `skillEvidence` zuerst angeboten, sobald ein F-Skill P5 hat und der PC E-Rang hat.
- Durchbruch (Basic Attack) und Kombination brauchen je 3 Kämpfe; max. 3 offene Angebote (`max_offers: 3`).
- `skills.js:50–51` `calibration`: nur F und E haben Tabellen; D–S liefern `null`.

### 1.5 Passive [Code]
- Qualität Ordinary / Rare / Legendary, 4 Slots unter B (`rules.json:185`), Design-Rang nur F (`rules.json:52/167`).
- Gesamtgrenzen (`passives.js` `passiveTotals`): core 6, stat 10, max 80, cost 30, resist 30; Strike-Grenzen crit_pp 20, crit_power 50, siphon 10, refund 6.
- Ordinary kann **keinen** Passive ersetzen; Rare/Legendary dürfen einen gewählten ersetzen (`passive_growth.js` `acceptPassive`).
- Quellen: Fährte-Insights (`passive_insight.js`: practice, cadence, giant, pack, elite, pair, legend – jeweils einmalig; `rareGap` 8, Z. 81–87), Taten (`feats.js`: giant mit `giant_gap` 5, odds, survival), Deeds (3 Proben, 2 Tage → Ordinary core +2), Kernwerttraining 200 LP zu 10 LP/h, Tageskappe 40 → ca. 20 Spielstunden für core +2 und einen Slot.

### 1.6 Klasse F→E [Code]
- Ab L15 (`rules.json:762`), Richtungen aus Skill-Tags, `career.style`, Investitionen und Deeds (`class_growth.js:38` `directions`).
- `traitFor` (Z. 90): Normal 2 Effekte (stat 4, offensive 8, max 20, cost 8, resist 8), Rare 3 Effekte. Qualität über `feats.js` `classQuality`.
- Trait liegt außerhalb der 4 Slots (`passives.js` `effectSources`).
- D–S: `class_growth.js:219` „Higher class evolutions D–S and Domains are not implemented“; `commands.js:568` `#domain` → „NOT YET UNLOCKED“.

---

## 2. Entscheidungen des Spielers

| Entscheidung | Echt? | Beleg |
|---|---|---|
| Attributpunkte | **Echt, aber mit dominanter Lösung** (Hauptwert + VIT). Spread und Dump sind Fallen, die man erst stirbt, bevor man sie versteht. | [Probe P3] |
| Welche Skills man im Kampf nutzt | Echt – bestimmt PP, Muster und Klassenrichtung. Aber unsichtbar: niemand weiß, dass Wölfe L1 bei PC L15 nichts mehr zählen. | `skills.js:450`, U37 |
| Evolutionsschritt annehmen/ablehnen | Echt und gut (Belege aus eigenem Spiel). Kommt aber praktisch nie (U37: 2 Angebote in 17 Leveln). | [Probe P1] |
| Passive annehmen / Slot belegen | Halb echt: Ordinary ist endgültig (kann nichts ersetzen) → Slot-Falle. | `passive_growth.js` `acceptPassive` |
| E-Klasse wählen | **Großteils Scheinentscheidung**: Swift Warrior/Rogue = keine Klasse; Iron Rogue = Keen Rogue (+10,1 % beide); Iron Mage falsch angeboten. Nur Steadfast verändert Kampfausgänge spürbar. | [Probe P5, S4] |
| Favored-Paar | Scheinführung: Mage INT/WIL und Rogue AGI/PER verlieren gegen Rudel (0–3 %), wo Hauptwert+VIT gewinnt. | [Probe P3] |

**Antwort auf die Screenshot-Frage („15 free attribute points“ bei L4):** Die Entscheidung ist **wichtig, aber unklar**. Wichtig, weil Spread ab L5 gegen Wolf ×3 verliert (Warrior 2 %) und ab L20 sogar gegen einen einzelnen Goblin (Rogue 60 % → 32 %). Unklar, weil (a) Level schubweise kommen (Quest L1→L3 bei U38; drei Doppel-Level bei U37), (b) die Wirkung eines Punkts nirgends als Zahl erscheint, (c) PER/WIL/AGI-für-Nicht-Rogues kaum Wirkung haben und (d) der Hinweis auf Favored-Attribute zu schlechteren Builds führt. Belege: U32 hatte 20 unverteilte Punkte (L5–8); U30 verteilte 14–16 Nachrichten später; KI-Tester vergeben unsinnige Werte („STA 1“, „STR 5 AGI 5 INT 5“ als Rogue).

---

## 3. Wechselwirkungen mit anderen Systemen

- **XP ↔ PP-Gate:** Je schneller das Level steigt, desto weniger Gegner zählen für Meisterschaft. Die F-Welt hat Straßen L1–6 und Fenster 1 / 1–3 / 4–7 / 8–11 / 12–14. Ein L6-Gegner zählt offensiv nur bis PC L10. Ab L10 muss man aktiv in höhere Fenster, um überhaupt PP zu bekommen – genau dort sind Nahkampf-Builds schwach (Elite-Bär +2: 0–3 %, [Probe P3]).
- **Quests ↔ Level-Schub:** Quest-XP (U37: 7.902 von 15.268) erzeugt Mehrfach-Level ohne Kampf → Level steigt, PP nicht. Die Schere öffnet sich durch Quests.
- **Monsterskalierung ↔ Attribute:** Monster wachsen +20 % HP / +22 % ATK je Level. Bei Hauptwert+VIT bleibt ein Gleichstand-Kampf exakt gleich (Warrior main_vit vs Goblin: 3,92 Runden, −29 % HP von L10 bis L25, [Probe P3]). Level-ups fühlen sich an wie eine **Tretmühle**: man wird nicht stärker, man hält nur Schritt.
- **Ausrüstung ↔ Technik-Rang:** Ein Waffenwechsel fine E bringt +8–17 %, superior E +12–26 % – mehr als der Ascendant-Rangschritt (+6–9 %) und mehr als der E-Trait. Die interessanteste Progression (Technik) ist schwächer als ein Ladenkauf. [Probe P6]
- **Ressourcen:** Martial verbraucht 27–47 von 100 STA je Kampf; Mage 48–63 MP von 152 (L5) bzw. 352 (L15). MP bindet nie, weil INT Schaden und Ressource gleichzeitig liefert. Cost-Effekte (Trait „−8 % MP“) sind für Mages wertlos. [Probe P8]
- **Taten/Insights ↔ Levelabstand:** „giant“ verlangt Levelabstand (+5 bzw. `rareGap` 8). Goblin +8 bei L5: Warrior 15 %, Mage 72 %, Rogue 13 %; Wolf +8: immer 100 %; Oger +6: immer 0 %. Levelabstand ist ein schlechtes Maß für echte Gefahr. [Probe P7]
- **Klasse ↔ Skills:** Der E-Trait ändert keine Technik; Klassen fühlen sich nicht wie eine neue Spielweise an, sondern wie ein Ausrüstungsaffix.

---

## 4. Skalierung auf höhere Ränge (was ist jenseits von E definiert?)

[Code]
- XP-Formeln laufen bis L104 weiter (rein linear).
- `skills.js:50–51` `calibration` → `null` für D–S; `skill_design.e_rank` existiert (Basis 18/24/27, Koeff. 2/2,5/2,7, `effect_scale` 1,5), D–S wurden ausdrücklich abgelehnt.
- Passive-Design nur F; Klassen-Evolution D–S nicht implementiert; `#domain` gesperrt.
- Ausrüstung hat eine Rangkurve (Fine-Langschwert ATK F14, E20, D21, C27, B33, A39, S45) und `rank_scaling` mit Konstante 0,75.

[Doku]
- Kanon: D+ nicht freigegeben (PROG-02/13/14); ×1,4 Waffen und ×2,5 Wirtschaft nur als Richtung. Domänen und Klassenevolutionen D–S offen. 4 Slots unter B (ab B mehr?).
- Forschung J (Langzeitprogression D bis S): Drei-Achsen-Modell, 86 Module; Lücke: keine Verbündeten-, Kontroll- oder Zustandseffekte.

[Probe S3] Verfall flacher Boni auf den Hauptangriff:
- E-Trait ATK +8: 8,7 % bei L15 → 5,6 % L29 → 2,9 % L60 → 1,8 % L104.
- core +2: 3,3 % → 0,7 %.
- HP +20: 6,1 % → 1,1 %.
- Mit Rangfaktor × (1 + 0,75 × Rangindex): Trait 9,8–15,3 %, core 3,7–5,7 %, HP 5,8–10,6 % – stabil über alle Ränge.

Fazit: Ohne Rangfaktor werden alle heute vergebenen Belohnungen ab D bedeutungslos, und es gibt keinen Plan, was ein Level ab L30 bringt.

---

## 5. Schwachstellen mit Belegen

**S-1 Leere, gehäufte Level (high).** U37: 16 Level-ups aus 19 XP-Ereignissen, drei Doppel-Level durch Quests (900–3.375 XP), nur 13 Kämpfe, nur 2 Entwicklungsangebote (L3 Passive „Steady Point“, L4 Kombination „Rushing Razor Cut“), danach bis L15 nichts. Level bringen nur +5 Punkte und +5 HP (`derived.js:180`).

**S-2 Meisterschaft läuft dem Level davon (high).** U37: 17 PP-Ereignisse, Ende LL P3 26/50, RC P3 44/50; nach L10 keine PP mehr (Thorn Runner L5/L7 bei PC L14, Wölfe L1 bei L15 unter dem Gate). U30: 6 PP-Ereignisse bis L11. U38: 3. Evolution scheiterte bei U37 nur an P5 – Muster (closing/riposte) lagen ab i19 vor. Fachplan E §A5.6/B2 und E-K2-A hatten das in Simulation vorhergesagt („erst bei belegtem Missverhältnis neu entscheiden“) – **der Beleg liegt jetzt vor.**

**S-3 Rangaufstieg der Technik ist schwach (high).** Ascendant F→E: Warrior +6,1 %, Mage +6,5 %, Rogue +8,7 % bei L15; bei L29 nur 3,7–6,0 %. Ein einzelnes Level-up (5 Punkte in den Hauptwert) bringt +6,5–9,6 %. Der „Aufstieg einer Technik“ ist weniger wert als ein normales Level. Ursache: `scaleToE` skaliert nur die Basis, nicht die Koeffizienten (`skill_composer.js:215`). [Probe P6]

**S-4 E-Klasse: Scheinentscheidung, tote Option, Zählfehler (high).** [Probe S4, 80 Seeds, L15]: Swift Warrior/Rogue = exakt „keine Klasse“ (Mobility-STA bindet nicht, STA +20 bei 27–47 Verbrauch nutzlos). Iron Rogue = Keen Rogue (+10,1 %, nur Tag anders). Iron Mage wird angeboten, weil `class_growth.js:38` die Rolle „offense“ für jeden Angriffsskill zählt (U31-Fehler, auf .324 noch da) und ist wirkungslos. Arcane Mage ≈ keine Klasse. Nur Steadfast ändert etwas (Warrior vs Elite-Bär: 55 % → 91 %). Dazu: Klassenforschung FAEH-GPT-02 fordert ausdrücklich, dass E-Angebote zur tatsächlichen Disziplin passen.

**S-5 Attribute: dominante Lösung, Fallen, tote Werte (medium-high).** [Probe P3] Hauptwert+VIT dominiert; Spread verliert ab L5 gegen Rudel; Dump ab L10. PER-Krit ist bei +12 Pp gedeckelt (60 PER), WIL wirkt kaum, STA hängt an nichts. Favored-Hinweis führt zu schlechteren Builds.

**S-6 Ordinary-Passive als Slot-Falle (medium).** Ordinary ersetzt nichts. Wer früh zwei Ordinary annimmt (U37: „Steady Point“ bei L3), hat dauerhaft weniger Platz für Rare. Kernwerttraining kostet ~20 Spielstunden für core +2 (+2,6–3,9 % bei L15).

**S-7 D–S undefiniert (high).** Siehe Abschnitt 4. Keine Kalibrierung, keine Klassen, keine Domänen, flache Boni verfallen.

**S-8 Ressourcen-Asymmetrie (medium).** MP bindet nie (INT doppelt nutzbar), STA bindet Martial nur mäßig; cost-Effekte sind für Mages wertlos, Swift für alle. [Probe P8]

**S-9 Gates am Level statt an Gefahr (medium).** PP-Gate, giant-Tat, `rareGap` hängen alle am Levelabstand. Wolf +8 immer 100 %, Oger +6 immer 0 %. [Probe P7]

**S-10 Bogen ohne PP (medium).** U38: Bogen-Waffenangriffe erzeugen keine PP; ein Bogen-Rogue wächst fast nicht.

**S-11 Angebote unsichtbar (medium, nur Hinweis – UI außerhalb dieser Linse).** U37: Angebote 58 Züge unbemerkt („ich habe erst jetzt bei Level 15 umgeschaut … skill und eine passive im selben menü“).

**S-12 Kämpfe auf gleichem Level sind levelinvariant (medium).** Warrior main_vit vs Goblin: 3,92 Runden, −29 % HP auf L10, L14, L20, L25. Wachstum erzeugt kein „Ich bin stärker geworden“-Gefühl, außer gegen alte Gegner (die dann keine PP mehr geben).

---

## 6. Kanon-Schranken und frühere Entscheidungen

- **Keine höhere Fähigkeit allein durch Levelaufstieg** – Entwicklung braucht Rangzugang, Belege und Lernmoment (ENT-228, J-O1). → Meilensteine dürfen nur belegbasierte Angebote auslösen, keine Gratis-Perks.
- **5+0 Attributwachstum** seit .195 (Kanon §5). Keine automatischen Favored-Punkte.
- **Evolution = P5 + 2 Kämpfe** (Kanon §5) – Lockerung bräuchte Entscheidung.
- **E-XP-Faktor 5 bleibt.** XP nicht zu wenig (ENT-48).
- **Passive-Qualität folgt der Bedeutung des Ereignisses, nicht Farmzählern**; 4 Slots unter B (Kanon §8).
- **Klassen-Trait außerhalb der Slots; erste Klasse höchstens Rare**; keine festen Klassenbäume (ENT-03).
- **Keine Umschulung per Knopf** (J-O9).
- **Taten noch ohne Klassenwirkung** (O-B1 offen).
- **D+ nicht freigegeben** (PROG-02/13/14); ×1,4 Waffen, ×2,5 Wirtschaft nur Richtung.
- **Meisterschaftstempo:** E-K2-A „zunächst beobachten … erst bei belegtem Missverhältnis neu entscheiden“.
- Rahmen dieses Auftrags: keine Änderungen an Figuren-, Animations-, Bühnendateien; keine Produktintegration.

---

## 7. Frühere Arbeiten und ihre Ergebnisse

- **Fachplan E (Progression und Wirtschaft) §A5.6, B2:** Simulation sah PP-Mangel bei schnellem Leveln voraus; Entscheidung E-K2-A vertagt bis Beleg. → U37 ist dieser Beleg.
- **Forschung J (Langzeitprogression D–S):** Drei-Achsen-Modell (Level/Attribute, Technik/Meisterschaft, Identität/Klasse), 86 Module; Lücke bei Verbündeten-, Kontroll- und Zustandseffekten; D+ bleibt Richtung.
- **Klassen- und Fähigkeitsforschung:** FAEH-GPT-02 (E-Angebote müssen zur Disziplin passen), Signatur-Idee je Klasse, erweiterter Zustandskatalog.
- **Werkstatt Charakter (Heldenatelier):** reine UI-Studie (Sternbild, Punkteprobe); mechanisch nichts Neues, bestätigt aber den Bedarf, Punkte vor dem Bestätigen erproben zu können.
- **Eigenes Vorexperiment (Architektur):** überwiegend technisch; hier nicht übernommen.

---

## 8. Chancen

### C1 „Übung zählt im eigenen Rang“ (PP-Gate an Rangboden)
- **Problem:** S-2 – nach L10 keine PP, Meisterschaft friert ein.
- **Mechanik:** Gate = min(PC-Level − 4, unterste Levelgrenze des eigenen Rangbands) (F: 1, E: 15, D: 30 …). Alles im eigenen Rang zählt; Gegner unterhalb des Rangs nie.
- **Regelaufwand:** tiny (eine Zeile in `skillFightQualifies`).
- **Spaßgewinn:** high – jeder ernsthafte Kampf im eigenen Rang trägt zur Technik bei.
- **Skalierung:** automatisch über Rangbänder.
- **Inspiration:** Skyrim/RuneScape (Übung zählt, solange es Widerstand gibt), Final Fantasy XII Lizenzpunkte.
- **Test:** S1-Wiederholung von U37: RC P5 bei L15, LL P5 bei L17 (vorher P3/P3); Farmrisiko: Wolf-L1-Farming bei L14 ergibt max. 1 Award je Skill und Kampf → 12–23 Kämpfe bis P5 (gleich wie heute). Zusätzlich gegen „levelup_review“ (beide P5 bei L10 – zu schnell) und „catchup“ (P4 bei L17 – zu langsam) verglichen.

### C2 „Meilenstein alle 5 Level“
- **Problem:** S-1 – 16 Level, 2 Angebote; Level sind leer.
- **Mechanik:** Bei L+5 und L+10 innerhalb eines Rangs und beim Rangeintritt öffnet die Engine eine **Rückschau**: Aus den bereits gesammelten Belegen (Muster, Taten, Insights) wird ein Entwicklungsschritt angeboten. Für eine Evolution mit Musterbeleg entfällt dabei die P5-Pflicht (P3 genügt). Kein Beleg → kein Angebot (Kanon ENT-228 bleibt gewahrt).
- **Regelaufwand:** small.
- **Spaßgewinn:** high – rhythmischer „Ding“-Moment mit Bezug zum eigenen Spiel.
- **Skalierung:** 3 Meilensteine pro Rang × 7 Ränge = 21 Momente; Inhalt wächst mit den Rangbudgets.
- **Inspiration:** Battle Brothers (Perk alle Level, aber hier belegbasiert), Trails/FFT (Meilensteine), D&D-Feats alle 4 Level.
- **Test/S5-Ableitung U37:** L5 „Guarded Long Lunge“ (riposte-Belege i19/i25; LL hat extra_band, daher passen nur cover/riposte), L10 „Guarded Razor Cut“ (riposte ×4), L15 Klasse + Ascendant Razor Cut. Aus 2 werden 5 bedeutsame Momente.

### C3 „Rangfaktor auf Technik-Rohkraft“
- **Problem:** S-3 – Ascendant bringt +4–9 %, weniger als ein Level.
- **Mechanik:** Beim Rangschritt auch Koeffizienten skalieren oder Kraft × (1 + 0,15 je Rangindex). Ziel: ein Rangschritt ≈ 2–3 Level-ups (+15–25 %).
- **Regelaufwand:** small.
- **Spaßgewinn:** medium-high – „meine Technik ist aufgestiegen“ wird spürbar.
- **Skalierung:** linear im Rangindex, nutzt bestehende Kalibrierung.
- **Inspiration:** Pillars of Eternity (Power Level skaliert alte Fähigkeiten), Dark Souls (Waffen-Upgrade > Stat-Punkt).
- **Test:** p6 mit geändertem `scaleToE` wiederholen; Zielband prüfen; fe_combat-Sim gegen E-Gegner.

### C4 „Rangskalierte Budgets“
- **Problem:** S-7, S-3 – flache Boni verfallen bis L104 um 80–90 %.
- **Mechanik:** Passive-, Klassen- und Effektbudgets × (1 + 0,75 × Rangindex), dieselbe Konstante wie gear `rank_scaling`.
- **Regelaufwand:** tiny.
- **Spaßgewinn:** medium – verhindert, dass Belohnungen wertlos werden; Voraussetzung für D–S.
- **Skalierung:** genau dafür gebaut (S3: Trait 9,8–15,3 % über alle Ränge).
- **Inspiration:** Diablo 2 (Affix-Stufen nach ilvl), Path of Exile Tiers.
- **Test:** S3-Skript; Gesamtkappen (`passiveTotals`) mitskalieren und prüfen, dass P5+Trait+Passive+Waffe kein Kappenbruch.

### C5 „E-Klasse als Spielweise mit Signaturtechnik“
- **Problem:** S-4 – Scheinentscheidung, tote Optionen, Iron-Mage-Fehler.
- **Mechanik:** (a) Richtungen nur aus der tatsächlich dominanten Disziplin (Fehlerkorrektur in `directions`). (b) Swift-Option streichen oder mit Initiative/Ausweichen statt STA belegen. (c) V2-Traits mit Strike-Primitiven (Iron: im Nahkampf ATK +8, siphon 4; Keen: crit_pp 6, crit_power 20; Steadfast: ≤ 50 % HP DEF +4, resist 8; Arcane: MATK +8, refund 2). (d) Bei Annahme durchläuft **ein genutzter Skill den passenden Schritt** der Richtung (Signaturtechnik).
- **Regelaufwand:** medium.
- **Spaßgewinn:** high – Klasse wird Spielweise.
- **Skalierung:** Signaturschritt je Rangaufstieg wiederholbar; Traits über C4.
- **Inspiration:** Darkest Dungeon (Klassen mit Identität), FFT Jobs, FF14 Job-Quests.
- **Test:** S4 mit `GD_TRAITS=v2`: Keen Rogue 83 % vs Iron 100 % gegen Elite (vorher identisch); Iron Warrior 89 %, Steadfast-V2 80 %. Swift bleibt tot → muss ersetzt werden.

### C6 „Attribute mit Profil“
- **Problem:** S-5, S-8.
- **Mechanik (minimal):** STA = 100 + f(VIT); PER-Krit-Kappe von +12 anheben bzw. rangskalieren; WIL → Resistenz. **Oder** Schwellen bei 15 × (Rangindex + 1) im Attribut, die einen bestehenden Primitiv-Bonus freischalten (z. B. PER 15: crit_power +10). Favored-Hinweis korrigieren (Hauptwert + VIT nennen).
- **Regelaufwand:** medium.
- **Spaßgewinn:** medium – mehr als eine sinnvolle Verteilung.
- **Skalierung:** Schwellen pro Rang.
- **Inspiration:** Dark Souls Soft-Caps (umgekehrt als Schwellen), Pillars-Attributprofil.
- **Test:** P3 mit zusätzlichen Builds (PER-Rogue, WIL-Mage) wiederholen; Ziel: mindestens 2 Builds je Klasse ≥ 90 % gegen Rudel.

### C7 „Ordinary-Passive umschulbar“
- **Problem:** S-6.
- **Mechanik:** Ordinary darf Ordinary ersetzen; Kernwerttraining stapelt sich in einem bestehenden Slot statt einen neuen zu belegen.
- **Regelaufwand:** tiny.
- **Spaßgewinn:** medium – nimmt Angst vor frühen Annahmen.
- **Skalierung:** neutral.
- **Inspiration:** Monster Hunter Dekorationen, D&D Retraining bei Level-up.
- **Test:** Unit-Probe auf `acceptPassive`; Kanon J-O9 bleibt (kein Knopf, nur Ersatz durch neuen Beleg).

### C8 „Herausforderung statt Levelabstand“
- **Problem:** S-9.
- **Mechanik:** Gemeinsames Maß = defeatXp(Gegner) / defeatXp(normaler Gegner gleichen Levels). PP, Taten und Insights nutzen diesen Quotienten (z. B. giant ≥ 4, PP ≥ 0,5).
- **Regelaufwand:** small.
- **Spaßgewinn:** medium – Belohnung folgt echter Gefahr (Elite/Boss, Rudel).
- **Skalierung:** dimensionslos, rangunabhängig.
- **Inspiration:** Pathfinder Challenge Rating, Battle Brothers Gegnerstärke.
- **Test:** P7 mit Quotient statt Levelabstand; Wolf ×1 +8 darf keine giant-Tat mehr sein, Oger +6 schon.

### Verworfene Ideen
- **Perk/Feat aus fester Liste je Level:** widerspricht ENT-03/ENT-228 (keine festen Bäume, keine Fähigkeit nur durch Level).
- **XP-Nerf oder weniger Level:** ENT-48, hoher Umbau; Problem ist Takt, nicht Menge.
- **Automatische Favored-Punkte:** Kanon 5+0; zudem P3: Favored-Paare sind teils schlechter.
- **Respec-Knopf:** J-O9.
- **Diminishing-Returns-Softcap:** Dumps bestrafen sich laut P3 bereits selbst; Softcaps wären undurchsichtig.
- **Volle Heilung beim Level-up:** XP-Timing-Exploit, widerspricht Kern #3.
- **XP-Glättung bei Mehrfach-Level-ups:** löst Symptom, nicht Ursache (leere Level).
- **Level-up-Rückschau für alle genutzten Skills:** S1 – beide Skills P5 bei L10, zu schnell.

### Empfohlene Reihenfolge
1. C1 + C2 (beheben den Kern: Takt der Entwicklung).
2. C5 (a)+(b) als Fehlerkorrektur, dann (c)+(d).
3. C4 als Grundlage für D–S, dann C3.
4. C7, C8, C6.

---

## 9. Proben

| ID | Was | Ergebnis |
|---|---|---|
| P1 | Event-Exporte U37/U30/U38 als Zeitachse (`p1_runlog.mjs`) | U37: L17, 15.268 XP (Kampf 7.366, Quest 7.902), 16 Level-ups aus 19 Ereignissen, 13 Kämpfe, 17 PP, 2 Angebote. U30: L11, 6 PP. U38: L9, 3 PP, Bogen ohne PP. |
| P2 | XP-Kurve und PP-Tempo (`p2_xpcurve.mjs`) | 0,6 Level je Gleichstand-Kill auf jedem Rang; kumuliert L15 10.500 … L90 400.500; P5 nach 12/17/23 Kämpfen. |
| P3 | Attribut-Builds in fe_combat (60 Seeds, 5 Builds, L5–L25) | Hauptwert+VIT dominiert; Spread/Dump verlieren gegen Rudel; Gleichstand-Kampf levelinvariant (3,92 Runden). |
| P5 | E-Klassenoptionen synthetisch (`p5_class_e.mjs`) | Iron Mage falsch; Iron = Keen Rogue (+10,1 %); Swift +0 %. |
| P6 | Wert einzelner Upgrades auf Hauptangriff (`p6_upgrade_value.mjs`) | P5 +20 %; Ascendant +6–9 %; Level-up +6,5–9,6 %; Trait +6,5–13,9 %; core +2 +2,6–3,9 %; Waffe E +8–26 %. |
| P7 | giant-Bedingung gegen echte Siegchance | Goblin +8 L5: 13–72 %; Wolf +8: 100 %; Oger +6: 0 %. |
| P8 | Ressourcenverbrauch je Kampf | STA 27–47/100; MP 48–63 von 152–352. |
| S1 | U37-Kampffolge unter 4 PP-Regeln | current P3/P3; levelup_review P5 bei L10; catchup P4; rank_floor P5 bei L15/L17. |
| S3 | Verfall flacher Boni L15–L104 | Trait 8,7 % → 1,8 %; mit Rangfaktor 9,8–15,3 %. |
| S4 | Klassenoptionen L15 in fe_combat (80 Seeds), aktuell vs V2 | Swift = keine Klasse; V2 trennt Keen/Iron (83 % vs 100 % Elite). |
| S5 | Meilenstein-Ableitung für U37 (Handauswertung aus P1-Mustern) | 5 statt 2 Momente: L5/L10 Guarded-Evolutionen, L15 Klasse + Ascendant. |

Alle Skripte und Rohausgaben: `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/progression/probes/`.

---

## Prüfung

Gegenprüfung gegen A0 .324 (`avereth-engine`, nur gelesen), Planungsdokumente und die Probe-Ausgaben dieser Linse. Eigene Nachrechnung: `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/verify_progression/v1_levelup_vs_ascendant.mjs` (Ausgabe `v1_out.txt`).

| ID | Urteil | Begründung und entscheidender Beleg |
|---|---|---|
| S-1 | bestätigt, Zahlen korrigieren | 16 Level-ups aus 19 XP-Ereignissen, 13 Kämpfe und nur 2 Angebote vor L15 stimmen (`probes/u37_timeline.txt`). Falsch: Es gab **vier** Doppel-Level, nicht drei durch Quests. Zwei kamen aus Kämpfen (i67 Goblin Lookouts, i141 Bark Walker), zwei aus Quests (i147, i235). Die 900-XP-Quest (i101) gab nur ein Level. U37 lief mit `xp_multiplier 1.5` (U37 `REVIEW.md` Z. 14). Das verstärkt den Effekt, wird in S-1 aber nicht eingerechnet. „Sonst nichts“ stimmt nicht ganz: Jedes Level ändert den Schaden um ±2 % je Levelabstand, gedeckelt bei 6 Leveln (`rules.json` fe.combat.gap 2, `fe_combat.js:81–85`, `combat.js:544`). |
| S-2 | bestätigt, mit Einschränkungen | Die Schranke liegt in `skills.js:449–451`/`564`. Nach i141 gab es in U37 keine PP mehr: Thorn Runner L5/L7 bei PC L14 und Wölfe L1 bei L15 liegen unter der Schranke. E-K2-A ist belegt (`ideenregister/REGISTER.md:3887`). Nicht gewichtet wurden diese Punkte: (a) Übung bringt 12 × Affinität PP je Skill und Spieltag, ohne Levelschranke und ohne P-Kappe (`rules.json` growth.train_pp, `v4/growth.js:526–536`, `skills.js:618`). Evolution und Ascendant brauchen trotzdem qualifizierende Kämpfe (`skill_growth.js:155–161`). (b) Ab Rang E wird die Schranke für F-Skills **strenger**, PC−2 statt PC−4, weil `fOffense` einen PC auf Rang F verlangt. (c) U30 lief auf .288, U38 auf .320, U37 mit ×1,5. |
| S-3 | widerlegt (Kernaussage) | Der Vergleich ist verzerrt. P6 vergleicht den Ascendant mit einem Level-up, bei dem alle 5 Punkte in den Hauptwert gehen, obwohl die Basis-Builds Hauptwert:VIT 1:1 verteilen. Realistisch bringt ein Level-up nur +4,6/4,8/3,2 % bei L15 und +2,8/2,9/2,2 % bei L29. Der Ascendant bringt +6,1/6,5/8,7 % bzw. +3,7/3,9/6,0 % und ist damit **1,3–2,7 realistische Level-ups wert** (`verify_progression/v1_out.txt`). Schon in P6 schlägt beim Rogue der Ascendant (8,7 %) das Voll-Level-up (6,5 %). Der Ascendant behält P5 (`state.js:485`, `skill_growth.js:292`) und öffnet E-kalibrierte Folgeevolutionen. Richtig bleibt: `scaleToE` skaliert nur die Basis (`skill_composer.js:215–218`). Der Rangschritt ist bescheiden und schwächer als ein F-Evolutionsschritt (+11–26 %) oder eine E-Waffe. Das ist eher medium als high. |
| S-4 | bestätigt, Teilaussagen korrigieren | Iron Mage stimmt. `feats.js:68` bucht jeden Angriffsskill als `offense`, auch Arcane-Zauber, und `class_growth.js:50` gewichtet das ×4. Quelle ist Adventure Simulation Lab B12 bzw. dessen GPT-Gegenreview, nicht U31. Iron Rogue ist gleich Keen Rogue, Swift Normal ist gleich „keine Klasse“ (`probes/s4_current_L15.txt`). Falsch ist „nur Steadfast verändert Kampfausgänge“: Keen/Iron Rogue hebt Elite-Bär von 70 % auf 100 %, Iron Warrior von 55 % auf 69 % und senkt den HP-Verlust gegen Wolf ×3 von −89 % auf −64 % (gleiche Datei). Swift ist nur bei Normal tot. Rare gibt als dritten Effekt DEF +6, dazu STA +35 und −15 % (`class_growth.js:103`, `rules.json` class_growth.budgets.rare). |
| S-7 | bestätigt | `skills.js:49–52` (D–S `null`), `class_growth.js:219`, `commands.js:568`. Das ist eine bewusste Vertagung (PROG-02/13/14), kein Fehler. Forschung J liefert eine Richtung, „kein Plan“ ist also überzogen. Die Verfallswerte über L29 sind Formel-Extrapolationen: `tools/sim/combat.mjs:21` lehnt Level > 29 ab. |
| S-5 | unsicher (gemischt) | Spread als Falle und Favored-Paare für Mage/Rogue ab L10 (0–3 % gegen Wolf ×3) sind bestätigt (`probes/p3_table.txt`). Bei L5 gewinnen Favored-Mage 100 %, Favored-Rogue 78 % und Spread-Mage 100 %. Widerlegt ist die „dominante Lösung“: Tank (VIT 3:1) gewinnt Rudelkämpfe ebenfalls zu 100 % und verliert weniger HP (Warrior −58 bis −66 % statt −78 bis −92 %). Beim Mage schlägt Tank den main+VIT-Build gegen den Elite-Bären bei L10 (78 % zu 52 %). Rogue-Dump-AGI gewinnt gegen Wolf ×3 auf **jedem** Level 100 %. „PER schwach“ ist für Rogue/Bogen falsch: Piercing Thrust skaliert mit AGI 0,75 und **PER 1,0**, Bow Shot mit PER 0,75, Reedline mit PER 1,125 (`content/classes.json`). Ein Level-up ganz in PER bringt +8,7 %, ganz in AGI nur +6,5 % (`v1_out.txt`). Die Favored-Builds scheitern an fehlender VIT, nicht an PER. WIL ist tatsächlich schwach: 17 von 19 Monsterankern machen physischen Schaden (`content/monsters.json`). U32 „20 Punkte unverteilt“ stammt aus einem Snapshot direkt nach einem Questsprung L6→8 (U32 `CODEX_GEGENREVIEW.md` Z. 24) und ist ein schwacher Beleg. |
| S-12 | bestätigt (rechnerisch) | Warrior main_vit gegen Goblin: 3,92 Runden und −29/−29/−29/−30 % auf L10/14/20/25 (`p3_table.txt`). Die „Tretmühle“ im Erleben setzt aber Gegner auf eigenem Level voraus. Kreaturenlevel hängen am Gebiet und nicht am PC (`npcgen.js:73–77`, `rules.json` fe.foes.roads bis L6). In F wächst der PC der Welt davon, zusätzlich mit +2 %/Level Schaden. Das Problem liegt eher bei S-2/S-9 (die Welt gibt keine PP) als im Gefühl, nicht stärker zu werden. |
| S-6 | widerlegt | `passive_growth.js:316–320`: Rare und Legendary dürfen **jeden** gehaltenen Passive ersetzen, also auch einen Ordinary. Ein früher Ordinary nimmt einem Rare keinen Platz weg. Die echte Grenze: Bei 4/4 Slots kann kein Ordinary mehr hinzukommen, und Kernwerttraining wird abgewiesen (`v4/growth.js:661–662`). Die ~20 h für core +2 stimmen (10 LP/h, Tageskappe 40, Bedarf 200). |
| S-8 | unsicher | P8 misst einen einzelnen Kampf. MP erholt sich nur mit 15 %/h Rast und 5 % je Reiseetappe, STA mit 50 %/h und 10 % (`rules.json` recovery). Bei L5 reichen 152 MP für etwa 2–3 Kämpfe zu 48–63 MP. MP bindet also in Kampfserien bzw. Dungeons. Im echten Spiel stand ein U32-Mage vor der Rast auf MP 31 (U32 `snapshot_02/REVIEW.md` Z. 11). Für L15 (352 MP) ist die Aussage plausibler. |
| S-9 | bestätigt, mit Hinweis | PP-Schranke (`skills.js:451`), giant-Tat (`feats.js:79`, giant_gap 5) und Trial (`passive_growth.js:84`) hängen am reinen Levelabstand. Übersehen: Der Insight-Weg nutzt **bereits** ein Gefahrenmaß, nämlich `defeat_xp > 1,15 × Standard` (`passive_insight.js:81–87`, Kommentar „+3 alone made even one-shot wolves Rare“). C8 verallgemeinert also ein vorhandenes Muster. |
| S-10 | widerlegt (veralteter Beleg) | U38 wurde auf .320 gespielt. Die Lücke ist als U38-07 dokumentiert und in .321 behoben (`testrun_10b/user-20261219-100943-320/CLAUDE_U38_UMSETZUNG_321.md` Z. 29). Seitdem sammeln Bogentechniken PP. Bow Shot gibt absichtlich keine PP (Schutz gegen Farmen, `skills.js:433–438`), bricht aber nach 3 harten Kämpfen zu einer eigenen Technik durch (`skill_growth.js:140`) und zählt für die Klasse als Precision (`feats.js:27`, `:73`). Offene Reste bleiben: U38-GPT-321-02/03 (F→E, Lernquellen). |
| S-11 | widerlegt für .324 | U37-13 wurde in .316 mit `9e433fbf6` behoben, der Commit ist Vorfahr von HEAD. Der Weg ist `rewards-model.js:94/111/145`: benannte Angebote im Sieges- und Level-up-Fenster, Badge im Heldenatelier. Es fehlt ein Spieltest nach dem Fix, die Wirksamkeit ist also offen, aber der U37-Beleg trägt nicht mehr. |

### Übersehene oder falsche Fakten für das Design

1. **Level wirkt direkt im Kampf:** ±2 % Schaden je Levelabstand, Deckel 6 Level, also ±12 % (`rules.json` fe.combat.gap, `fe_combat.js:81–85`, `combat.js:544`). Abschnitt 1.1 „sonst nichts“ ist falsch.
2. **Die Welt skaliert nicht mit:** Kreaturenlevel kommen aus Gebiet und Straße (`npcgen.js:73–77`, fe.foes.roads höchstens L6). Das treibt S-2 (keine PP) stärker als die Rechenformel und widerspricht der „Tretmühle“ aus S-12.
3. **Mehrere Hauptwerte pro Klasse:** Piercing Thrust PER 1,0 > AGI 0,75, Bow Shot und Reedline vor allem PER, Wake Cut (im Warrior-Kit der Probe) AGI 0,875 > STR 0,75 (`classes.json`). P3/P6 rechnen mit genau einem Hauptwert und unterschätzen PER deshalb systematisch.
4. **Übung als ungesperrter Meisterschaftsweg:** 12 × Affinität PP je Skill und Tag (`growth.train_pp`, `v4/growth.js:526`). Für C1 wäre „Übung sichtbar machen“ eine billigere Alternative als ein neues Gate. Evolutionsbelege brauchen weiterhin Kämpfe.
5. **Die Schranke springt bei L15:** F-Skills eines E-PCs zählen nur noch ab PC−2 (`skills.js:449–451`). C1 muss diesen Rangwechsel ausdrücklich abdecken.
6. **Rare-Klasse ist billig:** Eine einzige giant-Tat (Abstand ≥ 5, persönlicher Kill) macht die E-Klasse Rare (`feats.js:144`: offensiv +12, 3 Effekte). Mit Wolf +8 bei 100 % Sieg (P7) ist das trivial. `#class later/renew` (`commands.js:35`, `class_growth.js:163–176`) erlaubt bewusstes Aufschieben. Das ist ein echter, unerwähnter Entscheidungshebel und zugleich ein Exploit.
7. **Ascendant behält P5 und öffnet E-Folgeschritte.** Gegen ein realistisches Level-up ist er 1,3–2,7-mal so viel wert (`v1_out.txt`). Die Bewertung „schwächer als ein Level-up“ sollte aus Kurzfazit und C3-Begründung raus.
8. **Klassenparität fehlt als Schwachstelle:** Mage main+VIT schlägt den Elite-Bären +2 zu 42–90 %, Warrior zu 0–3 % und Rogue zu 0 % auf allen Leveln (`p3_table.txt`). Bei L15 ohne Klasse gewinnt der Mage zu 100 %, der Warrior zu 55 %, der Rogue zu 70 % (`s4_current_L15.txt`). Für Progression und Spielspaß wiegt das schwerer als S-6 oder S-11.
