# Beleg 04 · Klassen, Skills, Passive, Tatenbuch und Begleiterprogression

**Forschung E · 30.11.2026 · Claude.** Produktstand .276 (`d2a4ba58`). Forschung C (Persönlichkeit, Beziehungen, Eigeninitiative der Begleiter) läuft parallel; dieser Beleg behandelt **nur die quantitative und mechanische Entwicklung** und entwirft kein soziales System. [Hauptbericht](../AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Begleiterdaten](daten/companion_results.json)

## 1. Organische Entwicklung heute (IST)

| Baustein | Regel und Zahlen | Code |
|---|---|---|
| Proficiency | je eingesetztem Skill und qualifizierendem Kampf 12 PP × höchste Klassenaffinität (natürlich 18 PP); offensive F-Skills nur gegen getroffene Gegner bis PC-Level −4 und bei Sieg; Beförderung F-Kampagne C1/C2/C3 = 50/75/100 PP je Stufe (`f_balance.promotion_progress`) → **P5 nach 200/300/400 PP ≈ 11/17/22 Kämpfen** | `rules.proficiency`, `rules.f_balance` |
| Skill-Evolution | P5 und zwei qualifizierende Kämpfe mit demselben Muster (mehrere Gegner ENGAGED, Band geschlossen, Teildeckung, MEDIUM auf voller Reichweite, Treffer vor eigenem Zug, Verteidigung mit Restschaden); Durchbruch aus Basic Attack (3 Kämpfe), Kombination zweier Skills (3 Kämpfe); höchstens 3 offene Angebote; Annahme durch Spieler | `src/v4/skill_growth.js` Kopf, `rules.growth.development` |
| Rank-Evolution F→E | gemeisterte F-Technik bei eigenem E-Machtrang, Complexity bleibt, P5 und 0 PP | .263, `skill_composer.js developSkill` |
| Lernen | Quelle (Lehrer mit Kompetenz und Rang, Manual, Stein), LP 20/h Lehrer, 10/h selbst, Tagesdeckel F 60/40; C1 braucht 100 LP (≈ 2 Tage mit Lehrer); Gildenprimer 80 cp | `rules.growth`, `rules.f_balance` |
| Passive Ordinary | Training eines Grundwerts bis 200 LP (Selbstrate, Tagesdeckel) **oder** drei erfolgreiche Engineproben desselben Werts an verschiedenen Merkmalen über ≥ 2 Tage | `rules.growth.passive` |
| Passive Rare | gewonnener Kampf gegen Gegner ≥ 5 Level über dem PC, von ≥ 50 % auf ≤ 25 % HP gedrückt, mit eigenem Skill (sicher); knapp (≥ 3 Level, ≤ 35 %) mit 40 % Würfel; ähnliche Kämpfe geben nichts erneut | `passive_growth.js` trialEvidence |
| Passive Legendary | nur über enginegebuchte Quelle (Passive Stone), äußerst selten | Kanon §8 |
| Slots | vier unter B, Austausch nur Rare/Legendary gegen ausdrücklich gewähltes altes Passive | `rules.passive_design.slots` |
| E-Klasse (L15) | Richtungen aus Skill-Tags, tatsächlich benutzten Stilen, Wertinvestition und Taten (offense, defense, arcane, precision, mobility, control, hybrid, endurance); Qualität Normal/Rare; Budget Normal +4 Wert/+8 ATK·MATK/+20 Pool/8 %, Rare +6/+12/+35/15 % | `src/v4/class_growth.js:39–140` |
| Klassenqualität | **Rare**, wenn eine Riesentat (persönlich besiegter Gegner ≥ 5 Level über dem PC) **oder** ≥ 3 Tatpunkte in ≥ 2 Kontexten (je Kontext höchstens 2, alle Entwicklungen zusammen 1) | `src/v4/feats.js:99` classQuality |
| Taten | giant (≥ 5 Level), odds (≥ 5 persönlich besiegte Gegner ≥ PC-Level in einem Kampf), survival (Start ≥ 50 %, Tief ≤ 35 %, Abstand ≥ 3), development (angenommene Evolution); **persönlich = ≥ 50 % des Schadens am Gegner vom PC** | `feats.js:27` fightFeats |

## 2. Befund: Levelaufstieg überholt die Skill-Meisterschaft (RECH + NAT)

Ein gleichstufiger normaler Gegner bringt 0,6 Level, ein Skill je Kampf aber nur 18 PP. Bei typischen Zweier- bis Dreiergruppen erreicht ein PC L15 in **8–12 Kämpfen** (plus 26 % Quest-XP); sein Hauptskill sammelt dabei **140–210 PP** – ein C2-Skill liegt bei Rangwechsel etwa auf **P3**, ein C1-Skill auf P4. Natürlich: bis L10 (User15) genau **eine** Beförderung, **kein** Evolutionsangebot in 14 Läufen.

**Folge:** Die im Auftrag beschriebene Rolle von F („Grundlagen und erste individuelle Entwicklung“) wird heute vor allem durch Starterwahl, Werteverteilung, Primer und Ausrüstung getragen; **Evolutionen sind faktisch ein E-Thema**. Ob das so gewollt ist, kann nur natürliches Spiel bis E zeigen. Optionen siehe Hauptbericht §11 (Entscheidung E-K2).

## 3. Taten und Klassenqualität in Gruppen (IST)

- Die Bedingung „persönlich ≥ 50 % des Schadens“ (`rules.class_growth.personal_share`) macht Taten in Gruppen selten: Bei User21 (5er-Gruppe) verzeichnet das Tatenbuch je Kampf höchstens einen persönlich besiegten Gegner, keine Tat.
- **Folge:** Eine Rare-Klasse ist heute praktisch eine **Solo- oder Kleingruppenleistung**. Das ist plausibel (außergewöhnliche persönliche Leistung), benachteiligt aber Spieler, die überwiegend in Gruppen spielen. Keine Änderung empfohlen ohne natürliche E-Daten; Beobachtungspunkt.

## 4. Welche Leistungen für besondere Klassenentwicklung taugen (HYP, Forschung D N9 beachtet)

Kriterien aus Kanon und externer Forschung (Beleg 07 §5): engine-prüfbar, einmalig je Tatschlüssel, kontextgebunden, nicht abzählbar, keine sichtbare Pflichtliste.

| Leistung | Heute | Taugt für spätere Klassenqualität? | Begründung / Schutz gegen Farmen |
|---|---|---|---|
| Solosieg über deutlich Stärkeren (≥ 5 Level) | giant, wirksam | **ja** (besteht) | bereits je Kontext einmal |
| Überleben einer Lage, die tödlich hätte sein können | survival, wirksam | ja (besteht) | Abstand ≥ 3, HP-Bedingung |
| Erstbezwingung eines benannten Wächters/Bosses (eigene erste Räumung einer Etage) | nur Bossloot „first“, keine Tat | **ja, als neuer Kontext** | Schlüssel Dungeon + Etage + Rolle, einmalig; gilt auch in Gruppe, wenn der PC tatsächlich mitwirkt (eigene Abstufung „in der Gruppe“) |
| Solo-Räumung einer ganzen Etage ohne Rückzug | nicht erfasst | ja, **abgestuft** (U04-Wunsch) | Schlüssel Etage + Zyklus einmalig; bei Wiederholung nichts |
| Außergewöhnliche Erkundung (erster belegter Zugang zu einem verborgenen Ort, REACH/FIND aus D) | nicht erfasst | **später**, als neutraler Kontext (N9: zunächst ohne Wirkung) | nur echte Entdeckung, nicht Reise |
| Seltene magische Erkenntnis (Durchbruch, Kombination, C3-Technik) | development, wirksam (alle zusammen 1 Punkt) | ja (besteht) | bereits gedeckelt |
| Rettung, Schutz, Eskorte unter echter Gefahr (D Phase 2) | nicht erfasst | **offen** – nur aufzeichnen (N9) | Gefahr muss belegt sein, sonst Botengang |
| Herausragende Taktik (Sieg in Unterzahl gegen ≥ 5 Gleichstarke) | odds, wirksam | ja (besteht) | – |
| Anzahl Kills, Aufträge, Tage | – | **nein** | farmbar, Pflichtliste |

**Empfehlung:** N9 bleibt für Phase 2 gültig (nur aufzeichnen). Für die **nächste Klassenentwicklung (D)** eine Nutzerentscheidung vorbereiten, ob „Erstbezwingung“ und „Solo-Etage“ als zusätzliche Kontexte zählen (Optionen im Hauptbericht E-K3). Legendary bleibt an frühere Rare-Qualität und extreme Fakten gebunden.

## 5. Skills, Synergien und Spezialisierung (HYP)

- **Achsen getrennt halten** (.262): Rang = Machtstufe, Complexity = Funktionsbreite, Proficiency = Meisterschaft. Die .263-Umsetzung trägt; natürliche E-Daten fehlen.
- **Synergien (PROG-07)** existieren bereits mechanisch als „Kombination“ (zwei Skills nacheinander in drei Kämpfen → neue Technik). Das ist die organische Form; ein separates Synergiesystem ist nicht nötig.
- **Spezialisierung D (Theorie):** zweite Klassenentwicklung als **Vertiefung der E-Richtung oder Wechsel in eine aus Nutzung belegte Nachbarrichtung**, Optionen wieder aus Evidenz (Stil, Taten, Skills), keine Bäume. Neue Merkmalsarten jenseits von Statboni (z. B. eine Reaktion je Runde, Schutz eines Verbündeten, Wirkung gegen deutlich schwächere Gegner) nur mit Engine-Wirkung und eigener Kalibrierung – Voraussetzung KAMPF-15/KAMPF-04.
- **Qualitative Klassenunterschiede, die heute schon natürlich entstehen:** Nahkämpfer ziehen die Angriffe auf sich (`lineTarget`), Mage gewinnt über Reichweite, Rogue über Hinterhalt (nicht simuliert). Darauf sollten spätere Spezialisierungen aufbauen (Schutz, Kontrolle, Eröffnung), statt neue Rollen zu erfinden.

## 6. Begleiterprogression (IST + RECH)

**Mechanik heute:**

| Aspekt | Regel |
|---|---|
| Level/XP | gleicher Anteil wie der PC aus Kampf- und Quest-Pool (`splitPool`); getrennt von der Gruppe **kein** Zuwachs |
| Werte | fünf Punkte je Level nach Vorlagenpriorität (`progression.js:47–55`) |
| Skills | eigene PP aus tatsächlicher Nutzung (User21: Brenna, Doran, Sera, Tam → P2); Signaturtechnik ab L5 bei Materialisierung |
| Evolution, Klasse, Passive | **nur PC** (`skill_growth.js`, `class_growth.js`, `passive_growth.js` lesen `entities.pc`) |
| Ausrüstung | Vorlagen-Startausrüstung (ATK/MATK 6); Aufwertung nur durch Übergabe und Anlegen mit Zustimmung (`party.js` performed equip) |
| Geld | erhalten Anteile (User21: 12–13 cp), geben nichts aus |

**Machtprofil eines neu materialisierten Begleiters gegenüber einem entwickelten PC gleichen Levels** (Rohschaden bester Angriff / HP; [Daten](daten/companion_results.json)):

| Level | Warrior | Mage | Rogue |
|---:|---|---|---|
| 3 | 0,81 / 1,00 | 0,70 / 0,82 | 1,07 / 0,91 |
| 10 | 0,97 / 1,00 | 0,73 / 0,58 | 0,99 / 0,79 |
| 14 | 0,97 / 1,00 | 0,73 / 0,53 | 1,00 / 0,76 |
| 18 | 0,80 / 1,00 | 0,61 / 0,49 | 0,85 / 0,75 |
| 29 | 0,84 / 1,00 | 0,63 / 0,44 | 0,90 / 0,72 |

**Befunde:**
1. **Begleiter bleiben im F-Band nahe am PC** (Warrior/Rogue 0,8–1,0), Mage-Begleiter sind wegen ihrer Punktepriorität deutlich zerbrechlicher (HP 0,5–0,8).
2. **Ab E fallen sie strukturell zurück:** keine E-Klasse, keine Evolution, keine Passive, und **neu materialisierte E-Begleiter tragen F-Startausrüstung (6)**. Ein L18-Mage-Begleiter hat 61 % des Rohschadens und 49 % der HP eines E-PC.
3. **Gemeinsames Reisen hält das Level gleich, aber nicht die Macht.** Getrennte Unternehmungen lassen Begleiter im Level zurückfallen; es gibt keine Automatik in beide Richtungen.
4. Ein Begleiter, der überlegen bleibt, entsteht heute nur durch höheres Startlevel (z. B. erfahrener NPC mit E-Individuallevel).

**Empfehlungen (HYP, mit C abzustimmen):**
- **Kein automatisches Angleichen** an den PC (Auftrag, Kanon).
- **Kleine, rein mechanische Konsistenzpunkte** für eine spätere Etappe: rangpassende Ausrüstung bei der Materialisierung von E-NPCs (statt F-Startausrüstung); Anzeige von Rang/Level/Ausrüstung im Partybereich ist bereits Besitzstand.
- **Eigene Entwicklung der Begleiter** nur über belegte Vorgänge: Signatur-Evolution aus tatsächlicher Nutzung (analog PC, aber ohne Angebot/Annahme durch den Spieler – NPC-Entscheidung gehört zu C), Ausrüstungskauf mit eigenem Geld nur über den normalen Handelsweg mit tatsächlicher Anwesenheit. Rare+-Entwicklung für NPCs (PROG-10) bleibt bis zu natürlichen E-Belegen zurückgestellt.
- **Verhältnis zu neu angetroffenen NPCs:** Neue NPCs folgen Vorlage/Individualrang ihres Ortes; ein langjähriger Begleiter darf schwächer oder stärker sein. Das ist erwünschte Weltvielfalt, solange Ausrüstung und Rang konsistent sind.

## 7. Grenzen

Begleitervergleich aus Sheets (abgeleitete Werte und `rawPower`), nicht aus Kämpfen; Taktik und KI der Begleiter nicht bewertet. Keine natürlichen Belege für E-Begleiter.
