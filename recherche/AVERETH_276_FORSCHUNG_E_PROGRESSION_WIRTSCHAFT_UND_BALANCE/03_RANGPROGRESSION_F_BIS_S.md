# Beleg 03 · Rangprogression F–S: Tempo, Machtabstände, Extrapolation und Modelle

**Forschung E · 30.11.2026 · Claude.** Produktstand .276 (`d2a4ba58`). **D–S existiert im Produkt nicht.** Alle D–S-Zahlen hier sind Fortschreibungen der heutigen Formeln (RECH) oder Vorschläge (HYP), keine Werte zur Übernahme. [Hauptbericht](../AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Rohdaten](daten/rank_results.json) · [Tabellen Rangabstand](daten/TABELLEN_RANG.md)

## 1. XP-Tempo – was die Formel tatsächlich erzwingt (IST + RECH)

Formeln: `defeatXp = round(Level × 12 × Rangabstand × Typ × Stärke) × 5` (`src/progression.js:8`), Schwelle `100 × aktuelles Level` (`rules.progression`), `questXp = round(Questlevel × 15 × Typ) × 5` (`progression.js:62`), Teilung `splitPool` gleichmäßig (`progression.js:75`, `combat.js:1637`, `guild.js:573–576`). Rangabstand `rules.xp.rank_gap`: −2 ×0,25, −1 ×0,5, 0 ×1, +1 ×2, +2 ×4, +3 ×8.

| PC-Level | Rang | XP bis nächstes Level | gleichstufiger Normaler | Kills/Level gleichstufig | Kills/Level bei −5 Level | Standardvertrag eigenes Level solo | dto. Vierergruppe je Person |
|---:|---|---:|---:|---:|---:|---:|---:|
| 1 | F | 100 | 60 | 1,67 | 1,67 | 150 (1,5 Level) | 37 |
| 5 | F | 500 | 300 | 1,67 | 8,3 | 750 | 187 |
| 8 | F | 800 | 480 | 1,67 | 4,4 | 1.200 | 300 |
| 14 | F | 1.400 | 840 | 1,67 | 2,6 | 2.100 | 525 |
| 15 | E | 1.500 | 900 | 1,67 | 5,0 (F-Gegner ×0,5) | 2.250 | 562 |
| 22 | E | 2.200 | 1.320 | 1,67 | 2,2 | 3.300 | 825 |
| 29 | E | 2.900 | 1.740 | 1,67 | 2,0 | 4.350 | 1.087 |

Kumuliert bis Rangende: F 10.500 · E 43.500 · D 99.000 · C 177.000 · B 277.500 · A 400.500 · S 546.000 XP.

**Befunde:**

1. **Das Tempo ist rangunabhängig, und es ist schnell.** Ein gleichstufiger normaler Gegner bringt 0,6 Level, ein Elite 0,9, ein Boss 1,5; ein Standardvertrag auf eigenem Level 1,5 Level solo. Jeder Rang braucht so etwa **25 gleichstufige Kills oder ~10 Standardverträge** (bestätigt .261 §4.1). Die externe Faustregel „mehr Begegnungen pro Level mit steigendem Level“ (Beleg 07 §3.1) trifft auf Avereth **nicht** zu, weil Monster-XP selbst linear im Level wachsen.
2. **Wer unter seinem Level kämpft, wird langsamer – innerhalb des Rangs ohne Abzug, über die Ranggrenze halbiert.** Ein L14 braucht für L1-Gegner 23 Kills je Level. Die Rangdelle bei L15 (F-Gegner ×0,5) bleibt wie in .261 beschrieben; Proven-Verträge und Gruppen überbrücken sie.
3. **Dungeons sind XP-reich.** Solo-Räumung Glimmerdeep F1 ≈ 1.500–1.850 XP (SIM, Beleg 02): ein L1-PC springt solo rechnerisch auf L6, ein L6-PC gewinnt ~2,5 Level. In der Fünfergruppe von User21 waren es 396 XP je Person (L1 → L3).
4. **Natürliche Abgleichsgröße fehlt.** Wie viele Spielstunden ein Level dauert, hängt an Reisen, Gesprächen und Lernen; dafür gibt es nur F-Teilbelege (Beleg 06).

## 2. Was die heutigen Formeln bis S bedeuten würden (RECH)

Fortschreibung ohne neue Regeln: Werte 5 + 2 Favoriten + 5 Punkte je Level (ausgewogen verteilt), Heavy Slash / Flame Lance / Piercing Thrust auf P5 mit `rawPower`, Rüstung fine nach der linearen Produktregel ×(1 + 0,75 R), Monster per `scaleCreature` **ohne Rangdeckel** auf gleichem Level. Waffen in drei Varianten: **W0** E-Werte eingefroren (fine 20), **W1** ×1,4 je Rang (fine 14/20/27/38/54/75/105), **W2** linear wie Rüstung.

**Warrior, Bandmitte, gleichstufiger Bär (W1):**

| Level / Rang | Rohschaden P5 | Waffenanteil | PC-HP | PC-DEF | Bär HP / ATK | Treffer bis Bär fällt | Bärentreffer bis PC fällt | Bärentreffer in % PC-HP | Bär **einen Rang tiefer**: % PC-HP | **zwei Ränge tiefer** |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|
| 7 F | 61 | 27 % | 175 | 11 | 139 / 32 | 3 | 9 | 12,0 | 1,7 (L1) | 1,7 |
| 22 E | 122 | 20 % | 400 | 24 | 328 / 79 | 4 | 8 | 13,8 | 2,0 | 0,3 |
| 37 D | 185 | 18 % | 625 | 37 | 517 / 125 | 4 | 8 | 14,1 | 6,7 | 0,5 |
| 52 C | 252 | 18 % | 850 | 50 | 706 / 171 | 4 | 8 | 14,2 | 8,8 | 3,4 |
| 67 B | 325 | 20 % | 1.075 | 62 | 895 / 217 | 4 | 7 | 14,4 | 10,1 | 5,9 |
| 82 A | 404 | 22 % | 1.300 | 75 | 1.084 / 263 | 4 | 7 | 14,5 | 10,9 | 7,4 |
| 97 S | 494 | 25 % | 1.525 | 88 | 1.273 / 310 | 3 | 7 | 14,6 | 11,5 | 8,5 |

Waffenanteil am Rohschaden (Warrior / Mage): **W0** 27/19 % (F) → 6/4 % (S); **W1** 27/19 % → 25/18 %; **W2** 27/19 % → 20/14 %. ([alle Werte](daten/rank_results.json), Feld `F`)

**Befunde:**

1. **Ab E ist ein gleichstufiger Kampf in allen Rängen nahezu derselbe Kampf.** Trefferzahlen und prozentualer Schaden bleiben von E bis S praktisch konstant (Bär 14 %, Boss-Bär ~20 % je Treffer). Die .261-Beobachtung „Gleichlevel-Kämpfe werden mit steigendem Level härter“ gilt für F→E und sättigt danach. Lineares Fortschreiben erzeugt also genau das, was der Auftrag vermeiden will: **dasselbe Spiel mit größeren Zahlen**.
2. **Der Machtabstand zwischen benachbarten Rängen schrumpft relativ.** Bandmitten im Verhältnis: F→E ×3,1 · E→D ×1,7 · D→C ×1,4 · C→B ×1,3 · B→A ×1,2 · A→S ×1,2. Ein Bär einen Rang tiefer trifft einen F/E-Charakter kaum (2 %), einen A/S-Charakter fast wie ein gleichrangiger (11 %). Ohne qualitative Schritte wäre S kaum „seltener und außergewöhnlicher“ als A.
3. **Niedrigere Gebiete bleiben ab D zahlenmäßig relevant.** Das ist erwünscht (kein exponentielles Entwerten, Horden bleiben gefährlich), aber nur, weil die Ränge zusammenrücken – nicht aus Absicht.
4. **Ausrüstung:** W0 macht Waffen bis S bedeutungslos (6 %), W1 hält den Anteil stabil bei ~20–25 %, W2 bei ~20 %. Die historische Richtung **×1,4 je Rang trägt rechnerisch bis S** (sie ist die einzige Variante mit stabilem Anteil); W2 wäre die einfachere Alternative mit fast gleicher Wirkung.
5. **Latenter Fehler vor D (IST):** Ohne eigene D-Waffentabelle liefert `itemProfile` für D Werte unter E (D exceptional ATK 29 < E exceptional 31; D fine 21 ≈ E fine 20) und Richtwerte unter E (D exceptional 580 cp < E exceptional 1.200 cp), weil nur E eine Sondertabelle (`e_weapon_values`, `weapon_prices`-Ableitung) besitzt ([econ_table.json](daten/econ_table.json)). Heute unschädlich (keine D-Inhalte, `rankRefusal`), aber **Pflichtpunkt vor jeder D-Freigabe**.

## 3. Relative Bedeutung von Level, Skill, Ausrüstung und Taktik (RECH + SIM)

| Faktor | Wirkung heute | Quelle |
|---|---|---|
| Level (Werte, HP) | Hauptachse: +5 Punkte/Level, HP +5/Level + 5 je VIT; Rohschaden wächst ~+4–6 je Level | `derived.js:90`, Rechnung oben |
| Skill-Complexity | stärkste Einzelachse innerhalb eines Rangs (C1 → C3 +30–60 %) | .262 §5 |
| Proficiency | P5 = ×1,2 Kraft, −10 % Kosten | `rules.proficiency` |
| Skill-Rang (E) | Grundkraft-Anhebung, Rank-Evolution ~+5–10 % Rohwirkung | .263, Gegenreview |
| Waffe | 27 % (F) → 20 % (E); W1 hält ~20 % | §2 |
| Rüstung + VIT/4 | mindert 26–34 % eines gleichstufigen Treffers, stabil | §2, .262 |
| Gruppe | Siegquote 0–20 % → 65–100 % mit einer zweiten Person | Beleg 02 §4 |
| Taktik | Rastdisziplin ±15–40 Prozentpunkte Todesrate; Kit/Startdistanz/Werte ±5 | Beleg 02 §6 |

**Folgerung (HYP):** Die Reihenfolge der Hebel ist heute **Gruppe > Level > Complexity/Proficiency > Taktik (Rast) > Ausrüstung**. Ausrüstung ist bewusst ein mittlerer Hebel; über ×1,4 bleibt sie das auch.

## 4. Kämpfe gegen deutlich stärkere Gegner (SIM, Experiment C)

Ein Kampf aus vollen Ressourcen, zwei Tränke, Mittel über Wolf/Bär/Goblin. Siegquote % / HP-Verlust % bei Sieg (Auszug, [vollständig](daten/TABELLEN_RANG.md)):

| Lage | Warrior L10 −5/±0/+2/+4 | Mage L10 | Rogue L10 | Warrior L20 | Mage L20 |
|---|---|---|---|---|---|
| Einzelgegner solo | 100/4 · 100/21 · 100/32 · 96/55 | 100/0 · 100/9 · 100/17 · 100/21 | 100/5 · 100/20 · 100/31 · 83/54 | 100/8 · 100/21 · 100/25 · 100/28 | 100/6 · 100/9 · 100/14 · 100/17 |
| Dreiergruppe solo | 100/23 · 67/72 · 33/41 · 33/50 | 100/46 · 33/44 · 33/53 · 33/115 | 100/50 · 33/44 · 33/53 · 3/77 | 100/50 · 67/72 · 33/38 · 33/43 | 67/25 · 33/39 · 33/48 · 33/53 |
| Elite solo | 100/12 · 67/41 · 67/41 · 43/80 | 100/9 · 68/58 · 68/58 · 67/35 | 100/17 · 67/63 · 67/63 · 60/77 | 100/23 · 67/32 · 67/32 · 67/42 | 100/13 · 100/45 · 100/45 · 98/54 |
| Dreiergruppe zu zweit | 100/8 · 67/42 · 67/42 · 58/56 | 100/4 · 87/38 · 87/38 · 44/42 | 100/12 · 68/67 · 68/67 · 67/64 | 100/19 · 71/55 · 71/55 · 67/41 | 100/6 · 100/28 · 100/28 · 97/35 |

(Die Werte 33/67 entstehen, weil je Körperplan fast binär gewonnen oder verloren wird: z. B. Wölfe ja, Bären nein.)

**Befunde:** Einzelgegner sind bis +4 Level sicher; **Gruppen gleichen Levels sind solo der eigentliche Prüfstein** (Bär/Goblin-Dreiergruppe verloren); Elites liegen dazwischen. Das bestätigt .261 („sichere Gegnerstufe ist ein Anteil des Levels“) auf .276. Für D+ bedeutet es: **stärkere Gegner als Einzelwesen sind spielbar, stärkere Gruppen nicht** – die Welt sollte Höherrangiges eher als seltene Individuen und kleine Gruppen zeigen (wie im .261-Weltmodell).

## 5. Langfristige Modelle F–S (HYP)

| Modell | Kern | Vorteile | Nachteile | Bewertung |
|---|---|---|---|---|
| **R0 Lineare Fortschreibung** | heutige Formeln, Waffen ×1,4, Wirtschaft ×2,5 | kein Umbau, stabile Kampfmathematik, niedrige Gebiete bleiben relevant | Ränge rücken zusammen, „gleiches Spiel, größere Zahlen“, B–S nicht besonders | als **Zahlenunterbau** geeignet, allein **ungeeignet** |
| **R1 Geometrische Rangmacht** | zusätzlicher Faktor je Rang auf Werte/HP/Schaden (z. B. ×1,5 je Rang) für PC und Monster | große, spürbare Rangabstände | exponentielle Entwertung niedriger Gebiete (Mudflation), Neukalibrierung aller Formeln, Horden irrelevant; widerspricht Erkenntnissen aus MMO-Ökonomien (Beleg 07) | **ausschließen** |
| **R2 Qualitative Rangschwellen** | Zahlen linear (R0); an Rangübergängen kommen **neue Handlungsarten** hinzu: D zweite Klassenentwicklung/Spezialisierung, C Signaturtechnik/Domänenvorstufe, B Half-Divine-Pfad, erweiterte Passive-Kapazität, A/S einzigartige Titel, Domänen, Weltwirkung; Monster ab D mit Signaturen (KAMPF-04), ab B Domänen (Lore) | Ränge fühlen sich anders an; niedrige Gebiete bleiben bespielbar; passt zu Kanon (organisch, keine Bäume) und Lore (Domain ab B) | mehr Designarbeit je Schwelle; jede Fähigkeit braucht Engine-Wirkung | **empfohlen** |
| **R3 Hybrid** | R2 plus begrenzter Zusatzschritt nur ab B (z. B. Domänenwirkung, die schwächere Gegner beeinflusst) | B–S auch zahlenmäßig klar abgesetzt, ohne F–C zu verzerren | Kalibrierung ab B nötig | **für B+ prüfen**, nach R2 |

**Begründung der Empfehlung:** Die Extrapolation zeigt, dass linear wachsende Zahlen die Rangunterschiede relativ einebnen; die externe Forschung zeigt, dass exponentielle Zahlen alte Inhalte entwerten (Koster „database deflation“, ESO-Gegenbeispiel, bounded accuracy als Gegenmodell). R2 trennt beides: **Zahlen moderat, Fähigkeiten qualitativ**.

## 6. Qualitative Leitbilder je Rang (Untersuchungsrichtung, keine Definition)

| Rang | Spielerfahrung (HYP) | Mögliche mechanische Träger (nur vorhandene Muster) | Evidenzstand |
|---|---|---|---|
| F | Grundlagen, erste eigene Techniken, Gruppe finden | Starter, P1–P5, erste Evolution, Ordinary Passive, Gilde Novice | natürlich teilweise belegt |
| E | gefestigte Fähigkeiten, erste Spezialisierung | E-Klasse (Normal/Rare), Rank-Evolution, E-Quellen, Proven | technisch abgenommen, **natürlich kaum belegt** |
| D | Expeditionen, erste Spezialisierung im Kampfstil, Signaturgegner | zweite Klassenentwicklung (Vertiefung der E-Richtung), Monster-Signaturen, Gebiete mit Zugangsbedingungen | Theorie |
| C | regionale Bedeutung, Lehrer werden, Kontakte | Lehrerrolle, Signaturtechnik, Ruf über belegte Taten | Theorie |
| B | Half-Divine (Lore), Domänen erscheinen | Passive-Kapazität B+, Domänen nach Core, Rare/Legendary-Klassen | Lore vorhanden, Mechanik offen |
| A/S | Seltenheit, Weltwirkung, Abschreckung | einzigartige Titel, Legenden, besondere Herkunft der Gegenstände | Lore |

## 7. Seltenheit und Bewertung der historischen Richtwerte

| Richtwert | Herkunft | Status | Bewertung nach dieser Forschung |
|---|---|---|---|
| Waffen ×1,4 je Rang | .262 HYP, für E umgesetzt (.263) | E geltend, D–S Orientierung | **trägt rechnerisch bis S** (stabiler Waffenanteil); D-Tabelle Pflicht vor D (§2.5) |
| Rüstung linear ×(1 + 0,75 R) | Content | geltend | trägt (Schutzanteil stabil 26–34 %) |
| Wirtschaft ×2,5 je Rang bis B | .262 HYP, E umgesetzt | Orientierung | trägt nur mit gleichem Faktor für Material (heute ×3) – Beleg 05 |
| XP ×5, Schwelle 100 × L | Kanon | geltend für E | rangunabhängiges Tempo; keine Änderung nötig |
| Rangabstand XP (×0,5/×2 …) | Core #25 | geltend | trägt; Delle an Ranggrenzen bleibt Absicht |
| Rollenfenster 0–60 % des Bands | `rules.living` „provisional“ | geltend | **Lücke für obere Bandhälfte**, Beleg 02 §3 |
| Lohnspannen F/E | .263/Content | Orientierung | **nicht monoton** an der Ranggrenze (F L12–14 350–600 cp > E L15–17 100–200 cp), Beleg 05 |

## 8. Grenzen

D–S-Rechnungen verwenden F/E-Skillkalibrierungen; Gegner ohne Signaturen; keine Gruppen- oder Stealth-Effekte. Die Extrapolation sagt, was die **heutigen** Formeln täten – nicht, was D–S sein soll.
