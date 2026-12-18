# 01 · Simulationskorrekturen (BAL-I-01 bis BAL-I-07)

[Zurück zur Übersicht](README.md)

Grundlage ist das GPT-Gegenreview am Ende von [Balancing I, Teil 04](../AVERETH_BALANCING_I_KAMPFGRUNDLAGEN/04_VARIANTEN_UND_EMPFEHLUNGEN.md). Alle Korrekturen liegen auf `experiment/adventure-simulation-lab`: Etappe 1 in `0c414753`, die Namenskorrektur in `51d43658`, die Einzelbuchung beim Spawn in `00007be5` (Etappe 3; `c1_bridge` danach zeilengleich). Die Werte unten stammen aus dem Endstand. Das Produkt ist unverändert A0 .314.

## Überblick

| Befund | Korrektur | Wirkung |
|---|---|---|
| BAL-I-01 Annäherung | Neue Spielerpolitik `tactical` mit reichweitenbewussten Deklarationen | Fernkämpfer bleiben auf Abstand; Nahkämpfer erkennen Charge auf zwei Bänder |
| BAL-I-02 Tränke, Verteidigung, Flucht | Rennrechnung über mittlere gesehene Treffer, Trank nur mit Nutzen, Verteidigung nur bei Gewinn, frühere Flucht aus klar verlorenen Kämpfen | Tod in der Kampfbrücke etwa halbiert (s. u.) |
| BAL-I-03 Ausgangslevel | Stufe bei Annahme (`pc_level_accepted`) und bei Versuchsbeginn (`pc_level_start`) je Auftrag | Das Auftragsrisiko von Runde I war um etwa den Faktor 2 überzeichnet |
| BAL-I-04 Auftragsarten, Angebot gegen Wahl, PULSE | Angebote mit Fenster je Lauf; Laborbrett getrennt; Feldaufträge als Probe; `danger_choice` | Alle Gildentode aus gewählten Aufträgen weit über dem eigenen Level |
| BAL-I-05 Attribute | Budgetgleiche Verschiebung um 5 Punkte; Initiativposition je Kampf | VIT, Hauptattribut und AGI zählen; STR/WIL/INT für Fremdklassen fast nichts |
| BAL-I-06 E-Vergleich | Kontrollen mit Evolution, Laufbahnausrüstung und Proficiency | Der Starterstand von Runde I unterschätzt E deutlich |
| BAL-I-07 Rohdaten | Rohdaten von Runde I und II mit Prüfsummen im Laborbranch | Alle Zahlen dieses Berichts sind nachrechenbar |

## BAL-I-01 und -02: die korrigierte Spielerpolitik

### Was falsch war

Die alte Heuristik hat jeden Angriff mit `move:'closer'` deklariert, auch wenn das Ziel schon in Reichweite war. Die Engine setzt einen deklarierten Schritt in einen echten Schritt um (`src/combat.js` approachInstead).

Folgen:
- Ein Magier lief mit Flammenlanze auf einen Oger zu und wurde in Runde 1 getroffen.
- Die Kiting-Aussagen von Runde I standen deshalb auf einem schwachen Fundament. Das Review hatte damit recht.

Außerdem war `turn_aware` vorhanden, aber nicht aktiv. Die alte Heuristik:
- trank nur nach einer HP-Schwelle;
- bewertete Guard wie einen Angriff;
- floh erst unter `fleeAt` (natürlich: 15 % HP), oft zu spät, weil eine Flucht im Kontakt misslingen kann.

### Was neu ist

Die neue Politik `tactical` liegt in `tools/sim/tactics/policies.mjs`. Sie hat dieselbe Information wie die Heuristik (L1):
- HUD und Schadensvorschau;
- gesehene Treffer;
- die Legalitätsprüfung der Engine auf einer Kopie, ohne Würfel. Sie entspricht der HUD-Frage „würde das angenommen?“.

Es gibt keinen Blick auf künftige Würfel und keine verdeckten Werte.

Sie unterscheidet sich in sechs Punkten von der Heuristik:

1. **Reichweite.**
   - Ein Schritt wird nur deklariert, wenn das Ziel jetzt nicht erreichbar ist.
   - Charge und Long Lunge (`extra_band`) werden auch zwei Bänder entfernt erkannt.
   - Ein Fernkämpfer im Kontakt mit einem nichtmagischen Nahkämpfer greift an und tritt danach einen Schritt zurück. Das ist eine Engine-Phase mit Angriff plus Bewegung als Nebenaktion.
2. **Rennrechnung.** Er schätzt den Schaden, den er nimmt, während er die Gegner nacheinander fällt: den mit den wenigsten nötigen Zügen zuerst. Grundlage ist der *mittlere* gesehene Treffer, nicht der höchste. Ein Trank zählt mit, einschließlich des Zugs, den er kostet.
3. **Flucht.** Er flieht aus einem verlorenen Rennen,
   - wenn seine HP unter `fleeAt + 0,35` liegen (natürlich: 50 %), oder
   - wenn das Rennen klar verloren ist (mindestens 25 % mehr Schaden als HP plus Trank tragen) und seine HP im Kontakt nur noch drei misslungene Fluchtwürfe tragen.
4. **Trank.** Er trinkt nur, wenn der Trank einen Zug schenkt, in dem er handeln kann, oder wenn er ein verlorenes Rennen dreht.
5. **Verteidigung.** Ein Guard als Hauptaktion verzögert das ganze Rennen um einen Zug. Er kostet damit alle eingehenden Treffer minus das, was er hält.
   - Allein wird er nur gewählt, wenn er fast alles hält (≥ 90 %).
   - Sonst läuft er beim Annähern mit: Schritt plus Guard in einem Zug.
6. **Nebenaktion.** Wo die Engine Trank oder Guard als Nebenaktion annimmt (Laborregeln der Etappe 2), kombiniert er sie mit dem Angriff. Unter Produktregeln lehnt die Legalitätsprüfung das Paar ab. Dann bleibt alles wie oben.

Die alte Heuristik bleibt unverändert als Brücke. Ein Abgleich mit dem Stand vor Balancing II ergab 1 536 von 1 536 identische Zeilen. Gezielte Tests stehen in `tactics/tactics.test.mjs` (BAL-I-01/02).

### Wirkung auf dem unveränderten Produkt (Brücke `c1_bridge`)

Aufbau:
- 15 360 Kämpfe;
- je Klasse L3/8/12/16 mit Flächen- und Einzelkit;
- acht Situationen;
- 40 gepaarte Seeds;
- Heuristik und `tactical` auf denselben Seeds.

Werte in `Tod/Verlust %`; Verlust heißt Tod oder Flucht.

| Klasse | Heuristik (Runde I) | `tactical` |
|---|---|---|
| Krieger | 35/57 | 16/57 |
| Magier | 21/24 | 13/24 |
| Schurke | 25/63 | 6/61 |

| Situation (alle Klassen) | Heuristik | `tactical` |
|---|---|---|
| 1 Bandit | 17/27 | 6/26 |
| 2 Banditen | 70/85 | 44/86 |
| 2 Goblins | 4/15 | 1/14 |
| 3 Goblins | 35/70 | 21/76 |
| Oger | 15/51 | 0/51 |
| Geist +5 Level | 31/43 | 4/32 |
| 2 Geister | 30/68 | 12/68 |
| 4 Wölfe | 13/25 | 6/25 |

**Gesichert:**
- Ein großer Teil der Tode aus Runde I waren Spielfehler, keine Kampfmathematik. Die Verlustquote bleibt fast gleich; der Tod wird zur Flucht.
- Gegen den Oger sterben Krieger und Schurke nicht mehr, sie fliehen.
- Gegen den überlegenen Geist sinkt der Tod beim Krieger je nach Level von 21–75 % auf 0–19 %.
- Der Magier gegen zwei Geister: vorher 54–61 % Tod auf L8–16, jetzt 0–4 %, als Flucht.
- **Die alte Aussage „Magier-Kiting gegen den Oger“ ist jetzt belegt.**
  - Der Magier bleibt auf Abstand, greift an und tritt zurück (Trace, Seed 2).
  - Gegen den Oger verliert er in keiner Zelle, mit beiden Politiken. In Runde I war das also nicht falsch, aber zum Teil Zufall der Startentfernung.

**Grenzen:**
- `tactical` ist kein optimaler Spieler. In einzelnen Zellen ist sie schlechter als die Heuristik, zum Beispiel Magier L8 gegen 3 Goblins: 42 → 50 % Tod.
- Die Gewichte (Fluchtmarge 1,25, drei Würfe, 90 % für Guard allein) sind vorläufig, aber offen dokumentiert.
- Ein menschlicher Spieler kann besser oder schlechter spielen. Die Simulation zeigt, was eine **vernünftige** Spielweise mit HUD-Wissen erreicht.

### Wirkung auf die Laufbahn (`c2_career`)

Aufbau:
- 1 152 F→E-Laufbahnen ab L1 in Glassmere, Strategie `sofortkaeufer`;
- Heuristik und `tactical`;
- je Zelle 96 Läufe: 24 Seeds × zwei PULSE-Wahlen × Jagd bzw. Jagd+Feld. Beide Zusätze wirken kaum, siehe BAL-I-04.

| Klasse | Dauerhafter Tod, Heuristik | `tactical` | Runde I, alle drei Strategien |
|---|---|---|---|
| Krieger | 31 % | 12 % | 54 % |
| Magier | 12 % | 4 % | 29 % |
| Schurke | 42 % | 12 % | 31 % |

Todesorte (Läufe mit Rücksprung, ohne Feldprobe):
- Heuristik: 37 am Jagdort, 22 auf dem Rückweg, 2 auf dem Hinweg.
- `tactical`: 12 am Jagdort, 6 auf dem Rückweg.

**Gesichert:**
- Der Abstand des Kriegers zu den anderen Klassen aus Runde I (54 % gegen ~30 %) war vor allem ein Spielerartefakt.
- Mit vernünftiger Spielweise liegen die Klassen nahe beieinander. Die genaue Reihenfolge ist bei 24 Seeds nicht belastbar, siehe unten.

**Einschränkung, siehe [03](03_KOMBINATION_UND_LAUFBAHN.md#jagdgruppen-nach-produktregel):**
- c2 hat nur 24 Seeds je Zelle. Mit 64 Seeds (`d8_groups_bridge`) liegt der dauerhafte Tod mit `tactical` und Laborquote bei Krieger 22 %, Magier 14 %, Schurke 16 %. Die 4 % des Magiers waren zum Teil Glück der Stichprobe.
- Die Gruppenregel des Produkts statt der Laborquote ändert den dauerhaften Tod kaum, erhöht aber die Tode je Lauf mit Rücksprung um rund die Hälfte.

## BAL-I-03: Ausgangslevel und Auftragsrisiko

### Was falsch war

`adventure/loop.mjs` schrieb `pc_level` *nach* dem Versuch. Ein Auftrag, der den PC zwei Level aufsteigen ließ, wurde zwei Level „leichter“ einsortiert. Das betrifft vor allem gefährliche Aufträge, denn sie bringen viel XP.

### Was neu ist

- Je Auftrag:
  - `pc_level_accepted`: Stufe bei Annahme, bei Wiederaufnahme die ursprüngliche;
  - `pc_level_start`: Stufe bei Versuchsbeginn;
  - `pc_level`: wie bisher die Stufe nach dem Versuch;
  - `retry`.
- Ersatzaufträge vom Laborbrett tragen ihre Stufe (`lab_level`).

Eine Nachprüfung von Runde I ist ohne Schätzung möglich. Die Begegnungszeilen von Runde I tragen das Level beim Kampfbeginn (ASL-R03). Das Level beim ersten Kampf eines Versuchs ist dessen Startlevel; alle 853 Gildenjagden von Runde I hatten mindestens einen Kampf.

Risiko je gewählter Gildenjagd nach der Untergrenze des Fensters minus Level, Läufe mit Rücksprung. Werkzeug: `tools/sim/balance2/window.py`.

| Fenster − Level | Runde I, Level danach (wie berichtet) | Runde I, Level beim Start | c2 Heuristik, Start | c2 `tactical`, Start |
|---|---|---|---|---|
| ≤ 0 | 0 % (0/662) | 0 % (0/550) | 0 % (0/475) | 0 % (0/477) |
| +1 bis +3 | 23 % (33/142) | 15 % (32/207) | 6 % (13/207) | 1 % (2/194) |
| +4 bis +6 | 69 % (34/49) | 36 % (35/96) | 34 % (19/56) | 15 % (10/67) |

**Gesichert:**
- Die Aussage von Runde I „+4 bis +6: sieben von zehn Aufträgen tödlich“ war doppelt überzeichnet:
  - durch die Einsortierung nach dem Level *danach*. Der Nenner schrumpft, weil gerade die gefährlichen Aufträge Level bringen.
  - durch die Spielweise.
- Mit Startlevel und vernünftigem Spieler ist das Risiko:
  - +1 bis +3: etwa 1 %;
  - +4 bis +6: etwa 15 %.
- Der Gradient bleibt monoton und lesbar, aber deutlich flacher.

**Laborbrett:**
- 299 Ersatzaufträge (`tactical`); in 67 % davon stieg der PC während des Versuchs auf, um bis zu 5 Level.
- Diese Aufträge sind jetzt nach Stufe beim Start auswertbar.
- Sie bleiben eine Laborannahme: Ersatz, wenn das Gildenbrett nichts Spielbares hat.

## BAL-I-04: Auftragsarten, Angebot gegen Wahl, PULSE-Wahl

### Angebot gegen Wahl

Jeder Lauf schreibt jetzt jedes gesehene Angebot mit:
- Art;
- Fenster;
- Level beim ersten Sehen.

Auswertung für c2 `tactical`, Rücksprung, Jagden, nach Obergrenze des Fensters minus Level:

| Fenster-Obergrenze − Level | angeboten | gewählt | Tode |
|---|---|---|---|
| ≤ −1 | 168 | 151 | 0 |
| 0 | 68 | 60 | 0 |
| +1 bis +2 | 254 | 245 | 0 |
| +3 bis +5 | 86 | 185 | 0 |
| ≥ +6 | 220 | 77 | 8 |

Zur Lesart:
- „Gewählt“ zählt Annahmen.
- Ein Angebot kann über mehrere Tage gesehen und erst später angenommen werden, nachdem der PC aufgestiegen ist. Daher übersteigt „gewählt“ bei +3 bis +5 die Zahl der Angebote.

**Gesichert:**
- Gut ein Viertel der Jagdangebote (220 von 796, 27,6 %) liegt sechs oder mehr Level über dem PC. *(Präzisiert nach dem Gegenreview; vorher „ein Drittel“.)*
- 77 gewählte Versuche lagen so hoch. Angebote beim ersten Sehen und Wahl auf späterer Stufe sind verschiedene Grundgesamtheiten; eine Annahmequote lässt sich daraus nicht bilden.
- Alle acht Gildentode stammen aus genau diesen Aufträgen.
- Das Brett streut also weit. Die Gefahr entsteht durch die Wahl, nicht durch das Angebot an sich.

### Auftragsarten

- Das Gildenbrett bietet neben Jagden vor allem BRING-, CLEAR-, DISABLE- und REACH-Aufträge. Spielbar sind im Labor Jagd, Fang und Treiben.
- Probe Jagd+Fang+Treiben (c2, alle Läufe der Probe): 414 Fang- und 160 Treibversuche neben 2 594 Jagden und 1 142 Ersatzaufträgen.
- Mit `tactical` ändert das am Laufbahntod nichts. Mit und ohne Feldaufträge liegt der dauerhafte Tod gleich:
  - Krieger 12 %;
  - Magier 4 %;
  - Schurke 12 %.
- Mit der Heuristik sinkt er beim Krieger von 38 % auf 25 %. Weniger Jagden heißt dort weniger Spielfehler.
- Feldaufträge töten kaum; sie bringen keine Jagdkämpfe.

### PULSE-Wahl statt erzwungener Kampf

Neu ist `danger_choice: 'judge'`:
- PULSE zeigt eine Gruppe höheren Ranges als solche („Show their clear edge“, `src/v4/pulse_encounter.js`).
- Der urteilende Spieler weicht aus und kehrt um.
- `fight` bleibt als Stressannahme der Standard. Jede Zeile trägt die Annahme (`danger-fought` bzw. `danger-judged`).

**Befund:** In 576 Laufbahnen F→E kam keine einzige überlegene PULSE-Gruppe vor. Auf F zeigt PULSE nur F-Gruppen, das Ausweichen greift nie.

Die Straßengefahr von F entsteht also nicht durch erkennbar überlegene Gruppen. Sie entsteht durch gleichrangige Gruppen, die zahlenmäßig oder im Level überlegen sind: Banditen 1–6 gegen einen PC auf L2–4. Ein „Ausweichen nach PULSE-Kennzeichnung“ würde daran nichts ändern.

**Grenze:** Ein echter Spieler kann auch einer F-Gruppe ausweichen, wenn er Zahl und Bewaffnung sieht. Das Labor modelliert dieses Urteil nicht. „Alle Gefahren werden gekämpft“ bleibt eine Stressannahme.

## BAL-I-05: Attribute, budgetgleich (`c3_attr`)

Aufbau:
- Ausgewogener Build auf L8 und L12.
- Fünf Punkte werden verschoben (etwa ein Level freie Punkte), die Summe bleibt gleich. Code: `core/character.mjs` spendPoints `shift`.
  - Fünf Punkte von VIT in STR, AGI, PER, WIL oder INT.
  - Fünf Punkte vom Hauptattribut in VIT.
- Sieben einfache bis grenzwertige Situationen.
- 40 gepaarte Seeds, 11 760 Kämpfe.

| Klasse | Verschiebung | Tod/Verlust % | gepaart: Tod +/− | Sieg +/− | Akteure vor dem PC (Runde 2) |
|---|---|---|---|---|---|
| Krieger | Basis | 17,1/34,8 | | | 1,14 |
| | STR ← VIT | 18,0/33,8 | +20/−15 | +7/−1 | 1,12 |
| | AGI ← VIT | 18,2/39,3 | +23/−17 | +0/−25 | 0,39 |
| | PER ← VIT | 20,4/39,3 | +28/−10 | +0/−25 | 0,39 |
| | WIL, INT ← VIT | 22,1/39,3 | +31/−3 | +0/−25 | 1,12 |
| | VIT ← STR | 21,6/35,2 | +30/−5 | +5/−7 | 1,14 |
| Magier | Basis | 11,4/15,2 | | | 2,00 |
| | INT ← VIT | 7,9/8,8 | +7/−27 | +36/−0 | 2,00 |
| | VIT ← INT | 8,4/11,1 | +12/−29 | +42/−19 | 2,00 |
| | AGI ← VIT | 10,5/14,1 | +18/−23 | +17/−11 | 1,32 |
| | STR, PER, WIL ← VIT | 13,6–15,0/18,8 | +18–21/−1–6 | +0/−20 | 2,00 |
| Schurke | Basis | 4,8/33,0 | | | 0,00 |
| | AGI ← VIT | 1,6/25,7 | +0/−18 | +41/−0 | 0,00 |
| | PER ← VIT | 2,0/33,2 | +0/−16 | +0/−1 | 0,00 |
| | VIT ← AGI | 8,6/30,7 | +33/−12 | +36/−23 | 0,32 |

**Gesichert:**
- **Fremdattribute sind tote Punkte.**
  - STR, WIL und INT für den Krieger sowie STR, PER und WIL für den Magier wirken in diesen Kämpfen wie reiner VIT-Verlust.
  - Gepaart ändert sich nur, was der VIT-Abzug auslöst.
- **Das Hauptattribut zählt deutlich.**
  - INT beim Magier: Tod 11 → 8 %, 36 Siege mehr, keiner weniger.
  - AGI beim Schurken: Tod 5 → 2 %, Verlust 33 → 26 %.
- **VIT zählt ebenfalls.** Beim Magier hilft VIT statt INT fast so viel wie INT statt VIT. Er gewinnt Zeit statt Tempo.
- **Initiative:**
  - AGI und PER schieben den Krieger in der Zugreihenfolge nach vorn (Akteure vor ihm 1,1 → 0,4).
  - Das kostet hier mehr, als es bringt: Schnellere Runden mit weniger VIT führen zu mehr Toden.
  - Ein früherer Zug ist ohne Trefferwurf nur so viel wert wie der Schaden, den er vorzieht.
- **STR für den Krieger** ist marginal positiv bei Siegen (+7/−1) und neutral beim Tod. Das liegt an Ganzzahlschwellen: Fünf Punkte STR ändern die Zahl nötiger Treffer nur in wenigen Zellen.

**Grenze:** Gemessen ist der Grenznutzen auf L8/12 in sieben Situationen. Die Fernwirkung der Attribute außerhalb des Kampfs ist nicht erfasst: PER für Wahrnehmung, WIL für Proben, STR für Tragen und Proben. Daraus folgt kein Umbau der Werte, sondern nur: Im Kampf tragen Hauptattribut und VIT.

## BAL-I-06: realistischere E-Vergleiche (`c4_erank`)

Die E-Laufbahnen von c2 zeigen, was ein E-Neuling tatsächlich mitbringt:
- **Klassenevolution der eigenen Linie** mit eigener Technik: Iron Warrior mit `guarded_iron_strike`, Arcane Mage, Iron Rogue mit `guarded_keen_strike`.
- **Ausrüstung:** eine „exceptional F“-Waffe, beim Krieger auch eine solche Rüstung.
- **Proficiency:** Grundangriff 2–3, sonst 1–2.

Kontrollen aus demselben Startzustand, L15 und L18, 40 gepaarte Seeds, 7 200 Kämpfe:

| Klasse · Situation | R1 (Starter wie Runde I) | + Evolution | + Laufbahnausrüstung | + Proficiency 2 | Evolution + E-Ausrüstung fein |
|---|---|---|---|---|---|
| Krieger · 3 Goblins | 4/100 | 4/100 | 0/38 | 0/38 | 0/0 |
| Krieger · 2 Banditen | 74/100 | 74/96 | 69/82 | 69/82 | 65/78 |
| Magier · 3 Goblins | 75/100 | 35/48 | 0/0 | 0/0 | 0/0 |
| Magier · Oger-Elite | 26/100 | 26/100 | 20/79 | 20/79 | 16/66 |
| Schurke · 3 Goblins | 9/100 | 0/25 | 0/1 | 0/1 | 0/0 |
| Schurke · 2 Banditen | 10/49 | 6/49 | 6/49 | 6/49 | 6/49 |

Unverändert in allen Spalten:
- Wölfe, Geist +3: 0/0.
- Oger allein: Nahkämpfer fliehen, der Magier gewinnt.

**Gesichert:**
- Der Starterstand von Runde I unterschätzt E erheblich.
  - Evolution und F-Spitzenausrüstung machen aus „3 Goblins auf L15/18 = 100 % Verlust“ eine sichere Begegnung.
  - Proficiency 2 ändert nichts: Sie senkt nur Kosten, und STA/MP binden nicht.
- **Unverändert schwer bleiben auf E:**
  - zwei Banditen mit Signatur für den Krieger (65–74 % Tod). *Präzisiert: Diese Reihe lief mit abgelehnter eigener Eröffnung und Ersatzaktion (BAL-II-03). Mit der Gegnereröffnung der übrigen Reihen und korrigierter Trankbewertung: 39–40 % Tod mit Evolution und Ausrüstung, 58–66 % ohne. Drei Goblins mit Evolution und Laufbahnausrüstung: 100 % statt 62 % Sieg.*
  - die Oger-Elite für den Magier;
  - der Oger allein für Nahkämpfer, der stets zur Flucht führt.
- Die Aussagen von Runde I zu E-Gruppen sind deshalb als „E-Neuling ohne Entwicklung“ zu lesen, nicht als E-Normalfall.

## BAL-I-07: Rohdaten

- **Runde I:** Alle 13 Reihen sind aus den noch vorhandenen Ausgaben exportiert, nichts ist nachgerechnet. Pfad: `tools/sim/results/balancing1/` im Laborbranch (`cd286d4b`).
- **Runde II:** Alle Reihen liegen unter `tools/sim/results/balancing2/`. Inhalt je Reihe:
  - Config, wirksame Fälle (`cases.json`), Meta mit Werkzeug- und Inhaltsstand;
  - Ergebniszeilen (`results.jsonl.gz`), CSV-Projektionen, Zusammenfassung, Laufzeit;
  - `SHA256SUMS`.
- Die README dort erklärt Felder und Nenner. Die Dateien sind gzip-komprimiert und nach Reihen geteilt, damit main frei von großen Binärdateien bleibt.

## Nebenbefund: gleiche Vornamen und Signaturtechniken

Das Labor hat alle Mitglieder einer NPC-Gruppe „Brigand …“ genannt. Bei zwei Heckenmagiern brach der Reducer dann ab („skill defined twice“, `src/state.js:412`).

**Ursache, in Etappe 3 geklärt: ein Laborfehler, kein Produktrandfall.**
- Der Labor-Spawn (`tactics/situation.mjs`) hat die Materialisierung aller Gruppenmitglieder gesammelt und erst danach gebucht.
- Das Produkt bucht jedes Ereignis sofort (`emit` in `src/engine.js`). Ein zweites Mitglied mit derselben Technik sieht dort die erste ID und erhält `…_2` (`freeId` in `src/skill_composer.js`).
- Im Labor sahen beide Mitglieder denselben Zustand und buchten dieselbe ID.
- Etappe 3 bucht deshalb je Mitglied, wie das Produkt. Gegenprobe: Alle Gruppenmitglieder wieder „Brigand“ genannt, mit Einzelbuchung: `c1_bridge` läuft ohne Abbruch durch (15 360 von 15 360).

**Die Vornamen selbst ändern trotzdem Ergebnisse.**
- Mit „Brigand“ für alle Mitglieder weichen in `c1_bridge` 1 346 Kämpfe ab, alle in der Situation „2 Banditen“, auch auf L3 ohne Signatur.
- Der Name geht also anderweitig in die Personenerzeugung des Produkts ein. Rollenwörter wie „Brigand“ sind dort Beschreibungen (`templateFor` in `src/content.js`); die deterministischen Ziehungen hängen an der Entitäts-ID (`rulesetTwoPerson` in `src/engine.js`).
- Die genaue Ursache ist nicht isoliert. Eigene Vornamen entsprechen dem Produkt besser, denn auch PULSE-Begegnungen tragen echte Namen aus dem Namensgenerator. Alle Reihen dieses Berichts sind mit eigenen Vornamen und Einzelbuchung gerechnet.

**Für das Produkt (nicht geändert):** kein Handlungsbedarf aus dem Abbruch. Offen bleibt nur, ob Rollenwörter in Personennamen die Erzeugung beeinflussen sollen.
