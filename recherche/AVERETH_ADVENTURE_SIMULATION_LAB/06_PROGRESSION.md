# 06 · Etappe 5: Klassen, Fähigkeiten und Progression

Stand 18.12.2026 · Commit `a7b0d58f` auf [`experiment/adventure-simulation-lab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/adventure-simulation-lab/avereth-engine/tools/sim/progression) · Grundlage: [Klassen-Fachplan](../AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/08_FACHPLAN.md) §1 und §4 · **Werkzeug, keine Produktfreigabe**

## Funktionsumfang

Der Abenteurer entwickelt sich zwischen den Kämpfen mit den Schritten der Engine (`progression/develop.mjs`). XP, Level, Rang und PP entstehen weiter dort, wo das Produkt sie bucht: im Kampf und bei der Auftragsabgabe. Alle Kämpfe laufen über das vorhandene Gateway `fight()`; eine eigene Kampfroutine gibt es nicht.

| Schritt | Engine-Funktion | Laboranteil |
|---|---|---|
| Attributpunkte | `assignStat` über `spendPoints` | Punkteschlüssel des Builds: `balanced`, `offensive`, `defensive`, `favored` (die Lieblingswerte der Klasse) oder ein eigener |
| Entwicklungsangebote | die Kette aus `runtime.js withGrowth`: `developmentFeats`, `deedEvidence`, Passiv-, Fähigkeits- und Klassenentwürfe mit ihren Angeboten | Ohne Forge-Aufruf gelten die deterministischen Ersatznamen der Engine. |
| Antworten | Handler `development.accept` und `development.decline` auf einer Kopie | Build-Politik: Klassenrichtung, Passive und Fähigkeiten annehmen oder ablehnen |
| Klassenevolution | Angebot ab Level 15 (`classDrafts`, `offerClass`), Annahme über den Handler | Richtung `own` ist die erste nicht-defensive Linie in der Reihenfolge der Engine, `defense` die Verteidigung, jede andere Richtung gilt genau. Die Zeile hält Angebot und Wahl fest. |
| Ausrüstungseffekte | `profile.effects` eines Stücks, verrechnet von `passives.js` | `<slot>Effect` setzt einen Effekt aus dem Pool des Contents. `gearGold` bepreist die Ausrüstung mit `priceOf`. |
| Laufbahn | `career()` aus Etappe 4 | Nach jedem Auftrag `develop()` mit dem Build des Falls |

**Aufgaben:**
- `progression.build`: Build-Vergleich bei gleichem Budget. Auf gleichem Level hat jeder Build dieselben Punkte; ab Level 15 kommt die Klassenevolution in seiner Richtung hinzu. Die Ausrüstung ist ein Satz des eigenen Rangs. Ein Kampf je Fall, gepaart über Build und Ausrüstung auf demselben Seed, McNemar gegen die Referenz. Der Bericht prüft das Punktebudget je Lage.
- `progression.ward`: Klassen-Fachplan §1, Ward zuerst gegen direkten Angriff zuerst (`progression/ward.mjs`).
- `econ.career` mit `build`: Laufbahnen, die sich entwickeln.

## Korrekturen am Kampfgateway

Beim Aufbau der Ward-Probe zeigte sich ein Fehler im Spielzugpfad des Labors: Bei Gegnereröffnung griff nur der erste Gegner einer Gruppe an. Er ist mit Commit `8efc87aa` behoben, die Kreuzprobe prüft ihn jetzt mit dem Fall `group-opens`. Im selben Commit zählt der Spawn Gegner mit, die das Produkt an einem Ort zurückbringt. Einzelheiten in [03](03_KAMPF.md#kreuzprobe); Reise ([04](04_REISE.md)) und Wirtschaft ([05](05_WIRTSCHAFT.md)) sind nachgerechnet.

## Prüfungen gegen den Klassen-Fachplan

| Forderung | Ergebnis |
|---|---|
| §1 Einstieg: vorhandene Fälle, Gateway, Runner, Informationsstufen und Ausgabe; keine eigene Kampfberechnung | Erfüllt. Beide Aufgaben rufen `fight()` auf dem Spielzugpfad auf und laufen über den gemeinsamen Runner. |
| §1 Erstes Ergebnis: Ward gegen legalen direkten Angriff, gleiche Ausgangslage und Startseed, Gegner vor der ersten Wahl | Erfüllt. Gepaart über `first`, die Gegner eröffnen. Vor der ersten eigenen Handlung schlagen in beiden Hälften gleich viele Gegner zu. |
| §1 Getrennt berichten: Sichtbarkeit, Bezahlbarkeit, Wahl, Ablehnung, Ersatz, Ausführung, Absorption, HP an der nächsten eigenen Entscheidung und am Ende | Erfüllt, je Spalte im Bericht. |
| §1 Wolfsprobe als Kontrolle für beide Zeitpunkte | Erfüllt. Das Ergebnis stimmt mit der Klassenforschung überein (Tabelle unten). |
| §1 Zweiter Fall mit anderer Folgeentscheidung, etwa Rückzug | Erfüllt. Nach der ersten Wahl entscheidet das Profil `vorsichtig`, das fliehen darf. |
| §1 Kreuzprobe Kern gegen Spielzug | Bestanden in allen 5 Kategorien und 5 Profilen, auch mit dem neuen Eröffnungsfall. |
| §4 Gleiches Punktebudget | Erfüllt. Gleiches Level gibt jedem Build dieselbe Punktsumme; der Bericht prüft das je Lage. |
| Aufgabe Etappe 5: XP, Level, Rang, Klassenevolution, Attribute, Fähigkeiten und Passive, Ausrüstungseffekte, Build-Vergleich | Abgebildet. Passive bietet das Labor nicht an, weil ihre Belege fehlen (siehe Grenzen). |

## Funktionsnachweis

### Ward gegen Lanze (`e5_ward`)

Magier L4 mit Arcane Ward und Flame Lance, Punkte gleich auf INT, WIL und AGI, normale Wölfe L4 im Band `ENGAGED`. Die Wölfe handeln vor seiner ersten Wahl. 32 Paare je Zeile, 384 Kämpfe in 1,2 s.

Die Spalten zählen Paare, in denen der Magier **mit Ward zuerst mehr / gleich viele / weniger HP** behält als mit Lanze zuerst. Die erste Messung endet an seiner nächsten eigenen Entscheidung oder am früheren Kampfende.

| Wölfe | Folge | erste Messung | Kampfende | absorbiert (Summe) | HP am Ende, Summe Ward / Lanze | Ausgang mit Ward |
|---:|---|---:|---:|---:|---:|---|
| 1 | immer Lanze | 0 / 32 / 0 | 0 / 32 / 0 | 385 | 2656 / 2656 | 32 Siege |
| 2 | immer Lanze | 32 / 0 / 0 | 2 / 4 / 26 | 726 | 1869 / 1905 | 32 Siege |
| 3 | immer Lanze | 32 / 0 / 0 | 0 / 0 / 32 | 736 | 321 / 732 | 32 Siege |
| 1 | Profil `vorsichtig` | 0 / 32 / 0 | 0 / 32 / 0 | 384 | 2650 / 2650 | 32 Siege |
| 2 | Profil `vorsichtig` | 32 / 0 / 0 | 3 / 14 / 15 | 735 | 1865 / 1888 | 32 Siege |
| 3 | Profil `vorsichtig` | 32 / 0 / 0 | 1 / 2 / 29 | 736 | 222 / 737 | 20 Tode, 12 Fluchten |

Zum Vergleich die [Wolfsprobe](../AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/02_SPIELPRAXIS.md#wie-lange-hilft-ein-schild) der Klassenforschung im Kampfkern: 0/32/0 und 0/32/0 bei einem Wolf, 32/0/0 und 1/5/26 bei zwei, 32/0/0 und 0/0/32 bei drei Wölfen; absorbiert 385, 735 und 736. Die Abweichungen liegen im Rahmen anderer Seeds.

**Die erste Wahl, getrennt berichtet (Ward-Seite, alle Zeilen gleich):**
- Vor Kampfbeginn steht der Ward nicht im Aktionsmenü des Produkts (`availableActions`): 0 von 32. Im laufenden Kampf steht er dort: 32 von 32.
- Bezahlbar (10 MP), gewählt, nicht abgelehnt, kein Ersatz und ausgeführt: jeweils 32 von 32.
- Vor der ersten eigenen Handlung schlägt im Median jeder Wolf einmal zu.

Ohne Ward gewinnt `vorsichtig` gegen drei Wölfe alle 32 Kämpfe. Nach dem Ward sind dagegen noch alle drei Wölfe unverletzt. Die Fluchtregel des Profils hält das Rennen dann für verloren und flieht, und die Flucht aus dem Nahkampf mit drei Wölfen endet in 20 von 32 Fällen tödlich.

### Build-Vergleich bei gleichem Budget (`e5_builds`)

3 Klassen × Level 5 und 15 × 6 Builds × 2 Ausrüstungen × 2 Lagen, 24 Seeds je Zelle, Profil `natürlich`, die Gegner eröffnen, ein Heiltrank. 3456 Kämpfe in 14 s, keine Fehler. Punktsumme je Level in allen Lagen gleich (52 auf L5, 102 auf L15).

Builds:
- `balanced`, `offensive`, `defensive`, `favored`: Punkteschlüssel der Balance-Matrix; ab L15 die eigene Linie, bei `defensive` die Verteidigung.
- `balanced/defense` und `balanced/precision`: dieselben Punkte wie `balanced`, nur eine andere Richtung. Damit lässt sich die Klassenrichtung allein messen; Precision ist der Keen Rogue, beim Krieger und Magier ergibt sie deren eigene Linie.

Ausrüstung: Waffe und Rüstung der Qualität `fine` im eigenen Rang (F 196 bis 212 Gold, E 532 bis 574 Gold).

**Drei Goblins gleichen Levels:** Sieg / Tod in %, Rest Flucht.

| Klasse · Level | `balanced` | `offensive` | `defensive` | `favored` | `balanced/defense` | `balanced/precision` |
|---|---|---|---|---|---|---|
| Krieger L5 | 46 / 21 | 0 / 38 | 79 / 12 | 100 / 0 | – | – |
| Krieger L15 | 0 / 38 | 0 / 50 | 62 / 21 | 100 / 0 | 0 / 25 | 0 / 38 |
| Magier L5 | 92 / 0 | 0 / 83 | 100 / 0 | 0 / 75 | – | – |
| Magier L15 | 83 / 17 | 0 / 96 | 0 / 88 | 0 / 100 | 100 / 0 | 83 / 17 |
| Schurke L5 | 0 / 54 | 0 / 17 | 0 / 50 | 0 / 100 | – | – |
| Schurke L15 | 0 / 42 | 0 / 8 | 0 / 29 | 0 / 100 | 0 / 42 | 0 / 92 |

**Zwei Eber gleichen Levels:** Sieg in %, HP-Anteil am Ende (Median).

| Klasse · Level | `balanced` | `offensive` | `defensive` | `favored` | `balanced/defense` | `balanced/precision` |
|---|---|---|---|---|---|---|
| Krieger L5 | 100 · 0,54 | 100 · 0,42 | 100 · 0,58 | 100 · 0,74 | – | – |
| Krieger L15 | 100 · 0,33 | 100 · 0,26 | 100 · 0,57 | 100 · 0,72 | 100 · 0,41 | 100 · 0,33 |
| Magier L5 | 100 · 0,57 | 100 · 0,60 | 100 · 0,57 | 100 · 0,33 | – | – |
| Magier L15 | 100 · 0,58 | 100 · 0,66 | 100 · 0,58 | 100 · 0,11 | 100 · 0,66 | 100 · 0,58 |
| Schurke L5 | 100 · 0,35 | 100 · 0,20 | 100 · 0,21 | 100 · 0,10 | – | – |
| Schurke L15 | 100 · 0,22 | 50 · 0,07 | 100 · 0,24 | 0 · 0,00 | 100 · 0,22 | 75 · 0,13 |

Klassen auf L15 je Build: Krieger Iron oder Steadfast Warrior; Magier Arcane oder Steadfast Mage; Schurke Swift (`balanced`, `offensive`), Steadfast (`defensive`, `balanced/defense`) oder Keen Rogue (`favored`, `balanced/precision`).

**Ausrüstungseffekt Ferryman’s Due (+10 max HP) auf der Rüstung:**
- Die Ausrüstung kostet nach `priceOf` mit und ohne Effekt dasselbe (196 bis 574 Gold je nach Klasse und Rang).
- Gepaart mit `balanced` und derselben Ausrüstung ohne Effekt: mehr HP am Ende in 252 von 288 Paaren, weniger in 17.
- Siege 207 gegen 197. Der Unterschied ist in keiner Lage einzeln deutlich (kleinstes p = 0,125).

### Laufbahnen mit Entwicklung (`e5_career`)

Strategie `vorsichtig`, ab Level 1 in Glassmere, bis 20 Aufträge oder Level 29, Rücksprung. 3 Klassen × 3 Builds × 8 Seeds, 72 Laufbahnen in 9 s.

| Klasse | Build | Level (Median) | L15 bei Eingabe | Tode | Aufträge erledigt | Gold am Ende | gewählte E-Klasse | angenommene Fähigkeitsentwicklung |
|---|---|---|---|---|---|---|---|---|
| Krieger | `balanced` | 29,5 | 187 | 3 | 97 % | 4026 | Iron Warrior 8 | Guarded Iron Strike 6 |
| | `defensive` | 30 | 180 | 0 | 99 % | 4205 | Steadfast Warrior 8 | Guarded Iron Strike 6 |
| | `balanced/defense` | 30 | 187 | 2 | 98 % | 4034 | Steadfast Warrior 8 | Guarded Iron Strike 7 |
| Magier | `balanced` | 29 | 130 | 0 | 100 % | 3783 | Arcane Mage 8 | – |
| | `defensive` | 29,5 | 127 | 3 | 97 % | 3990 | Steadfast Mage 8 | – |
| | `balanced/defense` | 29 | 130 | 0 | 100 % | 3792 | Steadfast Mage 8 | – |
| Schurke | `balanced` | 29 | 149 | 1 | 98 % | 3623 | Keen Rogue 5, Iron Rogue 3 | Guarded Keen Strike 6 |
| | `defensive` | 29,5 | 147 | 1 | 97 % | 3639 | Steadfast Rogue 8 | Guarded Keen Strike 6 |
| | `balanced/defense` | 29 | 149 | 1 | 98 % | 3623 | Keen Rogue 5, Iron Rogue 3 | Guarded Keen Strike 6 |

Angebote zur E-Klasse in der Laufbahn:
- Krieger: Iron (offense) und Steadfast (defense), wie im synthetischen Aufbau.
- Magier: Arcane, **Iron Mage (offense)** und Steadfast.
- Schurke mit ausgewogenen Punkten: Keen (precision), Iron (offense) und Swift (mobility), aber keine Verteidigung. Deshalb wählt `balanced/defense` dort die eigene Linie. Mit defensiven Punkten erscheint Steadfast statt Swift.

## Befunde für die Balancingrunde

1. **Ward und Folgeentscheidung.**
   - Gegen drei Wölfe kauft der Ward immer einen besseren nächsten Entscheidungspunkt. Wer danach nur angreift, endet in jedem Paar mit weniger HP. Das bestätigt die Klassenforschung auf dem gemeinsamen Zustand.
   - Ein vorsichtiger Abenteurer flieht nach dem Ward und stirbt dabei häufig. Die Fluchtregel des Labors wägt nur das Rennen, nicht die Fluchtchance im Nahkampf mit mehreren Gegnern. Sie ist eine Laborheuristik und gehört in die Kampfreihe der Etappe 7.
   - Vor Kampfbeginn steht der Ward nicht im Aktionsmenü des Produkts, als erste Erklärung nimmt die Engine ihn trotzdem an und führt ihn aus. Für die Sichtbarkeit im HUD relevant.
2. **Swift Rogue ist im Nahkampf Steadfast Rogue.**
   - Beide Optionen geben DEF +4 und 8 % weniger physischen Schaden. Swift gilt nur, solange ein Gegner im Nahkampf steht.
   - Im Build-Vergleich sind beide Linien deshalb in allen 48 Paaren HP-gleich.
   - Der Klassen-Fachplan §3 zählt eine solche zweite Option als Lücke.
3. **Iron Mage.**
   - In echten Laufbahnen bietet das Produkt dem Magier neben Arcane und Steadfast eine Martial-Linie an (ATK +8, weniger STA für Martial).
   - Im synthetischen Aufbau ohne Vorgeschichte fehlt sie. Woher der Beleg stammt, ist noch nicht geklärt.
   - Der Fachplan §3 schließt eine Martial-Vergünstigung als magische Vertiefung aus; hier ist sie eine eigene Option.
4. **VIT entscheidet gegen Gruppen.**
   - Bei gleichem Punktebudget gewinnt der Krieger mit STR und VIT ohne AGI (`favored`) alle Kämpfe gegen drei Goblins, mit `balanced` (auch AGI) 46 % auf L5 und 0 % auf L15.
   - Magier und Schurke ohne VIT (`favored`) haben die halben HP und sterben dort fast immer.
   - Beim Magier auf L15 kostet ein defensiver Punkteschlüssel (wenig INT) alle Siege. Die Verteidigungsrichtung allein hilft dagegen: 24 gegen 20 Siege und mehr HP in 24 von 24 Paaren.
   - Der Schurke gewinnt gegen drei Goblins mit keinem Build. Die Präzisionslinie (ATK +8) schneidet gegen zwei Eber schlechter ab als Swift (75 gegen 100 %).
5. **Effekte sind am Tresen kostenlos.** Ein Stück mit Effekt kostet nach `priceOf` so viel wie ohne. Ferryman’s Due verbessert die HP in fast allen Paaren. Das stützt die Effektbepreisung, die das Wirtschaftslabor vorschlägt.
6. **Klassenwahl in der Laufbahn.** Mit `vorsichtig` sterben alle Builds selten (0 bis 3 Tode in 8 Laufbahnen). Die Klassenrichtung verschiebt Gold und Tempo kaum; die Unterschiede zeigen sich erst in harten Einzelkämpfen.

## Bedienung und Testumfang

Im Verzeichnis `avereth-engine`:

```bash
node tools/sim/cli.mjs run tools/sim/configs/e5_ward.json --workers auto
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e5_builds.json --workers auto
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e5_career.json --workers auto
```

```bash
node --test tools/sim/progression/progression.test.mjs
```

Fallschlüssel siehe `tools/sim/README.md`, Abschnitt „Progression“.

**Werkzeugtest `progression.test.mjs`: 7/7 grün.**
- Punkte werden vollständig ausgegeben, jeder Build hat dasselbe Budget.
- Klassenevolution bei L15: angeboten, in der Richtung des Builds über den Handler angenommen, danach geschlossen und nicht erneut angeboten.
- Ferryman’s Due bringt 10 max HP, der Preis bleibt gleich; ein Effekt außerhalb seines Pools wird abgelehnt.
- Ein Rücksprung entfernt die Entwicklung: Klasse, Punkte und Ereignisse.
- Ward-Probe: Beide Hälften beginnen gleich, der Ward wird ausgeführt und absorbiert.
- Eine Laufbahn entwickelt sich bis zur Klassenevolution.
- Runner: gleiches Budget, Paarung mit der Referenz, bytegleiche Wiederholung.

**Gesamttest aller Laborwerkzeuge: 38/38. Kreuzprobe: 25 von 25 Zellen bestanden.**

## Grenzen

- **Passive:** Das Produkt bietet sie aus Belegen außerhalb des Kampfes an, vor allem aus gewürfelten Proben (`state.deeds`). Das Labor würfelt keine Proben, deshalb erscheinen keine Passivangebote. Die Annahme- und Ablehnungswege sind trotzdem angeschlossen.
- **Lernen:** Lernziele mit Lehrer, Buch oder Stein (`finalizeGrowth`) und Handbücher sind nicht abgebildet.
- **Namen:** Ohne Forge gelten die Ersatznamen der Engine. Die Mechanik der Angebote ist dieselbe.
- **Synthetischer Aufbau:** Ein Abenteurer, der mit Level 15 beginnt, hat keine Vorgeschichte. Er erhält andere E-Angebote als einer aus einer Laufbahn. Build-Vergleiche auf L15 zeigen deshalb die Grundangebote.
- **Ausrüstung bei gleichem Gold:** Verglichen sind nur gleiche Sätze mit und ohne Effekt. Waffe gegen Rüstung bei gleichem Gold ist nicht verglichen, weil die Produktpreise keine gleichen Summen ergeben. Das bleibt eine Frage für Etappe 7.
- **Ein Kampf je Fall, ein Profil:** Der Build-Vergleich misst Einzelkämpfe mit `natürlich`. Folgebegegnungen ohne Gratiserholung zeigt die Laufbahn.

## Nächster Schritt

Etappe 6 verbindet die Module zur gemeinsamen Abenteuerschleife:
- Auftrag, Einkauf, Reise, Kampf oder Rückzug;
- Ressourcen und Regeneration, Belohnung, Aufstieg;
- und wieder von vorn.

Die Laufbahn aus Etappe 4 mit der Entwicklung aus Etappe 5 ist dafür die Grundlage. Zu prüfen sind der konsistente Zustand über alle Schritte und die einmalige Buchung jeder Belohnung.
