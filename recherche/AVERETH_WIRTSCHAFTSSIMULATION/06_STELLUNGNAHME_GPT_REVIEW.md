# 06 · Stellungnahme zum GPT-Gegenreview

**18.12.2026 · Basis A0 .311 `5beeb9e7` · korrigierter Prototyp [`experiment/economy-simulation-lab` `3bb2f4cf`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/3bb2f4cfd81ab83b86cffb25c201107f1930272c/economy-lab) · keine Produktänderung**

[← Übersicht](README.md) · [GPT-Gegenreview](README.md#gpt-gegenreview--18122026) · [Fachplan (korrigiert)](05_FACHPLAN.md) · [Gegenproben](daten/checks/CHECKS.md)

## Ergebnis

Alle acht Befunde treffen zu. Ich habe jeden am Prototyp-Code und an der Engine geprüft. Die Korrekturen sind übernommen und im Prototyp umgesetzt:
- WIRT-GPT-01 bis 05 und 07: Code geändert, jeweils mit einer gezielten Gegenprobe.
- WIRT-GPT-06 und 08: Berichtskorrekturen.

Es gibt nur zwei Abweichungen, beide begründet:
- **Rücksprung ist der Standard beim Tod.** Das Review nennt Reload als mögliche Wahl. Der Kanon macht ihn zum Normalfall (ENT-470: ST-Revisionen bleiben, kein eigenes Savepoint-System). Ein endgültiger Tod bleibt als zweite, getrennt ausgewiesene Auswertung.
- **Die Familientabelle der Gildenaufträge** ist eine Zusammenfassung der Engine-Familien für die Simulation und keine zweite Questengine. Ihre Kampfzahlen sind Annahmen. Nur die Zeit je Auftrag ist an den Aufnahmen geeicht.

Die Designrichtungen U1–U13 sind wie empfohlen übernommen ([05 §8](05_FACHPLAN.md#8-nutzerentscheidungen)).

**Wirkung auf die Kernaussagen.** Eine kleine Teilmenge mit 10 Zellen × 3 Klassen × 20 Seeds, alter gegen korrigierten Prototyp:
- Die **Richtung des Handelskonzepts hält**: Auftragsanfertigung bleibt der stärkste freiwillige Kaufweg, Ortsstufen bringen den ersten Kauf früher, Regionalbörsen lohnen eine Reise.
- **Einzelne Größen verschieben sich deutlich**, sie sind deshalb im Fachplan nur noch Anhaltspunkte:
  - Gruppenspiel kehrt sich um. Bisher war es schneller, korrigiert erreicht ein Spieler mit einem Gefährten E erst nach ~1,5-mal so vielen Eingaben.
  - Der Ortsstufen-Vorteil am F-Ende schrumpft.
  - Reisehändler und Auktion wirken schwächer, Regionalbörsen stärker.
  - Das Tempo ist ~10 % langsamer, weil ein Tod jetzt Eingaben kostet und das Auftragsbrett der Gebietsgefahr folgt.

## Prüfumfang

- Statische Prüfung des Prototyps und der Engine-Stellen:
  - `combat.js` `endEncounterEvents`;
  - `progression.js` `splitPool`;
  - `v4/guild.js` (Abgabe und Teilung);
  - `v4/loot.js` (Münzbeute);
  - `v4/quests/families/*`.
- Gegenproben G1–G7 mit `sim/checks.mjs`; die Nummer folgt dem Befund, G6 entfällt, weil WIRT-GPT-06 eine Berichtskorrektur ist. Prüfdaten unter `economy-lab/data/checks/`, ausdrücklich keine Messungen.
- Kleine Teilmenge: 10 Zellen, 20 Seeds, alt gegen neu.

**Nicht gemacht** (nach Auftrag):
- keine historische Neuauswertung;
- keine vollständige Matrix (`out/sim` bleibt der Stand vor der Korrektur und ist so markiert);
- keine Produkt-Test-Suites, keine Modellaufrufe.

## WIRT-GPT-01 · Kampfschnittstelle · übernommen

**Befund bestätigt.** `combat_interface.mjs` in `c796d6cf`, Zeilen 70–96:
- Jeder Kampf der Schleife nahm `foes.slice(0, …)`, also immer dieselbe erste Gruppe.
- Traf irgendeine Begegnungszeile, galt `encUsed` für die ganze Aktivität. Das vorläufige Risiko entfiel dann auch für nicht abgedeckte Kämpfe.
- Wächter und Boss liefen gar nicht durch die Begegnungsschleife.
- Die Beute nach einem Fehlschlag kam aus „halber Gegnerzahl“.

**Korrektur** (`sim/combat_interface.mjs`):
- **Je Begegnung:**
  - Jede Begegnung hat eigene Gegner mit eigenem Level und Typ. Wächter und Boss sind eigene Begegnungen.
  - Eine Zeile passt über Typ, Klasse, Level, Abstand, Gegnerzahl, Profil, Ausrüstungs-LE und Begleiterzahl (`party`).
- **Rückfall je Begegnung:**
  - Ohne passende Zeile gilt das vorläufige Risiko für genau diese Begegnung, `1 − (1 − p_Aktivität)^(1/n)`.
  - Die Aktivität behält damit insgesamt ihre vorläufige Fehlschlagquote.
- **Ausgänge getrennt:** Sieg, lebender Rückzug, Tod. Die erste nicht gewonnene Begegnung beendet die Aktivität.
- **Erträge nur aus gewonnenen Begegnungen:** XP, Beute und Sonderbeute kommen nur aus Gegnern gewonnener Begegnungen. Es gibt keine hypothetischen Abschüsse.
- **Gebuchte Werte haben Vorrang** (TSL-GPT-05): `xp`, `loot_gold`, `coins`, `items_used`.
- **Synthetisches wird markiert:**
  - Felder, die eine Zeile nicht trägt, stehen je Begegnung unter `synthetic`.
  - Der **Abdeckungsanteil** (gemessene / gespielte Begegnungen) steht in jedem Ergebnis.
  - Ein Beispielimport heißt im `meta` `example+provisional`, nie `measured`.

**Gegenprobe G1** (4.000 Aktivitäten je Zelle, Teilimport nur für normale Begegnungen mit sicherem Sieg):

| Aktivität | Fassung | Fehlschlag ohne Import | mit Teilimport | Fehlschlag in Aktivitäten mit Importzeile | Abdeckung |
|---|---|---|---|---|---|
| Dungeon mit Wächter/Boss | alt | 0,12 | 0,05 | **0,00** | nicht ausgewiesen |
| Dungeon mit Wächter/Boss | korrigiert | 0,13 | 0,06 | 0,05 | 0,50 |
| Auftrag Familie *clear* | korrigiert | 0,12 | 0,05 | 0,04 | 0,60 |

- Alt: Sobald eine Zeile traf, war die ganze Aktivität risikofrei, Wächter und Boss eingeschlossen.
- Korrigiert: Nicht abgedeckte Elite-, Wächter- und Bossbegegnungen behalten ihr Risiko. 99–100 % der Mehrkampf-Aktivitäten haben unterschiedliche Gruppen.
- Eine Zeile mit gebuchten 123 XP ergibt genau 123 gebuchte XP je gewonnener Begegnung.

Das Tactical Lab hat sein Exportformat bereits angepasst ([Abgleich `070ab9d8`](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md)): Begegnungszeilen je Komposition, auch gemischt sowie mit Guardian oder Boss, Tod und Flucht getrennt, gebuchte Gruppenanteile.

## WIRT-GPT-02 · Tod, Rücksprung, Rückzug · übernommen, mit Kanonpräzisierung

**Befund bestätigt.** In `c796d6cf` buchten `fightOnce` und `work` bei Fehlschlag **und Tod** die XP der halben Gegnerzahl sowie Beute und Münzen. Danach lief die Kampagne mit `deaths++` weiter, als wäre nichts geschehen.

**Engine-Befund:**
- `endEncounterEvents` (`combat.js:1948`) gibt einem toten PC 0 XP.
- Ein lebend Geflohener behält den Pool bereits besiegter Gegner.
- Münzbeute geht nur an anwesende, nicht besiegte, nicht geflohene Beteiligte (`v4/loot.js:255`).
- Kanon: Tod sperrt die Auszahlung. Nach Flucht bleibt ein erworbener Anspruch.

**Korrektur** (`sim/adventurer.mjs`):

| Fall | Verhalten im Labor |
|---|---|
| **Tod, Politik `reload` (Standard)** | Vor jeder riskanten Aktivität wird der Zustand gesichert. Beim Tod wird alles zurückgesetzt: Gold, XP, Level, Ausrüstung, Tränke, Material, offene Aufträge, Uhr. Was die tödliche Aktivität gekostet hat, bleibt als verlorene Realzeit: ihre Eingaben plus Neulade-Aufwand. Gezählt werden Tode, Rücksprünge und verlorene Eingaben. Nichts aus der tödlichen Aktivität wird gebucht. |
| **Tod, Politik `end`** | Der Lauf endet und ist als `ended: death` markiert. Solche Läufe gehen nicht in Fortschrittsstatistiken, sondern in eine eigene Auswertung (Anteil, Level beim Ende). |
| **Lebender Rückzug** | XP, Beute und Münzen der bereits in gewonnenen Begegnungen besiegten Gegner. Kein Lohn, Fehlschlag gezählt. |

**Abweichung:** Das Review behandelt den Reload als „gegebenenfalls tatsächlich gewählt“. Nach ENT-470 ist der Rücksprung in ST der Normalfall. Deshalb ist er Standard; `end` ist die gesonderte Probe für endgültigen Tod. Verlorene Eingaben sind die ehrliche Kostenart des Rücksprungs.

**Gegenprobe G2** (Prüfimport: je Begegnung 10 % Tod, 10 % Rückzug; 60 Läufe):
- **135 von 135** Toden auf den Stand vor der Aktivität zurückgesetzt. In der tödlichen Aktivität gebuchte XP: **0**.
- 15 verlorene Eingaben je 100 Eingaben.
- L9 korrigiert nach 95 Eingaben, alt nach 79. Der alte Prototyp schrieb Toden XP gut.
- Politik `end`: 59 von 60 Läufen enden durch Tod, 30 vor L9.

## WIRT-GPT-03 · Buchung der Auftragsanfertigung · übernommen

**Befund bestätigt.** `town()` in `c796d6cf` zog bei Fertigstellung den Rest ungeprüft ab und legte das Stück an. Herberge, Mahlzeit und Heilung buchten ebenfalls ungeprüft. `book()` kannte keine Invariante.

**Korrektur:**

| Schritt | Buchung |
|---|---|
| Bestellung | `gear:deposit` (Anzahlung). Der offene Rest ist ab dann reserviert: Andere Käufe rechnen mit `Gold − Rücklage − offener Rest`. |
| Fertigstellung | keine Buchung |
| Abholung | `gear:balance`, nur wenn Gold ≥ Rest. Erst danach Übergabe und Anlegen. |
| Restgold fehlt | Das Stück wartet ohne Verfall beim Meister (Kandidat) und wird beim nächsten Stadtbesuch mit genug Gold abgeholt. |
| Freiwillige Kosten (Herberge, Mahlzeit, Heilung) | nur, wenn bezahlbar; sonst als „unbezahlbar“ gezählt. Keine Schulden. |

- `book()` bricht mit einem Fehler ab, wenn ein Abzug Gold unter 0 bringen würde.
- Das kleinste Gold wird je Lauf mitgeschrieben.
- Ein Tod mit Rücksprung stellt auch den Auftragsstand wieder her.

**Gegenprobe G3** (V4, Strategie *auftraggeber*, 60 Läufe; Fall „knapp“ ohne Rücklage, Horizont 400 Eingaben, jede Nacht Herberge):

| Fall | kleinstes Gold | Buchungsfehler | abgeholt | davon nach Warten auf Restgold | Anzahlung + Rest = Preise |
|---|---|---|---|---|---|
| normal | 1 | 0 | 227 | 7 | 117.411 = 117.411 |
| knapp | 0 | 0 | 217 | 11 | 110.516 = 110.516 |

- Alt, Fall knapp: drei Läufe mit negativem Gold, Tiefstwert −78 schon an Kontrollpunkten.
- Korrigiert, Fall knapp: 31 freiwillige Ausgaben unterbleiben mangels Gold.

**Für das Produkt** (W4): Anzahlung, Restzahlung und Übergabe sind eigene Zustände (ENT-181, HANDEL-15). Die Anzahlung ist nur so hoch wie nötig. Die Kasse bleibt einfach und die Restzahlung sicher ([05 §3.5](05_FACHPLAN.md#35-buchungsregeln-für-kaufwege)).

## WIRT-GPT-04 · Gildenarbeit nach Familien und Gebietsgefahr · übernommen

**Befund bestätigt.** `work()` in `c796d6cf` setzte die Arbeitsstufe auf `PC-Level + Versatz` und begrenzte sie nur durch das Gebiet. Alle Aufträge hatten dasselbe Kampf- und Zeitband. Auch die Reisebegegnung kämpfte auf PC-Level.

**Engine-Befund** (`v4/quests/families/*`, .311):

| Familie | Gewicht | Art |
|---|---|---|
| hunt | 3 | Kampf |
| clear | 2 | Kampf, Dungeonebene mit Wächter |
| composite, head, recover | je 1 | Kampf |
| reclaim, guard, drive, capture | je 1 | Feldaufträge mit Kampf |
| rescue, escort, open, interrupt | je 1 | Feldaufträge **ohne** Kampf |
| supply | 1 | `minor`, scope 0,3, festes Level 2 bzw. 15 |

- Kampfrahmen zahlen auf Populationslevel, Nicht-Kampfrahmen auf `workLevel(site)` (Gefahr plus Entfernung).
- Bei rescue und escort ist die Schutzperson kein Beteiligter (N1).

**Korrektur:**
- `work_board` in `data/combat_provisional.json` fasst diese Familien zusammen: Gewicht, Kampf ja/nein, Kampf- und Gegnerband, Wächter, Begegnungschance unterwegs, qtype, scope, festes Level, Schutzperson.
- Das Brett zeigt vier Angebote aus Familien nach Gewicht, ihre Stufe aus der **Gefahr des Gebiets** (Gebiet −1 bis +4).
- Der PC wählt nur unter den Angeboten (Vorliebe `work_offset`). Lohn und XP kommen aus `contractReward(Stufe, qtype, scope)` der Engine.
- Ohne Kampf gibt es nur die Begegnungschance unterwegs. Risikoreiche Lieferungen lohnen über die Engine-Lohnformel, nicht über eigene Zahlen.
- Ein Umzug in ein gefährlicheres Gebiet bleibt eine Entscheidung des Spielers, wie eine Reise.

**Gegenprobe G4** (*beobachtet*, V0, 60 Läufe):

| Kennzahl | korrigiert | alter Prototyp | Aufnahmen |
|---|---|---|---|
| L5 nach Eingaben | 44 | 41 | Mensch 25,5 (alte Questregeln) · .307k 35 |
| L9 nach Eingaben | 80,5 | 77,5 | Mensch 52 |
| Quests je 100 Eingaben | 5,0 | – | 5,5–5,6 |
| Anteil Quest-XP | 0,46 | – | 0,37–0,62 |
| Abstand Auftragsstufe − PC (Median, IQR) | 0 (−1 bis +1) | Versatz um das PC-Level (Modus +1) | – |

Familienanteile: hunt 21 %, clear 12 %, drive 8 %, recover 7 %, die übrigen je 4–6 %.

Die Kalibrierung bleibt nahe am alten Stand. Sie liegt weiter zwischen .307k und dem älteren menschlichen Tempo. Neu ist: Das Tempo ergibt sich aus Familien und Gebiet, nicht aus einer versteckten Levelkopplung. Kampfzahlen je Familie bleiben Annahmen, bis eine Questsimulation sie liefert ([05 §3.4](05_FACHPLAN.md#34-schnittstellen-zu-reise--klassen--und-questsimulation)).

## WIRT-GPT-05 · Stabile Markt-Identität · übernommen

**Befund bestätigt.** In `c796d6cf`:
- Der Lagerschlüssel war nur `(Variante, Ortsstufe, Zeile, Periode)`.
- Das Rangschloss filterte schon bei der Erzeugung. Dadurch änderte sich die Zufallsfolge mit dem PC-Rang.
- Die Regionalbörse lag in der Heimatregion **der Klasse**.
- Reisehändler und Auktion würfelten Losränge aus dem PC-Rang.
- Gekaufte Stücke wurden nicht vermerkt.

**Korrektur** (`sim/market.mjs`):
- **Ein Lager je Ort und Periode:** Je Kampagne gibt es eine Sicht `campaign(id)`. Das Lager hat den Schlüssel `(Kampagne, Variante, Ort, Zeile, Periode)` und wird ohne Klasse und Rang erzeugt.
- **Getrennte Filter danach:**
  - Die Klasse wählt, was sie nutzen kann.
  - Das Rangschloss ist eine **Zugangsregel** auf das vorhandene Lager.
- **Gekauft bleibt gekauft:** Gekaufte Stücke stehen in einer Menge. In ihrer Periode bleiben sie verkauft, Einzelstücke für immer.
- **Regionalbörsen sind feste Orte je Reich.** Die Entfernung hängt vom Heimatreich der Kampagne ab, nicht von der Klasse. Der PC wählt unter allen Börsen.
- **Feste Rangspannen:** Reisehändler und Auktion haben eine Rangspanne des Ortes (Labor: F/E), nicht des PC.

**Gegenprobe G5:**

| Probe | Ergebnis |
|---|---|
| gemeinsames Lager | Für Krieger-F, Magier-F, Schurke-E und Krieger-E liegt jedes angezeigte Stück im gemeinsamen Lager derselben Stadt und Periode, in allen vier Varianten. |
| Kauf | Gekauft ist in derselben Periode weg; Nachschub in der nächsten. |
| Kampagnen | Eine andere Kampagne hat ein anderes Lager. |
| alt: Klassenheimat | Krieger sah an „seiner“ Börse Kriegsware, Magier nur Foki. |
| alt: Reisehändler | Ein E-PC bekam Lose der Ränge E und D, ein F-PC nur F. |

## WIRT-GPT-06 · LE ist ein Proxy · übernommen

**Zugestimmt.** LE ist eine 1:1-Rotation ohne taktische Entscheidungen, Effektlagen und mehrere Gegner.

Korrigiert:
- [01 B6](01_BESTAND_UND_BEFUNDE.md#7-befunde) nennt *Counterweight* (`balance_v1`) auf Kriegswaffe und *Last Light* auf schwerer Rüstung nicht mehr „wirkungslos“. Beide sind **im LE-Modell ohne messbaren Nutzen** und ein Prüffall für Engine und Tactical Lab.
- U12 empfiehlt nicht mehr das Streichen ([05 §8](05_FACHPLAN.md#8-nutzerentscheidungen)).
- Preisverhältnisse zwischen den Plätzen und Effektaufschläge werden erst mit Kampfwerten bestimmt. Gleiches Gold je LE für jede Preisreihe ist ausdrücklich kein Ziel.

## WIRT-GPT-07 · Gruppenanteile · übernommen

**Befund bestätigt.**
- `gruppe` in `c796d6cf`: Das Label nannte einen Begleiter, der Fachplan zwei.
- `party_share 0.33` zog nur Lohn ab. XP und Münzen wurden nicht geteilt.

**Engine-Befund:**
- Lohn, Quest-XP und Kampf-XP werden mit `splitPool` gleich geteilt. Der Rest geht an die ersten Beteiligten.
- Münzbeute wird unter den anwesenden Beteiligten geteilt.
- Die Schutzperson eines Bring-Auftrags teilt keine Quest-XP (Naturtest .307 N1).
- Kanon: Ein nicht buchbarer Anteil ist keine Vereinbarung. Sachbeute folgt der Vereinbarung.

**Korrektur:**
- **Strategien:** `gruppe1` und `gruppe2` mit `companions` 1 bzw. 2.
- **Teilung wie in der Engine:**
  - Lohn, Quest-XP, Kampf-XP und Münzen werden geteilt wie `splitPool`. Der PC gilt als erster Beteiligter (Annahme zur Reihenfolge).
  - Lohn wird voll als `quest:guild` gebucht, der Anteil der Gefährten als `quest:share_out`.
  - Die Schutzperson ist kein Beteiligter.
- **Annahmen bis zu gemessenen Werten:**
  - Verkaufserlös gemeinsamer Beute: Gleichteilung als Vereinbarung.
  - Sachbeute: reihum.
  - Kampfkraft der Gefährten: vorläufig +1,5 bzw. +2,5 LE, markiert. Ersetzt wird sie durch Begegnungszeilen mit `party`.
- **Gebuchte Werte aus Zeilen** gelten je PC und nur bei passender Begleiterzahl.

**Gegenprobe G7** (*Sofortkäufer*, V0, 60 Läufe je Fall):

| Gefährten | eigener Lohnanteil | eigener XP-Anteil | Eingaben bis E | Gold am F-Ende | Tode je 100 |
|---|---|---|---|---|---|
| 0 | 1,00 | 1,00 | 118 | 306 | 0,12 |
| 1 | 0,50 | 0,50 | 178 | 245 | 0,03 |
| 2 | 0,33 | 0,33 | 258 | 246 | 0,03 |

**Folge für die Aussagen:**
- Mit der engine-treuen Teilung erreicht ein Spieler mit Gefährten E deutlich später. Er stirbt aber seltener.
- Ob stärkere Aufträge das ausgleichen, kann erst das Tactical Lab mit Begegnungszeilen je Gruppengröße zeigen.
- Die frühere Aussage „Gruppe ist schneller“ ist zurückgenommen.
- Primär kalibriert werden Solo, 1 und 2 Gefährten. Größere Gruppen bleiben offen.

## WIRT-GPT-08 · User31 und Tempoaussagen · übernommen

- **User31 ist jetzt eine eigene historische Referenz** ([02 §2.1](02_AUFNAHMEN_PROGRESSION.md#21-separate-historische-referenz-user31-289)):
  - .289, Magier, 123 Eingaben, L16/E, 867 Gold, Tag 5, echte Klassenentwicklung (Leybound Savant), Tod am E-Boss.
  - Die Zahlen stammen nur aus dem dokumentierten [Review](../../testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md). Die Originale sind bewusst nicht auf Git.
  - Kein Doppelzählen und keine .311-Kalibrierung.
- **Satz in 02 und README präzisiert:** „Kein Lauf erreicht E“ gilt nur für den maschinell extrahierten Bestand.
- **Keine Kausalaussage mehr zu G1:** Der G1-Vergleich (4 KI-Läufe .307k gegen 7 ältere menschliche Läufe) ist keine Kausalprobe. Die Aussage „G1 verlangsamt, Ursache ist das Questlevel“ ist zurückgenommen. Spieler, Version und Spielweise unterscheiden sich gleichzeitig.
- **Kurzfazit 2 im README abgeschwächt:** Die Sortimentslücke ist ein konkreter Befund, aber kein Nachweis, dass sie allein die Kaufzurückhaltung oder die höhere Magier-Todesrate verursacht. Sichtbarkeit, Sparabsicht und Spielweise können mitwirken.

## Designentscheidungen U1–U13

Alle 13 Richtungen sind wie im Review empfohlen übernommen. Sie stehen mit Wortlaut und Umsetzungsort in [05 §8](05_FACHPLAN.md#8-nutzerentscheidungen). Präzisierungen gegenüber dem ersten Fachplan:

| U | geändert gegenüber dem ersten Fachplan |
|---|---|
| U2 | Der persönliche Langtest ist kein Blocker für das Laborfundament (W0/W1). |
| U4 | Tendenz: hochwertige Rüstung und Schilde ebenfalls als Investition bepreisen, Waffen nicht pauschal verbilligen. Entscheidung erst mit Kampfdaten. |
| U5 | Ein gemeinsamer Rangrahmen, nicht derselbe Multiplikator für jede Reihe. D-Tabelle vor D-Freigabe, B–S nur erweiterbar. |
| U6 | Das Grundsortiment größerer Städte bleibt. Sichtbare Standardläden und eine Warenübersicht in Atlas und HUD. Fundstücke auch in Dörfern. |
| U7 | Spezialware an Orte gebunden, **keine Heimatregion je Klasse**. |
| U8 | Rangschloss als Zugangsregel, getrennt vom Bestand. Anlegen frei, auch für höherrangige Beute und Geschenke. Der Weltmarkt wird nicht nach PC-Rang erzeugt. |
| U9 | Vor allem in größeren Städten. 0,5–2 Tage sind Kandidaten. Anzahlung nur so weit nötig. Eigenes Handwerk ist getrennt. |
| U10 | Optional und getrennt. Nicht jeder F-Spieler muss eine Auktion erleben. Keine künstliche Verkürzung als Pflicht. |
| U11 | Wenige nachvollziehbare Routen. Die echte Weltlage hat Vorrang. Der Takt ist ein Kandidat. |
| U12 | Nicht streichen auf Modellbasis. Erst Engine- und Tactical-Prüfung. |
| U13 | `avereth-engine/tools/sim/econ` mit gemeinsamer Infrastruktur. |

## Grenzen der Gegenproben

- Alle Kampfwerte bleiben vorläufig. Prüfimporte zeigen Mechanik, keine Balance.
- Familien-Kampfzahlen, Kampfbeitrag der Gefährten, Wartezeit beim Meister und Gleichteilung von Verkaufserlösen sind markierte Annahmen.
- Die Teilmenge hat 20 Seeds je Zelle. Unterschiede unter ~10 % sind nicht belastbar.
- Reise läuft weiter über abstrakte Reisetage. Die Übernahme aus der Reisesimulation ist Teil von W1 ([05 §3.4](05_FACHPLAN.md#34-schnittstellen-zu-reise--klassen--und-questsimulation)).
