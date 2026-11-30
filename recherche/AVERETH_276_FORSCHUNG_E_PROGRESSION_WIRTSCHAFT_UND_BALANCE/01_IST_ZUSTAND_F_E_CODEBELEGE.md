# Beleg 01 · Verifizierter F-/E-Ist-Zustand mit Codebelegen und Messgrößen

**Forschung E · 30.11.2026 · Claude.** Gelesen im isolierten Worktree des Produktcommits `d2a4ba580d5c4f5113994746bf5f48b801e61443` (`manifest.json` 4.3.0-c.6.6.276). Pfade relativ zu `avereth-engine/`. „vorläufig“ = im Content ausdrücklich als *provisional / no balance* markiert. [Hauptbericht](../AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

## 1. Progression

| Bereich | Regel F/E | Status | Beleg |
|---|---|---|---|
| Ränge | F 1–14, E 15–29, D 30–44, C 45–59, B 60–74, A 75–89, S 90–104; Machtrang = Level | geltend | `content/rules.json:46` · `src/derived.js:7` rankOf |
| Levelschwelle | 100 × aktuelles Level, Überhang bleibt, keine Auffüllung | Kanon §5 | `rules.json:39` · `src/progression.js:36` awardXp |
| Kampf-XP | round(Level × 12 × Rangabstand × Typ × Stärke) × 5; Typ normal 1, elite 1,5, boss 2,5; Rangabstand −2 ×0,25 … +3 ×8; Stärke ≥ 1 nach HP·ATK gegenüber Referenz (max 2,5) | Kanon §5 | `rules.json:428` · `progression.js:8,21` · `src/combat.js:67` hostileXp |
| Quest-XP | round(Questlevel × 15 × Typ) × 5; minor 1,5, standard 2, dangerous 3, major 5; Questlevel setzt der Boardschreiber | geltend, Level frei | `progression.js:62` · `src/v4/guild.js:573` |
| Teilung | Kampfpool gleich auf überlebende Teilnehmer, Quest-XP gleich auf berechtigte Mitwirkende, stabile Restverteilung | Kanon Party | `progression.js:75` · `combat.js:1637` · `guild.js:576` |
| Attribute | Basis 5, +1 auf zwei Favoriten bei Erstellung, 5 freie Punkte je Level, keine Favoritenpunkte | Kanon §5 (.195) | `rules.json:39` (favored_growth 0) |
| Abgeleitete Werte | HP 50 + 5·L + 5·VIT; MP 8·INT + 4·WIL; STA 100 (Mensch, fest); Init ⌊1,5·AGI⌋; DEF ⌊VIT/4⌋ + Ausrüstung; MDEF ⌊WIL/4⌋ + Ausrüstung | geltend | `rules.json:20` · `derived.js:90` |
| Erholung | Rast/Schlaf je Stunde 10 % HP, 15 % MP, 25 % STA; Reise 5 % MP/h; kein Regenerieren im Kampf | Kanon (User15-D1), Werte vorläufig | `rules.json:569` |
| Gildenrang | Novice … Legend getrennt vom Machtrang; Beförderung: 5 abgeschlossene Verträge des eigenen Rangs + nötiger Machtrang | geltend | `guild.js:1344` promotion · `rules.json:526` |

## 2. Kampf und Gegner

| Bereich | Regel | Status | Beleg |
|---|---|---|---|
| Schaden | Rohkraft (Basis + Werte × Koeff. + Anteil ATK/MATK) × Proficiency → − DEF, mindestens 10 % → Varianz 0,9–1,1 → Hinterhalt ×1,5 → Deckung/Effekte → einmal runden; Barriere vor HP | Core #11 | `combat.js:365` resolveStrike · `rules.json:100` |
| Aktionen | Haupt- + Nebenaktion je Zug; offener Angriff = First Strike (eigene Aktion von Runde 1, kein Bonus); echter Hinterhalt nur bei unaware | Kanon §5 (.208) | `combat.js:174–230` initEncounter |
| Gegnerwahl | gesetzte Priorität → Vergeltung am letzten Angreifer → nächster Gegner; instinktive Nahkampftiere bevorzugen Nahkontakt | geltend | `src/party_line.js:54` lineTarget |
| Gruppen | gemeinsame Gruppe nur über `group`-ID; Partylinie mit Positionen | geltend | `src/v4/group_combat.js` |
| Monsterskalierung | HP ×(1 + 0,2 g), ATK ×(1 + 0,22 g), DEF/MDEF ((x+1)(1 + 0,2 g) − 1), g = Level − 1; Elite HP ×1,75 ATK ×1,15; Boss HP ×2,5 ATK ×1,3; „strong“ +20 % HP/ATK | Content #7/#8 | `src/npcgen.js:11` · `content/monsters.json:474,532,539` |
| Körperpläne | 19 Anker, z. B. Wolf 23/9, Bär 63/14, Goblin 45/11, Oger 90/18, Schamane 36/12 magisch MEDIUM | Content | `monsters.json` anchors |
| Außenfenster | F: [1,1] [1,3] [4,7] [8,11] [12,14]; E: [15,15] [15,17] [18,21] [22,25] [26,29] | geltend (.263) | `monsters.json:1234` |

## 3. Dungeons

| Bereich | Regel | Status | Beleg |
|---|---|---|---|
| Rollenfenster | Anteil des Rangbands: Minion 0–0,3, Wächter 0,25–0,5, Boss 0,35–0,6 → F: 1–5 / 4–8 / 5–9; E: 15–19 / 18–22 / 20–24 | **vorläufig** | `rules.json:656` · `src/v4/living.js:72` spansFor |
| Zyklus | Anzahl, Art und Level je Slot pro Zyklus gezogen; Reset F 3 Tage, E 4; Kapazität F/E 8 | vorläufig | `living.js:136` floorRun |
| Etagen heute | Glimmerdeep F1 (Käfer 2–4, Schleime 1–2, Königin Boss); Mossback F1 (Späher 2–3, Krieger 2–3, Häuptling Wächter) und E2 (Wachen 2–3, Schamane Boss); Old Crown F1 (Knochen 2–3, Galerie 1–2, Wächter) und E2 (Ghule 1–2, Ossuary Lord Boss) | Content | `content/lore.json` dungeons |
| Wanderbegegnung | im Dungeon ein PULSE-Fenster je Zug, Basis 15 %, relative Serie, Gefahr 30 % = nächster freier Minion der Ebene | Kanon §8 Paket B, U3-A | `rules.json:586` · `living.js:269` |
| Sonderbeute | Elite 25 %, Wächter erster Sieg 100 % (fine/superior, 2 % exceptional), Boss erster Sieg 100 % Ausrüstung (90 % superior, 10 % exceptional), Wiederholungen seltener; Stein 1–6 % | Kanon MON-02 | `monsters.json:548` |

## 4. Fähigkeiten, Passive, Klassen

| Bereich | Regel | Status | Beleg |
|---|---|---|---|
| Skillgrenzen | F C1/C2/C3 Basis 12/16/18, Koeff. 1,9/2,4/2,6, Kosten 5–10/8–16/12–22; E 18/24/27, 2,0/2,5/2,7, MP 8–14/12–22/16–30, effect_scale 1,5; D–S ohne Grenzen (abgelehnt) | vorläufig | `rules.json:186` |
| Proficiency | P1–P5: Kraft ×1/1/1,05/1,15/1,2, Kosten ×1/0,95/0,95/0,925/0,9; 12 PP × Affinität je Skill und Kampf; Beförderung F-Kampagne 50/75/100 PP je Stufe | Kanon §5 | `rules.json:112,237` |
| Evolution | P5 + 2 qualifizierende Kämpfe mit Muster; Rank-Evolution F→E | Kanon §5 | `src/v4/skill_growth.js` |
| Lernen | LP Lehrer 20/h, selbst 10/h; Tagesdeckel F 60/40; C1/C2/C3 100/200/300 LP | vorläufig | `rules.json:238` |
| Passive | Ordinary/Rare/Legendary, Budget je Qualität, Gesamtdeckel, 4 Slots unter B | Kanon §8 | `rules.json:164` · `src/v4/passive_growth.js` |
| E-Klasse | ab L15, Richtungen aus Evidenz, Normal/Rare-Budget, O1 +8/+12 ATK/MATK | .263 | `rules.json:674` · `src/v4/class_growth.js:39,65,87` |
| Klassenqualität | Rare bei giant-Tat oder ≥ 3 Tatpunkten in ≥ 2 Kontexten; persönlich ≥ 50 % Schaden | .263 | `src/v4/feats.js:27,99` |

## 5. Ausrüstung und Wirtschaft

| Bereich | Regel | Status | Beleg |
|---|---|---|---|
| Startkit (Ruleset 2) | Waffe ATK/MATK 10 (= F common), Rüstung starter | vorläufig („bis 10B“) | `content/gear.json` ruleset_kits |
| Waffen F | crude/common/fine/superior/exceptional 6/10/14/18/22; Preis fine 140, superior 260, exceptional 480 | geltend | `gear.json:680–690` |
| Waffen E | 8/14/20/25/31; Preis 120/200/350/650/1.200 | .263 | `gear.json:680` · `src/v4/items.js:311` |
| Rüstung/Schild | F-Referenz × Qualitätslage, je Rang ×(1 + 0,75 R) | geltend | `items.js:280–296` |
| Richtwert | Punkte × 8 × (1 + 0,75 R)² ÷ (1 + 0,75 R) (Waffe F mit Qualitätsfaktor); plausibel 0,5–2× (nur Audit) | geltend | `items.js:299,329` |
| Material | Körperplan-Grundertrag, je Rang ×3 | geltend | `monsters.json:789` |
| Tränke | F 30 HP / 25 MP / 30 STA; Rangfaktor ×(1 + 0,75 R) | vorläufig | `gear.json` item_effects · `items.js:256` |
| Lohnrichtwerte | Novice 30–600, Proven 100–800 nach Levelband | Richtwert | `rules.json:526` |
| Registrierung | 20 cp | Kanon | `rules.json:544` |
| Unterkunft/Essen | kein Engine-Richtwert; Bett 24 h am Ort bezahlt | Kanon §2 | – |

## 6. Begleiter

Siehe [Beleg 04 §6](04_KLASSEN_SKILLS_TATEN_BEGLEITER.md#6-begleiterprogression-ist--rech): gleiche XP-Anteile, Punkte nach Vorlage, eigene PP, keine Evolution/Klasse/Passive, Vorlagenausrüstung; Kampfbeteiligung über `src/party.js:18` fighters.

## 7. Überholte historische Annahmen

| Historische Aussage | Quelle | Stand .276 |
|---|---|---|
| „Quest-XP erhält jeder voll“ | .261 (früh) | widerrufen (.262 R2); geteilt |
| „Alle NPC-Vorlagen enden bei L14“ | .262 R7 | Abenteurer-Vorlage max. 14, E-Individuallevel über .263-Pfad; **E-NPCs erhalten aber F-Startausrüstung** (Beleg 04) |
| „Lernkette kennt keinen Rang“ | .262 R8 | behoben in .263 (Rang im Ziel, Signatur, Lehrer) |
| „E-Waffe nur +1 je Qualität“ | .261 | behoben (.263: ×1,4) |
| „Gleichlevel-Kämpfe werden mit dem Level härter“ | .261 | gilt F→E, **sättigt ab E** (Beleg 03 §2) |
| „Old Crown E2 solo ab Mitte E, Mossback E2 Gruppeninhalt“ | .262 | auf .276 bestätigt (Beleg 02, Experiment DE) |
| „Ein Abenteuerzyklus bringt 4–7 Level“ | .262 | natürliche F-Belege noch schneller (Solo-F1 L1 → L5, Jagd L3 → L7) |
| „Rare Defense extrem stark“ | .262 R5 | unverändert; natürlich unbeobachtet |

## 8. Messgrößen für künftige Progressionsstufen

Damit spätere Ränge vergleichbar sind, sollten Abnahmen und Usertests dieselben Größen erfassen (alle aus vorhandenen Events ableitbar):

| Messgröße | Definition | Quelle |
|---|---|---|
| Kämpfe und aktive Minuten je Level | `turn.begun`/`level.up`, Chatzeit | Events, Chat |
| XP-Anteile | Kampf / Auftrag / sonstige | `xp.changed.reason` |
| Gleichstufiger Trefferanteil | Schaden je Gegnertreffer in % der PC-HP gegen gleichstufige Normalgegner | Kampflog |
| Treffer bis Sieg | eigene Angriffe bis ein gleichstufiger Gegner fällt | Kampflog |
| Rasten je Etage, Raststunden, Tränke | `time.advanced` rest, Itemverbrauch | Events |
| Räumquote solo/Gruppe je Etage | `dungeon.cleared`, Tod/Flucht | Events |
| Ausrüstungsanteil | Waffen-/Rüstungsbeitrag am Rohschaden/Schutz | `deriveCharacter` |
| Kaufkraft | Aufträge je Ausrüstungsschritt (Lohn + Verkauf ÷ Preis) | Münz- und Handelsereignisse |
| Preisstreuung | Verkaufserlös ÷ Richtwert, Auftragslohn ÷ Bandmitte | `transaction.completed`, `priceAudit` |
| Begleiterabstand | Rohschaden und HP des Begleiters ÷ PC | Sheets |
| Entwicklungstempo | PP je Kampf, Kämpfe bis P5, Zeitpunkt erster Evolution | `skill.progress`, `skill.evolved` |
