# 01 · Bestand und Befunde

**Basis:** A0 .311 `5beeb9e7`, Engine `4.3.0-c.6.6.311`. Codeangaben beziehen sich auf diesen Stand. Werte sind Produktwerte, keine Sollwerte.

[← Übersicht](README.md) · [02 Aufnahmen](02_AUFNAHMEN_PROGRESSION.md) · [03 Simulation](03_SIMULATION_UND_EXPERIMENTE.md) · [04 Handelskonzept](04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md) · [05 Fachplan](05_FACHPLAN.md)

## 1. Wirtschaft im Produkt

### 1.1 Buchung

- Die Engine ist ereignisbasiert. **Gold ändert sich nur über `coin.changed`.** Jede Buchung trägt eine Kategorie: Gildenlohn, Verkauf, Münzbeute, Registrierung, Unterkunft, Heilung, Lernquelle, Ausrüstung und weitere.
- Weitere Ereignisse für die Auswertung sind `xp.changed`, `level.up`, `transaction.completed`, `quest.created` und `quest.status`, `encounter.ended`, `object.created` und `item.equipped`.
- Erzählte Beträge ohne Buchung sind kein Geldfluss. Die Auswertung in [02](02_AUFNAHMEN_PROGRESSION.md) zählt nur Buchungen.

### 1.2 Einnahmen

| Quelle | Mechanik .311 | Bemerkung |
|---|---|---|
| Gildenlohn | `contractReward` (`src/v4/quests/core.js`): Lohnband je Level, Questtyp minor/standard/dangerous/major. Seit G1 (.307) bestimmt die Gefahr des Gebiets das Questlevel. | Die Lohntabelle endet bei L29. Ab D wiederholt sich das letzte Band (600–800). |
| Beute | Materialrichtwerte F (z. B. Wolfsfell 8 + Fang 2), je Rang ×3^R. Sonderbeute elite/guardian/boss aus `monsters.json` `loot.special`. | Ankauf 75 % für Materialien, 50 % sonst |
| Münzen | Münzbeute bei Gegnern | klein |
| Verkauf | Engine-Ankauf (HANDEL-06) | in Aufnahmen 2–7 % der Einnahmen |

**XP:**
- Bedarf je Level: L×100.
- Quest-XP: L×15×Typfaktor (minor 1,5, standard 2, dangerous 3, major 5)×5.
- Kampf-XP: L×12×Rangabstand×Typ×Stärke×5.

### 1.3 Ausgaben

| Senke | Preis F / E | freiwillig? |
|---|---|---|
| Gildenregistrierung | 20 | einmalig je Gilde |
| Handbuch (Skill) | 80 / 240 | ja |
| Skill-Stein | 400 / 800 | ja |
| Unterkunft, Essen, Bad | Kleinbeträge (Engine-Regal) | ja |
| Bezahlte Heilung | deterministisch 30 % MaxHP je Leistung (HANDEL-18) | ja |
| Tränke | Regalpreis | ja |
| Ausrüstung | siehe §2 | ja |

Es gibt keine Unterhalts-, Verschleiß- oder Reparaturpflicht. Das bleibt so (Diskussionsvorgabe, ENT-109).

## 2. Ausrüstung und Preise

### 2.1 Preisweg

`priceOf` (`src/v4/items.js:490`) rechnet Grundpreis × (1 + Σ Effektaufschlag) × Gewerbefaktor × Regionalfaktor.
- Alle Faktoren stehen in `prices.json` auf neutral.
- Effektaufschläge sind 0: ENT-516 hat „keine Effektaufschläge“ für .309 beschlossen.

### 2.2 Waffen (Grundpreis je Qualität)

| Rang | roh | gewöhnlich | fein | überragend | außergewöhnlich |
|---|---|---|---|---|---|
| F | 48 | 80 | 140 | 260 | 480 |
| E | 120 | 200 | 350 | 650 | 1.200 |
| D (Formel fortgeschrieben) | – | 300 | 420 | 500 | 580 |

**Befund D-Inversion:** Das fortgeschriebene D-außergewöhnlich kostet 580 bei ATK 29. E-außergewöhnlich kostet 1.200 bei ATK 31. D ist also billiger *und* schwächer als E. PROG-13 („D-Waffen- und Preistabelle vor jeder D-Freigabe“) ist damit belegt dringlich.

### 2.3 Rüstung und Schild

| | F außergewöhnlich | E außergewöhnlich |
|---|---|---|
| Schwere Rüstung | 104 | 294 |
| Leichte Rüstung | 88 | 252 |
| Schild | 88 | 252 |

**Startausrüstung (Regelwerk 2):**
- Waffen ATK/MATK 10 (entspricht gewöhnlich F);
- schwere Rüstung DEF 6 / MDEF 2;
- leichte Rüstung bzw. Roben DEF 2 / MDEF 3.

Es gibt keine Rangsperre beim Kauf oder Anlegen.

### 2.4 Effekte (.309, ENT-495/496/516)

- 14 gewöhnliche passive Effekte für F und E.
- Effektchance: überragend 25 %, außergewöhnlich regulär 100 %.
- Eine Ebenenchance von 20 % je Dungeonebene und Kampagne.
- Zwei Unikate: *Floodwatch* und *Night's Due*.
- Die Effekte entstehen fest beim Prägen der Ware (`mintGear`), also auch auf Händlerware.
- Einen Preisaufschlag gibt es nicht.

## 3. Handelsarchitektur (.304 Stufe 3, unverändert in .311)

Die überarbeitete Architektur ([Handelsarchitektur](../AVERETH_HANDELSARCHITEKTUR/README.md)) besteht aus:
- **einem Angebotsbuch** (`s.offers`) mit Engine-Schlüsseln je Händler und Ware;
- Zustimmung Z1–Z6 ohne Wortlisten;
- `priceOf` als einziger Preisquelle;
- **Regalen** (`stock: 'ample'`) für Verbrauchsgüter;
- **Spezialistenlagern** (`counterQuotes` in `src/v4/counter.js`, `openEquipmentStock` in `src/v4/items.js:749`).

Die Ausrüstung kommt heute so ins Angebot:

| Quelle | Inhalt | Rotation |
|---|---|---|
| Spezialist `smith` | Schwert (Bogner: Bogen) F fein/überragend/außergewöhnlich | je Spieltag ein Schlüssel je Qualität; gekauft bleibt gekauft bis zum nächsten Tag |
| Spezialist `armor` | Kettenhemd (schwere Rüstung) F fein/überragend/außergewöhnlich | täglich |
| Spezialist `arcane` | Stab F fein/überragend/außergewöhnlich | täglich |
| Stadtmeister (`city`, Rolle *master*) oder Tag `trade-rank:E` | ein E-feines Stück der Grundart, Bestand 1 | einmalig |
| Erzählte gewöhnliche F-Ausrüstung | Listenpreis ersetzt erzählten Preis (HANDEL-14) | – |

**Befund Sortimentslücke:** Leichte Rüstung, Roben und Schilde liegen in keinem Spezialistenlager, roh und gewöhnlich auch nicht. Magier und Schurke finden für ihren Rüstungsplatz nichts im Lager. E-Ware gibt es nur als einzelnes feines Meisterstück.

**Befund Lagerart:** Der Tagesschlüssel und „Bestand 1“ beim Meisterstück sind schon heute eine deterministische Rotation ohne Lagerbuchhaltung. Darauf lässt sich jede Sortimentserweiterung bauen, ohne endliche Händlerlager (ENT-23) oder eine zweite Handelsengine.

## 4. Atlas und Orte

Der Atlas umfasst 7 Reiche, 42 Städte (8 Adels- bzw. Hauptstädte) und 65 Dörfer. Die Dienste je Reich ergeben deutliche Profile:

| Reich | auffällige Dienste | naheliegende Spezialität |
|---|---|---|
| Valedorn Crown | 10 Schmieden, 10 Märkte, 3 Arenen | Waffen, schwere Rüstung, Schilde |
| Caelreth | 6 Juweliere (inkl. Skill-Stone-Börse), 7 Ratskuppeln | Arkanfokusse, Steine |
| Duskreach | 7 Schmieden, 6 Arkanläden, Grenzfesten | Schilde, schwere Rüstung, Schutzeffekte |
| Ashen Scale Dominion | 8 Alchemisten, 6 Heiler, Stein-/Schlot-/Eidstätten | Tränke, Rüstungen, Ausdauer- und Resistenzeffekte |
| Verdant Fang Court | 4 Wildläden, Baumhallen | leichte Rüstung, Bögen, Hinterhalteffekte |
| Ränder | Zeltlager (11 und 19) | Halt für Reisehändler |

Die Regionalfaktoren in `priceOf` sind vorhanden, stehen aber neutral. Für die Wochentage gibt es ENT-279, für Siedlungseigenart WELT-25.

## 5. Bestehende Werkzeuge und frühere Forschung

| Werkzeug / Bericht | Inhalt | Verwendung hier |
|---|---|---|
| Forschung E .276: `econ_table.mjs` | Preis- und Werttabelle direkt aus den Produktfunktionen | **Ansatz übernommen:** Das neue Labor liest alle Werte über die Produktfunktionen (`priceOf`, `contractReward`, `skillSource` …). |
| Forschung E .276: `econ_model.py` | Formelmodell F/E und D–S-Szenarien | Als Ausgangsbasis gesichtet. Eingangswerte sind veraltet: überragend F 252 statt 260, Lohn 50–180 vor G1, ohne .309-Effekte. Ersetzt durch das Abenteurermodell. |
| Simulator V2 .277 | Dungeon/Expedition, Kampf | Kampfseite gehört dem Tactical Lab. |
| [Tactical Simulation & Balance Lab](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/README.md) | Kampfkern, Policies, historische Kämpfe | **Schnittstelle** über Begegnungskennzahlen (S5), gemeinsame Infrastruktur (D9); siehe [05 §3](05_FACHPLAN.md#3-schnittstelle-zum-tactical-simulation-lab) |
| Forschung E/G/I/J, Ausrüstungsforschung | Beschlüsse zu Wirtschaftsrahmen, Handwerk, Fahrplänen, Unikaten, Effekten | Leitplanken, siehe §6 |

## 6. Bindende Leitplanken aus früheren Entscheidungen

| Register | Inhalt | Folge für dieses Konzept |
|---|---|---|
| [ENT-109](../../ideenregister/REGISTER.md#ent-109) / [HANDEL-09](../../ideenregister/REGISTER.md#handel-09) | W1 konsistente Rangrichtwerte, W2 orts- und anbietergerechtes Sortiment, W4 seltene Stücke mit Herkunft, W5 freiwillige Ausgaben, W6 Materialverwendung. Keine globale Marktsimulation, keine Pflicht-Shops, keine Preisdeckel, Zwangssenken oder Skalierung am Vermögen. | Das Konzept in [04](04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md) setzt W1–W6 um. Goldsenken nur freiwillig. |
| [ENT-23](../../ideenregister/REGISTER.md#ent-23) | verworfen: endliche Händlerlager, Bank, Kredit, Tausch, NPC-Börsen, Marktsimulation als Reparatur | Rotation statt Lager, keine Pfandleihe, Auktion ohne NPC-Wirtschaft |
| [ENT-153](../../ideenregister/REGISTER.md#ent-153) / [ENT-181](../../ideenregister/REGISTER.md#ent-181) / [ENT-497](../../ideenregister/REGISTER.md#ent-497) | freiwillige Anfertigung mit belegtem Auftragszustand, kein Grind, keine Reparaturschleife; größere Städte | Auftragsarbeit als eigener Kaufweg |
| [ENT-183](../../ideenregister/REGISTER.md#ent-183) | stabile Händlerfahrpläne, Weltgeschehen hat Vorrang | Reisehändler als Fahrplanfunktion |
| [ENT-64](../../ideenregister/REGISTER.md#ent-64) / [ENT-279](../../ideenregister/REGISTER.md#ent-279) | wenige deterministische Markttage, Feste, Händlerzüge; Wochentage als Funktion des Spieltags, keine Händlerschließung | Auktion und Markttag als Kalenderfunktion |
| [ENT-240](../../ideenregister/REGISTER.md#ent-240) | Unikatbudget nach Herkunft und Rang | Unikate nie als Regalware |
| [ENT-516](../../ideenregister/REGISTER.md#ent-516) | keine Effektaufschläge in .309 | Effektpreise sind eine neue Nutzerentscheidung (U3) |
| [PROG-13](../../ideenregister/REGISTER.md#prog-13) | D-Waffen- und Preistabelle vor D-Freigabe | durch die Inversion belegt |

## 7. Befunde

| Nr. | Befund | Beleg | Bedeutung |
|---|---|---|---|
| **B1** | **Spieler kaufen praktisch keine Ausrüstung.** Nach .287 gibt es keinen einzigen Ausrüstungskauf. Davor waren es 7 von 113 C1-Läufen, nur roh/gewöhnlich F für 48–80 Gold. Spieler stehen mit L8–11 und 150–560 Gold in Startausrüstung. | [02 §5](02_AUFNAHMEN_PROGRESSION.md#5-ausrüstung-und-kaufverhalten) | Das Angebot erreicht die Spieler nicht oder überzeugt nicht. Die Kaufkraft ist da. |
| **B2** | **Goldüberschuss ohne Ausrüstungskauf.** Ein Spieler ohne Ausrüstungskauf hat am Ende von F ~820 Gold, am Ende von E ~3.150 Gold (Simulation). Menschen verdienen netto ~380 Gold je 100 Eingaben. | [03 E2](03_SIMULATION_UND_EXPERIMENTE.md#e2-strategien-und-sortimentsvarianten) | Ausrüstung ist die einzige große freiwillige Senke. Fehlt sie, häuft sich Gold. |
| **B3** | **Sortimentslücke für Magier und Schurken:** keine leichte Rüstung, kein Schild im Lager | §3, [03 E2 Klassen](03_SIMULATION_UND_EXPERIMENTE.md#klassen) | LE am F-Ende im Ist: Magier 0,74, Schurke 0,98, Krieger 1,78 |
| **B4** | **Gold je Kampfwert ist zwischen den Plätzen stark verschieden.** Waffe/Fokus 250–350 Gold je Level-Äquivalent, Rüstung 46–54, Schild 35 (F) | [03 E3/E5](03_SIMULATION_UND_EXPERIMENTE.md#e3-zeit-bis-zur-leistbarkeit) | Rüstung und Schild sind 5–10× billiger je Wirkung. Das ist kein Fehler an sich, aber eine Preisentscheidung (U4). |
| **B5** | **Keine gemeinsame Rangkurve.** Waffenpreis F→E ×2,5, E→D ×0,48 (Inversion); Richtwert ×(1+0,75R); Beute ×3 je Rang; Lohn endet bei L29 | [03 E6](03_SIMULATION_UND_EXPERIMENTE.md#e6-rangkurve-f-bis-s) | Vor D muss eine Rangkurve für alle Preisreihen festgelegt werden (U5). |
| **B6** | **Effektwert schwankt je Grundart bis 4×.** Derselbe Effekt ist auf einem Fokus 5–10× so viel Gold wert wie auf einer Rüstung. Zwei Kombinationen zeigen **im LE-Modell** keinen messbaren Nutzen: *Counterweight* (`balance_v1`) auf Kriegswaffe, *Last Light* auf schwerer Rüstung. LE ist ein vereinfachtes Rotationsmodell ohne taktische Entscheidungen; das ist ein Prüffall, kein erwiesener Balancefehler (WIRT-GPT-06). | [03 E5](03_SIMULATION_UND_EXPERIMENTE.md#e5-effektbepreisung) | Ein einziger Faktor je Effekt ist inkonsistent. Empfehlung: Aufschläge nach Stärke, Platzgruppe und Rang (U3). Die beiden Kombinationen erst mit Engine und Tactical Lab prüfen, nicht auf Modellbasis streichen (U12). |
| **B7** | **Kalendertakt passt nicht zum Spieltempo.** Ein Rang dauert ~100 Eingaben ≈ 2–3 Spieltage. Wochenauktion und 3–8 Tage Lieferzeit erreicht ein Spieler im Rang kaum. | [03 E4](03_SIMULATION_UND_EXPERIMENTE.md#e4-reisen-aufträge-auktionen) | Zeitbasierte Handelsformen brauchen Staffelung über Orte oder kürzere Takte (U9, U10). |
| **B8** | **Reisen lohnt sich im Ist nicht.** Die Hauptstadt bietet dieselbe Ware wie jede Stadt: +0,02 LE gegenüber dem lokalen Kauf. | [03 E4](03_SIMULATION_UND_EXPERIMENTE.md#e4-reisen-aufträge-auktionen) | Ohne Ortsunterschied gibt es keinen Handelsgrund zu reisen. |
| **B9** | **Kampfannahmen dominieren die Unsicherheit.** Die Kampfbänder verschieben das Gold am E-Ende zwischen 440 und 3.260, also stärker als jede Sortimentsvariante. | [03 E7](03_SIMULATION_UND_EXPERIMENTE.md#e7-sensitivität) | Endgültige F/E-Werte erst mit Tactical-Lab-Daten (bereits beschlossen) |
| **B10** | **.309-Effekte kommen in keinem natürlichen Lauf vor.** | [02](02_AUFNAHMEN_PROGRESSION.md) | Die Effektpreise sind nur modelliert, nicht beobachtet. |

Simulationszahlen in B2–B9 stammen vom Prototyp vor der Korrektur nach dem GPT-Gegenreview. Sie sind Größenordnungen, siehe [06](06_STELLUNGNAHME_GPT_REVIEW.md). Die Befunde B1, B3 und B8 sind Bestands- und Aufnahmebefunde. B1 und B3 belegen keine alleinige Ursache der Kaufzurückhaltung. Sichtbarkeit, Sparabsicht und Spielweise können mitwirken.
