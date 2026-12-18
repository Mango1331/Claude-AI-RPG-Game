# Balancing III · 02 Klassen: Magier, Krieger, Schurke und Guard

[← Übersicht](README.md) · Reihen x4, x4 Ketten, x4b, x4c, x5, x6, x6b, dazu x1, x2, x10, x11 · Engine-Ergebnisse auf gepaarten Seeds

## Magier

### Wo seine Stärke liegt

**x4b: sechs schwere Lagen, drei Startabstände, Gegner eröffnet, L5/12/18, 12 960 Kämpfe.**

| Lage | Magier | Krieger | Schurke |
|---|---|---|---|
| Oger allein | **100**/0/0 | 17,8/82,2/0 | 0/97,8/2,2 |
| NPC-Wächter allein | **98,9**/0,6/0,6 | 4,4/81,7/13,9 | 1,7/97,2/1,1 |
| vier Wölfe | 100/0/0 | 100/0/0 | 100/0/0 |
| zwei Geister | 24,4/75,0/0,6 | 32,8/61,7/5,6 | 63,9/33,9/2,2 |
| drei Goblins | 22,8/16,7/**60,6** | 76,7/22,2/1,1 | 17,8/78,3/3,9 |
| zwei Banditen | 37,2/15,0/**47,8** | 1,1/25,0/73,9 | 0/90,0/10,0 |

Sieg/Flucht/Tod in %. Nach Startabstand, Siege:

| Klasse | LONG | MEDIUM | SHORT |
|---|---|---|---|
| Magier | 68,3 | 68,1 | 55,3 (Tod 25 %) |
| Krieger | 36,4 | 24,2 | 55,8 |
| Schurke | 25,6 | 33,6 | 32,5 |

**Befunde:**
- **Die Dominanz des Magiers hängt an der Paarung, nicht an der Entfernung.**
  - Mehr Abstand als MEDIUM bringt ihm nichts.
  - SHORT kostet ihn 13 Punkte und verdoppelt seine Tode. Selbst dort liegt er gleichauf mit der besten Lage des Kriegers.
- **Gegen schwere Einzelgegner ist er unangreifbar.** Der Oger trifft ihn im Mittel 1,6-mal pro Kampf, weil er erst herankommen muss. Der Magier macht in 3,6 Runden etwa 300 Schaden, der Krieger 70–127.
- **Gegen Gruppen stirbt er häufiger als jede andere Klasse.** Das gilt für drei Goblins und zwei Banditen.
- **Gleiches Bild in den gemischten Gruppen (x10) und Dungeons (x11):**
  - Er hat dort die meisten Tode und flieht am seltensten.
  - In Dungeon-Läufen mit Rast schafft er im Produkt 55 % der Läufe, stirbt aber in 38 %.

### Moderate Abschwächungen

**x4: Einzelkämpfe, 2 160 Magierkämpfe je Variante.**

| Variante | Sieg/Flucht/Tod | Siege +/− | Tode neu/gerettet |
|---|---|---|---|
| Produkt | 78,1/9,9/12,0 | – | – |
| MP-Kosten +20 / +40 % | unverändert | 0/0 | 0/0 |
| Flächenkosten +30 / +60 % | unverändert | 0/0 | 0/0 |
| Schaden −5 % | 77,0/10,3/12,6 | 0/23 | 17/4 |
| Schaden −10 % | 75,0/11,2/13,9 | 0/68 | 44/4 |
| körperlich anfälliger +10 % | 76,1/10,3/13,6 | 0/43 | 33/0 |
| körperlich anfälliger +20 % | 74,7/10,5/14,8 | 0/74 | 60/0 |
| Mix A (−5 % Schaden, Fläche +30 %) | 77,0/10,3/12,6 | 0/23 | 17/4 |
| Mix B (−5 %, MP +20 %, anfällig +10 %) | 74,7/10,8/14,5 | 0/74 | 58/4 |

**x4b, Schwelle:** Schadenskürzung −10/−20/−30 %:
- Jede 10 % kosten etwa 8–10 Punkte Siege und bringen 3–8 Punkte mehr Tode.
- Bei −30 % fällt der Oger noch zu 98,9 %, der Wächter zu 60,6 %.
- Zwei Banditen und drei Goblins enden dagegen zu 86 bzw. 79 % mit seinem Tod.

**Ketten aus fünf Kämpfen ohne Rast (x4, je 90 Läufe), komplett geschafft in %:**

| | Goblins ×2 | Goblins ×3 | Wölfe ×2 |
|---|---|---|---|
| Produkt | 0 | 0 | 100 |
| Fläche +60 % | 0 | 0 | 68,9 |
| Mix B | 0 | 0 | 22,2 |
| alle anderen | 0 | 0 | 90–100 |

**Befunde:**
1. **MP bindet nicht.** Höhere MP- und Flächenkosten ändern in Einzelkämpfen kein einziges Ergebnis.
   - Nur +60 % Fläche und Mix B wirken in der Wolfskette.
   - In den Goblinketten stirbt er an HP, nicht an MP.
2. **Jede pauschale Abschwächung trifft die falsche Stelle.** Seine sicheren Siege bleiben sicher, seine riskanten Kämpfe werden tödlicher.
   - Der Schaden −5 % kostet 23 Siege, alle in Gruppenlagen.
   - In Dungeons senkt Mix A (mit K1 und A) seine geschafften Läufe von 60 auf 50 % und erhöht seine Tode von 35 auf 43 %.
3. **Die zielgenaue Alternative ist die Paarung (x4c, 4 320 Kämpfe).**
   - Oger und NPC-Wächter nehmen −30 % magischen Schaden: Der Magier gewinnt gegen den Wächter 100 → 58 %, gegen den Oger bleibt er bei 100 %.
   - Dieselben Gegner nehmen +30 % physischen Schaden: Der Krieger gewinnt gegen den Oger 2 → 33 %, gegen den Wächter 2 → 28 %.
   - Gruppenlagen bleiben in beiden Fällen unberührt.
   - Gegen den Oger hilft dem Magier also der Anlauf (Nahkämpfer gegen Fernzauber), nicht die Magieschwäche.

**Einordnung:**
- Der Magier ist offensiv stark und sollte es bleiben. Seine Schwäche gegen Gruppen ist echt.
- Wenn er abgeschwächt werden soll, dann über Gegnerwerte und Begegnungen, nicht über seine Grundwerte:
  - schwere Einzelgegner mit Schutz oder Anlaufhilfe;
  - mehr gemischte Gruppen in seinen Aufträgen.
- Pauschal vertretbar sind höchstens −5 % Schaden oder höhere Flächenkosten. Spürbar sind beide nur in Ketten.

## Krieger

**x5: acht Lagen, drei Kits, L5/12/18, 2 160 Kämpfe je Variante. Produkt 33,6/49,3/17,1.**

| Variante | Sieg/Flucht/Tod | +/− | Tode neu/gerettet | Geist ×2 | Geist +5 | Schamane ×2 | Heckenmagier ×2 |
|---|---|---|---|---|---|---|---|
| Produkt | 33,6/49,3/17,1 | – | – | 7,4 | 58,9 | 58,9 | 0,0 |
| Trank als Nebenaktion | 40,2/44,7/15,1 | 145/3 | 49/92 | 12,6 | 71,9 | 73,7 | 0,7 |
| Rüstung −20 % magischer Schaden | 44,2/41,3/14,5 | 228/0 | 56/112 | 40,0 | 84,8 | 84,1 | 0,7 |
| Rüstung MDEF +6 | 43,8/41,4/14,8 | 220/0 | 40/90 | 46,7 | 80,4 | 78,9 | 0,7 |
| Passiv ab L8: −30 % magisch | 44,2/41,8/14,1 | 228/0 | **22/87** | 43,3 | 68,1 | **93,0** | 5,2 |
| Ansturm gegen Zauberer +40 %, −25 % STA | 41,1/43,1/15,8 | 162/0 | 9/37 | 32,6 | 69,3 | 78,1 | 5,2 |
| Guard als Hauptaktion + temporäre MDEF | 33,6/49,3/17,1 | 0/0 | 0/0 | wie Produkt | | | |
| Kombination A | 52,0/35,9/12,1 | 400/3 | 48/156 | 12,6 | 71,9 | 73,7 | 0,7 |
| A + K1 + Mix A + Rüstung | 54,6/33,6/11,8 | 457/3 | 66/181 | 17,0 | 71,9 | 78,9 | 2,2 |

**Befunde:**
1. **Trank als Nebenaktion und Abschwächung des Magiers reichen nicht.**
   - Der Trank hilft gegen Magie mäßig (Geist ×2: 7 → 13 %).
   - Die Schadenskürzung des Magiers gilt nur für Spielermagier (Filter Seite pc, Klasse mage). Gegnerische Zauberer wie Geister, Schamanen und Heckenmagier bleiben unverändert. Der Krieger bekommt dadurch gegen Magie nichts. Nur die Kostenregel greift über den Fertigkeitspräfix auch bei Heckenmagiern, ist aber im Kampf wirkungslos.
2. **Eine eigene Anti-Magie-Antwort wirkt deutlich und ohne Nebenwirkung auf physische Lagen.**
   - Die drei passiven Formen (Resistenz, MDEF, Passiv) bringen je etwa 220 Siege.
   - Das Passiv erzeugt die wenigsten neuen Tode.
   - Die Rüstungsformen helfen am meisten gegen den stärkeren Einzelgeist (+5 Level).
3. **Der aktive Weg scheitert an der Entscheidung, nicht an der Wirkung.**
   - Guard mit temporärer MDEF als Hauptaktion wird nie gewählt. Die Politik nimmt eine defensive Hauptaktion nur, wenn sie ≥90 % des erwarteten Schadens hält.
   - Eine aktive Anti-Magie-Fertigkeit müsste Nebenaktion sein oder Angriff und Schutz verbinden, wie der Ansturm.
4. **Zwei Heckenmagier bleiben für jedes Werkzeug unlösbar** (0–5 % Siege, 80–90 % Flucht). Ursache sind Reichweite und zwei Zauberer zugleich. Hier hilft nur Annäherung, Deckung oder ein Fernkampfwerkzeug. Das wurde nicht gemessen.
5. **Seine andere Schwäche ist das NPC-Duell.**
   - Zwei Banditen: 68 % Tod im Produkt, 51 % mit A.
   - Ein Wächter: 4 % Sieg.
   - Gegen schwere Einzelgegner flieht er meist (Oger 97,8 % Flucht in x4c). Die Paarung „physisch +30 %“ hebt ihn dort auf ein Drittel Siege.

## Schurke

| Messung | Produkt | mit Krit |
|---|---|---|
| Einzelkämpfe x1, Siege/Flucht | 36,2/59,0 | K1 39,7/55,1; Build 46,6/48,1; doppelt 44,7/50,3 |
| Boss x3 (Einzelzielkit), Siege | 30,2 | K1 35,0 |
| eigener Hinterhalt x2, Siege | 69,1 | K1 74,4; Produkt-Wurf 75,4; mit Build 81,4 |
| gemischte Gruppen x10 | 29,1 % Sieg, 2,4 % Tod (Oger+2 Goblins: 96,7 % Flucht) | A+K1: +0,4 Punkte |

**Befunde:**
- **Krits verbessern seine Offensive messbar.** Jeder Krit-Hebel senkt zuerst seine Flucht, erst danach steigen seine Siege. Seine Tode bleiben bei 5 %.
- **Er ist die Klasse der kontrollierten Flucht.** Er stirbt am seltensten, beendet aber auch am wenigsten.
  - Dungeons mit Rast: 14 % geschafft, 79 % abgebrochen.
- **Der Hinterhalt ist seine Lage.** Mit dem Produkt-Wurf und einem Krit-Build gewinnt er sie häufiger als der Krieger.
- **In Gruppen bringen Krits nichts:** Flächenangriffe kriten nicht, und Gruppen entscheiden sich über HP.
- **Initiative:** Mehr AGI (x8) hilft ihm über Schaden und Verteidigung, nicht über einen messbaren Initiativvorteil.

## Guard

**x6: Krieger, L5/12/18, sieben Lagen, 1 260 Kämpfe je Variante. Referenz: Guard als Hauptaktion (Produkt).**

| Variante | Sieg/Flucht/Tod | +/− | Tode neu/gerettet | Züge mit Guard |
|---|---|---|---|---|
| Hauptaktion (Produkt) | 30,5/49,2/20,3 | – | – | 0,9 % |
| stärkere Hauptaktion | 29,5/50,5/20,0 | 0/12 | 7/11 | 5,8 % |
| Nebenaktion (B-II) | 44,1/38,0/17,9 | 172/0 | 11/42 | 34 % |
| Nebenaktion, halbe Wirkung | 35,1/45,9/19,0 | 58/0 | 6/22 | 29 % |
| Nebenaktion, STA 10 | 42,5/39,4/18,0 | 152/0 | 12/41 | 34 % |
| Hauptaktion + Trank als Nebenaktion | 37,4/45,9/16,7 | 87/0 | 11/56 | |
| Nebenaktion + Trank als Nebenaktion | **52,6**/33,2/14,2 | **279/0** | 10/87 | |
| halbe Wirkung + Trank als Nebenaktion | 47,1/37,9/15,0 | 209/0 | 14/81 | |

**x6b mit vollständiger Entscheidungsspur (480 Kämpfe):**
- In Zügen, in denen danach ein Gegner zuschlägt, wählt er Guard als Nebenaktion in 56 % der Fälle:
  - Goblin allein 73 %, Oger 76 %, drei Goblins 58 %;
  - zwei Banditen nur 6 % (dort entscheidet Flucht oder eine Flächenantwort).
- In ruhigen Zügen nimmt er ihn nie (0 von 102).
- Mit A konkurriert der Trank um denselben Platz: Guard 57 %, Trank 3 % der bedrohten Züge.

**Befunde:**
- **Als Hauptaktion ist Guard tot,** auch in stärkerer Form.
- **Als Nebenaktion ist er im Nahkampf fast Pflicht** (drei von vier bedrohten Zügen). Er bleibt aber eine Entscheidung: Bei Flucht, Kill oder Trank fällt er weg.
- **Die halbe Wirkung ändert die Gewohnheit kaum** (51–73 %), nur den Ertrag (58 statt 172 Siege). Das macht sie zum Stellrad für die Stärke, nicht für die Häufigkeit.
- **Die STA-Kosten binden nicht.** Mit 10 statt 5 STA bleibt die Nutzung gleich.
- **Eine echte Wahl entsteht erst mit dem Trank als Nebenaktion.** Beide zusammen sind die stärkste Krieger-Kombination der Reihe (+279).
- **Für ein „echtes Wahlgefühl“ bieten sich an:**
  - eine Nebenaktion pro Zug mit mehreren guten Kandidaten (Guard, Trank, Positionswechsel);
  - oder Guard mit Abklingzeit.
  - Beides ist nicht gemessen.
