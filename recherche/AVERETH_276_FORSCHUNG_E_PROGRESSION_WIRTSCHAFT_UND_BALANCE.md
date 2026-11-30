# Avereth .276 – Forschung E: Progression F–S, Klassenentwicklung, Wirtschaft und Spielbalance

**Claude · 30.11.2026 · unabhängige Forschung, keine Implementierung, keine Freigabe weiterer Ränge.** Fester Produktstand `d2a4ba580d5c4f5113994746bf5f48b801e61443` (4.3.0-c.6.6.276) in einem isolierten Worktree, nur gelesen. Keine Änderung an Produkt, Balancewerten, Kanon, Roadmap, zentralem Register oder ST-Profil; keine Providerrequests, keine neuen Remote-Branches.

[Belegordner](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/README.md) · [01 Ist-Zustand](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/01_IST_ZUSTAND_F_E_CODEBELEGE.md) · [02 Kampf/Dungeon](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/02_KAMPF_DUNGEON_SOLO_PARTY.md) · [03 Rangprogression](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/03_RANGPROGRESSION_F_BIS_S.md) · [04 Klassen/Begleiter](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/04_KLASSEN_SKILLS_TATEN_BEGLEITER.md) · [05 Wirtschaft](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/05_WIRTSCHAFT_UND_BELOHNUNGEN.md) · [06 Natürliche Belege](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/06_NATUERLICHE_BELEGE.md) · [07 Externe Forschung](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/07_EXTERNE_FORSCHUNG.md) · [08 Registervorschlag](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/08_REGISTER_PFLEGEVORSCHLAG.md)

**Kennzeichen:** **IST** Code/Content (`d2a4ba58`) · **NAT** natürlicher Spielbeleg · **SIM** eigene Offline-Simulation mit Produktfunktionen · **RECH** Rechnung · **EXT** externe Quelle · **HYP** Vorschlag. Vorschläge sind entweder **[F/E-belegt]** (stützen sich auf F-/E-Code, Simulation und natürliche F-Daten) oder **[D+ Theorie]**.

## 0. Kurzfassung

1. **F-Dungeons sind heute Einstiegsinhalt.** Schon ein **L1-Mage räumt eine F1-Etage solo** – mit 1–2 Rasten als zentraler Ressource (NAT 5/5 Räumungen; SIM 40–100 % mit Aufstieg in der Etage). Ein „starker, angemessen entwickelter F-Rank“ (L7, gute F-Ausrüstung) räumt alle drei F1-Etagen zu 100 % **ohne nennenswerte Rast und ohne Trank** (SIM). Ursache: Die Rollenfenster der Etagen liegen auf **0–60 % des Rangbands** (F-Boss L5–9); **für L10–14 und L25–29 gibt es keine Dungeonetage** (IST).
2. **Gruppen ab drei Personen sind gegen jede F-Etage praktisch unverwundbar** – in allen sechs untersuchten Balancemodellen (SIM). Die User21-Fünfergruppe (Boss nach Runde 1) wird in Größenordnung und Ablauf reproduziert. Treiber sind **Aktionsökonomie** (ein Bosszug gegen vier bis fünf), die **Zielwahl der Gegner** (Vergeltung/Nähe, Nahkämpfer schirmen den Fernkämpfer ab) und verteilte HP; **Fokusfeuer** spielt im heutigen Gegnerverhalten praktisch keine Rolle.
3. **Für das Nutzerziel trägt am besten „mehr verteilte Begegnungen“ (M1), punktuell ergänzt um ein kleines Bossgefolge (M6).** Ohne Rast scheitert der starke Solist dann häufig, mit Rast räumt er sicher (1–2 Rasten, Tränke im Bosskampf); Gruppen bleiben mühelos. **Stärkere Einzelgegner (M2) wirken weder solo noch in Gruppen** und sind zu verwerfen. Rollenmix (M3) differenziert Klassen, trifft aber den Rogue hart, dessen Hinterhalt nicht simuliert ist.
4. **Rast ist billig, und das bleibt unter der festgelegten Dungeon-PULSE-Chance so** (Unterbrechung in 1–10 % der Expeditionen). Ressourcenmanagement entsteht daher über **Begegnungsdichte zwischen Rasten** und **Bosskämpfe aus vollem Vorrat**, nicht über gefährliche Rast. Die wichtigste Spielerentscheidung ist die **Rastdisziplin** (zu spätes Rasten: 13–42 % Todesrate).
5. **Das XP-Tempo ist rangunabhängig und schnell:** 1,67 gleichstufige Kills oder 0,67 Standardverträge je Level, in jedem Rang (IST/RECH). Natürlich: L1 → L5 durch eine Solo-F1-Etage, L3 → L7 durch einen einzigen Jagdauftrag. **Skill-Meisterschaft hält damit nicht Schritt** (P5 nach 11–22 Kämpfen, L15 nach 8–12): Evolutionen sind faktisch ein E-Thema; natürlich wurde keine erreicht.
6. **Lineares Fortschreiben der heutigen Formeln bis S erzeugt „dasselbe Spiel mit größeren Zahlen“:** Gleichstufige Kämpfe sind ab E in allen Rängen nahezu gleich (Bärentreffer ~14 % der HP), und der relative Abstand benachbarter Ränge schrumpft (F→E ×3,1 Level, A→S ×1,2). Empfohlen ist **R2: moderat lineare Zahlen plus qualitative Rangschwellen** (neue Handlungsarten, Signaturen, Domänen ab B); geometrische Rangmacht (R1) ist auszuschließen.
7. **Die Waffenrichtung ×1,4 je Rang trägt rechnerisch bis S** (Waffenanteil stabil 20–25 % statt Absinken auf 6 %). **Vor D ist eine eigene D-Waffen-/Preistabelle Pflicht:** Die heutige Generik ergäbe D-Waffen unter E-Werten (D exceptional ATK 29 < E 31, Richtwert 580 < 1.200 cp).
8. **Wirtschaft:** Notwendige Ausgaben sind praktisch null (Bett 4 cp gegen Aufträge von 50–180 cp); Geld wirkt nur über Ausrüstung und Lernen. Die größten Streuungen kommen aus der Erzählung (gleiche Etagenräumung 50–180 cp und 150–900 Quest-XP; Verkäufe ×1,6 bis ×32). Am F→E-Übergang besteht eine **Einkommensdelle** (Proven L15–17 100–200 cp < Novice L12–14 350–600 cp). Die Richtung ×2,5 trägt bis B nur mit **einheitlichem Faktor für Lohn, Material und Preis**.
9. **Belohnungen für Forschung D:** Empfohlen **R-A** (Familienfaktor 0,5–1,4 auf den bestehenden Lohnrichtwert, Quest-XP-Typ nach belegter Gefahr) mit Teilstufe **50 %/50 %** ohne Beförderungscredit. Nichtkampfaufträge zahlen ähnlich, bringen aber nur 34–68 % der XP einer Jagd – attraktive Alternative ohne Entwertung riskanter Unternehmungen.
10. **Begleiter** bleiben im F-Band nahe am PC (Warrior/Rogue 0,8–1,0 Rohschaden), fallen ab E strukturell zurück (keine Klasse, Evolution, Passive; neu materialisierte E-NPCs tragen **F-Startausrüstung**). Keine Angleichung empfohlen, aber ein kleiner Konsistenzpunkt (rangpassende Ausrüstung).

**Keine Freigabe von D+.** Konkrete D+-Werte bleiben Vorschläge bis zu natürlicher E-Erfahrung und ausdrücklichen Nutzerentscheidungen (§11).

<a name="arbeitsgrundlage"></a>

**Arbeitsgrundlage und Remote-HEADs.** Zu Beginn (30.11.2026, 16:09 UTC): `main` = `ff890384` (Forschung D Entscheidungen), `experiment/211-openrouter-helper-single-runner` = `cd015624` (.277 K1.3, unberührt), Produkt .276 = `d2a4ba58` (isolierter Worktree). Während der Arbeit erschienen auf main `267f911a` (Forschung C, Zwischenstand), `c9b15e0f` (User21-Fortsetzung M49–78 mit zweitem GPT-Review) und `3cb700a2` (Forschung C, final); alle integriert, die Fortsetzung zusätzlich ausgewertet (Beleg 06), der Registervorschlag mit dem von C in beiden Reihenfolgen geprüft (Beleg 08). Eigene Zwischenstände: `3e81de0e`, `4f27538d`. Gelesen: 01, 02, 03, 07, Register (PROG/MON/KAMPF/HANDEL/QUEST/PARTY, ENT), E-Fachentscheidungen/Abnahme/Gegenreview .263, Balanceforschung .195/.208/.261/.262, Forschung B/D mit Nutzerentscheidungen, User21 mit Reviews, Patchentscheidung .277.

## 1. Verifizierter F-/E-Ist-Zustand

Vollständig mit Code- und Contentstellen in [Beleg 01](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/01_IST_ZUSTAND_F_E_CODEBELEGE.md). Die Kernzahlen:

| Bereich | F/E heute | Bewertung |
|---|---|---|
| XP | Kampf `L × 12 × Rangabstand × Typ × Stärke × 5`, Quest `Questlevel × 15 × Typ × 5`, Schwelle `100 × L`, gleich geteilt | rangunabhängiges Tempo; Questlevel vom Boardschreiber frei |
| Werte | Basis 5, +1/+1 Favorit, 5 freie Punkte/Level; HP 50 + 5L + 5 VIT, STA fest 100 | trägt; Mage-Begleiter fragil durch Vorlagenpriorität |
| Ränge | Machtrang = Level (F 1–14, E 15–29 …), Gildenrang getrennt (5 Verträge + Machtrang) | trägt |
| Ausrüstung | Waffe F 6/10/14/18/22, E 8/14/20/25/31; Rüstung linear ×(1 + 0,75 R); Startwaffe = F common 10 | ×1,4 umgesetzt; D fehlt |
| Skills | F/E-Grenzen je Complexity, P1–P5 (×1,2 Kraft), PP 12 × Affinität je Kampf, Beförderung 50/75/100 | Meisterschaft langsamer als Level |
| Klassen/Passive | E-Klasse ab L15 aus Evidenz, Normal/Rare (O1 +8/+12), 4 Passive-Slots; Rare über Taten (persönlich ≥ 50 % Schaden) | Rare faktisch Solo-Leistung |
| Gegner | linear im Level (HP +20 %, ATK +22 % je Level), Elite/Boss-Multiplikatoren, Außenfenster F/E | trägt bis S linear |
| Dungeons | Rollenfenster 0–60 % des Bands, drei F1- und zwei E2-Etagen, Dungeon-PULSE 15 % | obere Bandhälfte ohne Etage |
| Wirtschaft | Richtwerte (Punkte × 8 × Rangfaktor²), Material ×3 je Rang, Lohnrichtwerte, ausgehandelte Preise, kein Unterhalt | Geld wirkt nur über Ausrüstung/Lernen |

**Messgrößen für künftige Stufen** (aus vorhandenen Events ableitbar): Kämpfe/aktive Minuten je Level, XP-Anteile, gleichstufiger Trefferanteil in % HP, Treffer bis Sieg, Rasten/Tränke je Etage, Räumquote solo/Gruppe, Ausrüstungsanteil am Schaden, Aufträge je Ausrüstungsschritt, Preisstreuung, Begleiterabstand, PP je Kampf und Zeitpunkt der ersten Evolution ([Beleg 01 §8](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/01_IST_ZUSTAND_F_E_CODEBELEGE.md#8-messgrößen-für-künftige-progressionsstufen)).

## 2. Historischer Abgleich der Balanceentscheidungen

| Aussage / Wert | Herkunft | Status | Ergebnis dieser Forschung |
|---|---|---|---|
| XP ×5, Schwelle 100 × L, kein Farmnerf | Kanon §5, ENT-48 | **geltend** | bestätigt; Tempo rangunabhängig |
| Teilung Kampf- und Quest-XP | Kanon Party, .262-Korrektur | **geltend** | bestätigt (`splitPool`) |
| E-Waffen F × 1,4, E-Preise 120–1.200 | .263 Fachentscheidung | **geltend** | trägt; D-Tabelle fehlt |
| Waffen ×1,4 je Rang bis S | .262 HYP, Roadmap | **vorläufige Orientierung** | rechnerisch tragfähig (W1); linear (W2) fast gleichwertig |
| Wirtschaft ×2,5 je Rang bis B | .262 HYP, Roadmap | **vorläufige Orientierung** | nur mit einheitlichem Faktor für Material (heute ×3) |
| Rollenfenster 0–60 % des Bands | `rules.living`, „provisional“ | **vorläufig** | Lücke obere Bandhälfte |
| Proven-Lohn 100–800 cp | .263 | **Richtwert** | nicht monoton zur F-Obergrenze |
| Rare Defense „extrem stark“ | .262 R5 | Beobachtung | natürlich unbelegt, unverändert |
| „Gleichlevel-Kämpfe werden härter“ | .261 | **historisch, präzisiert** | gilt F→E, sättigt ab E |
| „E-Etagen Gruppen- oder Spät-E-Inhalt“ | .261/.262 | **bestätigt** | Old Crown E2 solo: Mage ab L18 mit Rast, Warrior/Rogue ab L26; Mossback E2 solo erst spät (Mage L26); zu zweit 75–100 %, ab drei 100 % |
| „Lernkette ohne Rang“, „NPCs ≤ L14“ | .262 R7/R8 | **überholt** | .263 behoben; E-NPCs aber mit F-Ausrüstung |
| Pauschaler Bossbuff | ENT-33 | **verworfen** | SIM bestätigt: wirkungslos gegen Gruppen |
| Feste Klassen-/Skillbäume | ENT-03 | **verworfen** | bleibt; Spezialisierung aus Evidenz |
| Dungeon-PULSE unverändert | ENT-59 (U3-A) | **geltend** | Ressourcendruck nur über Begegnungsverteilung |
| Neue Taten ohne Klassenwirkung | ENT-81 (N9) | **geltend** | Kandidaten benannt, Wirkung erst später (§7) |

## 3. Natürliche Spielerfahrung

Grundlage: 14 natürliche Läufe User08–User21 (alle Mage, kein Lauf über L10, **kein natürlicher E-Beleg**), getrennt davon modellgesteuerte und synthetische Läufe. Details und Quellen: [Beleg 06](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/06_NATUERLICHE_BELEGE.md).

| Frage | Natürlicher Befund |
|---|---|
| Wie schnell steigen Charaktere? | L1 → L2 ~13 Eingaben (Einstieg), danach 2–5 Züge je Level; L5 nach 87–180 aktiven Minuten; User15 L10 nach ~4,6 h |
| XP-Verteilung | Kampf 74 %, Auftrag 26 %; Solo-F1-Etage 990–1.415 Kampf-XP; ein Jagdauftrag mit drei Ghulen L3 → L7 |
| Einfluss der Gruppengröße | User21: 396 statt ~1.980 XP für dieselbe Etage; Lohn 50 cp → 13 cp je Person |
| Wachstum HP/MP | Mage HP 80 → 110 (L7), MP 72 → 168; STA nie bewegt |
| Kämpfe gegen schwächer/gleich/stärker | Tode nur L1 solo gegen Gruppen (.207/.208); Einzelgegner +4 Level schaffbar (Ghul L7 gegen L4-PC) |
| Ausgaben/Einnahmen erste Stunden | 20 cp Registrierung, Bett 3–10 cp; erstes Einkommen = erster Auftrag (50–180 cp) |
| Ausrüstung | ein Kauf: superior F-Stab 260 cp (MATK 10 → 18) nach zwei Aufträgen; Bossloot superior-Orb schon auf L3 (User21) |
| Neue Fähigkeiten/Evolutionen | eine Beförderung auf P2, keine Evolution, kein Lernen |

**Keine vorgetäuschte E-Abnahme:** Alle E-Aussagen dieses Berichts sind Simulation oder Theorie; die einzigen E-Spielläufe (.263) beginnen auf einem synthetischen L20-Fixture.

## 4. Quantitative Offline-Experimente

| Exp. | Frage | Umfang | Beleg |
|---|---|---|---|
| A | Solo auf heutigen F1-Etagen nach Klasse, Level, Profil, Rast/Tränke | 3 Etagen × 3 Klassen × 6 Level × Profile × 3 Politiken, je 60 | 02 §3 |
| D/DE | Gruppengröße 1–5 (F) bzw. 1–4 (E2) | je 60/40 | 02 §4 |
| B/BE | sechs Balancemodelle × 7 Fälle (F), 4 Modelle (E) | je 60/40 | 02 §5 |
| U21 | natürliche Fünfergruppe in allen Modellen | je 60 | 02 §5 |
| V | Validierung mit Aufstieg in der Etage gegen fünf natürliche Soloräumungen | je 60 | 02 §2b |
| H | Sensitivität (Fokus, Kit, Werte, Startdistanz, Rast- und Trankschwellen) | je 3 × 60 | 02 §6 |
| C | Kämpfe gegen −5 … +4 Level, Einzel/Gruppe/Elite, solo/zu zweit | 1.350 Zellen × 40 | 03 §4 |
| E/F | XP-Tempo; Fortschreibung der Formeln bis S mit drei Waffenvarianten | Rechnung mit Produktfunktionen | 03 §1–2 |
| G | Begleiterprofil gegenüber PC je Level | Produkt-Materialisierung | 04 §6 |
| W | Richtwerte, Einkommen, Kaufkraft, D–S-Szenarien, D-Belohnungsmodelle | Produktfunktionen + Rechnung | 05 |

**Methode:** Alle Kämpfe laufen durch `initEncounter`/`runCombat` mit Partylinie und Engine-NPC-Zügen; Figuren über den Produktsimulator, Begleiter über `materialise`, Gegner über `scaleCreature`, Etagen nach `living.js`, Rast nach `rules.recovery`, Wanderbegegnung nach `rules.pulse`. **Nicht abgebildet:** Stealth/Hinterhalt, Gelände, Spielerflucht, Verhandlung, fremde Gruppen, Fallen, First Strike. Rohdaten, Skripte und Reproduktion: [Belegordner](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/README.md#reproduktion). **Eine künstliche Kampfsimulation ersetzt keine natürliche Spielerfahrung;** die Validierung (V) zeigt eine pessimistische, aber strukturtreue Simulation.

## 5. Solo-/Party- und Dungeonbalance

<a name="dungeonbalance"></a>

**Faktoren (SIM + IST):**

| Faktor | Wirkung | Beleg |
|---|---|---|
| Aktionsökonomie | dominanter Faktor; zweite Person 0–20 % → 65–100 % Räumquote; Boss mit einem Zug gegen vier bis fünf | 02 §4 |
| Fokusfeuer | praktisch wirkungslos (±0 Prozentpunkte) | 02 §6 |
| Gruppenstärke | ab drei Personen 100 % in allen Modellen, End-HP ~100 % | 02 §5 |
| Anzahl/Zusammensetzung der Gegner | Gruppen gleichen Levels sind solo der Prüfstein; Fernkämpfer (Schamane) treffen den Rogue stark | 03 §4, 02 §5 |
| Verteilung über Abschnitte | stärkster Hebel für Solo-Ressourcenmanagement (M1) | 02 §5 |
| Ressourcen/Regeneration | Rast billig (1–10 % Unterbrechung), Tränke natürlich ungenutzt; F-Trank verliert mit dem Level an Wert | 02 §3, §7 |
| Rastmöglichkeiten | jederzeit, im Dungeon nur durch Wanderminion unterbrechbar | IST |
| Waffen- und Skillstärke | mittlere Hebel (Waffe ~20–27 % des Rohschadens, Complexity stärkste Skillachse) | 03 §3 |
| Bossmechaniken | stärkere Bosse wirkungslos gegen Gruppen; Gefolge macht Tränke im Bosskampf relevant | 02 §5 |
| Gegnerfähigkeiten | heute nur Werte, keine Signaturen (KAMPF-04 offen) | IST |
| Defensive Möglichkeiten | Verteidigungsskills, Rare Defense, Sidestep; Rastdisziplin wichtiger als Build | 02 §6 |

**Modellvergleich** (strong L7 solo ohne / mit Rast, W/M/R; Gruppen):

| Modell | solo ohne Rast | solo mit Rast | Rasten · Tränke | Gruppe 3–4 | Urteil |
|---|---|---|---|---|---|
| M0 Ist | 100/100/92 | 100/100/100 | 0,3 · 0,0 | 100 | Solist unterfordert |
| **M1 verteilt** | 67/77/53 | 100/100/100 | 1,2 · 0,0 | 100 | **trifft Ziel am direktesten** |
| M1b klein, viele | 100/100/86 | 100 | 0,6 · 0,0 | 100 | nur länger |
| M2 stärker | 97/96/83 | 100 | 0,3 · 0,1 | 100 | **verwerfen** |
| M3 Rollen | 62/70/20 | 98/97/91 | 1,1 · 0,6 | 100 | Klassen differenziert, Rogue leidet |
| M4 Ressource | 27/69/0 | 100 | 1,6 · 0,0 | 100 | stark, Gefahr der Länge |
| M5 Bossgefolge | 93/86/72 | 99/96/93 | 0,3 · 0,4 | 100 | Tränke relevant; E-Etagen solo unschaffbar |
| **M6 Kombination** | 66/73/36 | 99/97/89 | 1,0 · 0,3 | 100 | **ausgewogen** |

**Empfehlung [F/E-belegt]:** (1) **Bestehende Etagen unverändert lassen** (E-Fachentscheidung: Dungeonprofile behalten ihre Schwierigkeit). (2) Das Nutzerziel für den **starken** F-Solisten über **neue Etagen der oberen Bandhälfte** (F L10–14, E L25–29) erfüllen, die nach **M1** gebaut sind, mit **einem** Gefolgsmann beim Boss (abgeschwächtes M5). (3) M3-Rollen nur artgerecht (Schamanen bei Goblins, Geister bei Gräbern) und erst, wenn die Rogue-Eröffnung natürlich geprüft ist. (4) **Keine** PC-/Gruppenanpassung, **kein** Bossbuff, **keine** PULSE-Änderung.

**Eignung je Klasse:** Warrior profitiert von M1/M5 (Flächenschlag, Rüstung), Mage ist bereits stärkster Solist (Reichweite), Rogue verliert in M3/M5/M6 deutlich – **Rogue-Hinterhalt vor jeder Etagenänderung natürlich prüfen**. Spätere Spezialisierungen (Schutz, Kontrolle, Eröffnung) werden durch M3-artige Rollen am stärksten belohnt.

## 6. Langfristige Progressionsmodelle F–S

| Modell | Kern | Urteil |
|---|---|---|
| R0 Lineare Fortschreibung | heutige Formeln, Waffen ×1,4, Wirtschaft ×2,5 | **Zahlenunterbau ja, allein ungeeignet** (gleiches Spiel, Ränge rücken zusammen) |
| R1 Geometrische Rangmacht | zusätzlicher Machtfaktor je Rang | **ausgeschlossen** (Entwertung niedriger Gebiete, Neukalibrierung, EXT-Gegenbeispiele) |
| **R2 Qualitative Rangschwellen** | Zahlen moderat linear; an Rangübergängen neue Handlungsarten, Monster-Signaturen ab D, Domänen ab B | **empfohlen** [D+ Theorie] |
| R3 Hybrid | R2 plus begrenzter Zahlensprung erst ab B | für B+ prüfen |

**Untersuchungsrichtung je Rang** (keine Definition): F Grundlagen; E erste Spezialisierung (E-Klasse, Rank-Evolution); D zweite Klassenentwicklung als Vertiefung, Signaturgegner, Expeditionen; C regionale Bedeutung, Lehrerrolle, Signaturtechnik; B Half-Divine (Lore), Domänen, Passive-Kapazität B+; A/S Seltenheit, Titel, Weltwirkung. [Beleg 03 §6](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/03_RANGPROGRESSION_F_BIS_S.md#6-qualitative-leitbilder-je-rang-untersuchungsrichtung-keine-definition)

**Weitere Befunde:** Relative Bedeutung der Hebel heute: Gruppe > Level > Complexity/Proficiency > Taktik (Rast) > Ausrüstung. Gegen stärkere Gegner gilt: Einzelwesen bis +4 Level sicher, Gruppen gleichen Levels nicht – höhere Ränge in der Welt daher als **seltene Individuen und kleine Gruppen** zeigen (bestätigt .261). Niedrigere Gebiete bleiben bei linearen Formeln ab D zahlenmäßig relevant (Bär einen Rang tiefer trifft einen A/S-Charakter mit ~11 % HP). Seltenheit mächtiger Gegenstände und Personen sollte über Welt und Herkunft entstehen (Wirtschaftsmodell W4, Lore „Most people remain F/E“), nicht über Formeln.

## 7. Klassen-, Skill-, Ausrüstungs- und Begleiterentwicklung

[Beleg 04](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/04_KLASSEN_SKILLS_TATEN_BEGLEITER.md)

- **[F/E-belegt] Meisterschaft vs. Level:** P5 braucht 11–22 Kämpfe je Skill, L15 nur 8–12 Kämpfe; natürlich keine Evolution bis L10. F-Individualität entsteht heute über Starterwahl, Punkte, Primer und Ausrüstung. Beobachten; Optionen §11 E-K2.
- **[F/E-belegt] Rare-Klasse ist faktisch eine Solo-Leistung** (persönlich ≥ 50 % Schaden). Belassen, beobachten.
- **Taten mit späterer Klassenwirkung** (N9: zunächst nur aufzeichnen): geeignet sind Solosieg über deutlich Stärkere, Überlebensleistung, **Erstbezwingung** eines benannten Wächters/Bosses, **Solo-Räumung einer Etage** (abgestuft), seltene magische Erkenntnis, Sieg in Unterzahl; ungeeignet sind Kill-, Auftrags- oder Tageszähler. Außergewöhnliche Erkundung und Rettung erst aufzeichnen, Wirkung später.
- **Synergien** existieren organisch als Kombinationsdurchbruch (zwei Skills nacheinander in drei Kämpfen); kein eigenes System nötig.
- **[D+ Theorie] Spezialisierung D:** zweite Klassenentwicklung aus Evidenz (Vertiefung oder benachbarte belegte Richtung), neue Merkmalsarten nur mit Engine-Wirkung (Reaktion, Schutz, Wirkung gegen deutlich Schwächere). Passive-Kapazität bleibt bis B bei vier; B+ offen.
- **Ausrüstung:** ×1,4 als Richtung bis S; Spitzenstücke ab D nicht regulär käuflich (W4); Bossloot bleibt Hauptquelle für superior/exceptional (natürlich: superior bereits beim ersten Boss).
- **Begleiter:** keine Angleichung; kleine Konsistenzpunkte (rangpassende Ausrüstung bei E-NPCs); eigene Entwicklung nur über belegte Vorgänge und abgestimmt mit Forschung C; Rare+ für NPCs zurückgestellt.

## 8. Wirtschaftliche Szenarien und Kaufkraft

[Beleg 05](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/05_WIRTSCHAFT_UND_BELOHNUNGEN.md)

| Kennzahl | solo | Vierergruppe (je Person) |
|---|---|---|
| Einkommen je Auftrag F L4–7 / L12–14 | 162 / 547 cp | 40 / 137 cp |
| Einkommen je Auftrag E L15–17 / L22–25 | 204 / 612 cp | 51 / 153 cp |
| Aufträge bis E-fine-Waffe (350) bei E L22–25 | 0,6 | 2,3 |
| Aufträge bis E-Skill-Stone (800) bei E L15–17 | 3,9 | 15,7 |

**Einordnung der Abweichungen:** technisch – fehlende D-Tabelle; erzählerisch unplausibel – Paketpreis ×32; plausibel – Steinfund 220 cp, Sammlerpreis 440 cp; **Balance** – Etagenauftrag 50–180 cp/150–900 XP durch freies Questlevel, Einkommensdelle F→E.

**Modelle D+:** W1 einheitlicher Rangfaktor (Grundgerüst), W2 Sortiment nach Ort (empfohlen als Sortimentsregel), W4 seltene Spitzenstücke, W5 freiwillige Senken (Lehrer, Zugang, Anfertigung, Dienste), W6 Material mit späterer Verwendung (Anfertigung, HANDEL-08). W3 Angebot/Nachfrage nur erzählerisch. **Ausgeschlossen:** Pflicht-Engine-Shop, globale Marktverwaltung, Preisdeckel (ENT-36, Kanon §2).

## 9. Belohnungsvorschläge für Forschung D

**Empfehlung R-A [F/E-belegt, Werte vorläufig]:** Lohn = Jagdrichtwert des Levelbands × Familienfaktor; Quest-XP über den bestehenden Typ nach **belegter Gefahr**:

| Familie | Faktor | Quest-XP-Typ | F L4–7 Lohn | E L22–25 Lohn | XP-Anteil einer gleichen Jagd |
|---|---|---|---|---|---:|
| Erkundung (REACH) | 0,6–0,8 | minor | 54–144 | 210–440 | 34 % |
| Lieferung sicher (HANDOVER) | 0,5–0,7 | minor | 45–126 | 175–385 | 34 % |
| Suche (FIND) / Bergung (RECOVER) | 0,7–0,9 / 0,7–1,0 | standard | 63–162 / 63–180 | 245–495 / 245–550 | 45 % |
| Lieferung über gefährlichen Weg | 0,8–1,0 | standard | 72–180 | 280–550 | 45 % |
| Eskorte (BRING) | 0,9–1,2 | standard, bei belegter Bedrohung dangerous | 81–216 | 315–660 | 45 % |
| Ermittlung (LEARN, Phase 3) | 0,8–1,1 | standard | 72–198 | 280–605 | 45 % |
| Rettung (FIND + BRING) / Schutz (GUARD) | 1,0–1,4 / 1,0–1,3 | dangerous | 90–252 / 90–234 | 350–770 / 350–715 | 68 % |

Weitere Bänder: F L1–3 ×(30–80), L8–11 ×(200–350), L12–14 ×(350–600); E L15–17 ×(100–200), L18–21 ×(200–350), L26–29 ×(550–800) – je mit demselben Faktor. Mehrere Ziele: +0,2 je zusätzliches Ziel, höchstens +0,4.

- **Teilstufe (N3):** T1 50 % Lohn und 50 % Quest-XP, **kein Beförderungscredit** (N14); Alternativen T2 (50/33) und T3 (frei im Vertrag).
- **Einmaligkeit (N7):** dieselbe Leistung höchstens einmal Abenteuer-XP und Tatenbuch; Kampf-XP unterwegs normal und getrennt.
- **Zeit/Risiko:** Zeit kostet in Avereth kaum etwas; deshalb Risiko über den Quest-XP-Typ und den Faktor, Aufwand über Zielzahl, nicht über Stundenpreise (R-B nicht empfohlen).
- **Gegenstände (N11):** aus dem Bestand des Auftraggebers, im Vertragsrang, höchstens fine – Bossloot bleibt die Quelle für superior+.
- **Kontakte und Lernzugang (R-C, optional):** Geld × 0,5–0,7, dafür eine engine-gebuchte Lernquelle ohne Gebühr, Ortskenntnis oder ein realer Kontakt (Beziehungsfolge gehört zu C).
- **Wirkung auf Einkommen:** Zwei von fünf Jagden durch Nichtkampf ersetzt → Geld −14 % bis +8 %, XP −13 bis −26 %. Kaufkraft bleibt in heutiger Größenordnung; risikoreiche Unternehmungen bleiben der schnellste Weg.

## 10. Risiken, Abhängigkeiten und Evidenzlücken

| Risiko / Lücke | Folge | Umgang |
|---|---|---|
| **Kein natürlicher E-Beleg**, nur eine Klasse (Mage) natürlich | E-Kalibrierung, Rogue- und Warrior-Solospiel unbelegt | E-Beobachtungsprogramm (§12, Stufe 0) |
| Rogue-Hinterhalt nicht simuliert | Etagenmodelle benachteiligen Rogue scheinbar | natürliche Prüfung vor M3/M5 |
| First Strike evtl. abgeschafft (User21 R2-05, offen) | Solo leicht schwerer | Simulation eröffnet bereits ohne First Strike – Ergebnisse gelten für beide Fälle |
| Erzählte Preise | Streuung ×1,6–×32 | sichtbare Richtwerte (HANDEL-04), keine Sperre |
| Länge von M1/M4-Etagen | mehr Züge, mehr Modellaufrufe (Forschung F) | M1 moderat, keine zusätzlichen Abschnitte ohne Begegnung |
| Begleiter ab E schwach | Gruppe weniger wertvoll in E | Konsistenzpunkt E-NPC-Ausrüstung; C abstimmen |
| D-Waffentabelle fehlt | Regression bei erster D-Ware | Pflichtpunkt vor D |
| Abhängigkeiten | D (Familien, Taten), B (PULSE unverändert), C (Begleiterentscheidungen), F (Kosten zusätzlicher Abschnitte), G (seltene Materialien, Hort) | in §12 je Stufe benannt |

## 11. Offene Nutzerentscheidungen

| ID | Frage | A | B | C | Empfehlung |
|---|---|---|---|---|---|
| **E-D1** | Richtung für **neue** Etagen | M1 verteilte Begegnungen + ein Bossgefolgsmann | M6 Kombination voll | Status quo, nur beobachten | **A** |
| **E-D2** | Inhalte für die obere Bandhälfte (F L10–14, E L25–29) | neue Etagen/Dungeons mit Spannen der oberen Hälfte | `role_spans` global anheben (ändert bestehende Dungeons) | keine | **A** |
| **E-D3** | Bestehende F1/E2-Etagen | unverändert lassen | auf M1 umstellen (Kanonänderung) | – | **A** |
| **E-R1** | Leitlinie D–S | R2 qualitative Schwellen | R0 linear | R3 Hybrid ab B | **A** (R1 ausgeschlossen) |
| **E-R2** | Waffenrichtung D–S | ×1,4 je Rang (W1) | linear wie Rüstung (W2) | erst bei D | **A**, D-Tabelle Pflicht vor D |
| **E-K1** | Taten mit Klassenwirkung | erst nach E-Erfahrung entscheiden, bis dahin nur aufzeichnen (N9) | Erstbezwingung + Solo-Etage zählen ab D als Kontexte | Status quo dauerhaft | **A** |
| **E-K2** | Meisterschaftstempo in F | beobachten | mehr PP gegen gleichstarke oder stärkere Gegner | geringerer Beförderungsbedarf | **A** |
| **E-K3** | Rare-Klasse in Gruppen | persönlich ≥ 50 % beibehalten | Gruppenvariante (eigene Abstufung) | – | **A** |
| **E-N1** | Ausrüstung neu materialisierter E-NPCs | rangpassend | wie heute (F-Start) | – | **A** |
| **E-N2** | Begleiterentwicklung jenseits XP/PP | zurückstellen bis C- und E-Daten | NPC-Signatur-Evolution aus Nutzung | Angleichung an PC | **A** (C ausgeschlossen) |
| **E-W1** | Wirtschaftsrahmen D+ | W1 + W2 + W4 + W5 + W6 | nur W1 | offen bis D | **A** |
| **E-W2** | Einkommensdelle F→E | Proven L15–17 auf ~300–450 cp anheben | belassen (Anreiz) | erst nach natürlichem E-Spiel | **C**, A vorbereitet |
| **E-W3** | Questlevel einer Etagenräumung | aus Etage ableiten (Boss-/Wächterlevel), Lohn frei im Band | frei wie heute | – | **A** |
| **E-W4** | Materialfaktor vor D | ×2,5 wie Lohn/Preis | ×3 behalten + Senken | offen | **A** |
| **E-B1** | Belohnungsmodell D | R-A Familienfaktor | R-B Aufwand × Risiko | R-C ergänzend (Zugang statt Geld) | **A**, C optional ab Phase 2 |
| **E-B2** | Teilstufe | T1 50/50 | T2 50/33 | T3 frei im Vertrag | **A** |
| **E-B3** | Gegenstandsbelohnung | Vertragsrang, höchstens fine | frei im Rang | keine | **A** |

## 12. Gestaffelter Entwicklungsplan und Abnahmematrix

Kein Implementierungsauftrag. Reihenfolge nach Risiko und Abhängigkeit; jede Stufe nur nach ausdrücklicher Freigabe.

| Stufe | Inhalt | Voraussetzung | Art |
|---|---|---|---|
| **0** | Entscheidungen §11; E-Beobachtungsprogramm in den nächsten Usertests: Messgrößen Beleg 01 §8, Rogue/Warrior, Rast, Tränke, Evolutionen, Kaufkraft, Begleiter | keine | Beobachtung |
| **1** | kleine Konsistenzpunkte: Questlevel der Etagenräumung aus der Etage (E-W3), rangpassende E-NPC-Ausrüstung (E-N1) | nach .277, Nutzerfreigabe | Produkt klein [F/E-belegt] |
| **2** | neue Etagen der oberen Bandhälfte nach M1 + Bossgefolgsmann (E-D1/E-D2), artgerechte Rollen; mit D Phase 1 die Belohnungen R-A/T1 (E-B1/E-B2) | Stufe 0; D Phase 1; F (Kosten) | Content + kleine Engine [F/E-belegt] |
| **3** | nach natürlichem E-Spiel: Proven-Lohn (E-W2), Meisterschaftstempo (E-K2), Rogue-Prüfung, Taten mit Klassenwirkung vorbereiten (E-K1) | natürliche E-Daten | Balance [F/E] |
| **4** | vor D: D-Waffen-/Preistabelle, Wirtschaftsrahmen (E-W1/E-W4), zweite Klassenentwicklung, Monster-Signaturen (KAMPF-04), D-Außenfenster/Etagen | ausdrückliche D-Freigabe | [D+ Theorie] |
| **5** | B+: Domänen, Passive-Kapazität, Half-Divine, Legendary-Pfade, A/S-Seltenheit | eigene Forschung | [D+ Theorie] |

**Abnahmematrix (für spätere Umsetzungen, Offline + natürlich):**

| Prüfpunkt | Kriterium | Methode |
|---|---|---|
| Bestehende Etagen unverändert | SIM-Ergebnisse A/D für Glimmerdeep/Mossback/Old Crown identisch zum hier archivierten Stand | `run_dungeon.mjs` Vergleich |
| Neue Etage obere F-Hälfte, starker Solist L10–12 | ohne Rast ≤ 70 % Räumquote, mit Rast 85–100 %, 1–2 Rasten, Tränke im Bosskampf > 0 | Expeditionssimulation (Profil strong) |
| dieselbe Etage, Gruppe 3–4 auf Etagenniveau | ≥ 95 % ohne Rast, End-HP ≥ 70 % | Simulation |
| dieselbe Etage, Neulinge L5 solo | ohne Rast ≤ 20 % (Warnung der Gilde gerechtfertigt) | Simulation |
| Keine Skalierung | identische Gegnerwerte bei PC L5/L15 und Gruppe 1/5 | Gegenprobe (wie .263) |
| Rogue nicht abgehängt | mit Hinterhaltseröffnung Räumquote ≥ Warrior −15 Prozentpunkte | natürliche Probe + Simulation mit Ambush |
| Questlevel der Etagenräumung | Quest-XP/Lohn derselben Etage streuen ≤ ±20 % | Boardgegenproben |
| D-Belohnungen R-A | Nichtkampf-XP 30–70 % einer gleichen Jagd, Lohn im Faktorband, Teilstufe ohne Beförderungscredit, keine Doppel-XP | Prototyp wie Forschung D + Gegenproben |
| E-NPC-Ausrüstung | neu materialisierter E-NPC trägt E-Ausrüstung; bekannte NPCs unverändert | Unit-Gegenprobe |
| D-Tabelle | D-Werte und -Preise ≥ E je Qualität | Tabellenprüfung `itemProfile` |
| Natürliche Bewährung | Usertest mit Messgrößen Beleg 01 §8; Abweichungen dokumentiert | Usertest-Ablauf 01 |

## 13. Zuordnung zum Ideenregister

Übernahmefertiger Pflegevorschlag mit Feldänderungen, neuen Einträgen (vorläufige Kennungen) und Prüfskript: [Beleg 08](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/08_REGISTER_PFLEGEVORSCHLAG.md). Kurzfassung:

| Kennung | Bezug dieser Forschung |
|---|---|
| PROG-01 | F/E-Befunde (Tempo, Solo-F1 für L1, Tränke ungenutzt, Einkommensdelle) |
| PROG-02 | D-Tabelle Pflicht, einheitlicher Wirtschaftsfaktor, R2 |
| PROG-04 / PROG-07 | Meisterschaft langsamer als Level; Synergie besteht als Kombinationsdurchbruch |
| PROG-08 | Tatkandidaten mit späterer Klassenwirkung (N9 gewahrt) |
| PROG-10 / PARTY-05 | Begleiterprofil, E-NPCs mit F-Ausrüstung |
| QUEST-04 | Dungeonmodelle M0–M6, Empfehlung M1 für neue Etagen |
| QUEST-01 / QUEST-13 | Belohnungsmodell R-A, Teilstufe T1 |
| MON-04 / ENT-33 | stärkere Einzelbosse wirkungslos gegen Gruppen (Simulationsbeleg) |
| KAMPF-04 / KAMPF-09 / KAMPF-11 | Bossgefolge, First-Strike-Abhängigkeit, Solo-Aktionsverhältnis |
| HANDEL-04 / HANDEL-08 | Preisstreuung, Material als Senke |
| ENT-59 | Ressourcendruck nur über Begegnungsverteilung |
| **neu (vorläufig)** | Etagen obere Bandhälfte · Einkommensdelle F→E · D-Waffen-/Preistabelle vor D · qualitative Rangschwellen D–S · Questlevel der Etagenräumung · Wirtschaftsrahmen D+ · E-NPC-Ausrüstung |

**Status dieser Forschung:** abgeschlossen als Bericht mit Belegen; **Produkt unverändert**; alle Empfehlungen sind Vorschläge für GPT-Gegenreview und Nutzerentscheidung.
