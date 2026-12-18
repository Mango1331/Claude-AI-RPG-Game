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


---

## GPT-Gegenreview Balancing III

**18.12.2026 · Rekonstruktion des abschließenden GPT-Reviews aus dem vorherigen Projektchat (sinngemäß, kein vollständiger Wortlaut).** Der Review wird hier nachgetragen, damit der kommende Codex-Auftrag auf alle drei Forschungsrunden und Gegenreviews zugreifen kann.

**Prüf- und Quellenstand:** Claude-Bericht auf [`172be492`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/172be492a2d3e094f602b39eb7e77b6bd3b8125f/recherche/AVERETH_BALANCING_III), Produkt A0 .314 [`10653b2d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/10653b2d6259a4f5f8efd0e5dc161f60a11a3115), gemeinsamer Laborstand [`9762b0ab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/9762b0ab85832183b5e9858ae88ba5c685b2045e/avereth-engine/tools/sim). Die wiederhergestellten Aussagen des damaligen GPT-Reviews wurden an den Berichten, den relevanten Codepfaden und dem Rohdatenverzeichnis-Manifest gezielt abgeglichen; die technischen Belege und Präzisierungen unten sind bei der Rekonstruktion erneut nachvollzogen. Keine vollständige Neuauswertung der Ergebniszeilen und keine eigenen neuen Kampfsimulationen. Die Erfolgszahlen der Simulationsreihen und die gemeldeten Tests (74/74 Labortests, 7/7 neue Mechaniktests, 29/29 Abenteuer-/Taktiktests) sind Implementiererangaben, keine in diesem Nachtrag selbst ausgeführten Tests.

### 1. Gesamturteil

**GO für den nächsten kreativen Codex-Balancingauftrag. Keine vierte große Grundlagenforschung. Kein GO für die Übernahme eines einzelnen Balancepakets in A0.**

Die drei Runden ergeben eine hinreichend breite Grundlage, um echte alternative Balancesysteme zu entwerfen und gezielt zu verbessern. Balancing III liefert laut [Rohdatenübersicht](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9762b0ab85832183b5e9858ae88ba5c685b2045e/avereth-engine/tools/sim/results/balancing3/README.md) insgesamt 25 Reihen: 551.910 Einzelkämpfe (14 Reihen), 31.860 Ketten- und Dungeonläufe (5), 21.312 Laufbahnen (6). Die angegebenen Summen stimmen mit den einzeln ausgewiesenen Zeilenzahlen im Manifest überein. Das ist erheblich mehr Erkenntnis als eine weitere Wiederholung der Grundlagenmatrizen verspricht.

Die Ergebnisse sind **Vergleichsdaten für die untersuchten Situationen**, keine repräsentative Verteilung aller Avereth-Begegnungen, keine universelle Klassenrangliste und keine endgültigen Soll-Siegquoten. Entscheidend für die nächste Phase ist das Spielgefühl: zügiges, lernbares F; mehr Entfaltungsraum in E; erkennbare Gefahren, echte Entscheidungen, eigenständige Klassenidentitäten und ein tragfähiger Ausblick auf D/C. Eine Flucht kann sinnvoll sein; gewöhnliche Aufträge sollen aber nicht ständig nur durch Flucht oder Neustart lösbar sein. Unterschiedliche Klassen dürfen unterschiedliche Gegner fürchten.

### 2. Spielgefühl und Empfehlungen für die nächste Balancingphase

**Kritische Treffer und Hinterhalt.** Krits sollen eine eigene Rolle für ausgewählte Waffen, Skills, Ausrüstung und Passive spielen, nicht als pauschaler Zufallsbonus auf sämtliche Angriffe dienen.

- K1 ist ein guter Startpunkt, kein beschlossenes Zahlenpaket. In x1 steigt die gepoolte Siegquote von 52,8 auf 55,1 % (152 gegenüber der Referenz gewonnene, 3 verlorene Kämpfe; 30 neue, 47 vermiedene Tode). Krieger: seltenere, schwere Krits (5 %, ausgewählte Schwerschläge 10 %, Multiplikator als Kandidat ×2,25); Schurke: Waffen-/Präzisions- und Build-Krits, häufigere kleinere Treffer; Magier: nur geeignete Zauber, etwa Flame Lance oder später eine echte Blitzfertigkeit.
- Für den Schurken ist der eigenständige Krit-Build besonders interessant: 36,2 % Siege im Produkt, 39,7 % unter K1, 46,6 % im Build-Versuch, in der x1-Matrix. Das ist nicht bloß ein genereller DPS-Buff, sondern eine mögliche Rolle mit Ausrüstung und Spezialisierung.
- Flächenangriffe zunächst ohne Krits, damit Einzelziel-/Präzisionsidentität und Gruppenbalance erhalten bleiben. Gegnerkrits allenfalls charakteristisch bei ausgewählten Eliten, Bossen oder Gegnerarten, nicht generell.
- Ein echter eigener Hinterhalt soll weiterhin eine garantierte Sonderwirkung haben (heute ×1,5), und ein separat möglicher regulärer Krit kann einen Krit-Build zusätzlich belohnen. `product_roll` ist dafür die interessanteste Versuchsfamilie. Den garantierten Hinterhaltsbonus nicht einfach durch Klassenkritchance oder den vollen Klassenmultiplikator ersetzen. Additive Stapelung bzw. obere Schadensspitzen bewusst vergleichen; der Gegner-Hinterhalt bleibt eine eigene Designfrage. [Daten](01_KRIT_UND_HINTERHALT.md).

**Magier, Krieger und Schurke.** Keine pauschale Gleichmacherei.

- Der Magier soll weiterhin stark sein. Die Untersuchungen zeigen vor allem eine Paarungsstärke durch Distanz und Aktionsökonomie. Eine pauschale Schadenskürzung beseitigt seine sicheren Duelle gegen bestimmte schwere Einzelgegner kaum, erhöht aber seine Tode gegen Gruppen und in Dungeons. Bei −30 % Schaden bleibt der Oger in x4b zu 98,9 % besiegt, während schon die Kürzung um 5 % in x4 nur Siege kostet. Allenfalls eine kleine allgemeine Anpassung, falls sie in einer Gesamtvariante nachweislich sinnvoll ist; zuerst Distanzüberwindung, schwere Gegner mit Magieschutz oder physischen Schwächen, Zusammensetzung und Gegenfähigkeiten versuchen. In x4c hebt die physische Schwäche des Ogers den Krieger von ca. 2 auf 33 % Sieg; −30 % magischer Schaden am NPC-Wächter drückt den Magier dort von 100 auf 58 %, beim Oger nicht. Keine allgemeine Monsteraufwertung allein zur Magierkorrektur.
- Der Krieger braucht eine eigene verständliche Anti-Magie-Antwort: Ausrüstung (Magieresistenz/MDEF), Passive, aktive Schutzfähigkeit oder kombinierte Annäherung/Schaden/Schutz. Die drei passiven Laborhebel bringen in x5 je ca. 220 zusätzliche Siege; der geprüfte Passivarm erzeugt weniger neue Tode als die Rüstungsarme. Das rechtfertigt echte Varianten, nicht die automatische Übernahme einer universellen Resistenz ab L8.
- Guard als Nebenaktion ist deutlich besser als die bisherige Hauptaktion; zusammen mit Trank als Nebenaktion erzielt x6 52,6 % Siege gegenüber 30,5 % im Produkt. Allerdings ist Guard bei Einzelgegnern im Nahkampf häufig die Routinewahl (73–76 % bestimmter bedrohter Züge, insgesamt 56 % in x6b). Schutz, Trank, Positionierung oder weitere sinnvolle Nebenaktionen sollen miteinander konkurrieren. Eine Abklingzeit oder ein situativer Effekt sind mögliche Designhebel. Dass die Testpolitik eine defensive Hauptaktion nicht wählt, beweist nicht deren generelle Nutzlosigkeit für menschliche Spieler.
- Der Schurke soll seine Vorteile bei Präzision, Initiative/Bewegung, Hinterhalt und gezielter Einzelzieloffensive ausspielen; seine niedrige Todesquote ist teilweise das Ergebnis häufiger Flucht, nicht automatisch guter Balance. [Daten](02_KLASSEN_UND_GUARD.md).

**Heilung, Wirtschaft und Fortschritt.**

- Der Aktionsslot ist wichtiger als eine bloße Erhöhung der Heilmenge. Tränke als Nebenaktion und gezieltes Trinken zwischen Kämpfen sind wertvolle Kandidaten; Gesundheit, Heilwirkung/-rang, Vorrat und Kosten zusammen betrachten. Keine verpflichtende Tranknutzung nach jedem Kampf.
- Der Nutzer erwog gerade höhere Trankpreise, damit Gold nicht ausschließlich in Ausrüstung fließt. In c2 verändert eine Verdreifachung des Preises hauptsächlich die Ausgaben, nicht das Risiko; mit Kombination A verändern die Preise den durchschnittlichen Trankverbrauch kaum. Teurere Tränke sind daher ein möglicher Wirtschafts-, kein isoliert belegter Schwierigkeitshebel. In E verbleiben unter der untersuchten Kaufpolitik bis L22 um 2.200 Gold. Statt nur alle Preise zu erhöhen: attraktive freiwillige Goldalternativen (Ausrüstung, sinnvolle Verbesserungen, Verbrauchsgüter, Gefährten, Dienste und weitere Angebote) einbeziehen. Ein knappes frühes F und ein goldreiches spätes E getrennt untersuchen.
- In den Dungeon-/Kettenproben dominiert die Rast, weil der Testspieler Reserven für Folgekämpfe nur begrenzt plant und Rast günstig/verfügbar ist. Kein pauschales Rastenverbot; mögliche zeitliche, räumliche oder situative Zielkonflikte mit Tränken, Vorbereitung, Rückzug und Fortschritt kreativ erproben. Kein Zwang zu langen Routineketten.
- Fortschritt und Auftragsangebot zusammen messen. Echtes Gildenbrett und Laborersatz getrennt lassen; die Zeit bis Rang E nicht als reale Spielzeit ausgeben. [Wirtschaft](03_TRAENKE_UND_WIRTSCHAFT.md), [Laufbahn](05_GRUPPEN_DUNGEONS_LAUFBAHN.md).

**Attribute, Levelabstand, Begegnungen und weitere Ränge.**

- Die geringe Kampfrolle mehrerer Attribute ist ein Ansatz für besser differenzierbare Builds. Codex darf neue Bedeutungen gestalten, z. B. STR als Stärke, PER als Präzision/selektiv passende Krit-/Fertigkeitsinteraktion, WIL als magische Resistenz oder Ressourcennutzen, AGI als Initiative/Bewegung/Ausweichen. Nicht automatisch jedem Attribut eine universelle Kritchance geben und nicht alle Klassen von identischen Werten abhängig machen. Auch Nutzen jenseits des Kampfes betrachten; die vorgeschlagenen Zuordnungen sind nicht beschlossen.
- Allgemeine Trefferchance zunächst zurückstellen, nicht als zwangsläufigen Bestandteil des Kritsystems behandeln. Sie vergrößert die Schwankung und verschlechtert in x8 insbesondere den Krieger; der optionale Trefferarm hat zudem die unten genannte Policy-Einschränkung.
- Den direkten, gedeckelten Leveldifferenz-Schadensmodifikator weiterverfolgen. Der moderate ±4-%-Versuch ist ein besserer Kandidat als die quadratische Kreaturenkurve: gleichstufige Fälle bleiben im untersuchten Aufbau identisch, +6 wird gefährlicher (84,1 → 44,4 % Siege, vorwiegend mehr Flucht), Überleveln lohnt sich. ±8 % ist deutlich eingreifender. Die Werte sind keine Freigabe und dürfen mit veränderten Skills/Gegnern neu bestimmt werden. D/C ist noch keine simulierte Produktbalance.
- Begegnungszusammensetzung, Körperplan, Reichweite, Eröffnung und Rollen sind wichtiger als pauschal höhere Monsterwerte. Normale Banditen/unerfahrene Räuber weiterhin von ausgebildeten Wachen und erfahrenen Anführern unterscheiden (BAL-II-08); frühe F-Aufträge sollen eine sinnvolle Wahl zwischen gut lösbaren Kämpfen und erkennbar riskanten Gruppen bieten. ELITE/BOSS brauchen eigene Spannungs- und Mechanikprofile. Begleiter können als optionale Sicherheit dienen, nicht als Pflichtausrüstung: auch XP-Teilung, Kosten und Fortschritt berücksichtigen. Unterschiedliche Wege und Vorbereitung in Dungeons statt ausschließlich größere Gegnerzahl oder HP. [Attribute/Skalierung](04_ATTRIBUTE_SKALIERUNG_AUSBLICK.md), [Gruppen/Dungeons](05_GRUPPEN_DUNGEONS_LAUFBAHN.md).

### 3. Technische und methodische Befunde

Die nachfolgenden Kennungen sind bei diesem dokumentarischen Nachtrag für die Abarbeitung vergeben; eine frühere exakte Kennung oder Formulierung ist nicht belegt. Die fünf Sachbefunde stammen aus dem damaligen Review. Fundstellen wurden beim Nachtrag am festgehaltenen Laborcommit geprüft.

| ID | Befund | Auswirkung und gezielte Korrektur im nächsten Codex-Auftrag |
|---|---|---|
| BAL-III-01 | **Aktive Spieltage werden falsch errechnet.** [`careers.py` L79–80](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9762b0ab85832183b5e9858ae88ba5c685b2045e/avereth-engine/tools/sim/balance3/careers.py#L79-L80) subtrahiert `idle_days` von `days`. [`loop.mjs` L180, L293–296](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9762b0ab85832183b5e9858ae88ba5c685b2045e/avereth-engine/tools/sim/adventure/loop.mjs#L180) zählt dort aber Wartevorgänge und speichert zusätzlich die tatsächlich abgelaufenen `idle_minutes`. Ein Wartevorgang ist nicht notwendig ein 24-Stunden-Tag. | Die Aussagen „2,2 aktive Tage“, „5,5 aktive Tage“ etc. sind nicht in dieser Genauigkeit belastbar. Je gültiger Laufbahn `(minutes - idle_minutes) / 1440` und `idle_minutes / 1440` ausweisen und danach aggregieren; verlorene Zeit nach Reload getrennt. Bestehende Ergebniszeilen auswerten, kein großer Neulauf nötig. |
| BAL-III-02 | **Optionaler Trefferarm und sichere Kills.** Die Vorschau liefert weiterhin die Schadensspanne ohne Miss und separat `hit_chance` ([`combat.js` L1088–1094](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9762b0ab85832183b5e9858ae88ba5c685b2045e/avereth-engine/src/combat.js#L1088-L1094)). `tactical` nutzt für sichere Einzel-/Flächenkills die Schadensgrenzen, nicht die Trefferwahrscheinlichkeit ([`policies.mjs` L198–202, L227–232](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9762b0ab85832183b5e9858ae88ba5c685b2045e/avereth-engine/tools/sim/tactics/policies.mjs#L198-L202)). | Bei möglichem Fehlschlag ist eine solche Tötung nicht garantiert, und dadurch kann die Politik eingehenden Schaden unterschätzen. Der optionale Trefferarm ist vorläufig; die normale Treffer- und Krit-Baseline ohne Miss ist von diesem Befund nicht betroffen. Falls Trefferchance erneut untersucht wird, die Policy vor Vergleich korrigieren (bedingte Einzel-/Mehrfachtreffer, Flächen- und Killentscheidung); gezielte Kontrollfälle statt kompletter Wiederholung. |
| BAL-III-03 | **Ausrüstung/Passive werden in Varianten teilweise nur durch Klassenfilter simuliert.** Die K1-Quellen `w_brutal`, `r_precision`, der Krit-Build sowie die Anti-Magie-Varianten setzen Effekte unabhängig vom echten Besitz bzw. Erlernen anhand Klasse/Level. [`variants.py` L65–105, L158–160](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9762b0ab85832183b5e9858ae88ba5c685b2045e/avereth-engine/tools/sim/configs/balancing3/variants.py#L65-L105); der Filterpfad unterstützt zwar echte Ausrüstung/Passiv-IDs in [`lab_combat.js` L40–64](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9762b0ab85832183b5e9858ae88ba5c685b2045e/avereth-engine/src/lab_combat.js#L40-L64), die betreffenden Versuchsdefinitionen verwenden sie aber nicht. | Als isolierte Wirkungsprobe zulässig, nicht als Beleg für Erreichbarkeit, Skill-/Slotwahl, Kaufpreis, Opportunitätskosten oder einen echten Build. Codex soll Kandidaten als echte Fähigkeiten, Gegenstände und Passive mit nachvollziehbarer Vergabe, Voraussetzungen, Rang, Preis und Effekten entwerfen; bei entsprechenden Vergleichsläufen keine kostenlose universelle Klassenwirkung mit tatsächlich erworbenem Build verwechseln. |
| BAL-III-04 | **Wirtschafts-/Kaufpolitik ist eine Vereinfachung.** `town` stockt Heiltränke nach festem Vorrat und Reserve auf; `shopGear` handelt nach einer vereinfachten LE-/Zielkaufstrategie und festem Angebot ([`econ/career.mjs` L116–158](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9762b0ab85832183b5e9858ae88ba5c685b2045e/avereth-engine/tools/sim/econ/career.mjs#L116-L158)). Nur c4m nutzt den Meistermarkt. Fristen, Begleiterkosten und viele alternative Ausgaben fehlen. | Der Goldüberschuss ist ein wichtiger Hinweis, kein nachgewiesener allgemeiner Goldstand jedes Spielers; Preis-, Ausrüstungs- und Progressionswirkung bei real erreichbaren Angeboten und verschiedenen Strategien betrachten. Bestehenden Produktbuchungsweg beibehalten, Angebote und Entscheidungen realistisch erweitern; den echten Gildenpfad und Laborersatz weiterhin separat ausweisen. |
| BAL-III-05 | **Schadensspitzen bei Hinterhalts-Krits sind teilweise untertrieben beschrieben.** [`rollCrit`, `product_roll`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9762b0ab85832183b5e9858ae88ba5c685b2045e/avereth-engine/src/lab_combat.js#L120-L125) ergibt regulär gestapelt `1.5 × M`, additiv `1.5 + M - 1`. Für den K1-Krieger mit ×2,25 sind das bei Doppelwirkung ×3,375 bzw. ×2,75; ein Schurken-Build mit ×1,75 erreicht ×2,625 bzw. ×2,25. Die Aussage „ohne Spitzen über ×2,25“ in der Kurzfassung gilt folglich nicht allgemein. | Multiplikator, Einzelhit, Gesamtschaden einer Aktion und Quantile getrennt behandeln; [01/x2](01_KRIT_UND_HINTERHALT.md#x2-hinterhalt-161-280-kämpfe-start-short-eine-eröffnungsattacke) erfasst z. B. max. Einzelhit 266 bzw. 237 für diese Stapelmodi, aber p95 größter Aktionen 249 bzw. 240. Kein pauschales Verbot hoher Spitzen; kontrollieren, wann und mit welcher Häufigkeit sie auftreten, bei PC wie Gegner, besonders bei Multi-Hit, Elite und Boss. Für ein Produktdesign ausdrücklich RNG/Fold/Revision gemäß bestehendem Würfelvertrag absichern; der gesalzene Parallelstrom ist eine Laborabkürzung. |

**Weitere Einordnung:** D/C ist im Bericht ausschließlich eine mathematische Fortschreibung, keine mechanische Spielsimulation der noch fehlenden Inhalte. Der Levelgap-Faktor selbst bleibt bei festem Abstand gleich, der gesamte relative modellierte Levelvorteil nicht zwingend: die Modellzeile in [04](04_ATTRIBUTE_SKALIERUNG_AUSBLICK.md#ausblick-d-und-c-rechenmodell) fällt bei +3 von 1,71 auf 1,40. Auch höhere Ränge brauchen später echte Gegner, Fähigkeiten, Ausrüstung und spielbare Laufbahnen. Die Laborpolitik, die stark gerundete Zeit und die konstruierten Ketten dürfen nicht als menschlicher Spielstil behandelt werden.

**Konsequenz:** Kleine technisch erforderliche Korrekturen und die Auswertung vorhandener Rohdaten bei der nächsten kreativen Bearbeitung erledigen. Diese Punkte erfordern keine erneute große Grundlagenrunde und blockieren den Start des Codex-Balancingauftrags nicht. Nicht jede Schwäche des Simulators ist eine Schwäche der Produktengine.

### 4. Folgerung für den kreativen Codex-Auftrag

Der nächste Schritt ist kein bloßes Übertragen von Kombination A, K1 oder einer der sechs Richtungen aus §5. Es ist eine eigenständige experimentelle Entwicklung des Gesamtbalancings auf der gemeinsamen Simulationsgrundlage. Produkt .314 bleibt unveränderte Referenz. Kombination A und die ausgewählten Einzelhebel sind Vergleichsvarianten; ihre Ergebnisse sind Orientierung, keine Zielwerte.

Codex soll insbesondere:
- die drei Berichte und alle Gegenreviews als Grundlage zusammenführen, eigene kreative Mechaniken/Kombinationen entwickeln und auch zuvor nicht beachtete Hebel prüfen;
- Fähigkeiten, Passive, Gegenstände, Gegner, Begegnungsrollen, Preise, Ausgaben, Attribute, Heilung/Regeneration, Aktionsökonomie und Kampfregeln als zusammenhängendes System untersuchen und in experimentellen Kandidaten tatsächlich verändern dürfen;
- sinnvolle Kombinationen mit klaren Hypothesen auf dem echten Engine-Mechanikpfad simulieren, einzeln und gemeinsam vergleichen, Konsequenzen insbesondere für Builds, Klassen, Gruppen, Solo/Gruppe, F/E, Ressourcen und Wirtschaft zeigen;
- Sieg, Flucht und Tod, gefühlte strategische Wahl, Aufwand/Ressourcen, Schadensspitzen, Fortschritt, echtes Auftragsangebot und freiwillige Ausgaben getrennt auswerten; Referenzen, Seeds, Configs/Rohdaten und Grenzen erhalten;
- aus den Ergebnissen jeweils den nächsten sinnvollen Versuch ableiten und die Anzahl der Iterationen begrenzen, statt beliebig weiter zu optimieren oder alle bereits untersuchten Varianten zu wiederholen. Konkrete Abbruchgrenze und Testumfang gehören in den gesonderten Auftrag.
- Kandidat, Alternativen, bewusst verworfene Richtungen und verbleibende Risiken am Ende verständlich dokumentieren. Eine kleine technisch-fachliche Korrektur einzelner Labormängel ist Teil dieser Arbeit, kein weiterer eigenständiger Grundlagenauftrag.

**Nachtrag zum jüngsten ausdrücklichen Nutzerwunsch nach dem Review (18.12.2026, 16:41 UTC):** Der große Folgeauftrag soll auf **alle drei Balancing-Berichte, alle GPT-Reviews und die im Repository dokumentierten Ziele/Diskussionen** aufbauen. Wirtschaft und insbesondere Passive sollen breiter bearbeitet werden. Der Nutzer vermisst offensive Passive und verwies auf bisher überwiegend seltene, defensive Passive sowie als Beispiel auf die Krieger-Konstellation „mit -50% Leben oder so einen Boss oder 3 Level höher töten“. Die konkrete Erwerbsbedingung, Auslösung oder Wirkung ist daraus nicht verbindlich festgelegt; das Beispiel dient der kreativen Untersuchung, nicht als beschlossene Soforttötungsmechanik. Auch bislang übersehene Aspekte sind erlaubt. Gewünscht ist eine erkenntnisgesteuerte Simulations-/Verbesserungsschleife mit empfohlener Begrenzung bzw. Abbruchkriterien. Für diesen kommenden Codex-Auftrag wurde **Astra 6.3, Ultra** genannt (nach Reset des Wochenlimits). Hier ist nur die Nutzerabsicht dokumentiert, noch nicht der ausformulierte Folgeauftrag oder dessen Ausführung.

**Freigabegrenze:** GO für die Erstellung und experimentelle Bearbeitung des kreativen Balancingauftrags. Keine Freigabe endgültiger Zahlen, neuen Kanons, A0-Integration, Produktinstallation oder kostenpflichtiger Modellaufrufe durch diesen Review.
