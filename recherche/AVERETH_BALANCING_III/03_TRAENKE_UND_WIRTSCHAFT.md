# Balancing III · 03 Tränke und Wirtschaft

[← Übersicht](README.md) · Reihen x7, x7b, x7c, c2, c2b · Engine-Ergebnisse auf gepaarten Seeds

## Ausgangslage im Produkt

- Der Heiltrank heilt 30 HP.
- Sein Wert ist 0,8 Gold je HP, also 24 Gold. Der Ladenpreis hat einen Aufschlag nach Effekt (`prices.json factors.effects.heal`).
- Im Kampf ist der Trank die Hauptaktion des Zugs; außerhalb des Kampfs geht er über die HUD-Aktion `use`.
- Rasten ist frei und ohne Risiko (`recoveryEvents`).

Die Preisstufen dieser Runde setzen den Effektaufschlag auf +50/+100/+200 %. Die Trankstärke 20/45 HP zieht den Preis über den Wert mit (16/36 Gold).

## Im Kampf (x7, 46 080 Kämpfe)

**Aufbau:** sechs schwere Lagen, Gegner eröffnet auf MEDIUM, L3/8/12/16, 0–3 Tränke dabei.

| Variante | Sieg/Flucht/Tod | +/− | Tode neu/gerettet | Tränke/Kampf |
|---|---|---|---|---|
| Produkt (30 HP, Hauptaktion) | 47,7/40,8/11,5 | – | – | 0,01 |
| 20 HP | 47,4/41,0/11,6 | 0/14 | 6/2 | 0,00 |
| 45 HP | 48,5/40,1/11,4 | 48/0 | 11/18 | 0,03 |
| 25 % der max. HP (relativ) | 48,9/39,9/11,2 | 71/0 | 23/40 | 0,02 |
| **Nebenaktion (B-II)** | 56,4/35,1/8,5 | 505/0 | 33/208 | 0,14 |
| Nebenaktion, 20 HP | 53,3/36,7/10,0 | 326/0 | 56/147 | 0,11 |
| Nebenaktion, relativ | **60,8**/31,0/8,2 | **757/0** | 37/232 | 0,22 |
| Kombination A | 62,4/30,5/7,1 | 850/0 | 42/297 | 0,16 |

**Nach Zahl der Tränke** (Nebenaktion, Siege): 0 → 47,8 · 1 → 58,5 · 2 → 59,9 · 3 → 59,5.

**Nach Klasse** (zwei Tränke, Siege, Produkt → Nebenaktion → relativ):

| Klasse | Produkt | Nebenaktion | relativ |
|---|---|---|---|
| Krieger | 36,2 | 46,0 | 55,4 |
| Schurke | 36,2 | 55,0 (Flucht 61 → 43 %) | 56,0 |
| Magier | 70,6 | 78,8 | 84,2 |

**Befunde:**
1. **Als Hauptaktion wird der Trank fast nie getrunken** (0,01 pro Kampf).
   - Die Spielerpolitik nimmt ihn nur, wenn er einen zusätzlichen handlungsfähigen Zug bringt. Das ist selten günstiger als Angreifen oder Fliehen.
   - Stärke und Preis des Tranks sind deshalb im Kampf fast belanglos.
2. **Der Trank als Nebenaktion ist der eigentliche Trankhebel.**
   - Mit relativer Heilung (25 % der max. HP) wird er noch stärker. Davon profitiert der Krieger mit seinen hohen HP am meisten.
   - Auch der Magier profitiert deutlich.
3. **Ein Trank trägt fast die ganze Wirkung eines Kampfs.** Der zweite und dritte bringen nichts mehr.

## Über Kampfketten (x7b und x7c)

**x7b:** fünf Kämpfe gegen je zwei Gegner, ohne Rast, 1 oder 3 Tränke, 5 400 Ketten.
- Getrunken werden 0,01–0,05 Tränke pro Kette (Produkt) bzw. 0,23/0,39 (Nebenaktion, 1/3 dabei).
- Die Ketten enden an HP-Schwund, mit vollem Trankvorrat:
  - Der Magier stirbt in 42–44 % der Ketten, ohne einen Trank angerührt zu haben.
  - Der Schurke trinkt 0,02 pro Kette.
- Ursache: Die Ketten- und Laufbahnsimulation kannte bisher kein Trinken zwischen den Kämpfen.

**Neu in dieser Runde:** Eine Laborregel trinkt zwischen den Kämpfen unter einer HP-Schwelle, über den Produktpfad (`availableActions` → `useItem`).
- In Ketten: Schlüssel `drink_below`.
- In der Laufbahn: Profilwert `risk.drinkBelow`, vor der Rast am Jagdort.
- Standardmäßig aus. Dann sind die Ergebnisse unverändert.

**x7c: dieselben Ketten mit Trinken unter 50 % HP, 0/1/3 Tränke, 9 720 Ketten.**

| Variante | Tod mit 0 · 1 · 3 Tränken | geschafft (3 Tränke) | getrunken zwischen den Kämpfen (1 · 3) |
|---|---|---|---|
| Produkt (30 HP) | 31,5 · 28,0 · **19,6** | 45,9 | 0,91 · 1,98 |
| 20 HP | 31,5 · 26,3 · 24,1 | 45,0 | 0,91 · 2,29 |
| 45 HP | 31,5 · 31,1 · 18,3 | 45,9 | 0,91 · 1,80 |
| relativ (25 % max. HP) | 31,5 · 24,4 · 20,6 | 45,9 | 0,91 · 1,64 |
| Nebenaktion | 31,5 · 28,3 · 21,7 | 45,9 | 0,86 · 1,95 |
| A | 24,4 · 19,4 · 21,5 | 45,9 | 0,77 · 1,61 |

**x11b: Dungeon-Läufe mit Trinken, 8 100 Läufe, zwei Tränke.**
- Ohne Rast: geschafft 4,7 → 9,8 %, Tod 67 → 57 %. Getrunken werden 1,36 von 2.
  - Magier: geschafft 14 → 29 %, Tod 83 → 66 %.
- Mit Rast: identisch zu x11. Die Rast kommt zuerst, getrunken wird nichts.

**Befunde:**
- **Wer zwischen den Kämpfen trinkt, macht aus dem Vorrat eine echte Ressource.**
  - Jeder mitgenommene Trank verwandelt Tode in Rückzüge.
  - Die Zahl der geschafften Ketten steigt kaum: Die Kette endet am nächsten harten Kampf, nur eben lebend.
- **Die Trankstärke zählt erst ab mehreren Tränken.** 45 HP liegen mit drei Tränken vorn.
- **Der Magier stirbt weiter im Kampf,** nicht dazwischen (40 % in x7c). Sein Problem ist der einzelne Kampf gegen Gruppen.
- **Die Rast bleibt die stärkere Ressource.** Ein Dungeon mit Rast und ohne Tränke ist sicherer als einer ohne Rast mit zwei Tränken.

## Laufbahn: der Trank als Wirtschaftshebel (c2, 5 760 Laufbahnen)

**Aufbau:**
- F → L15 auf dem echten Gildenboard: warten statt Laborersatz, Neuladen beim Tod.
- Strategie Sofortkäufer mit Auffüllen auf 1/2/4 Tränke.
- Produkt und A.
- 64 Läufe je Klasse, Variante und Vorrat.

| Variante | Tode/Lauf | Tränke gekauft/getrunken | Trankgold/Lauf | je erledigtem Auftrag | Ausrüstungsgold | erste Ausrüstung bei L | Gold am Ende |
|---|---|---|---|---|---|---|---|
| Produkt | 0,30 | 1,36 / 0,02 | 33 | 4,2 | 785 | 7 | 753 |
| Preis +50 % | 0,30 | 1,35 / 0,02 | 49 | 6,2 | 783 | 7 | 739 |
| Preis +100 % | 0,30 | 1,35 / 0,01 | 65 | 8,3 | 777 | 7 | 728 |
| Preis +200 % | 0,30 | 1,35 / 0,01 | 97 | 12,5 | 753 | 8 | 710 |
| A | 0,17 | 1,66 / 0,34 | 40 | 5,2 | 782 | 7 | 746 |
| A, Preis +100 % | 0,16 | 1,65 / 0,33 | 79 | 10,3 | 762 | 7 | 723 |
| A, Preis +200 % | 0,16 | 1,65 / 0,33 | 119 | 15,4 | 738 | 8 | 698 |
| A, 20 HP (16 Gold) | 0,21 | 1,60 / 0,27 | 26 | 3,3 | 790 | 6 | 755 |
| A, 45 HP (36 Gold) | **0,11** | 1,71 / 0,40 | 61 | 8,0 | 775 | 7 | 732 |

**Nach Vorrat**, Trankgold pro Lauf:

| | Vorrat 1 | Vorrat 2 | Vorrat 4 |
|---|---|---|---|
| Produkt | 0 | 25 | 73 |
| Preis +200 % | 1 | 73 | 217 |

Bei Preis +200 % und Vorrat 4 sinkt das Ausrüstungsgold auf 695, die erste Ausrüstung kommt bei L9.

**Unerfüllte Trankwünsche** (wollte kaufen, Gold unter der Reserve):

| Vorrat | Produkt | Preis ≥ +100 % |
|---|---|---|
| 1 | nie | nie |
| 2 | genau einmal pro Lauf (am Start) | 6–8-mal pro Lauf |
| 4 | 15–30-mal | 15–30-mal |

Die Knappheit liegt im frühen F.

**Zeit:**
- Bis L15 vergehen 13,2 Welttage.
- Davon sind 11,0 Tage Warten auf ein spielbares Board und nur 2,2 Tage aktiv.

**Befunde:**
1. **Der Trank ist im Produkt ein Lagerartikel, kein Verbrauchsgut.**
   - Gekauft wird er beim Auffüllen, getrunken fast nie.
   - Am Jagdort ersetzt die freie Rast den Trank vollständig.
   - Der Preis bewegt deshalb nur Gold, kein Risiko: Die Tode pro Lauf bleiben bei jedem Preis gleich.
2. **Der Vorrat wiegt schwerer als der Preis.** Wer auf 4 auffüllt, gibt bei Preis +200 % fast ein Drittel seines Ausrüstungsgolds (217 zu 695) für Tränke aus, die er nicht trinkt.
3. **Mit dem Trank als Nebenaktion (A) wird er ein echtes Verbrauchsgut** (0,33 pro Lauf).
   - Dann wirkt auch die Trankstärke auf das Risiko: 45 HP senken die Tode pro Lauf von 0,17 auf 0,11, 20 HP erhöhen sie auf 0,21.
   - Der Preis senkt das Gold, nicht die Sicherheit. Er ist also ein Hebel für Wirtschaftsgefühl, nicht für Gefahr.
4. **Keine wirtschaftliche Sackgasse.**
   - Auch bei +200 % erreichen 99 % der Läufe Rang E.
   - Das niedrigste Gold liegt im Median bei 20, der Reserve am Start.
   - Höhere Preise verschieben die erste Ausrüstung um höchstens ein Level.
   - Der Magier kauft am wenigsten Ausrüstung, der Krieger am meisten und endet am ärmsten. Das gilt bei jedem Preis.

## Laufbahn in Rang E (c4, 1 152 Laufbahnen bis L22, und c4m mit Meistermarkt, 192 Laufbahnen)

| Variante | Tode/Lauf | Trankgold | Ausrüstungsgold | Gold am Ende | Welttage (warten / Laborersatz) |
|---|---|---|---|---|---|
| Produkt | 0,28–0,29 | 24 | 798–806 | 2 270–2 290 | 15,3 / 9,4 |
| A | 0,17 | 35 | 800 | 2 280 | 15,4 / 9,2 |
| A + K1 | 0,13–0,14 | 32–34 | 795 | 2 270 | 15,0 / 9,1 |
| A, Preis +100 % | 0,16–0,18 | 67 | 792 | 2 250 | 15,3 / 9,3 |
| Produkt, Meistermarkt | 0,31 | 24 | 883 | 2 240 | – |

**Befunde:**
- **In E sammelt sich Gold.**
  - Ausgaben für Ausrüstung enden bei L14. Am Ende tragen die Figuren F-Ausrüstung.
  - Auch mit Meistermarkt kauft nur der Krieger ein einziges E-Teil (schwere Rüstung). Magier und Schurke kaufen keines.
  - Das Produkt verkauft höhere Ränge nur als „ein besseres Stück beim etablierten Meister einer Stadt“ (`counter.js`).
  - Bis L22 liegen rund 2 200 Gold ungenutzt, das ist das Zwanzigfache der Trankausgaben.
- **Daraus folgt eine Grenze für den Preishebel:** Ab E ist jeder Trankpreis bezahlbar. Ein Preis über 200 % würde F belasten und E nicht berühren.
- **Das ist die eigentliche wirtschaftliche Sackgasse, nur umgekehrt:** Es gibt nicht zu wenig Gold, sondern nichts zu kaufen.
  - Zwangsausgaben sind ausgeschlossen. Offen ist, welches *freiwillige* Angebot E bekommt:
    - E-Ausrüstung in der Heimatstadt;
    - Verbesserungen;
    - Begleiter;
    - Dienste.

## Laufbahn mit Trinken statt Rasten (c2b, 2 688 Laufbahnen)

**Aufbau:**
- Wie c2, aber er trinkt zwischen den Kämpfen am Jagdort unter 50 % HP, bevor er rasten würde (`risk.drinkBelow` 0,5).
- Vorrat 2/4.

| Variante | Tode/Lauf (c2 ohne Trinken) | zwischen den Kämpfen getrunken | Trankgold Vorrat 2 · 4 | Ausrüstungsgold Vorrat 4 | Welttage |
|---|---|---|---|---|---|
| Produkt | 0,32–0,36 (0,30) | 0,21 | 28 · 76 | 768 | 13,8 (13,2) |
| Preis +200 % | 0,33–0,36 (0,30) | 0,17–0,19 | 81 · 226 | 682 (erste Ausrüstung L9) | 13,9 |
| A | 0,20 (0,17) | 0,17–0,19 | 35 · 85 | 763 | 13,8 |
| A, 45 HP | 0,15 (0,11) | 0,13 | 52 · 127 | 745 | 13,2 |

**Befunde:**
- **Trinken statt Rasten spart in der Laufbahn keine Zeit,** sondern kostet etwas Sicherheit.
  - Rast kostet wenig Weltzeit; das Warten auf das Board dominiert ohnehin.
  - Wer auf 50 % trinkt statt auf 90 % zu rasten, geht schwächer in den nächsten Kampf.
- **Zusammen mit c2:** Solange Rasten frei, sicher und zeitlich billig ist, ist der Trank in der Laufbahn nur ein Notfallmittel im Kampf. Sein Preis ist dann ein reiner Goldfaktor.
- **Damit Preis und Vorrat zum Risikohebel werden,** müsste eines davon gelten. Keines ist gemessen (H):
  - Rasten kostet etwas: Gefahr in der Nacht, Fristen, Rastplätze nur an bestimmten Orten.
  - Oder der Trank wirkt im Kampf stärker, als Nebenaktion und relativ (siehe oben).
