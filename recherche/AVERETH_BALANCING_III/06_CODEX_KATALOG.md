# Balancing III · 06 Katalog für den Balancingauftrag an Codex

[← Übersicht](README.md) · Zusammenführung aller Reihen · Hebel, Wechselwirkungen, Schwellen, Richtungen, offene Fragen, Grenzen, Reproduktion

Der Katalog nennt jeden Hebel mit:
- seinem Schalter im Labor (Variante in `tools/sim/configs/balancing3/variants.py`);
- seiner gemessenen Wirkung;
- seiner Nebenwirkung.

**Kennzeichnung der Herkunft:**
- **E**: Engine-Ergebnis.
- **M**: Rechenmodell.
- **A**: vereinfachte Annahme der Simulation.
- **H**: ungeprüfte Hypothese.

## 1. Hebel einzeln

### Kampfregeln

| Hebel | Schalter | Wirkung | Nebenwirkung | |
|---|---|---|---|---|
| Krit nach Klassenidentität K1 | `crit_class` | +152 Siege/6 480; W +3, R +3,5, M +0,4 Punkte; Boss +4 Punkte | kaum neue Tode (30 neu/47 gerettet) | E |
| Krit-Chancen ×0,5 / ×2 | `crit_class_low/high` | +56 / +359 | ×2: Krit-Rate Schurke 23 % | E |
| Flächenkrits | `crit_class_area` | +25 auf K1 | verwischt „Einzelziel = Präzision“ | E |
| Schurken-Krit-Build (Ausrüstung) | `crit_rogue_build` | Schurke +10 Punkte, Boss +14 | Spitze 125 | E |
| Krieger selten und schwer (×3,0) | `crit_warrior_heavy` | Krieger +4,5 Punkte | Spitze 231 | E |
| Gegnerkrits (Auswahl) | `crit_foes` | −98 Siege, +57 Tode | Streuung | E |
| Elite/Boss-Krits 15 % ×2 | `crit_foes_elite` | Elite −10 Punkte, Boss −9 | größter Treffer p95 82 → 135 | E |
| Hinterhalt: Produkt ×1,5 + regulärer Wurf | `amb_product_roll` | +38 auf K1; Schurke +121 gegen Produkt | Spitze 266 (additiv 237) | E |
| Hinterhalt: sicher, eigener Multiplikator | `amb_guaranteed` | +164 | belohnt den Krieger, nicht den Schurken | E |
| Hinterhalt ohne Garantie (+50 pp / eigener Wurf) | `amb_pp50`, `amb_roll50` | −238 / −274 | Magier stirbt öfter | E |
| Gegner-Hinterhalt ohne Garantie | `amb_pp50_sym` (Teil Gegner) | +322 Siege, −115 Tode im Gegner-Hinterhalt | macht die tödlichste Lage milder | E |
| Schaden nach Levelabstand ±4 %/Level | `level_gap4` | Abstand 0 unverändert; +6: 84 → 44 % Sieg; −3 gegen Gruppe 87 → 100 % | +6 überwiegend Flucht | E, D/C: M |
| dto. ±8 %/Level | `level_gap8` | +3: 97 → 66 % | +6: +113 Tode | E |
| Trefferchance PER/WIL | `hit_per` | PER bekommt eine Rolle | Krieger verliert stark, Schurke gewinnt; mehr Streuung | E |
| Trefferchance flach 85 % | `hit_per_flat` | Kontrolle | allgemeine Verlängerung | E |

### Klassen

| Hebel | Schalter | Wirkung | Nebenwirkung | |
|---|---|---|---|---|
| Magier Schaden −5 / −10 % | `mage_dmg5/10` | −23 / −68 Siege | alle Verluste in Gruppen, +17 / +44 Tode | E |
| Magier Schaden −20 / −30 % | `mage_dmg20/30` | −64…−106 je Startabstand | Oger bleibt 99 %, Gruppen bis 86 % Tod | E |
| Magier MP +20/+40 %, Fläche +30 % | `mage_mp20/40`, `mage_area30` | keine | – | E |
| Magier Fläche +60 % | `mage_area60` | nur Ketten: Wölfe 100 → 69 % | – | E |
| Magier körperlich anfälliger +10/+20 % | `mage_frail10/20` | −43 / −74 | nur neue Tode | E |
| Schwere Gegner magieresistent −30 % | `heavy_resist` | Magier gegen NPC-Wächter 100 → 58 % | Oger bleibt 100 % | E |
| Schwere Gegner physisch +30 % | `heavy_soft` | Krieger gegen Oger 2 → 33 %, Wächter 2 → 28 % | keine in Gruppen | E |
| Krieger Rüstung −20 % magisch | `aw_gear_resist` | +228; Geist ×2 7 → 40 % | 56 neue Tode | E |
| Krieger Rüstung MDEF +6 | `aw_gear_mdef` | +220 | 40 neue Tode | E |
| Krieger Passiv ab L8 −30 % magisch | `aw_passive` | +228; Schamanen 93 % | **wenigste neue Tode** (22) | E |
| Krieger Ansturm gegen Zauberer | `aw_charge` | +162 | – | E |
| Guard + temporäre MDEF als Hauptaktion | `aw_guard_ward` | 0 (nie gewählt) | – | E, A (Politik) |
| Guard als Nebenaktion | `guard_minor_b2` | +172 auf die Hauptaktion; 56 % der bedrohten Züge | nahe Pflicht im Nahkampf | E |
| Guard halbe Wirkung | `guard_minor_half` | +58 | Nutzung fast gleich | E |
| Guard STA 10 | `guard_minor_sta10` | +152 | STA bindet nicht | E |

### Tränke und Wirtschaft

| Hebel | Schalter | Wirkung | Nebenwirkung | |
|---|---|---|---|---|
| Trank als Nebenaktion | `potion_minor` | +505 (x7); Laufbahn-Tode 0,30 → 0,17 je Lauf (mit A) | macht den Trank zum Verbrauchsgut | E |
| relative Heilung als Nebenaktion | `potion_minor_pct` | +757; Krieger 36 → 55 % | – | E |
| Trankstärke 20 / 45 HP | `potion_20/45` | im Kampf ±50; in der Laufbahn mit A: Tode 0,21 / 0,11 | Preis folgt | E |
| Preis +50/+100/+200 % | `price50/100/200` | Trankgold ×1,5/×2/×3 | kein Risikoeffekt; erste Ausrüstung höchstens ein Level später | E |
| Auffüllen auf 4 statt 2 | `potion_stock` | Trankgold ×3 | Ausrüstung bis L9 verzögert (bei +200 %) | E |
| Trinken zwischen den Kämpfen | `drink_below`, `risk.drinkBelow` | Kettentode 31,5 → 19,6 % mit 3 Tränken; Dungeon ohne Rast 5 → 10 % geschafft | Laufbahn: statt Rast keine Zeitersparnis, Tode 0,30 → 0,33–0,36 (siehe [03](03_TRAENKE_UND_WIRTSCHAFT.md)) | E, A (Schwelle) |

### Skalierung

| Hebel | Schalter | Wirkung | Nebenwirkung | |
|---|---|---|---|---|
| Kreaturen 0,0015 g² | `scale_q15` | +6: 84 → 54 % | gleichstufige Bedrohung in C ×2 | E, M |
| Kreaturen 0,003 (g−13)² | `scale_q3_from13` | +6: 84 → 70 % | schwächere Gegner in E stärker; C ×2,7 | E, M |
| Spieler +8 HP je Level | `player_hp8` | gleichstufige Gruppen 75 → 83–91 % | Abstand wertet nicht auf | E |
| Spieler 6 Punkte je Level | `player_pts6` | +6: 84 → 93 % | Abstand verliert an Gewicht | E |

### Begegnungen (kein Regelschalter, Aufbau der Situation)

| Hebel | Wirkung | |
|---|---|---|
| ein Begleiter | Siege 29 → 59 %, Tode 26 → 5 % | E |
| Mischung statt Zahl | sechs Wölfe 82 % Sieg; Oger + 2 Goblins 15 % | E |
| Hinterhalt (eigener / gegnerischer) | 84 % / 11 % Sieg in gemischten Gruppen | E |
| Rast zwischen Dungeonkämpfen | geschafft 5 → 32 % | E |

## 2. Wechselwirkungen

1. **Trank als Nebenaktion und Guard als Nebenaktion konkurrieren um denselben Platz.** Zusammen sind sie dennoch die stärkste Krieger-Kombination (+279). Sie sind fast additiv, weil die Politik je nach Lage wählt.
2. **K1 auf A ist nahezu additiv** (+130 Siege). Krits und Tränke greifen an verschiedenen Stellen: Tränke im langen Kampf, Krits im knappen.
3. **Magier-Abschwächung und Dungeons verstärken sich negativ.** Jede pauschale Abschwächung erhöht die Tode des Magiers genau dort, wo er schon am meisten stirbt.
4. **Hinterhaltsregeln wirken spiegelbildlich.** Jede Verstärkung, die auch für Gegner gilt, kostet im Gegner-Hinterhalt mehr, als sie im eigenen bringt (Multiplikator +0,5: +389 eigen, −356 gegnerisch). Regeln nach Seite trennen.
5. **Trankpreis und Trank als Nebenaktion bedingen einander.**
   - Ohne Nebenaktion bewegt der Preis nur Gold.
   - Mit ihr bewegt er Gold und über den Vorrat das Wirtschaftsgefühl, aber auch dann kein Risiko.
   - Ein Preis, der das Risiko bewegen soll, braucht zusätzlich einen Grund, Tränke zu trinken statt zu rasten (H).
6. **Kreaturenkurve und Spieler-HP:** HP dämpfen die Explosion der quadratischen Kurven nur wenig (M). Der Levelabstand-Hebel trennt Abstand und gleichstufige Bedrohung sauber.
7. **Attribut-Rollen und Trefferchance:** Die Trefferchance gibt PER eine Rolle, verschiebt aber das Klassengleichgewicht zum Schurken (AGI weicht aus).

## 3. Empfindliche Schwellen

| Größe | Schwelle | Beobachtung |
|---|---|---|
| Magierschaden | −10 % | darunter kaum spürbar; ab −20 % sterben Gruppenkämpfe (bis 86 % Tod), Einzelgegner bleiben |
| Levelabstand je Level | 4 % ↔ 8 % | 4 %: +6 wird Flucht; 8 %: +3 wird Wand, +6 tödlich |
| Krit-Chancen | ×1 ↔ ×2 | ×2 verdoppelt die Wirkung (+359), noch ohne neue Todesspitzen |
| Krit-Multiplikator im Hinterhalt | > ×2,25 | Spitzen über 300, ein Drittel der Kills mit einem Schlag |
| Gegnerkrit Elite/Boss | 15 % ×2 | Elite −10 Punkte Sieg; mehr wäre eine eigene Bossmechanik |
| Trankpreis | +100 % | ab hier 6–8 unerfüllte Kaufwünsche pro Lauf bei Vorrat 2 im frühen F |
| Vorrat | 2 ↔ 4 | 4 verdreifacht die Trankkosten ohne Nutzen (Produkt) |
| Guard-Wirkung | halb ↔ voll | Nutzung gleich, Ertrag ×3 |

## 4. Gescheiterte und vielversprechende Ansätze

**Gescheitert oder wirkungslos:**
- Guard als Hauptaktion, auch verstärkt und mit MDEF. Wird nie gewählt.
- MP- und Flächenkosten des Magiers im Einzelkampf.
- Hinterhalt ohne Garantie für den Spieler.
- Höhere Trankpreise als Risikohebel.
- Quadratische Kreaturenkurven als Mittel für den Wert eines Levelvorsprungs (M).
- Pauschale Magier-Abschwächung als Krieger-Hilfe.
- Trefferchance als Krit-Begleiter.

**Vielversprechend:**
- K1-Krits mit `product_roll`-Hinterhalt.
- Levelabstand ±4 %.
- Anti-Magie-Passiv des Kriegers.
- Paarungshebel für schwere Gegner.
- Trank als Nebenaktion.
- Trinken zwischen Kämpfen als Spielerentscheidung.
- Mehr Mischung in Begegnungen.
- Begleiter als Sicherheitsangebot.
- Gegner-Hinterhalt ohne Garantie.

## 5. Balancing-Richtungen

Keine davon ist eine Empfehlung zur sofortigen Umsetzung. Sie sind als Startpunkte für den kreativen Auftrag gedacht.

**R1 · Minimal-invasiv:**
- K1-Krits und `product_roll`-Hinterhalt.
- Trank als Nebenaktion.
- Guard als Nebenaktion mit halber Wirkung.
- Anti-Magie-Passiv des Kriegers ab L8.
- Keine Änderungen an Magier, Kurven oder Preisen.
- Erwartung (E, Einzelteile gemessen): Krieger deutlich robuster, Schurke mit Profil, Magier unverändert stark.

**R2 · Paarung statt Klassenwerte:**
- Wie R1, dazu schwere Gegner mit physischer Schwäche und teils magischer Abschirmung.
- Mehr gemischte Gruppen in den Aufträgen.
- Der Magier wird nicht abgeschwächt, verliert aber seine sicheren Siege gegen Einzelriesen dort, wo die Welt es will.

**R3 · Levelbedeutung:**
- `level_gap4` als eigene Regel, lineare Kurven bleiben.
- Optional Spieler-HP +8 für die gleichstufige Gruppe ab Mitte F.
- Kein quadratischer Ausbau.

**R4 · Wirtschaft mit Gewicht:**
- Trank als Nebenaktion, Preis +100 %.
- Rasten bekommt einen Preis oder eine Gefahr: Fristen, nächtliche Begegnungen, Rastplätze nur an bestimmten Orten (H).
- Gemessen ist nur die Gegenprobe: Solange Rasten frei ist, spart Trinken keine Zeit (c2b), und der Preis bleibt ein reiner Goldfaktor.
- Für Rang E zusätzlich ein freiwilliges Angebot, das das angesammelte Gold bindet: E-Ausrüstung in der Heimatstadt, Begleiter, Dienste. Keine Zwangsausgaben.

**R5 · Radikal: Überraschung als Kern:**
- Gegner-Hinterhalt ohne Garantie, eigener Hinterhalt `product_roll`.
- Elite/Boss-Krits.
- Begleiter früh und billig verfügbar.
- Die Gefahr entsteht aus Lage und Zusammensetzung, nicht aus Werten.

**R6 · Radikal: tote Attribute beleben:**
- WIL als magische Abwehr für alle.
- PER als Trefferchance mit angepassten Gegnerwerten.
- AGI als spürbare Initiative.
- Die Krieger-Anti-Magie kommt dann aus WIL statt aus einem Passiv.
- Nicht gemessen in dieser Form (H); die Einzelteile (Trefferarm, MDEF) sind E.

## 6. Offene Designfragen

1. Sollen Flächenangriffe kriten?
2. Soll der Gegner-Hinterhalt eine Garantie behalten?
3. Bekommt der Magier einen echten Blitzzauber als Kritzauber?
4. Darf Guard eine Pflichtaktion im Nahkampf sein, oder braucht er eine Abklingzeit?
5. Sollen Attribute ohne Kampfrolle eine bekommen, und welche?
6. Wie viel Bedeutung soll ein Levelabstand in D und C haben? Das Modell zeigt nur die Richtung.
7. Gibt es einen Grund, statt zu rasten zu trinken (Fristen, Gefahr beim Rasten)? Ohne ihn ist der Trankpreis kein Risikohebel (c2, c2b).
8. Soll der Begleiter eine Normalausstattung oder ein Luxus sein? In Gruppenkämpfen senkt er den Tod auf ein Fünftel. In der Laufbahn senkt er ihn nur leicht (10,4 → 8,9 %), weil er die Erfahrung teilt und die Laufbahn doppelt so lange dauert.
9. Wie oft soll eine Begegnung einen schweren Gegner oder Zauberer in der Gruppe haben?
10. Was kann der Spieler in E mit seinem Gold tun? Bis L22 liegen rund 2 200 Gold ungenutzt (c4, c4m).

## 7. Technische und methodische Grenzen

**Spielerpolitik:**
- Die taktische Politik wählt eine defensive Hauptaktion nur bei ≥90 % gehaltenem Schaden. Defensive Hauptaktionen erscheinen deshalb wirkungslos (A).
- Keine Reserveplanung über Kämpfe hinweg. Tränke zwischen Kämpfen nur mit der neuen Laborregel (A).

**Laborabkürzungen:**
- Krit- und Trefferwurf nutzen einen gesalzenen Parallelstrom auf dem Würfelzähler des Schadens. Im Produkt wäre ein eigener Wurf nach Core #9 nötig.
- Ausrüstungs- und Passiveffekte sind über Klassen- und Levelfilter nachgebildet, nicht als echte Gegenstände oder Passive.
- `costPct` liest die Klasse aus dem Fertigkeitspräfix und trifft deshalb auch Heckenmagier.

**Inhalt:**
- Kein Blitzzauber; der Kritzauber des Magiers ist die Feuerlanze.
- D und C nur als Modell; die Engine erzeugt Charaktere bis L29.

**Laufbahn:**
- Der Laborkäufer nutzt den einfachen Markt seiner Heimatstadt. Den Meistermarkt mit E-Ausrüstung nutzt nur die Kontrollreihe c4m.
- Fristen, Rastgefahren und Begleiterkosten gibt es in der Simulation nicht.

**Fehlerkorrektur:**
- Der Passivfilter der Krit-Regel las Passive als Liste; die Engine führt sie als Objekt. In der ersten c1-Laufbahnreihe scheiterten daran 913 von 6 912 Läufen.
- Korrigiert in `4f1ba5d1`; c1 wurde vollständig neu gerechnet.
- Alle Kampfreihen hatten 0 Fehler (dort hat noch keine Figur ein Passiv).

**Statistik:**
- 20–96 Wiederholungen je Zelle.
- Kleine Unterschiede unter etwa 20 gepaarten Siegen je 2 000 Kämpfen sind Rauschen.
