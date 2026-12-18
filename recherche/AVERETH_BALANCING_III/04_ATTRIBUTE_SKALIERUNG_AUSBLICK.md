# Balancing III · 04 Attribute, Skalierung, Levelabstand und Ausblick D/C

[← Übersicht](README.md) · Reihen x8, x9, x9b (Engine) und `outlook.mjs` (Rechenmodell, ausdrücklich keine Engine-Ergebnisse)

## Attribute (x8, 51 840 Kämpfe)

**Aufbau:**
- Das Budget bleibt gleich: 5 bzw. 10 Punkte wandern aus VIT in ein anderes Attribut. Für „VIT +10“ kommen sie aus dem Hauptattribut der Klasse.
- Level 8, 15, 22, 29; vier Lagen: ein Goblin, zwei Goblins, ein Geist, ein Bandit.
- Gegner eröffnet auf MEDIUM.

Siege in % (Tod in Klammern), gemittelt über Lagen und Level. In der Klammer hinter „Basis“ steht die Abweichung gegen die Basis:

| Verschiebung (10 Punkte) | Krieger | Schurke | Magier |
|---|---|---|---|
| Basis | 91,2 (4,4) | 77,7 (0,0) | 100 (0) |
| STR +10 | 83,1 (5,6) | 64,2 (1,9) | 96,2 (3,3) |
| AGI +10 | 62,7 (9,2) | **81,7** (0,4) | 96,9 (2,9) |
| INT +10 | 62,9 (11,9) | 64,2 (1,9) | **100** (0; 2,41 statt 2,71 Runden) |
| WIL +10 | 63,8 (11,9) | 64,2 (1,9) | 96,2 (3,3) |
| PER +10 | 63,8 (10,8) | 64,2 (1,5) | 96,5 (3,1) |
| VIT +10 (aus Hauptattribut) | 84,2 (7,5) | 76,5 (4,0) | 100 (0; 3,65 Runden) |

**Befunde:**
1. **Im Kampf zählen nur Hauptattribut und VIT.**
   - Für den Krieger bringen AGI, INT, WIL und PER exakt das Gleiche, nämlich nichts. Sie kosten nur die abgezogene VIT.
   - Für den Schurken gilt dasselbe für STR, INT, WIL und PER.
   - Für den Magier hat nur INT eine messbare Wirkung.
2. **VIT ist das bindende Attribut des Kriegers.**
   - Zwei Goblins mit VIT −10: 100 → 18 % Siege.
   - VIT +10 auf Kosten von STR: 86 %.
3. **WIL hat in den gemessenen Kämpfen keine Rolle,** auch nicht beim Krieger gegen einen gleichstufigen Geist. Den gewinnt er ohnehin. Der MP-Vorrat wirkt erst über Ketten, und dort bindet HP (siehe [02](02_KLASSEN_UND_GUARD.md#magier)).
4. **Initiative über AGI ist nicht messbar,** solange der Gegner eröffnet. AGI +10 ist für den Krieger so wertlos wie INT +10.

**Für die Gestaltung:** Mehrere Attribute sind im Kampf tot. Das ist der größte strukturelle Befund dieses Teils. Mögliche Antworten:
- **PER:** Trefferchance (siehe unten) oder Kritschwelle. Eine Kritschwelle ist laut Auftrag ausgeschlossen, wenn sie eine allgemeine Kritchance erzeugt.
- **WIL:** MDEF oder Widerstand gegen Magie. Das wäre auch die natürliche Anti-Magie-Antwort des Kriegers.
- **AGI:** Initiative mit spürbarer Wirkung, Fluchtchance, Ausweichen.
- **INT** für Nichtmagier: nichts im Kampf. Vertretbar, wenn INT außerhalb des Kampfs Gewicht bekommt.

## Optionaler Trefferarm (x8, getrennt von der Krit-Baseline)

**Regel `lab_rules.hit`:**
- Physisch: Basis + (PER − Gegner-AGI) × k, begrenzt.
- Magisch: Basis + (WIL − Gegner-WIL) × k.
- Kreaturen bekommen eine eigene Treffergrundlage nach Level.
- Kontrolle: flach 85 %.
- Ein Fehlschlag macht 0 Schaden.

| Lage (Basis-Verteilung) | Produkt | Treffer nach PER/WIL | flach 85 % |
|---|---|---|---|
| Krieger, zwei Goblins | 100 | 68 | 72 |
| Krieger, ein Geist | 100 | 77 (PER +10: 81) | 90 |
| Krieger, ein Bandit | 65 / Tod 18 | 35 / Tod 28 | 55 / Tod 23 |
| Schurke, zwei Goblins | 82 | 98 | 66 |
| Magier, zwei Goblins | 100 | 98 | 93 / Tod 5 |

**Befunde:**
- Eine Trefferchance gibt PER eine Rolle. Vor allem aber verlängert sie Kämpfe und erhöht die Streuung.
- Der Krieger verliert am meisten. Der Schurke gewinnt, weil seine AGI die Gegner verfehlen lässt.
- PER +10 gleicht beim Krieger nie aus, was die abgezogene VIT kostet.
- **Einordnung:** nicht nötig für die Krit-Baseline. Als eigener Gestaltungsweg ist sie nur sinnvoll, wenn die Gegnerwerte mitgezogen werden.

## Levelkurven (x9, 34 560 Kämpfe)

**Aufbau:**
- Level 5/12/18/24.
- Einzelner Goblin, Wolf oder Geist bei Abstand −3 bis +6, dazu drei Goblins.
- Gegner eröffnet auf MEDIUM.

Siege der Einzelgegner in %:

| Kurve | −3 | 0 | +3 | +6 (Flucht/Tod) |
|---|---|---|---|---|
| Produkt (linear) | 100 | 100 | 97,2 | 84,1 (14,1/1,9) |
| Kreaturen 0,0015 g² | 100 | 100 | 91,6 | 54,1 (43,6/2,3) |
| Kreaturen 0,003 (g−13)² | 100 | 100 | 97,2 | 70,1 (27,0/2,9) |
| Spieler +8 HP je Level | 100 | 100 | 97,5 | 88,5 |
| Spieler 6 Punkte je Level | 100 | 100 | 98,5 | 93,1 |
| beide (0,003 ab 13 + 8 HP) | 100 | 100 | 97,5 | 79,6 |

**Befunde:**
- **Ein gleichstufiger Einzelgegner ist in F und E nie eine Gefahr.** Gefahr entsteht nur durch Gruppen und Abstände ab +6.
- **Die Kreaturenkurven wirken nur über den Abstand.** Bei Abstand 0 sind die Ergebnisse mit 0,003 (g−13)² identisch zum Produkt; nur die Kämpfe dauern auf L24 länger (3,37 statt 3,20 Runden).
- **Gegen die Gruppe bei gleichem Level** (drei Goblins) ist das Produkt ab L12 flach bei etwa 75 % Siege über alle vier Fälle. Die Spieler-HP-Kurve hebt das auf 83–91 %.

## Eigener Hebel: Schaden nach Levelabstand (x9b, 28 800 Kämpfe)

**Regel `lab_rules.level_gap`:**
- Jeder Schlag bekommt ±p % Schaden je Level Unterschied zwischen Angreifer und Ziel.
- Gilt für beide Seiten und ist gedeckelt.
- Bei gleichem Level ändert sich nichts.

| Variante | Einzelgegner +3 | +6 (Flucht/Tod) | drei Goblins −3 | drei Goblins +3 / +6, Tod |
|---|---|---|---|---|
| Produkt | 97,2 | 84,1 (14,1/1,9) | 86,9 | 35,6 / 42,8 |
| **±4 % je Level, Deckel 10** | 90,6 | 44,4 (52,8/2,8) | **100** | 40,0 / 53,9 |
| ±8 % je Level, Deckel 8 | 65,9 | 30,8 (58,1/**11,1**) | 100 | 45,8 / 54,4 |
| Kreaturen 0,003 (g−13)² | 97,2 | 70,1 | 79,7 | 35,6 / 47,8 |

**Befunde:**
- **Er greift nur am Abstand.** Bei Abstand 0 ist jedes Ergebnis identisch zum Produkt.
- **Mit ±4 % wird ein Gegner +6 deutlich gefährlicher.** Die Spieler weichen vor allem durch Flucht aus, die Tode steigen nur leicht.
- **Höheres Level lohnt sich klar.** Drei Goblins auf −3: 87 → 100 %.
- **±8 % macht +3 zur Wand,** und bei +6 sterben 113 Spieler zusätzlich.
- Die quadratische Kreaturenkurve macht schwächere Gegner in E sogar stärker (−3: 87 → 80 %). Das widerspricht der Vorgabe, schwächere Gegner nicht künstlich anzuheben.

## Ausblick D und C (Rechenmodell)

`tools/sim/balance3/outlook.mjs`. Grundlage und Annahmen:
- Bis L29 gilt das Engine-Profil des Spielers.
- Darüber wird linear aus L22→L29 fortgeschrieben, Ausrüstung über den Rangfaktor (1 + 0,75 R).
- Kreaturen kommen aus `scaleCreature` der Engine je Kurve.
- **Bedrohung** = Lanchester-Anteil seiner HP, den 1/2/3 gleichstufige Gegner kosten (über 1 stirbt er).
- **Wert von +3 Leveln** = HP×ATK des Gegners +3 gegen den gleichstufigen.
- Kein Würfel, keine Taktik.

Krieger gegen Goblins:

| Kurve | Bedrohung durch 2 Goblins L15 → L29 → L44 → L59 | Wert +3 L15 → L59 |
|---|---|---|
| Produkt | 0,79 → 0,94 → 0,97 → 0,97 | 1,34 → 1,19 → 1,13 → 1,10 |
| + Spieler 8 HP | 0,69 → 0,81 → 0,83 → 0,82 | wie Produkt |
| 0,0015 g² | 0,88 → 1,57 → 1,81 → 2,00 | 1,41 → 1,23 → 1,16 → 1,13 |
| 0,003 (g−13)² | 0,79 → 1,07 → 1,79 → 2,67 | 1,38 → 1,27 → 1,19 → 1,16 |
| 0,003 (g−13)² + 8 HP | 0,69 → 0,92 → 1,52 → 2,26 | wie 0,003 |
| **Produkt + ±4 % je Level** (gerechnet) | wie Produkt | 1,71 → 1,52 → 1,44 → 1,40 |

Die letzte Zeile ist eine reine Rechnung: Wert × (1 + 3·0,04)/(1 − 3·0,04) = Wert × 1,27. Die Regel ist in F und E simuliert, nicht über L29.

**Befunde (Modell):**
1. **Lineares Produkt:** Die gleichstufige Bedrohung bleibt von E bis C fast konstant. Der Wert eines Levelvorsprungs sinkt aber stetig: +3 Level sind auf L59 nur noch 10 % wert.
2. **Quadratische Kreaturenkurven** retten den Wert des Abstands kaum (+3 auf L59: 1,13–1,16). Dafür explodiert die gleichstufige Bedrohung: zwei Goblins kosten auf L59 das 2,0- bis 2,7-Fache seiner HP. Mehr Spieler-HP dämpfen das nur wenig.
3. **Der Levelabstand-Hebel trennt beide Fragen.**
   - Er hält den Wert eines Abstands in allen Rängen konstant, weil er nur vom Abstand abhängt.
   - Er lässt die gleichstufige Bedrohung, also den Charakter der Ränge, unangetastet.
   - Diese Eigenschaft folgt aus der Konstruktion. Simuliert ist sie nur in F und E.
4. **Für D und C** braucht eine Kurvenentscheidung zusätzlich:
   - echte Inhalte (Gegner, Ausrüstung D/C);
   - eine Engine, die über L29 hinaus Charaktere erzeugt.
   Beides fehlt heute.

## Grenzen dieses Teils

- Ausrüstungsqualität und Rang sind in x8/x9 fest (Starter beziehungsweise Rangfaktor im Modell). Ihre Wirkung in Laufbahnen steht in [03](03_TRAENKE_UND_WIRTSCHAFT.md) und [05](05_GRUPPEN_DUNGEONS_LAUFBAHN.md).
- Signaturen und Klassenentwicklung sind in den Laufbahnen enthalten, nicht isoliert gemessen (siehe Balancing II).
- Die Attributverschiebung misst Grenznutzen bei ±10 Punkten. Kleinere Schritte (±5) zeigen dieselbe Richtung mit etwa halber Größe.
