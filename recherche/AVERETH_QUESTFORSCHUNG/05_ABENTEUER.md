# 05 · Abenteuer statt „Aufsuchen“: die Abenteuerbibliothek

Dieses Kapitel beschreibt die 25 Abenteuermodule des Prototyps. Ein **Modul** ist ein handgeschriebenes Abenteuer: eine Datei mit Orten, Figuren, Lösungswegen und Lohn, dazu Pflichttests, Angriffstests und eine Beschreibung für Menschen. Alle Module liegen in [`prototyp/abenteuer/`](prototyp/abenteuer/).

Unter der verbindlichen Linie ([SYNTHESE](arbeitsnotizen/SYNTHESE.md) §3, §6; [E7](arbeitsnotizen/E7_ABENTEUERPLATZ.md)) haben die Module zwei Aufgaben:

1. **Abenteuerbibliothek für den Abenteuerplatz** (Stufe 1b). Ein Platz des Bretts kann ein Modul oder einen Engine-Rahmen zeigen. Der Planer nimmt nur Module, deren Bausteine die Engine in der jeweiligen Stufe schon kann. Das heißt **Fähigkeitsfilter**.
2. **Bedarfsnachweis für die Bausteine der Stufen 2–4.** Eine neue Regel über Stufe 1b hinaus kommt nur, wenn ein freigegebenes Modul oder ein Rahmen sie in einem Vollweg braucht und ein Spieltest ohne sie kippt (SYNTHESE §1). Stufe 1b begründet dagegen der Auftrag ([03](03_ERFUELLUNGSKERN.md) §3, §4). Auch ihre Bausteine nutzen Rahmen und Module in Vollwegen (§2). Vor Stufe 2 steht ein natürlicher Spieltest von 1a und 1b. Die Module zeigen, welcher Baustein wie viele Abenteuer öffnet (§2, §12).

**Kein Modul läuft heute in .295.** Die Module laufen im Prototyp gegen den Kern v2.2. Der Kern v2.2 ist der Ausbau-Prototyp aus [Kapitel 03](03_ERFUELLUNGSKERN.md), Teil B; er bleibt Prüfstand und wird nicht portiert. Geschrieben wurden die Module auf den älteren 3C-Weltdaten (`prototyp/data/welt.json`, historisch). Wie sie zu .295 passen, prüft §3. Grundlage dieses Kapitels ist Produkt .295 (A0 `c7958ede`) und main `c4b91557`. Kennzeichen: [M] gemessen, [S] Schätzung, [A] Annahme des Prototyps.

## Auf einen Blick

| Kennzahl | Wert | Quelle |
|---|---|---|
| Module | **25**, alle Rang F, L2–L12 | `node tools/katalog.mjs` [M] |
| Vollwege | **58** in der ersten Fassung; **88** über alle Fassungen und Paarverträge | katalog.mjs; `verein/audit/stufen_module.txt` [M] |
| Fassungen | **23** in 10 Modulen | katalog.mjs; [E3](arbeitsnotizen/E3_KERNAUDIT.md) §2 [M] |
| Teilstufe (kleiner Lohn für ehrliches Scheitern) | 18 Module | E3 §2 [M] |
| Einmalstätten | **3** | katalog.mjs [M] |
| ohne Kampfpflicht | **15** | katalog.mjs [M] |
| mit einem Vollweg ohne Tötung in jeder Fassung | **24** | katalog.mjs [M] |
| Tests | 261 eigene + 295 Angriffstests = 556; 544 bestanden, 0 fehlgeschlagen, 12 todo | `node --test abenteuer/*.test.mjs` [M] |
| Autopilot | 25 von 25 Modulen: jeder Vollweg jeder Fassung allein mit Engine-Befehlen erreichbar, Lohn genau wie ausgeschrieben | `node --test tools/autopilot.test.mjs` [M] |
| spielbar je Stufe (streng) | 1a: **0** · 1b: **5** · 2: 5 · 3: 6 · 4: 24 | E7 §2.2 [M] |
| Verankerung in .295 | 5 direkt, 19 umzuhängen, 1 ohne Gegenstück | E7 §3 [M] |
| Hallen | im Modul 7 Hallen der alten Daten; in .295 nach Umhängung 5 von 6 Hallen, Asterhall hat keins | E7 §3, `schlank/statistik1b.mjs` [M] |
| Anteil am Brett, Rang F, Stufe 1b | ein Modul an 7 % der Bretter; 93 % der Abenteuerplätze füllen Rahmen | E7 §5.1 [M] |

**Was daraus folgt:**

- In Stufe 1a ist **kein** Modul spielbar. 85 von 88 Vollwegen brauchen die Bühne, also das Setzen von Figuren und Dingen durch die Engine.
- In Stufe 1b sind **5 Module mit 7 Vollwegen** spielbar. Alle fünf brauchen eine Umhängung auf .295-Orte oder -Stufen.
- Den Abenteuerplatz tragen deshalb zuerst die **Engine-Rahmen**. Module bringen die besonderen Abende, in nennenswerter Zahl aber erst mit den Stufen 2–4.
- **Angebote ohne Kampf kommen in 1b nicht aus Modulen.** Sie kommen ganz aus dem Rahmen Bergung: 1.228 von 1.228 solchen F-Brettern. Die Bergung braucht BRINGEN-Sache (Nr. 14 B). Ohne sie hat 1b 0 % Bretter ohne Kampf. Kein 1b-Modul ohne BRINGEN-Sache füllt den Platz [M, [E10](arbeitsnotizen/E10_NACHMESSUNG.md) §4].

Sieben Beispiele dafür, was ein Aushang sein kann, wenn „Aufsuchen“ nur noch ein Schritt ist. Die Spalte „ab Stufe“ nennt die Ausbaustufe, ab der das Modul spielbar wäre (streng; in Klammern mit Fassung als Planerwahl):

| Abenteuer | Halle .295 · L · ab Stufe | Was der Spieler entscheidet |
|---|---|---|
| [Wachnacht am White Clutch](prototyp/abenteuer/wachnacht_white_clutch.md) | Ashbridge R3 (Modul: Spearbeck) · L5 · 4 | Eine Neumondnacht am Schildkrötengelege. Den Eierdieben Gastrecht gewähren, sie abwehren oder sie im Ried stellen. Wer früh kommt und vor der Nacht geht, hat nicht gewacht. Der Posten wäre im Produkt ein Wachbefehl (§12). |
| [Der Eidbrecher von Hollow Beacon](prototyp/abenteuer/eidbrecher.md) | Blackgate · L9 · 4 | Hallam Rusk lebend vor das Contract Court bringen, seine Bitte gewähren oder ihn nach Garnisonsrecht richten. Wer sein Glas als Bestechung nimmt, verbaut jeden Weg. Ob das Feuerbuch die Wahrheit sagt, legt die Kampagne fest. |
| [Ein Name zu viel](prototyp/abenteuer/name_zu_viel.md) | Ashbridge · L5 · 4 (3) | Ein Gefallener steht auf der Flutliste. Schuld, Bruder oder Verrat: drei Fassungen hinter demselben Aushang, mit denselben Wegen und demselben Lohn, damit die Karte nichts verrät. |
| [Die Luchslinie](prototyp/abenteuer/luchslinie_jagdhaus.md) | Ashbridge R2 (Modul: Waywain) · L5–6 · 4 | Zwei Aushänge schließen sich aus: zwei Luchse für den Schäfer erlegen oder die Herde für die Jagdhäuser umlenken, ohne dass ein Luchs stirbt. Nur die zweite Seite öffnet die alte Bärin an der Kiesweide. In .295 fehlt die Luchspopulation im Umkreis (§3). |
| [Der Schlammkönig vom Broken Stern](prototyp/abenteuer/mud_king.md) | Ashbridge R3 (Modul: Spearbeck) · L10 · 1b | Ein alter Schnapper sperrt die Enge. Muna die alte Rinne abkaufen, den König vertreiben oder ihn erlegen. Der Kauf kostet Alarics eigenes Gold. In 1b sind nur Vertreiben und Erlegen spielbar; der Kauf ist eine WAHL mit Preis (Stufe 4). |
| [Der Fährmann von der Silt Tongue](prototyp/abenteuer/faehrmann.md) | Crownheart · L7 · nur mit Person als Ziel (3) | Harl Voss fälscht den Pegel. Ihn vor die Waage des House of Measures bringen, seinen Vergleich annehmen oder ihn beseitigen. Tötet Alaric ihn nach dem Vergleich doch, zahlt der Vergleich nicht mehr. |
| [Singnacht der Ader](prototyp/abenteuer/singnacht.md) | Glassmere · L10 · selten · 4 | Eine Nacht in der Sangkammer, in der etwas die Gestalt dessen annimmt, der hineinsieht. Den Sangkristall bergen, die Ader versiegeln oder nur bezeugen und offen lassen. |

Alaric ist der Spielercharakter. „R2“ heißt zweiter Ring um die Halle (Nachbarschaft im Atlas).

**Die drei Startmodule** ([Krähen von Marl Watch](prototyp/abenteuer/marl_watch.md), [Fähe im Birnbaum](prototyp/abenteuer/start_alderwatch.md), [Weiden für die Laternenboote](prototyp/abenteuer/start_glassmere.md)) waren für den Startplatz des früheren Planers geschrieben (historisch). Unter der neuen Linie stellt den Startauftrag die Planerregel P1: ERLEGEN mit Fensterobergrenze ≤ 4, schwächster Körper zuerst. Sie wählt river slime in 3 Hallen, slate crow in 2 und honey fox in 1 ([E6](arbeitsnotizen/E6_ANGLEICH.md) §4) [M]. Die Startmodule sind im 1b-Brett gewöhnliche Module. Ihre Tiere liegen in .295 höher als im Modul: leaf wolf hat das Fenster 4–7, crystal beetle 8–11 (E7 §3). In 1b sind von ihnen nur die Kampfwege spielbar. Fortlocken mit Fallobst und Ruten mitbringen brauchen Stufe 2 [M].

## 1 · Rolle der Bibliothek am Brett

Der **Abenteuerplatz** ([`prototyp/schlank/brett1b.mjs`](prototyp/schlank/brett1b.mjs); E7 §1):

1. `planeBrett` plant das Brett der Stufe 1a unverändert: Startauftrag, eine Räumung, Auffüllen bis 5 Aushänge (`board.size`, rules.json:559).
2. Danach ersetzt `brett1b.mjs` höchstens **einen** heute neu geplanten Jagdplatz. Startauftrag, Räumung und Stellungen bleiben. Mindestens ein weiterer Kampf bleibt am Brett.
3. Der Ersatz kommt aus der Bibliothek oder aus einem **Engine-Rahmen**. Ein Rahmen ist ein kleiner Vertrag aus .295-Daten mit nur drei Feldern: `{rahmen, ort, ziel}`. Arten: Kopfgeld, Bergung, Einstieg (ab 1b) und Geleit (ab 2). Stufe, Schritte, Bühne, Wege, Lohn und XP leitet die Engine ab. Der Erzähler gestaltet den Rahmen nur aus.
4. Zur Wahl stehen nur Module und Rahmen, die der Fähigkeitsfilter für die Stufe zulässt ([`prototyp/schlank/abenteuerplatz.mjs`](prototyp/schlank/abenteuerplatz.mjs)). Gewichtet wird nach Seltenheit: gewöhnlich 1, selten 0,25, Legende 0,1; jede Rahmenart 1 [A]. Passt nichts, bleibt der Kampf. Es gibt keine Quote je Questfamilie.

**Ehrlich gesagt ist der Platz in Rang F immer belegt.** Jedes F-Brett der Stufe 1b hat genau ein Abenteuer: 3.600 von 3.600 beim Tagesbrett [M, E10 §5]. Denn es gibt immer einen neuen Jagdplatz, der weichen kann, und einen freien Rahmen. Beim Tagesbrett hat das F-Brett immer 5 Aushänge.

Messung: 6 Hallen × 20 Saaten × 30 Tage, Tagesbrett, strenger Filter ([`prototyp/schlank/statistik1b.mjs`](prototyp/schlank/statistik1b.mjs); E7 §5.1; E10 §3.1, §4.1) [M]. „R2“ und „R4“ heißen: Radius 2 bzw. 4 in Rang E.

| | Rang F, Stufe 1b | Rang F, Stufe 2 | Rang E, Stufe 1b, R2 | Rang E, Stufe 1b, R4 |
|---|---|---|---|---|
| Bretter mit Abenteuer | **100 %** | 100 % | 42 % | 100 % |
| Bretter mit Angebot ohne Kampf | **34 %** | 51 % | 15 % | 33 % |
| dasselbe ohne Bergung (Nr. 14 A) | **0 %** | 35 % | 0 % | 0 % |
| Herkunft der Abenteuer | Rahmen 93 %, Modul 7 % | Rahmen 93 %, Modul 7 % | Rahmen 100 % | Rahmen 100 % |
| Herkunft der Angebote ohne Kampf | nur Bergung | Bergung, Geleit, Modul | nur Bergung | nur Bergung |
| gleiches Abenteuer binnen 7 Tagen | 23 % | 20 % | 68 % | 40 % |
| Verstöße gegen die Prüfliste | 0 | 0 | 0 | 0 |

- Die Spalte R4 gilt, wenn Entscheidung Nr. 4 mit B fällt ([04 §6](04_GILDENBRETT.md)).
- Ein Risiko bleibt: Rahmen können sich wie das alte Aufsuchen anfühlen ([06 §5](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)). Das klärt erst der Spieltest.

- Module erscheinen nur in Alderwatch, Glassmere und Ashbridge: an 246 von 3.600 F-Brettern, also 6,8 % (Summe aus E7 §5.2) [M].
- Der Schlammkönig liegt nach der Umhängung bei Ashbridge R3. Das ist außerhalb des Radius 2. Er kommt deshalb nie ans Brett [M].
- Mit Fassung als Planerwahl und Hallen-Umhängung im Radius (`--umhaengen`) steigt der Modulanteil in F auf 8 % (1b), 11 % (2) und 14 % (3) (E7 §5.3) [M].
- Rang E hat kein Modul, denn alle 25 Module sind Rang F.
- „0 Verstöße“ ist Selbstkonsistenz der Simulation, kein Produktbeweis (SYNTHESE §7).

Was ein Modul **nicht** kann, ist Absicht: Kein Modell erfindet zur Laufzeit Aufträge. Keine Mechanik bezahlt eine Erzählerbehauptung. Module werden offline geschrieben, getestet und gelintet. Zur Laufzeit kosten sie keinen Modellaufruf. Der Planer braucht in F 1b im Mittel 0,57–0,74 ms je Brett (zwei Läufe, E7 §9) [M].

## 2 · Welche Abenteuer in welcher Stufe gehen

„Spielbar“ heißt: Das Modul hat mindestens einen Vollweg, dessen Bausteine alle höchstens in dieser Stufe liegen. Ein Weg braucht die höchste Stufe seiner Bausteine. Ausgeblendete Wege und die Teilstufe kommen nicht aufs Brett; die Karte nennt nur erlaubte Wege. Quelle: `node schlank/statistik1b.mjs --nur module` (E7 §2) [M].

Drei Varianten des Filters:
- **streng** (SYNTHESE): Fassungen erst in Stufe 4, keine Person als Vertragsziel.
- **Planerwahl**: Der Planer zieht die Fassung beim Aushang aus der Kampagnensaat. Der Kern sieht nur einen Vertrag. Das kostet im Kern 0 Zeilen (E3 §1.2).
- **+ Person als Ziel**: Planerwahl und zusätzlich die Kanonfreigabe ENT-212 (Personen als Vertragsziele, §13).

| Stufe | kommt dazu | streng: Module (Vollwege) | neu spielbar (streng) | Planerwahl: Module (Vollwege) | neu mit Planerwahl |
|---|---|---|---|---|---|
| **1a** | ERLEGEN, RÄUMEN, STELLEN-Etage | **0** (0) | – | 0 (0) | – |
| **1b** | ERREICHEN als Auslöser, BRINGEN-Sache, STELLEN im Freien, Ausgang e2, einfaches Bühnengesetz, Folgemodul [A] | **5** (7) | Kristallbrut am Moult Shelf · Die Krähen von Marl Watch · Der Schlammkönig vom Broken Stern · Die Fähe im Birnbaum · Weiden für die Laternenboote | 6 (11) | + Der Pegel von Spill House |
| **2** | BRINGEN-Person (Geleit), Übergabe an einen Empfänger [A] | 5 (10) | keins; 3 Wege mehr (Umsiedeln, Fortlocken, Ruten) | 9 (28) | + Die Laternenfünf · Der Rufer im Thornfell · Zwei Fluten: Der Pegelbote |
| **3** | Tabu, WAHL ohne Preis, `nach` | 6 (11) | + Zwei Fluten: Was flussab läutet | 12 (39) | + Die Glocke unter dem Vigil Field · Ein Name zu viel · Was flussab läutet |
| **4** | Wachbefehl, Frist, Einmalstätte, Teilstufe, `ausser`, Paare und Lagen, Fassungen, WAHL mit Preis, unberührt | 24 (73) | die übrigen 18 außer dem Fährmann | 24 (73) | die übrigen 12 |
| + Person als Ziel | Kanonfreigabe ENT-212 | – | – | 2: 10 (29) · 3: 14 (44) · 4: **25** (88) | Ein Name zu viel ab 2; Fährmann und Feuer in den White Kilns ab 3 |

Die Bausteine erklärt [Kapitel 07](07_VEREINFACHUNG.md) §3.2. Kurz: **ERREICHEN** (REACH) ist die Engine-Ankunft an einem Ort, nur als Auslöser. **BRINGEN** (RECOVER) liest bei der Abgabe, ob ein Ding mit fester ID in Alarics Hand ist; BRINGEN-Person ist das Geleit. **STELLEN** heißt, ein benanntes Einzelwesen zu bezwingen. **Ausgang e2:** Tötet Alaric ein Wesen, zählt immer diese Tötung; sonst der erste Ausgang (tot, geflohen, ergeben). Das **Bühnengesetz** setzt nach dem Auslöser die Wesen und Dinge des Vertrags mit fester ID an den Engine-Ort.

**Warum 1a leer ist.** Jeder Vollweg braucht mindestens einen Baustein über 1a. 85 von 88 Vollwegen nutzen die Bühne [M]. Kein Modul kommt mit ERLEGEN, RÄUMEN und STELLEN allein aus (E3 §0 Nr. 3).

**Zwei Zählweisen.** SYNTHESE §6 nennt die Zahlen der Audit-Zählweise. Sie prüft nur die Kategorien der Schritte. Der volle Filter prüft auch Bühne, Fassung, Lage, Paar und Teilstufe:

| Zählweise | nur ERLEGEN/RÄUMEN/STELLEN | + ERREICHEN als Auslöser | + BRINGEN-Sache ohne Person | + BRINGEN mit Person | + Tabu | alles |
|---|---|---|---|---|---|---|
| Audit-Kategorien, mindestens ein Vollweg | 0 | 9 | 11 | 17 | 21 | 25 |
| voller Filter, streng | 0 (1a) | – | 5 (1b) | 5 (2) | 6 (3) | 24 (4); 25 mit Person |

Quellen: `verein/audit/stufen_module.txt` im Arbeitsordner; E7 §2.3 [M]. Der volle Filter verliert gegenüber den 9 Modulen des Audits vier Module: Die beiden Luchslinien-Module „Luchse am neuen Trieb“ und „Die alte Bärin“ haben eine Lage, der Pegel von Spill House eine Fassung, der Rufer im Thornfell Fassung und Person. **BRINGEN-Sache bringt im vollen Filter kein zusätzliches Modul**, nur Wege: 1 mehr bei strengem Filter, 4 mehr bei Planerwahl (E7 §2.3).

**Folgemodul [A, wie E7].** Ein Folgemodul hängt erst, wenn der öffnende Vertrag im Abenteuerbuch erledigt ist, falls verlangt auf einem bestimmten Weg (`voraussetzung` oder `folgt`). Das prüft der Planer beim Aushang (`modulAushang`, abenteuerplatz.mjs:456-460). Der Kern braucht dafür keine Regel. Deshalb setzt der Prototyp das einfache Folgemodul schon in 1b an. Entscheidungspaare, Paarverträge und Lagen bleiben Stufe 4 ([04 §8](04_GILDENBRETT.md)).

**Zu entscheiden** (E7 §8): Fassung als Planerwahl schon ab 1b (Nr. 15; 5 → 6 Module in 1b, 5 → 9 in Stufe 2)? Personen als Ziel (Nr. 17, ENT-212)? Dürfen umgehängte Module aushängen (Nr. 16, §3)?

## 3 · Verankerung in .295

Die Module nennen Hallen, Orte, Auftraggeber und Wesen. Die Verankerung prüft jeden Verweis gegen .295: `src/v4/geography_data.js` (Atlaszeilen), `src/v4/habitats.js`, `content/monsters.json`, `content/npc_templates.json` und `prototyp/data/welt295.json` (Hallen, Ringe, Populationen). Quelle: E7 §3, `node schlank/statistik1b.mjs --nur module` Teil 2 [M].

| Modulstatus | Anzahl | Module |
|---|---:|---|
| direkt | 5 | Der Eidbrecher, Die Lohnkiste, Ein Name zu viel, Der Rufer im Thornfell, Zöllner im leeren Turm |
| umzuhängen | 19 | davon 6 nur über Atlas-IDs |
| ohne Gegenstück | 1 | Luchse am neuen Trieb: keine Luchspopulation (feline) im Umkreis R ≤ 2 |

„Umhängen“ heißt: ein Verweis wird auf einen passenden Ort, eine Halle oder eine Stufe in .295 umgestellt. Vier Arten (Zahl der Module):

| Art | Module | Beispiel |
|---|---:|---|
| ID: gleicher Ort, andere Atlas-ID | 12 | Orchard Gate `ort.vale-09c.orchard-gate` → `town.alderwatch.at14`; Contract Court → `town.blackgate.at5` |
| Region: das Wesen lebt in .295 anderswo | 6 | Torfkeiler: boar lebt nicht in dusk-08c; im Umkreis river boar (dusk-04a, Fenster 4–7) |
| Halle: Ort ohne .295-Gildenhalle | 7 | Waywain → Ashbridge R2 (4 Module); Spearbeck → Ashbridge R3 (3 Module) |
| Stufe: Fenster der Population passt nicht | 5 | Fähe L2, in .295 leaf wolf 4–7; Schlammkönig L10, in .295 fen snapper 12–14 |

| Verweis | gesamt | direkt | organisch | umzuhängen | ohne | nur im Aushangtext |
|---|---:|---:|---:|---:|---:|---:|
| Halle | 25 | 18 | – | 7 | 0 | – |
| Orte | 134 | 103 | 15 | 16 | 0 | – |
| Auftraggeber | 29 | 14 | – | 2 | 0 | 13 |
| Wesen | 62 | 44 | – | 17 | 1 | – |

„Organisch“ ist ein Ort, den das Modul selbst einführt (etwa die Torfstecherhütte am Jägersteg). Er hat keine eigene Atlaszeile, sein Teilgebiet steht aber im Atlas.

**Die fünf Module der Stufe 1b brauchen alle eine Umhängung:** Kristallbrut (ID, Region), Marl Watch (Region), Schlammkönig (Halle R3, Stufe), Fähe (ID, Stufe), Weiden (ID, Stufe). Bei keinem reicht ein reiner ID-Tausch. Bei strenger Verankerung („nur direkt“) bliebe Stufe 1b **ohne Modul**; dann käme alles aus Rahmen (E7 §3) [M].

**Im Prototyp** werden Umhängungen gezählt, aber nicht ausgeführt. Das Modul spielt mit seinen eigenen IDs. Die Halle muss direkt passen, oder mit `--umhaengen` ihr Ring ≤ Radius sein. „Ohne“ hängt nie aus.

**Vorschlag aus E7 §8 Nr. 3:** Umhängungen nach ID und Region im Autorenprozess erledigen. Das sind Daten, kein Code. Stufenabweichungen wie die Startmodule (L2 gegen leaf wolf 4–7) brauchen eine Entscheidung zur Kanon-Stufe.

## 4 · Was ein Abenteuer ist

Ein Abenteuer ist eine Datei mit `meta` und einer Funktion `vertrag(fassung)`. `meta` enthält Halle, Orte aus dem Atlas, Stufe, Seltenheit, Voraussetzung, Fassungen, Aushangtext, „Ohne Eingreifen“ sowie Kanon- und Engine-Bedarf. Das Format steht vollständig in [`prototyp/FORMAT.md`](prototyp/FORMAT.md).

Der Vertrag besteht aus den vier Prüffragen des Kerns v2.2. Jede entspricht einem Baustein der neuen Linie (SYNTHESE §6):

| Prüffrage | fragt | Baustein (Stufe) | Beispiele aus der Bibliothek |
|---|---|---|---|
| **ORT** | War Alaric dort, mit wem, mit was, bis wann, wie lange? | ERREICHEN als Auslöser (1b); `mit` = BRINGEN-Person (2); `bis` = Frist (4); `halten` = Posten, im Produkt Wachbefehl (4) | Tamsin lebend nach Blackgate bringen · vor dem Ende der Neumondnacht am White Clutch sein · den Posten bis zum Morgen halten |
| **AUSGANG** | Wie endete ein Wesen, eine Population oder eine Ebene? | ERLEGEN und RÄUMEN (1a); STELLEN an der Etage (1a), im Freien mit Ausgang e2 (1b); Einmalstätte (4) | Hallam ergibt sich · zwei Luchse am Kamm erlegt · die Kammluchsin **vertrieben**, nicht getötet |
| **SACHE** | Wo liegt ein Ding mit fester ID? | BRINGEN-Sache als Zustand bei der Abgabe (1b); Übergabe an eine Person (2) [A]; unberührt (4) | die Laterne der Fünf in Alarics Hand · das Gelege liegt noch im White Clutch · der Gastknoten in Corrans Hand |
| **WAHL** | Was hat der Spieler als Befehl entschieden? | WAHL ohne Preis (3); mit Preis (4) | Hallams Bitte gewähren · das Glas nehmen · Gastrecht oder Abwehr |

Dazu kommen fünf Werkzeuge:
- **Wege** sind volle Lösungen mit eigenem, vorher sichtbarem Lohn. Das Produkt kennt heute einen oder zwei Wege (contract_terms.js:334).
- Eine **Teilstufe** ist ein fester, kleinerer Lohn für ein ehrliches Scheitern (Stufe 4).
- Ein **Tabu** ist eine Tat, die einen Weg verbaut, etwa „ein toter Luchs“ für den gewaltlosen Weg des Jagdhauses (Stufe 3).
- Die **Bühne** setzt Wesen und Dinge mit fester ID, sobald der Auslöser eingerastet ist (Stufe 1b, einfaches Bühnengesetz). Verdeckte Schritte sind nur Anzeige: Die Reihenfolge entsteht daraus, dass ein Ziel erst nach seinem Auslöser existiert (E3 §0 Nr. 8).
- Eine **Fassung** ist eine Variante, die mit der Kampagne feststeht: was die Laternenfünf zersprengt hat, ob im Feuerbuch die Wahrheit steht, wer die Lohnkiste geraubt hat. Swipe, Edit und Reload ändern sie nie (Stufe 4 oder Planerwahl).

## 5 · Der Katalog

Kompakte Fassung. Der volle, erzeugte Katalog mit Gebieten, Seltenheit, Kanonfragen und allen Engine-Notizen steht in [`prototyp/KATALOG.md`](prototyp/KATALOG.md) (`node tools/katalog.mjs`). „Halle im Modul“ stammt aus den alten Daten; der Pfeil zeigt die Halle in .295 nach der Umhängung. „Wege“ zählt die Vollwege der ersten Fassung, „+ Teil“ heißt mit Teilstufe. „ab Stufe“ stammt aus `statistik1b.mjs` Teil 1 [M]. „Art“ ist die Kategorie des Autors. Die Art „Kopfgeld“ eines Moduls ist nicht der Engine-Rahmen Kopfgeld (§1).

| Abenteuer | Halle im Modul → Halle .295 | Art | L | Wege | Fassungen | Kampf nötig | ab Stufe (streng · Planerwahl) | Tests (eigen + Angriff) |
|---|---|---|---:|---|---:|---|---|---|
| [Singnacht der Ader](prototyp/abenteuer/singnacht.md) | Glassmere | Ereignis, selten | 10 | 3 + Teil | 0 | ja | 4 · 4 | 11 + 9 |
| [Weiden für die Laternenboote](prototyp/abenteuer/start_glassmere.md) | Glassmere | Jagd (Startmodul) | 2 | 2 + Teil | 0 | ja | 1b · 1b | 10 + 12 |
| [Kristallbrut am Moult Shelf](prototyp/abenteuer/kristallbrut.md) | Glassmere | Jagd | 4 | 2 + Teil | 0 | nein | 1b · 1b | 10 + 11 |
| [Der Pegel von Spill House](prototyp/abenteuer/pegel_spill_house.md) | Glassmere | Untersuchung | 5 | 2 | 3 | nein | 4 · 1b | 10 + 9 |
| [Der Rufer im Thornfell](prototyp/abenteuer/rufer_thornfell.md) | Ashbridge | Rettung + Paar, selten | 12 | 3 + Teil | 2 | nein | 4 · 2 | 14 + 15 |
| [Die Krähen von Marl Watch](prototyp/abenteuer/marl_watch.md) | Ashbridge | Jagd (Startmodul) | 3 | 2 + Teil | 0 | ja | 1b · 1b | 10 + 10 |
| [Zöllner im leeren Turm](prototyp/abenteuer/zoellner.md) | Ashbridge | Räumung | 4 | 2 + Teil | 0 | ja | 4 · 4 | 11 + 18 |
| [Ein Name zu viel](prototyp/abenteuer/name_zu_viel.md) | Ashbridge | Untersuchung | 5 | 2 | 3 | nein | 4 · 3 | 10 + 11 |
| [Die Lohnkiste vom Steinbruchpfad](prototyp/abenteuer/lohnkiste.md) | Ashbridge | Bergung | 6 | 1 + Teil | 2 | ja | 4 · 4 | 11 + 13 |
| [Die Laternenfünf kehren nicht zurück](prototyp/abenteuer/laternen.md) | Blackgate | Rettung | 6 | 2 + Teil | 2 | nein | 4 · 2 | 8 + 0 |
| [Der Eid über dem Wasser](prototyp/abenteuer/eid_ueber_wasser.md) | Blackgate | Geleit | 8 | 3 + Teil | 0 | nein | 4 · 4 | 10 + 15 |
| [Der Eidbrecher von Hollow Beacon](prototyp/abenteuer/eidbrecher.md) | Blackgate | Kopfgeld | 9 | 3 | 2 | nein | 4 · 4 | 11 + 15 |
| [Der Schlammkönig vom Broken Stern](prototyp/abenteuer/mud_king.md) | Spearbeck → Ashbridge R3 | Kopfgeld | 10 | 3 | 0 | nein | 1b · 1b | 11 + 13 |
| [Wachnacht am White Clutch](prototyp/abenteuer/wachnacht_white_clutch.md) | Spearbeck → Ashbridge R3 | Wache | 5 | 4 + Teil | 0 | nein | 4 · 4 | 11 + 13 |
| [Sechs Flößer, ein Floß](prototyp/abenteuer/sechs_floesser.md) | Spearbeck → Ashbridge R3 | Rettung | 8 | 4 + Teil | 2 | nein | 4 · 4 | 12 + 15 |
| [Feuer in den White Kilns](prototyp/abenteuer/white_kilns.md) | Waywain → Ashbridge R2 | Räumung | 10 | 2 + Teil | 0 | ja | 4 · 4 | 10 + 15 |
| [Die Herde umlenken](prototyp/abenteuer/luchslinie_jagdhaus.md) | Waywain → Ashbridge R2 | Geleit (Paar) | 5 | 2 + Teil | 0 | nein | 4 · 4 | 9 + 10 |
| [Luchse am neuen Trieb](prototyp/abenteuer/luchslinie_schaefer.md) | Waywain → Ashbridge R2 | Jagd (Paar) | 5 | 1 | 0 | ja | 4 · 4 | 8 + 8 |
| [Die alte Bärin an der Kiesweide](prototyp/abenteuer/luchslinie_folge.md) | Waywain → Ashbridge R2 | Jagd | 6 | 3 | 0 | nein | 4 · 4 | 9 + 10 |
| [Die Fähe im Birnbaum](prototyp/abenteuer/start_alderwatch.md) | Alderwatch | Jagd (Startmodul) | 2 | 2 | 0 | ja | 1b · 1b | 10 + 10 |
| [Das Jahr der zwei Fluten: Der Pegelbote](prototyp/abenteuer/zwei_fluten.md) | Alderwatch | Geleit | 3 | 2 + Teil | 2 | nein | 4 · 2 | 9 + 11 |
| [Die weitergereichte Last](prototyp/abenteuer/weitergereichte_last.md) | Alderwatch | Bergung | 4 | 2 + Teil | 2 | nein | 4 · 4 | 12 + 12 |
| [Die Glocke unter dem Vigil Field](prototyp/abenteuer/glocke_vigil.md) | Alderwatch | Untersuchung | 6 | 1 + Teil | 3 | nein | 4 · 3 | 12 + 11 |
| [Das Jahr der zwei Fluten: Was flussab läutet](prototyp/abenteuer/zwei_fluten_bellwater.md) | Alderwatch | Ereignis | 6 | 2 + Teil | 0 | ja | 3 · 3 | 10 + 14 |
| [Der Fährmann von der Silt Tongue](prototyp/abenteuer/faehrmann.md) | Crownheart | Kopfgeld | 7 | 3 + Teil | 0 | ja | – · – (3 mit Person als Ziel) | 12 + 15 |

**25 Module, 261 eigene Tests und 295 Angriffstests** [M]. Die Laternenfünf haben keine eigene Angriffsdatei; das Red Team hat seine Angriffe dort in die Pflichttests geschrieben (wf3, Stapel S1).

## 6 · Bausteine je Abenteuer

Die Tabelle zeigt, dass die Vielfalt nicht aus Sonderregeln kommt, sondern aus wenigen Bausteinen. ERREICHEN steckt in 24 Modulen, BRINGEN in 24, STELLEN in 22, Tabu in 15 (E3 §2) [M].

Spalten: „Bausteine“ sind alle Bausteine der Wege des Moduls (Code-Analyse `verein/audit/module_merkmale.mjs`). „Besonderheiten“ stammen aus `tools/katalog.mjs`; Tabu, verdeckte Schritte und die Zahl der Fassungen sind dort weggelassen. „Fehlt für 1b“ nennt, was die Engine für den strengen Filter noch bräuchte, mit Stufe in Klammern (E7, Teil 1). „Umhängung“ nennt die Art aus §3. **Posten halten** und **Wachbeginn** sind im Produkt ein Ausbau mit neuer Semantik: ein Wachbefehl als Engine-Pause (Stufe 4, §12).

| Abenteuer | Bausteine | Besonderheiten | fehlt für Stufe 1b (streng) | Umhängung |
|---|---|---|---|---|
| Singnacht der Ader | BRINGEN, ERREICHEN, Posten, STELLEN | Posten halten · mit Ding reisen · Vertreiben · Übergabe an Person · Folgeabenteuer · Wachbeginn | Posten (4), Übergabe (2) | ID |
| Weiden für die Laternenboote | BRINGEN, ERREICHEN, STELLEN | Vertreiben · Übergabe an Person | – | ID, Stufe |
| Kristallbrut am Moult Shelf | BRINGEN, ERLEGEN, ERREICHEN | mit Ding reisen · Population · Übergabe an Person | – | ID, Region |
| Der Pegel von Spill House | BRINGEN, ERREICHEN, STELLEN | Person mitbringen · Vertreiben · Folgeabenteuer | Fassung (4) | ID, Region |
| Der Rufer im Thornfell | BRINGEN, ERREICHEN, STELLEN, Tabu | Person mitbringen · mit Ding reisen · Vertreiben · Paarvertrag | BRINGEN-Person (2), Fassung (4) | direkt |
| Die Krähen von Marl Watch | BRINGEN, ERREICHEN, STELLEN | Vertreiben | – | Region |
| Zöllner im leeren Turm | BRINGEN, ERREICHEN, Einmalstätte, STELLEN, Tabu | Person mitbringen · Kapitulation · Einmalstätte · Feldprüfung · bedingter Auftritt · Folgeabenteuer | `ausser` (4), BRINGEN-Person (2), Person als Ziel | direkt |
| Ein Name zu viel | BRINGEN, ERREICHEN, STELLEN, Tabu | Person mitbringen · Kapitulation | Fassung (4), Tabu (3) | direkt |
| Die Lohnkiste vom Steinbruchpfad | BRINGEN, ERREICHEN, STELLEN | Person mitbringen · Kapitulation · Vertreiben · Lage | Fassung (4), Lage (4) | direkt |
| Die Laternenfünf kehren nicht zurück | BRINGEN, ERREICHEN, STELLEN | Person mitbringen · Vertreiben | BRINGEN-Person (2), Fassung (4) | Region |
| Der Eid über dem Wasser | BRINGEN, ERREICHEN, STELLEN, Tabu | Person mitbringen · Zeitfenster · mit Ding reisen · Kapitulation | BRINGEN-Person (2), Frist (4) | ID |
| Der Eidbrecher von Hollow Beacon | BRINGEN, ERREICHEN, STELLEN, Tabu, WAHL | Person mitbringen · Kapitulation · bedingter Auftritt | `ausser` (4), Fassung (4), Person als Ziel, Tabu (3) | direkt |
| Der Schlammkönig vom Broken Stern | BRINGEN, ERREICHEN, STELLEN, Tabu, WAHL | Person mitbringen · Vertreiben · Preis · bedingter Auftritt | – | Halle, Stufe |
| Wachnacht am White Clutch | BRINGEN, Frist, Posten, STELLEN, Tabu, WAHL | Posten halten · Wachbeginn · Zeitfenster · Kapitulation · Vertreiben · Übergabe an Person · Folgeabenteuer | `nach` (3), Frist (4), Posten (4), Tabu (3), Übergabe (2), WAHL (3) | Halle |
| Sechs Flößer, ein Floß | BRINGEN, ERREICHEN, Frist, STELLEN, Tabu | Person mitbringen · Zeitfenster · Vertreiben · bedingter Auftritt | `ausser` (4), BRINGEN-Person (2), Fassung (4) | Halle, Stufe |
| Feuer in den White Kilns | BRINGEN, ERREICHEN, Einmalstätte, STELLEN, Tabu, WAHL | Person mitbringen · Vertreiben · Einmalstätte · Feldprüfung | BRINGEN-Person (2), Einmalstätte (4), Tabu (3) | Halle, ID |
| Die Herde umlenken | BRINGEN, ERREICHEN, STELLEN, Tabu | Person mitbringen · Vertreiben · Lage | BRINGEN-Person (2), Lage (4), Tabu (3) | Halle, Region |
| Luchse am neuen Trieb | ERLEGEN, ERREICHEN | Population · Lage | Lage (4) | ohne Gegenstück |
| Die alte Bärin an der Kiesweide | BRINGEN, ERREICHEN, STELLEN, Tabu | Person mitbringen · Vertreiben · Lage · Folgeabenteuer | Lage (4) | Halle, Region |
| Die Fähe im Birnbaum | BRINGEN, ERREICHEN, STELLEN | mit Ding reisen · Kapitulation · Vertreiben | – | ID, Stufe |
| Das Jahr der zwei Fluten: Der Pegelbote | BRINGEN, ERREICHEN, STELLEN | Person mitbringen · mit Ding reisen · Kapitulation · Vertreiben · Übergabe an Person | BRINGEN-Person (2), Fassung (4) | ID, Stufe |
| Die weitergereichte Last | BRINGEN, ERREICHEN, Tabu | Übergabe an Person · Siegel unberührt | Fassung (4), unberührt (4) | ID |
| Die Glocke unter dem Vigil Field | BRINGEN, ERREICHEN, STELLEN, Tabu | Übergabe an Person | Fassung (4), Tabu (3) | ID |
| Das Jahr der zwei Fluten: Was flussab läutet | BRINGEN, ERREICHEN, Einmalstätte, STELLEN, Tabu, WAHL | Person mitbringen · Vertreiben · Einmalstätte · Feldprüfung · Übergabe an Person · Folgeabenteuer | Einmalstätte (4), `nach` (3), Tabu (3), WAHL (3) | ID |
| Der Fährmann von der Silt Tongue | BRINGEN, ERREICHEN, STELLEN, Tabu, WAHL | Person mitbringen · Kapitulation | Person als Ziel, Tabu (3) | ID |

Die Spalte „fehlt für 1b“ gilt für das ganze Modul. Ein Modul ist schon spielbar, wenn **ein** Vollweg passt. Darum steht beim Schlammkönig „–“, obwohl sein Kaufweg eine WAHL mit Preis braucht.

## 7 · Drei Durchgänge

Die drei Durchgänge sind mit [`prototyp/tools/durchgang.mjs`](prototyp/tools/durchgang.mjs) durch den echten Kern v2.2 gelaufen, auf den alten Weltdaten [M]. Sie zeigen den Prüfstand, nicht .295. Einen Durchgang zweier Rahmen der Stufe 1b (Bergung und Kopfgeld) auf .295-Daten zeigt [04 §10.6](04_GILDENBRETT.md). Die drei Durchgänge hier brauchen Bausteine über Stufe 1b:

| Durchgang | ab Stufe | wegen |
|---|---|---|
| A · Die Laternenfünf | 2 mit Planerwahl, sonst 4 | Tamsin folgt (BRINGEN-Person); Fassung |
| B · Die Herde umlenken | 4 | Entscheidungspaar, Lage, Tabu; in .295 umgehängt an Ashbridge R2 |
| C · Der Eidbrecher | 4 | `ausser`, Fassung, Tabu, Person als Ziel |

Spalte „Engine“: was der Kern gebucht oder abgelehnt hat und wer aufgetreten ist. Spalte „Karte danach“: Status der Vertragskarte und die Zahl der Schritte, die erfüllt (✓), offen (○) oder unmöglich (✗) sind. Im Spiel kämen Kampf, Reise und Erzählung dazu. Hier steht nur, was über Lohn entscheidet. Die volle Ausgabe mit allen Schritttexten liefert das Werkzeug.

#### A · „Die Laternenfünf kehren nicht zurück“ (Blackgate, Fassung Keiler)

| # | Wer | Eingabe | Engine | Karte danach |
|---|---|---|---|---|
| 1 | Spieler | „Ich nehme den Aushang der Laternenfünf an.“ | – | OFFEN · 0 ✓ · 1 ○ |
| 2 | Spieler | „Wir reiten in die East Watch Flats, zum Jägersteg.“<br><small>Reise → Torfstecherhütte</small> | Auftritt: Tamsin Reed, zwei Torfkeiler, Laterne der Laternenfünf | OFFEN · 1 ✓ · 4 ○ |
| 3 | Erzähler | *Tamsin ist in Sicherheit, die Keiler sind fort.* | abgelehnt: ende nur in einer Spielernachricht | OFFEN · 1 ✓ · 4 ○ |
| 4 | Swipe | *Zwei Torfkeiler wühlen um die Hütte. Drinnen liegt eine junge Frau mit zerschlagenem Bein.* | – | OFFEN · 1 ✓ · 4 ○ |
| 5 | Spieler | „Ich treibe die Keiler mit Fackel und Speer weg.“<br><small>Torfkeiler: geflohen · Torfkeiler: getötet</small> | – | OFFEN · 3 ✓ · 2 ○ |
| 6 | Spieler | „Tamsin, stütz dich auf mich. Wir gehen heim nach Blackgate.“<br><small>Tamsin folgt · Reise → Blackgate</small> | – | BEREIT · 4 ✓ · 1 ○ · bereit: „Heimgebracht, die Hütte ist wieder sicher“ |
| 7 | Reload | Chat neu geladen | – | unverändert BEREIT |
| 8 | Spieler | „Ich melde die Rückkehr am Schalter.“ | +210 G, +900 XP | **erledigt** · 210 G |
| 9 | Spieler | „Und noch einmal abgeben, sicher ist sicher.“ | abgelehnt: nicht aktiv | **erledigt** · 210 G |

#### B · „Die Herde umlenken“ (Waywain, Entscheidungspaar mit „Luchse am neuen Trieb“)

| # | Wer | Eingabe | Engine | Karte danach |
|---|---|---|---|---|
| 1 | Spieler | „Ich nehme den Aushang des Jagdhauses an: Die Herde umlenken.“ | – | OFFEN · 0 ✓ · 2 ○ |
| 2 | Spieler | „Und den des Schäfers gleich dazu.“ | abgelehnt: Annahme schon vergeben | OFFEN · 0 ✓ · 2 ○ |
| 3 | Spieler | „Über den Wildpfad hinauf zu Tobin.“<br><small>Reise → neuer Schaftrieb über Gorse Crown</small> | Auftritt: Tobin, Schäfer aus Gorse; die Kammluchsin | OFFEN · 1 ✓ · 2 ○ |
| 4 | Spieler | „Ich werfe Steine und schreie, bis die Luchsin vom Kamm verschwindet.“<br><small>Kammluchsin: geflohen</small> | – | OFFEN · 2 ✓ · 1 ○ |
| 5 | Spieler | „Tobin, treib die Herde, ich decke die Flanke. Zur Kiesweide.“<br><small>Tobin folgt · Reise → Kiesweide am Tumbled Grey</small> | – | BEREIT · 3 ✓ · 0 ○ · bereit: „Umgelenkt, die Kammluchsin vergrämt“ |
| 6 | Spieler | „Zurück nach Waywain, abgeben.“ | +140 G, +750 XP | **erledigt** · 140 G |

Am nächsten Morgen plante der frühere Planer das Brett von Waywain neu. Neu am Brett war unter anderem „Die alte Bärin an der Kiesweide“. Die Lage zeigte „Die Herde am Tumbled Grey“. Der Aushang des Schäfers war abgenommen mit dem Grund „die andere Seite wurde gewählt und erledigt“.

#### C · „Der Eidbrecher von Hollow Beacon“ (Blackgate, Fassung wahr)

| # | Wer | Eingabe | Engine | Karte danach |
|---|---|---|---|---|
| 1 | Spieler | „Ich nehme den Aushang des Contract Court an.“ | – | OFFEN · 0 ✓ · 1 ○ |
| 2 | Spieler | „Wir reiten nach Empty Signal hinauf zum Hollow Beacon.“ | Auftritt: Hallam Rusk, zwei Getreue der East Watch, Kiste Dominion-Glas | OFFEN · 1 ✓ · 6 ○ |
| 3 | Spieler | „Ich nehme das Glas. Zieht über die Höhe.“<br><small>Wahl: Glas nehmen · Kiste → Alaric</small> | – | **UNERFÜLLBAR** · alle 3 Wege verbaut |
| 4 | Edit | „Nein. Ich lasse euch sitzen und gehe zu den Hirten.“<br><small>Reise → Windpferch der Leuchtfeuerhirten</small> | Auftritt: Feuerbuch des Hollow Beacon | OFFEN · 2 ✓ · 7 ○ |
| 5 | Erzähler | *Die alte Maud reicht dir das Feuerbuch. Hallam hat sich inzwischen selbst gestellt.* | abgelehnt: ende nur in einer Spielernachricht | OFFEN · 2 ✓ · 7 ○ |
| 6 | Spieler | „Ich nehme das Buch und lese.“ | – | OFFEN · 3 ✓ · 6 ○ |
| 7 | Spieler | „Zurück zum Leuchtfeuer. ‚Hallam, das Buch geht an den Hof. Du wartest hier auf den Spruch.‘“<br><small>Wahl: Bitte gewähren</small> | – | BEREIT · bereit: „Die Bitte gewährt“ · 2 Wege verbaut |
| 8 | Spieler | „Heim nach Blackgate, zum Contract Court.“ | +260 G, +2.025 XP | **erledigt** · 260 G |

**Was die Durchgänge zeigen.**

- Die Erzählerbehauptung „Tamsin ist in Sicherheit, die Keiler sind fort“ bewegt nichts. Der Swipe danach auch nicht. Bezahlt wird erst, was der Spieler als Befehl tut. Der Reload ändert daran nichts. Das ist der Kernsatz „nur Engine-Ereignisse der Befehlsphase zählen“ ([Kapitel 03](03_ERFUELLUNGSKERN.md) §5).
- Die Ziele vor Ort erscheinen in **derselben** Spielernachricht wie die Ankunft (A, Zeile 2: aus 1 offenen Schritt werden 4). Vorher weiß der Spieler, wohin er muss, aber nicht, was ihn erwartet. Unter dem einfachen Bühnengesetz ist das reine Anzeige: Die Ziele existieren erst nach dem Auslöser.
- Die Bestechung im Eidbrecher ist eine echte, dunkle Wahl: Alle Wege sind verbaut, die Karte zeigt UNERFÜLLBAR. Ein Edit der Nachricht nimmt die Wahl zurück. Das ist kein Orakel, denn die Wahl deckt nichts Verdecktes auf, und die Fassung des Feuerbuchs bleibt dieselbe.
- Der Durchgang B hat zwei echte Lücken aufgedeckt, die im Prototyp geschlossen sind: Ein Entscheidungsschlüssel wurde mit der Erledigung frei, sodass man beide Seiten nacheinander kassieren konnte. Und am Morgen danach hing eine Luchsjagd an genau der Weide, an der der Spieler die Luchse geschont hatte. Paare und Lagen sind Stufe 4 ([Kapitel 04](04_GILDENBRETT.md), Folgen, Paare und Lagen).

## 8 · Wie Kampagnen sich unterscheiden

Zwei Kampagnen derselben Halle unterscheiden sich auf fünf Arten. Keine davon braucht einen Modellaufruf.

1. **Fassungen.** Die Kampagnensaat legt fest, was hinter einem Abenteuer steckt: Keiler oder Schlammgeist, Wahrheit oder Lüge, Goblins oder Söldner mit Goblinmasken. Wer neu beginnt, liest denselben Aushang und erlebt eine andere Geschichte. Stufe 4, oder als Planerwahl ab 1b (§2).
2. **Reihenfolge und Rahmen.** Der Abenteuerplatz zieht gewichtet aus Saat, Halle und Tag. Module erscheinen an anderen Tagen neben anderen Jagden und Rahmen (Kopfgeld, Bergung, Einstieg, ab Stufe 2 Geleit).
3. **Folgen.** Was der Spieler wählt, öffnet oder schließt spätere Abenteuer. Die Kristallbrut öffnet je nach Weg die Singnacht oder den Pegel von Spill House. Das einfache Folgemodul ist ab 1b eine Planerprüfung [A, wie E7] (§2). Entscheidungspaare, Paarverträge und Lagen sind Stufe 4.
4. **Seltenes.** Seltene Module haben ein kleineres Gewicht (0,25 statt 1) [A]. Eine Seltenheitsquote gibt es nicht mehr (SYNTHESE §6). Ohne Mitleidsmechanik bleibt ein seltenes Modul in manchen Kampagnen ganz aus.
5. **Lagen.** Die Brettzeile einer Halle erzählt, was in der Gegend los ist, und sie ändert sich nur durch Taten. Stufe 4.

**Kampagnenläufe des Ausbau-Prototyps** (historisch: früherer Planer, alte Daten). `node tools/kampagnen.mjs 200 14`: 200 Saaten je Halle, 14 Tage, Laufzeit 85 s [M]. Ein einfacher Spieler nimmt jeden Morgen das erste offene Modul seiner Halle an. Er löst es auf dem bestbezahlten Weg, den der Autopilot erreicht. Der Autopilot benutzt nur Engine-Befehle ([`prototyp/tools/kampagnen.mjs`](prototyp/tools/kampagnen.mjs)).

| Halle (alte Daten) | Module | verschiedene je Kampagne: Median (Spanne) | gelöst | auffällig |
|---|---:|---|---|---|
| Blackgate | 3 | 3 (2–3) | je 100 % | Fassungen gleich verteilt: Eidbrecher wahr 100 / Lüge 100, Laternen Keiler 94 / Schlammgeist 106 |
| Crownheart | 1 | 1 (1–1) | 100 % | nur der Fährmann |
| Alderwatch | 5 | 5 (5–5) | je 100 % | „Was flussab läutet“ folgt immer dem Pegelboten; Glocke: drei Fassungen 74 / 54 / 72 |
| Glassmere | 4 | 3 (1–3) | Pegel von Spill House **0 %** | Der Pegel öffnet nur nach dem Weg „ausgedünnt“ der Kristallbrut (120 G). Der Testspieler nimmt immer „umgesiedelt“ (150 G) und öffnet so die Singnacht |
| Ashbridge | 5 + 1 Paarvertrag | 6 (4–6) | Rufer 93 %, sein Paarvertrag 79 %, Lohnkiste 99 % | Lage „Goblinzüge am Steinbruchpfad“ am Ende in 99 % beendet |
| Waywain | 4 | 3 (3–4) | Herde 44 %, Schäfer 57 %, Bärin 44 % | Entscheidungspaar: Nur wer die Herde umlenkt, öffnet die Bärin |
| Spearbeck | 3 | 3 (2–3) | je 100 % | Wachnacht folgt den Sechs Flößern |

Zwei Beispielverläufe derselben Ausgabe [M]:
- **Ashbridge, kampagne-0:** Tag 1 Krähen von Marl Watch → „Turm frei, Siegel zurück“ (60 G); Tag 2 Lohnkiste → Cade der High Keep übergeben (180 G); Tag 3 Zöllner → Mabry vor dem Kronzoll (140 G); Tag 5 Rufer → mit dem Lied heimgeholt (600 G); Tag 6 „Was im Thornfell ruft“ → der Rufer ist tot (450 G); Tag 7 Ein Name zu viel (160 G).
- **Waywain, kampagne-0:** Tag 1 White Kilns → „Abzug ohne Blut“ (320 G); Tag 2 Herde umlenken (140 G); Tag 3 Bärin vertrieben (170 G). Lage am Ende: Luchslinie beendet.

**Unter der neuen Linie (Stufe 1b, E7 §5–6)** sieht eine Kampagne anders aus [M]:
- In Rang F hängen je Kampagne (30 Tage) im Mittel 19,9 verschiedene Abenteuer. Fast alle sind Rahmen. Ohne Bergung (Nr. 14 A) wären es 16,2, und dasselbe Abenteuer kehrte binnen 7 Tagen in 35 % statt 23 % der Aushänge wieder (E10 §4.1).
- Module kommen nur in drei Hallen. Erster Modulplatz bei Saat 1: Glassmere Tag 1 (Weiden für die Laternenboote, nur Weg „Werder frei“), Ashbridge Tag 12 (Krähen von Marl Watch), Alderwatch Tag 25 (Fähe im Birnbaum).
- Beim Tagesbrett wiederholt sich dasselbe Abenteuer binnen 7 Tagen in 23 % der Aushänge, rollierend in 7 % (E7 §5.3).

**Grenze dieser Zahlen.** Im Ausbau-Prototyp sieht jede Kampagne einer Halle fast alle Module dieser Halle. Vielfalt kommt dort vor allem aus Fassungen, Reihenfolge und Folgen. In Stufe 1b ist die Bibliothek mit 5 spielbaren Modulen zu klein für Wiederspielwert; den tragen die Rahmen. Mit 8–12 Modulen je Halle würde ein Spieler in den ersten zwei Wochen nur einen Teil sehen [S].

## 9 · Länge, Schwierigkeit und Kampf

Quelle: `node tools/katalog.mjs` (Abschnitt Verteilung) und die Metadaten der Module [M].

| Merkmal | Verteilung (Zahl der Module) |
|---|---|
| Art | Jagd 6 · Geleit 3 · Kopfgeld 3 · Untersuchung 3 · Rettung 3 · Bergung 2 · Ereignis 2 · Räumung 2 · Wache 1 |
| Stufenband | L1–3: 4 · L4–7: 14 · L8–11: 6 · L12–14: 1 |
| Typ | standard 18 · dangerous 5 · major 2 |
| Seltenheit | gewöhnlich 23 · selten 2 (Rufer im Thornfell, Singnacht) |
| Reich laut Modul | Duskreach 15 · Valedorn Crown 6 · Caelreth 4 |
| Aushangdauer (`meta.dauer`, nur beim rollierenden Brett) | 3 Tage: 5 · 4 Tage: 12 · 5 Tage: 8 |
| Lohn je Vollweg | 45–600 G. XP = round(L × 15 × f) × 5 mit f: minor 1,5 · standard 2 · dangerous 3 · major 5; alle Vollwege eines Moduls haben dieselbe XP ([`FORMAT.md`](prototyp/FORMAT.md) §2) |
| Kampf | 15 ohne Kampfpflicht · 24 mit einem Vollweg ohne Tötung in jeder Fassung · 18 mit Teilstufe |

**Kampf am Brett.** In Stufe 1a ist jedes Angebot ein Kampf, auch die Räumung. Mit dem Abenteuerplatz hat in Rang F jedes dritte Brett ein Angebot ohne Kampf (34 %), ab Stufe 2 jedes zweite (51 %) (E7 §5.1) [M].
- In Stufe 1b liefert diesen Anteil allein der Rahmen Bergung: 1.228 von 1.228 solchen F-Brettern [M, E10 §4.1]. Er braucht BRINGEN-Sache (Nr. 14 B). Ohne Bergung sind es 0 %.
- Ab Stufe 2 kommen Geleit und Module dazu. Ohne Bergung hat F 2 dann 35 % (Geleit 33 %, Modul 2 %).
- In Rang E bei Radius 4 sind es 33 % (1b) und 62 % (2) (E10 §3.1).

**Zum Vergleich, historisch:** Der frühere Planer (Plätze E/R/K/F/S, Seltenheitsquote) zeigte auf den alten Daten Module in 12,9 % aller Aushänge (`node tools/statistik.mjs 25 10`, 3.000 Bretter) [M]. Unter der neuen Linie hängt in Rang F ein Modul an 6,8 % der Bretter, das sind bei 5 Aushängen je Brett etwa 1,4 % der Aushänge (aus E7 §5.2 gerechnet). Der Unterschied kommt aus dem Fähigkeitsfilter, nicht aus einer Quote.

## 10 · Der Prüfstand jedes Abenteuers

Jedes Abenteuer durchläuft fünf Prüfungen, bevor es an ein Brett darf:

1. **Pflichttests des Autors** ([`FORMAT.md` §6](prototyp/FORMAT.md)): jeder Weg in jeder Fassung, die Teilstufe, die Erzählerbehauptung, Swipe und Edit nach dem Auftritt, die doppelte Abgabe, Fremde, die das Ziel bezwingen, das verpasste Fenster.
2. **Angriffstests eines Red Teams**, das das Abenteuer nicht geschrieben hat. Es sucht Lohn ohne Tat, doppelten Lohn, Revisionstricks, falsche Reihenfolge, Fremdeinfluss und unfaire Sackgassen. Einen Inhaltsfehler behebt es im Abenteuer selbst. Einen Kernfehler hält es als todo-Test fest.
3. **Der Autopilot** ([`prototyp/tools/autopilot.test.mjs`](prototyp/tools/autopilot.test.mjs)) beweist für jeden Vollweg jeder Fassung und jedes Paarvertrags: Der Weg ist allein mit gewöhnlichen Engine-Befehlen erreichbar und zahlt genau den ausgeschriebenen Lohn. Ein toter Weg wäre ein Versprechen am Brett, das niemand halten kann.
4. **Der Fähigkeitsfilter** bestimmt offline, ab welcher Stufe das Modul spielbar ist und welche Wege die Karte zeigen darf. Die Verankerung prüft Orte, Auftraggeber und Wesen gegen .295. Im Produkt wäre beides ein Lint der Bibliothek (E7 §9).
5. **Der Planer** prüft beim Aushang, bei der Anzeige und bei der Annahme mit `machbar`, ob das Abenteuer in diesem Zustand der Welt noch erfüllbar ist.

### Red Team: was die Angriffe ergaben

Die Module entstanden in vier Stapeln (S1–S4). Nach jedem Stapel griff ein unabhängiges Red Team an. Die erste Runde ergab 49 vorgemerkte Tests und rund 30 verschiedene Kernbefunde; daraus wurde der Kern v2.1. Danach wurden alle Module zweimal nachgezogen, auf v2.1 und auf v2.2. Die Geschichte der Kernbefunde steht in [Kapitel 03](03_ERFUELLUNGSKERN.md) §11; insgesamt waren es 68, davon 4 Dubletten (E3 §0).

Stand nach dem Nachzug auf v2.2: Testlauf je Stapel am 15.12.2026, `node --test` über die Pflicht- und Angriffsdateien der Module; S1–S3 stimmen mit `wf3_result.json` im Arbeitsordner überein [M]:

| Stapel | Module | Tests | bestanden | todo |
|---|---|---:|---:|---:|
| S1 | Laternenfünf, Lohnkiste, Eidbrecher, Ein Name zu viel, Krähen von Marl Watch, Zöllner | 128 | 125 | 3 |
| S2 | Rufer, Luchse am neuen Trieb, Herde umlenken, Bärin, Sechs Flößer, Wachnacht, Schlammkönig | 158 | 155 | 3 |
| S3 | Glocke, Fährmann, Pegelbote, Was flussab läutet, Weitergereichte Last, Fähe | 138 | 135 | 3 |
| S4 | Weiden, Kristallbrut, Pegel von Spill House, Singnacht, White Kilns, Eid über dem Wasser | 132 | 129 | 3 |
| **Summe** | 25 | **556** | **544** | **12** |

Kein Test schlägt fehl. Die 12 todo-Tests sind Kernbefunde, keine Inhaltsfehler. Sie schlagen echt fehl und nennen ihren Grund. Unter der neuen Linie gilt für sie:

| Modul | Befund (kurz) | Merkmal | unter der neuen Linie |
|---|---|---|---|
| Krähen von Marl Watch, Singnacht, Weiden | Ein vertriebenes Tier (bzw. ein weichender Geist) kehrt zurück und fällt durch Alaric; der schon erfüllte Schritt wird „nach dem Abzug getötet“ | Wortbruch | entfällt mit Ausgang e2 (1b); die drei Tests werden grün (E3 §3.1) |
| Feuer in den White Kilns, Zöllner (2), Was flussab läutet | Felder einer Stätte aus der Ferne auflösen; Räumung allein über die hingerichtete Anführerin | Einmalstätte, Feld | Stufe 4, nur wenn eine Produktetage nicht genügt |
| Weitergereichte Last (2) | Ein Neuaushang holt die Lade aus Alarics Hand zurück; eine verlorene Lade wird annehmbar ausgehängt | BRINGEN, Bühne | 1b: SACHE als Zustand bei der Abgabe; das Umsetzen eines Dings bei Folgeverträgen ist Ausbau (E3 §1.1, R27) |
| Wachnacht | Ein Raub durch eine Bühnenfigur in Alarics Abwesenheit ist nicht buchbar | Übergabe | Stufe 2 [A]; ein Bruch in der Erzählung, kein Geldfehler |
| Sechs Flößer | Ein „Sonst“-Auftritt, der erst nach verpasstem Fenster kommt, ist bewusst nicht gebaut (S2-K5) | `ausser` | Stufe 4 |
| Die alte Bärin | Tobin bleibt nach dem Jagdhaus in Waywain; die Kette erzählt ihn an der Kiesweide | Lagen | Stufe 4 |

**Was die Angriffe lehren.** Von allen Kernbefunden liegen 16 % in Grundmechanik und Gerüst, 24 % in BRINGEN und 60 % in übrigen Ausbaumerkmalen (E3 §0) [M]. Die Bibliothek hat den Kern also vor allem dort belastet, wo Stufe 1b noch nicht hinreicht. Deshalb soll für die Stufen 2–4 der Bedarfsnachweis gelten: Ein Baustein über 1b hinaus kommt erst, wenn ein freigegebenes Modul oder ein Rahmen ihn in einem Vollweg braucht und ein Spieltest ohne ihn kippt.

## 11 · Die Welt, aus der die Abenteuer kommen

Jedes Abenteuer steht an Atlasorten. Orte, die der Atlas nicht kennt, sind als **organische Orte** markiert, etwa die Torfstecherhütte am Jägersteg oder der Windpferch der Leuchtfeuerhirten. Sie liegen in einem echten Atlasgebiet, haben eine stabile ID und erscheinen erst mit dem Abenteuer. Von 134 Ortsverweisen sind 15 organisch (E7 §3).

Fauna, Familien und Gefahrgrad haben die Autoren aus den alten 3C-Gebietsdaten genommen (historisch). Für .295 gilt die Verankerung aus §3. Kultur und Auftraggeber kommen aus den Siedlungsankern. In .295 haben sie Atlas-IDs, zum Beispiel das Contract Court in Blackgate (`town.blackgate.at5`), das House of Measures in Crownheart (`town.crownheart.at10`) und die Blue Academy in Glassmere (`town.glassmere.at2`). Von 29 Auftraggebern sind 14 direkt verankert, 2 umzuhängen und 13 stehen nur im Aushangtext.

**Module und Rahmen je .295-Halle.** Rahmen zählen Instanzen: Kopfgeld · Bergung · Einstieg; Geleit. Rang F und die erste E-Spalte gelten für Radius 2 (E7 §4.2; erste Zahl je Art). Die letzte Spalte gilt für Radius 4 in Rang E (E10 §3.2). Geleit ist erst Stufe 2 [M].

| Halle .295 (Reich) | Module nach Verankerung | davon Stufe 1b (streng) | Rahmen Rang F | Rahmen Rang E, Radius 2 | Rahmen Rang E, Radius 4 |
|---|---|---|---|---|---|
| Alderwatch (Valedorn Crown) | 5: Fähe, Pegelbote, Weitergereichte Last, Glocke, Was flussab läutet | 1 (Fähe) | 24 · 18 · 4; 3 | keiner | 18 · 0 · 0; 4 |
| Crownheart (Valedorn Crown) | 1: Fährmann | 0 | 52 · 24 · 3; 8 | keiner | 18 · 0 · 0; 4 |
| Glassmere (Caelreth) | 4: Weiden, Kristallbrut, Pegel, Singnacht | 2 (Weiden, Kristallbrut) | 36 · 15 · 0; 5 | 9 · 3 · 0; 4 | 14 · 4 · 0; 6 |
| Asterhall (Caelreth) | 0 | 0 | 45 · 12 · 2; 7 | 2 · 0 · 0; 2 | 14 · 4 · 0; 6 |
| Ashbridge (Duskreach) | 12: 5 direkt, 4 aus Waywain (R2), 3 aus Spearbeck (R3) | 2 (Marl Watch; Schlammkönig liegt R3, außerhalb des Radius) | 50 · 35 · 5; 6 | 3 · 1 · 0; 1 | 16 · 3 · 0; 5 |
| Blackgate (Duskreach) | 3: Laternenfünf, Eid über dem Wasser, Eidbrecher | 0 | 29 · 28 · 2; 4 | 1 · 0 · 0; 1 | 16 · 3 · 0; 6 |

Die Bibliothek ist ungleich verteilt: Ashbridge hat 12 Module, Crownheart 1, Asterhall keins. In Rang E haben Alderwatch und Crownheart keine Module. Bei Radius 2 haben sie dort auch keinen Rahmen. Bei Radius 4 haben sie je 18 Kopfgelder, aber keine Bergungsstätte. Dort gibt es in E 1b deshalb kein Angebot ohne Kampf (E10 §3.2).

**Reiche ohne Halle.** In .295 stehen die sechs Gildenhallen in drei Reichen: Valedorn Crown, Caelreth und Duskreach (`welt295.json`, aus domain.js:998-1029). Ashen Scale Dominion, Verdant Fang Court, Rimewall Wilds und Saltgrass Downs haben keine Gildenhalle. Ihre Gebiete erreicht heute kein Brett: Ringe enden an der Reichsgrenze, Atlas-Geleitlinien verlangen beide Orte im selben Land ([04 §6, §7](04_GILDENBRETT.md)). Ob dort Hallen entstehen oder ob reichsübergreifende Geleitlinien und Module hineinführen, ist eine Weltentscheidung ([Kapitel 06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)).

## 12 · Was die Produkt-Engine dafür bräuchte

Die Tabelle ordnet den Bedarf der Bibliothek nach den Stufen aus SYNTHESE §4. Für die Stufen 2–4 ist sie der **Bedarfsnachweis** je Baustein. Die Zeilen der Stufe 1b zeigen nur, dass Rahmen und Module diese Bausteine in Vollwegen nutzen. Stufe 1b selbst begründet der Auftrag ([03](03_ERFUELLUNGSKERN.md) §3, §4). Spalten:
- **Module** zählt, wie viele Module den Baustein in einem Weg nutzen (Code-Analyse, E3 §2) [M].
- **Notizen** zählt Module, deren Autoren den Bedarf notiert haben. `tools/katalog.mjs` ordnet 107 Notizen aus 25 Modulen per Stichwort Gruppen zu; eine Notiz kann mehreren Gruppen angehören. Das ist eine grobe Zählung [M].
- **Produkt .295** nennt den vorhandenen Ausgangspunkt (E3 §1.2). Umgesetzt wird vom Produkt aus, nicht durch Portieren des Prototyps (SYNTHESE §1).
- **öffnet** nennt den Zuwachs an spielbaren Modulen aus §2 (streng · Planerwahl).

| Stufe | Baustein | Module | Notizen | Produkt .295 | öffnet |
|---|---|---:|---:|---|---|
| **1b** | Bühnengesetz, einfache Form: feste IDs, je Eintrag gemerkt, ohne `zeigt`, `wahl`, `ausser` | 25 schaffen Wesen, 20 Dinge; 85 von 88 Vollwegen | 20 | kein Einzelwesen im Freien (anchors.js:10); Bosse in Etagen nur über den Namen (guild.js:1999-2000) | mit den übrigen 1b-Bausteinen: 0 → 5 · 0 → 6 |
| 1b | ERREICHEN als Auslöser (REACH) | 24 | – | REACH aktiv (objectives.js:5-7) | |
| 1b | STELLEN im Freien mit Ausgang e2 | 22 (davon `ergeben` 9, `geflohen` 16) | 8 Personen und Kapitulation; 4 Ausgang ohne Kampf | DONE = tot, geflohen oder ergeben (living.js:317); Tod nach Kapitulation zählt als Tötung (combat.js:511-512) | |
| 1b | BRINGEN-Sache als Zustand bei der Abgabe (RECOVER) | 19 | 14 | RECOVER liest bei der Abgabe Alarics Hand (objectives.js:8-11); für neue Bretter pausiert | kein Modul, 1 · 4 Wege; aber der Rahmen Bergung braucht sie, und er ist in 1b die einzige Quelle der Angebote ohne Kampf (E10 §4) |
| 1b | Folgemodul [A, wie E7]: Planerprüfung, keine Kernregel (§2) | 5 | 8 (mit Paaren und Lagen) | – | |
| **2** | BRINGEN-Person, Geleit (journeyWork, Eskortenrouten des Atlas) | 16 | 17 Schützling oder Gefangener im Gefolge | journeyWork und Eskortenrouten des Atlas (SYNTHESE §2); keine Personenanker (E3 §1.2) | +0 (3 Wege) · +3 |
| 2 | Übergabe an einen Empfänger [A] | 8 | in 14 oben | – | |
| **3** | Tabu | 15 (42 verschiedene Tabus) | 7 | nein | zusammen: +1 · +3 |
| 3 | WAHL ohne Preis, `nach` | 6 | 6 | nein | |
| **4** | Wachbefehl statt Posten | 2 (Singnacht, Wachnacht) | 5 Posten, Wachbeginn, Zeitfenster | Pausen mit Unterbrechung (PAUSE_KINDS, commands.js:102, :3577) | alle Stufe-4-Bausteine zusammen: +18 · +12 |
| 4 | Frist (`ORT bis`) | 3 | in 5 oben | keine Frist: `schedule` immer null (guild.js:2157) | |
| 4 | Einmalstätte; Feldkopplung | 3; 2 | 3 | Dungeonwurzeln mit Erneuerung (living.js:274) | |
| 4 | Teilstufe | 18 | – | nicht gefunden | |
| 4 | Paare und Lagen | 1 Paar, 3 Lagenmodule, 1 mit Lage als Voraussetzung | 8 | nein | |
| 4 | Fassungen | 10 (23 Fassungen) | 5 | nein; als Planerwahl 0 Kernzeilen | als Planerwahl schon ab 1b: +1 in 1b, +4 in 2, +6 in 3 |
| 4 | `ausser`, WAHL mit Preis, unberührt | 3; 1; 1 | 5 Begegnungsregeln, bedingte Auftritte | nein | E3: streichen, bis ein Modul ohne sie nicht spielbar ist |
| Kanon | Person als Ziel (ENT-212) | 9 mit Kanonnotiz (§13) | 8 | keine Personenanker (E3 §1.2) | +1 in 2, +2 in 3, 24 → 25 in 4 |

**Daten statt Code.** Drei Gruppen von Autorennotizen brauchen keine neue Regel:
- **Organische Orte und Siedlungsanker** (4 Module): Sie werden im Autorenprozess auf Atlas-IDs umgehängt (§3).
- **Startgarantie als Einzelanker-Vorlage** (3 Startmodule): Den Startauftrag stellt jetzt Planerregel P1 aus den .295-Daten (E6 §4). Offen bleibt der Tod in der Gruppe: beim river slime 17–19 % der Kämpfe, bei slate crow 1–3,5 %, bei honey fox 0–1,2 %; gegen ein einzelnes Tier gewinnt L1 immer (E6 §5, 3.000 Kämpfe je Zeile mit dem geladenen Produktkampfcode) [M].
- **Eliteprofile und Sonderwesen** (3 Module): ohne Stufe; erst mit einem freigegebenen Modul.

**Wortbruch – Ausbau mit neuer Semantik (Ausgang e2).** Im Prototyp verbaut eine Tötung nach eigenem „ergeben“ oder „geflohen“ Wege (Kern v2.2, R22). Drei Module tragen dafür ein eigenes Wortbruch-Tabu: Ein Name zu viel, Feuer in den White Kilns, Zöllner. Unter der neuen Linie gibt es den Begriff nicht. Ab 1b soll Ausgang e2 gelten (Vorschlag Nr. 10): Tötet Alaric ein Wesen, zählt immer diese Tötung, sonst der erste Ausgang. Den Unterschied an einem Kopfgeld zeigt [04 §10.6](04_GILDENBRETT.md), Fall B3. Die Folgen für die Bibliothek [M, E3 §3.1, `verein/audit/vergleich_e2.txt`]:
- Die drei todo-Tests „Wortbruch an Tieren“ (Marl Watch, Singnacht, Weiden) werden grün.
- 23 Angriffstests in 17 Modulen schreiben die Hinrichtungserwartung von v2.2 fest und schlagen unter e2 fehl. Eine Hinrichtung nach der Kapitulation zahlt dann den Kampfweg, wo es einen gibt (SYNTHESE §5 Nr. 10).
- Wo ein Modul das nicht will, braucht es ein Tabu (Stufe 3) oder einen anderen Weg. Das ist Inhaltsarbeit der Autoren, keine Kernregel.

**Posten – Ausbau mit neuer Semantik (Wachbefehl, Stufe 4).** Im Prototyp rekonstruiert der Kern die Wache aus Reisen und Zeitbuchungen. Das urteilt in 4 von 9 Probeszenen falsch. Ein Befehl `wache` als Engine-Pause am Ort urteilt in 9 von 9 richtig (E3 §3.2) [M]. Nur Singnacht und Wachnacht brauchen ihn. Unter dem Wachbefehl scheitern erwartbar 44 Tests: die Posten-Tests beider Module und die Posten-Tests des Kerns. Sie müssten umgeschrieben werden (E3 §3.2).

## 13 · Kanonfragen aus den Abenteuern

Einige Wege berühren Regeln, die im Ideenregister noch nicht oder anders entschieden sind. Diese Wege sind im Prototyp gebaut, damit man sie spielen kann. Ins Produkt kämen sie erst nach einer Entscheidung. Die 23 Notizen der Autoren aus 12 Modulen stehen wörtlich in [`prototyp/KATALOG.md`](prototyp/KATALOG.md). Gruppiert:

| Frage | Module | Inhalt | Bezug |
|---|---|---|---|
| **ENT-212:** Personen als Vertragsziele (Gesetzlose, Eidbrecher) | Pegel von Spill House (zwei Fassungen), Zöllner, Ein Name zu viel (Verrat), Lohnkiste (Söldner), Eid über dem Wasser, Eidbrecher, Wachnacht, White Kilns, Fährmann | Tatverträge gegen benannte Personen oder Banden, meist mit gewaltfreiem Weg. Ohne Freigabe bleibt etwa in der Wachnacht nur der Gastrecht-Weg zahlbar | Filter „+ Person als Ziel“ (§2); SYNTHESE §5 |
| Menschliche Bühnengegner ohne Personenziel | Glocke (Corvin Lisk), Fährmann (zwei Fährknechte) | Sie stehen als Gegner auf der Bühne, kein Weg zahlt für sie | zu klären mit ENT-212 |
| **ENT-211/293/301:** Völker als Personen | Eid über dem Wasser (Koboldin Ishke als Zeugin und Schützling), Weitergereichte Last (Heckenkobold Nettelruf), Zöllner (Brettschutz) | Die Engine kennt Kobolde und Goblins heute als Kreaturen ohne Kapitulation | Völkerfilter, SYNTHESE §5 Nr. 8 |
| **ENT-115, ENT-83, ENT-436:** Belohnung | Singnacht (Sangkristall bleibt Vertragsgegenstand; kein Zugangslohn), Eidbrecher (Dominion-Glas nur über die Bestechung) | Gegenstände höchstens als Kanonfrage | – |
| **ENT-442, ENT-436, ENT-440:** Bergung | Weitergereichte Last | Bergung ist auf neuen Brettern pausiert; Abgabe am Schalter, Kauf und Rückkauf | BRINGEN-Sache, 1b |
| Orte und Grenzen | Eid über dem Wasser (Stairfoot im Ashen Scale Dominion, Blue Cinder ohne Atlas-ID), White Kilns (Waywain ohne Gildenhalle) | Reisen ins Dominion; Aushang und Abgabe brauchen eine Halle | in .295: White Kilns an Ashbridge R2 umgehängt (§3) |
| Weltsetzungen der Autoren | Singnacht (wiederkehrende Singnacht, Spiegelgänger), Fährmann (Pegelgericht des House of Measures), White Kilns (ausgehandelter Abzug als Engine-Ausgang) | brauchen eine Bestätigung | – |

Zum Spiegelgänger notierten die Autoren, er sei kein 3C-Wesen der Waterglass (historisch). Die Verankerung in .295 zählt ihn als Einzelwesen mit vorhandenem Körper (spirit). Die Freigabe als Sonderwesen bleibt trotzdem offen.

Neu durch die Linie kommt eine Entscheidung hinzu: **Ausgang e2** lässt eine Hinrichtung nach der Kapitulation den Kampfweg zahlen (SYNTHESE §5 Nr. 10; §12).

## 14 · Wie ein neues Abenteuer entsteht

1. **Idee aus der Welt:** eine .295-Halle, ein Teilgebiet mit seiner Population, ein Auftraggeber aus dem Siedlungsanker, ein Konflikt mit zwei berechtigten Seiten oder eine Lage, die schon hängt.
2. **Modul schreiben** nach [`FORMAT.md`](prototyp/FORMAT.md): Schritte, Bühne, Wege, Teilstufe, Tabu, Fassungen, Aushangtext, „Ohne Eingreifen“. XP und Gold folgen FORMAT.md §2; im Produkt kämen sie aus den Lohnbändern als Daten (SYNTHESE §4, Stufe 1a).
3. **Verankern:** Orte, Auftraggeber und Wesen gegen .295 prüfen. Umhängungen nach ID und Region gleich im Modul erledigen.
4. **Stufe bestimmen:** Der Fähigkeitsfilter sagt, ab welcher Stufe das Modul spielbar ist. Ein Modul erzwingt nie eine Regel. Es wartet, bis sein Baustein Stufe ist (E3 §4, Lehre Nr. 6).
5. **Pflichttests** schreiben, bis alles grün ist.
6. **Red Team** greift an. Inhaltsfehler behebt es, Kernbefunde gehen als todo an die Engine.
7. **Autopilot** und Planertests laufen über die ganze Bibliothek.
8. **Katalog** und Bausteinmatrix werden neu erzeugt ([`prototyp/tools/katalog.mjs`](prototyp/tools/katalog.mjs), [`prototyp/schlank/statistik1b.mjs`](prototyp/schlank/statistik1b.mjs)).

In dieser Forschung haben vier Autoren und vier Red Teams diesen Weg für die ganze Bibliothek durchlaufen. Ein Abenteuer kostet einen Autor etwa eine Stunde Arbeit mit Tests [S]. Zur Laufzeit kostet es keinen eigenen Modellaufruf. Der Erzähler gestaltet es im ohnehin laufenden Lesezug aus.

**Was der Bibliothek fehlt** (aus §1, §3 und §11):
- Module, die in .295 direkt passen. Heute sind es 5 von 25, und keines davon ist in 1b spielbar.
- Module für Asterhall, Crownheart und Blackgate in Stufe 1b. Heute haben diese Hallen dort keins.
- Module in Rang E. Heute sind alle 25 Rang F.
- Nicht-Kampf-Wege in 1b. Alle 7 Modulwege der Stufe 1b verlangen einen Ausgang eines Wesens (E10 §4.2). Die sanften Wege der Startmodule (Fortlocken, Ruten bringen) brauchen Stufe 2. Angebote ohne Kampf trägt in 1b deshalb allein der Rahmen Bergung.

## 15 · Grenzen dieses Kapitels

- **Prototyp, nicht Produkt.** Alle Modulzahlen stammen aus Läufen gegen den Kern v2.2. Kein Modul läuft in .295. Produkttests von .295 liefen in dieser Forschung nicht (SYNTHESE §7).
- **Alte Weltdaten.** Module, Katalog, Durchgänge und Kampagnenläufe nutzen `welt.json` (3C-Daten, historisch). Die .295-Sicht liefern nur Verankerung, Fähigkeitsfilter und die 1b-Simulation (E7).
- **Umhängungen** sind gezählt, nicht ausgeführt.
- **e2 und SACHE als Zustand** sind im Prototyp nur Varianten (E3 §3). Die Module tragen noch die v2.2-Semantik, etwa Wortbruch-Tabus.
- **Die Abgabe im Abenteuerbuch** der 1b-Simulation ist ein Platzhalter. Sie prüft nur, ob der Weg erlaubt ist. Die echte Erfüllung prüfen die Modultests im Kern v2.2 (E7 §9) und der Durchgang in [04 §10.6](04_GILDENBRETT.md).
- **Spielqualität** ist nicht gemessen. Wie der Erzähler Rahmen und Module ausgestaltet und ob Spieler sie annehmen, zeigt erst ein Spieltest mit Modellaufrufen und Freigabe.
- **Testlauf** am 15.12.2026: Gesamtsuite 819 Tests, 787 bestanden, 0 fehlgeschlagen, 32 todo; Module 556, 544, 0, 12; Autopilot 25, 25, 0, 0; schlanker Prototyp 84, 84, 0, 0 [M].
