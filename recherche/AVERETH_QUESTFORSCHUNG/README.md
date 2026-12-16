# Avereth · Questforschung: Gildenbrett und Gildenaufträge

**Entwicklungsstand .298 · 16.12.2026** · [Q07/Q08 und Langzeitprobe](14_REVIEW_298.md) · [Q09 und Naturtestvorschlag](../AVERETH_TESTKONSOLIDIERUNG/12_PILOTPLAN_II_B.md)

**Vorgänger .297 · 16.12.2026** · [Familien F und E](13_QUESTFAMILIEN_F_E.md) · [Testintegration](../AVERETH_TESTKONSOLIDIERUNG/10_PHASE_II_A.md)
[Integration auf A0 und Gegenreview](12_GEGENREVIEW_INTEGRATION.md) · [Anleitung auf .296](11_CODEX_ANLEITUNG_QUESTFAMILIEN.md) · [Claudes Implementierung](10_UMSETZUNG_QUESTARCHITEKTUR.md) · [Fachplan](09_FACHPLAN_QUESTARCHITEKTUR.md)

Der folgende Bericht dokumentiert die frühere Forschung auf .295.

**Forschungsbericht und Entscheidungsvorlage, Claude, 15.12.2026.** Grundlage ist Produkt .295 „Lebendige Welt“ (A0 `c7958ede`, Brett `board-5.9`), nur gelesen, und main `c4b91557`. Anlass sind die [Nutzer-GPT-Diskussion](../DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215.md), der Forschungsauftrag und die Ergänzung „Architekturvereinfachung“. Der Bericht ist nicht freigegeben. Als Nächstes folgen GPT-Review, gemeinsame Diskussion und die Entscheidung über einen späteren Fachplan.

> **Leitgedanke des Auftrags:** Quests, die man selbst gerne in einem Fantasy-RPG spielen würde, ohne die Zuverlässigkeit der bestehenden Engine zu verlieren.

Am Produkt wurde nichts geändert. Es gab keine Modell- oder Provideraufrufe. Alle Prototypen und Messungen laufen lokal und offline.

## Ergebnis in sechs Sätzen

> **Die Engine wählt, bindet, prüft und zahlt. Das Modell erzählt.**

1. **Das Brett braucht keinen Modellaufruf.** Ein Planer legt es aus den Weltdaten von .295 an. Er hat vier Regeln: Startauftrag, eine Räumung, Auffüllen bis etwa fünf, Angebotswechsel (P1–P4). Im Prototyp braucht er im Mittel 0,23–0,34 ms je Brett in Rang F (Tagesbrett, je nach Maschine), in Rang E mit Radius 4 bis etwa 0,66 ms. Damit entfällt der Brettaufruf: Heute dauert er auf der Nutzerroute im Median 82 s (15 Anlässe ab .276). Im Harness brauchten 46 % von 212 Brettanlässen einen zweiten Aufruf, und 5,7 % endeten ohne Brett. Das Modell soll den Aushängen nur noch eine Stimme geben, und zwar im ohnehin laufenden Zug, in dem der Erzähler das Lesen des Bretts erzählt (Stimme N, Vorschlag Nr. 9). Dieser Lesezug bleibt. Seine Eingabe wird kürzer (N-Block ≈ 2.400 statt heute ≈ 4.240 Zeichen beim Lesen); wie lang die Ausgabe wird und wie lange der Zug dann dauert, ist ungemessen ([04](04_GILDENBRETT.md), [07](07_VEREINFACHUNG.md)).
2. **Ein Auftrag ist `{Baustein, Ziel, Anzahl?}`, der Rest folgt aus Daten.** Ort, Ring, Fenster, Questlevel, Lohn, XP, Dauer und Bedingung leitet die Engine ab. Erweitert wird vom Produkt aus: DEFEAT, CLEAR, REACH und RECOVER gibt es schon. Statt der 31 Regeln des Ausbau-Kerns sollen 11 Kernsätze ins Produkt kommen ([03](03_ERFUELLUNGSKERN.md)).
3. **ERLEGEN zählt wie das Produkt.** Es zählt jedes Tier derselben Familie in der genannten Landschaft ab der Fensteruntergrenze, das die Spielfigur nach der Annahme selbst im Engine-Kampf tötet. Jedes Tier zählt für höchstens einen Vertrag. In der Robustheitssimulation gab das 0 falsche und 0 nicht erkannte Erfüllungen bei 947 wahren. Ein Kern, der die genaue Population verlangt, übersah 500 davon ([03 §1.1](03_ERFUELLUNGSKERN.md)).
4. **Räumungen hängen nur, wenn sie räumbar sind.** Die Engine prüft das bei Aushang, Anzeige und Annahme (`machbar`). Nach einer Fremdräumung soll ein nicht angenommener Aushang abkommen; angenommene Verträge gelten ab der nächsten Instanz (Vorschlag Nr. 12). Old Crown 2 hängt erst, wenn Ebene 1 in derselben Instanz geräumt ist ([03 §3](03_ERFUELLUNGSKERN.md), [04 §4](04_GILDENBRETT.md)).
5. **Kreativ wird es mit Stufe 1b, nicht mit 1a.** Das Engine-Brett allein ist 100 % Kampf. Der Abenteuerplatz (1b) bringt Engine-Rahmen und Module, die der Fähigkeitsfilter freigibt. In Rang F hat dann jedes Brett genau ein Abenteuer, und ein Drittel hat ein Angebot ohne Kampf; in Rang E gilt das mit Radius 4 ebenso (100 % und 33 %, Nr. 4). Dieses Drittel kommt ganz aus dem Rahmen Bergung und setzt voraus, dass RECOVER wieder angeschaltet wird (Nr. 14). Ohne Bergung bleibt auch 1b reiner Kampf; erst Stufe 2 bringt in Rang F auf 35 % der Bretter ein Angebot ohne Kampf (Geleit 33 %, Modul 2 %). Es gibt keine Quote je Questfamilie, aber einen Abenteuerplatz, der in Rang F beim Tagesbrett immer belegt ist. Die 25 Abenteuermodule sind Bibliothek und Bedarfsnachweis für spätere Bausteine ([04 §2.3](04_GILDENBRETT.md), [05](05_ABENTEUER.md), [E10](arbeitsnotizen/E10_NACHMESSUNG.md)).
6. **Empfohlen wird ein Stufenplan 0 / 1a / 1b / 2 / 3 / 4**, mit 1a zuerst und 1b direkt danach. Vor Stufe 2 steht ein natürlicher Spieltest von 1a und 1b. Neue Regeln über Stufe 1b hinaus kommen nur mit Bedarfsnachweis. 26 Entscheidungen sind vorbereitet, 12 davon vor Stufe 1a ([06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)).

**Begriffe.**
- **Stufen:** 0 Streichungen, 1a Engine-Brett, 1b Abenteuerplatz, 2 Geleit, 3 Lösungswege, 4 Sonderformen.
- **Fenster:** die Levelspanne einer Tierpopulation in den Daten von .295. **Ring** R0–R4: Abstand eines Orts zur Halle.
- **Instanz:** ein Zyklus einer Dungeon-Etage zwischen zwei Erneuerungen.
- **Engine-Rahmen:** ein kleiner Vertrag `{rahmen, ort, ziel}` aus Daten, den der Erzähler ausgestaltet. **Modul:** ein handgeschriebenes Abenteuer der Bibliothek.
- **Fähigkeitsfilter:** lässt nur Wege zu, deren Bausteine die Engine in der gewählten Stufe schon kann.
- **Bühnengesetz:** Nach einer Engine-Ankunft am Ort setzt die Engine die Wesen und Dinge des Vertrags mit fester ID.
- **Lesezug:** der Zug, in dem der Erzähler erzählt, wie die Spielfigur das Brett liest.

## Was vor Stufe 1a zu entscheiden ist

Die volle Liste mit Optionen und Messwerten steht in [06 §3](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md). Die Empfehlungen sind Vorschläge für die gemeinsame Diskussion. Nr. 14 (RECOVER als BRINGEN-Sache, vor Stufe 1b) gehört zu Nr. 1: Ohne 14 B bringt auch 1b kein Angebot ohne Kampf ([03 §12](03_ERFUELLUNGSKERN.md), [E10](arbeitsnotizen/E10_NACHMESSUNG.md)).

| Nr. | Frage | Empfehlung | Kernzahl [M, Prototyp] |
|---|---|---|---|
| 1 | Umfang des ersten Schritts | 1a zuerst, 1b direkt danach; 1a nicht als „kreativ“ ausgeben | 1a: 100 % Kampf · 1b (F): 100 % mit Abenteuer, 34 % ohne Kampf; die 34 % setzen Nr. 14 B voraus, ohne Bergung 0 % |
| 2 | Angebotswechsel | Tagesbrett wie im Produkt, rollierend erst nach Spieltest | 5,00 neue Aushänge je Tag; eine Art kehrt binnen 7 Tagen in 73–83 % zurück (rollierend 37–48 %) |
| 3 | Bindung am Brett | je Art, nur als Anzeigeregel; gezählt wird wie im Produkt | 0 % Bretter mit derselben Art doppelt (je Population: 22–36 %) |
| 4 | Radius je Rang | Datenwert je Rang: F = 2, E = 4 | E mit Ring ≤ 2: Alderwatch 0,01 und Crownheart 0,00 Aushänge, in 1b 42 % mit Abenteuer; mit Ring ≤ 4 überall ≥ 4,36 Aushänge, in 1b 100 % mit Abenteuer und 33 % ohne Kampf |
| 6 | Lohnbänder und neue Formeln | Bänder als Zahlen; ob E 15–17 weniger zahlen darf als F 12–14, entscheidet der Nutzer | E 15–17 zahlt 100–200 Gold, F 12–14 zahlt 350–600; Questlevel in F nur 1, 4, 5, 8, 12 |
| 7 | Sonderrollennamen auf der Karte | keine Empfehlung | STELLEN sind 0–3 % der F-Aushänge |
| 8 | Völkerfilter (goblin-Arten) | keine Empfehlung, Kanonfrage | grain imp oder hedge kobold hängen in jeder Halle |
| 9 | Stimme der Aushänge | N im Lesezug; O nur nach Spieltest; K Reserve | N: kein Aufruf; N-Block ≈ 2.400 Zeichen statt heute ≈ 4.240 beim Lesen; K: +40–52 s je Brett [S] |
| 11 | Startauftrag gegen Gruppen | ersten Kampf auf ein Tier begrenzen | L1 gewinnt gegen ein Tier immer, stirbt gegen eine Gruppe river slimes in 17–19 % |
| 12 | Fremdräumung nimmt Aushang ab | ja; angenommene Verträge bleiben | Tests `kern.test.mjs`, `brett.test.mjs` |
| 13 | Abgabeort | Hallennetz wie heute | ohne Produktänderung |
| 26 | Zählregel im Register (ENT-420) | an die Produktzählung anpassen: Familie und Landschaft statt genauer Population | 947 wahre Erfüllungen: 0 falsche und 0 nicht erkannte gegen 41 und 500 bei genauer Population |

## Ausprobieren

**[`Schlankes-Brett.html`](Schlankes-Brett.html)** im Browser öffnen. Die Seite zeigt die empfohlene Linie. Sie ist eigenständig und braucht kein Netz und keinen Server.

1. Die Seite startet mit Ashbridge, Tag 1, Saat 7, Rang F, Stufe 1a. Fünf Aushänge, 0 Modellaufrufe. Eine Karte anklicken: Rechts steht jedes Feld des Auftrags mit seiner Quelle, meist einer Stelle in .295.
2. Die Reiter oben zeigen, was das Modell schreibt (**N Erzähler**), den Reserveweg **K Kreativaufruf** mit Störknöpfen (eine Müllantwort lässt die Mechanik unverändert), die Hakenpakete **O Haken** und **Was entfällt**.
3. **Stufe** auf „1b · mit Abenteuerplatz“ stellen. Ein neu geplanter Jagdplatz kann jetzt ein Abenteuer zeigen, aus einem Engine-Rahmen oder einem Modul. Die Karte nennt Ort, Schritte, Bühne, Lohn und je Weg die Bausteine, die der Fähigkeitsfilter verlangt.
4. Unter dem Brett liegt die **Ereignisprobe**. Annehmen, dann „Engine: er tötet im Kampf ein Tier“, „Erzähler: „Auftrag erledigt!““, zweimal abgeben, „Neu laden“. Bei einer Räumung: „Fremde Kompanie räumt die Etage“. Bei einer Stellung (Kopf einer Etage): „Fremde Kompanie nimmt den Kopf“. Was zählt und zahlt, entscheidet bei Jagd, Räumung und Stellung der Kern des Prototyps. Bei Abenteuerkarten (1b) ist die Abgabe ein Platzhalter; die echte Erfüllung zeigt [04 §10.6](04_GILDENBRETT.md) im Kern v2.2.
5. **Halle**, **Tag**, **Saat**, **Rang** und **Wechsel** (Tagesbrett oder rollierend) ändern das Brett.

**[`Gildenbrett.html`](Gildenbrett.html)** zeigt den Ausbau-Prototyp der ersten Runde: Module mit Lösungswegen, Lagen, Entscheidungspaare und ein Spielpult für Swipe, Edit und andere Fehlerfälle. Er läuft auf den älteren Daten (.292, 3C) und mit Planerregeln, die nicht mehr empfohlen sind. Er bleibt Prüfstand und Ausbaukatalog für die Stufen 2 bis 4.

Die Bilder zeigen dasselbe ohne Browser. Sie sind mit [`prototyp/tools/bilder_schlank.sh`](prototyp/tools/bilder_schlank.sh) aus der Seite erzeugt.

| Bild | zeigt |
|---|---|
| [Startbrett mit Engine-Ableitung](bilder/01_startbrett_f_engine_ableitung.jpg) | Ashbridge, Tag 1, Stufe 1a: fünf Aushänge ohne Modellaufruf; rechts jedes Feld der Jagd auf river slime mit Quelle in .295 |
| [Erzählerstimme N](bilder/02_erzaehlerstimme_n.jpg) | eine Zeile je Aushang im Erzählzug: N-Block 2.394 Zeichen, heute 4.242 Zeichen beim Lesen und 13.403 Zeichen Brettprompt im eigenen Aufruf; die Regel ist die Prototypfassung von T1 und T3 |
| [Abenteueraushang in Stufe 1b](bilder/03_stufe_1b_abenteueraushang.jpg) | Glassmere: das Modul „Kristallbrut am Moult Shelf“ ersetzt einen neuen Jagdplatz. Die Karte nennt seine Verankerung offen „umzuhängen“ (Entscheidung Nr. 16). |
| [Erzählerbehauptung abgelehnt](bilder/04_probe_erzaehlerbehauptung_abgelehnt.jpg) | Ereignisprobe: Ein Kill vor der Annahme und ein Tier fremder Familie zählen nicht; „Auftrag erledigt!“ zahlt nichts; die Abgabe zahlt einmal, die zweite nicht; Neu laden ergibt denselben Zustand |
| [Fremdräumung](bilder/05_probe_fremdraeumung.jpg) | Scarp Hold, Ebene 1: Eine Kompanie räumt, der Aushang ist abgenommen, Annahme und Erzählung danach werden abgelehnt (Empfehlung zu Nr. 12) |
| [Rang E](bilder/06_rang_e_radius.jpg) | Ashbridge, Rang E mit dem Standardradius Ring ≤ 2. Vorgeschlagen ist für E Ring ≤ 4 (Nr. 4). |
| [Kreativaufruf K mit Müllantwort](bilder/07_k_stoerantwort_mechanik_unveraendert.jpg) | eine handgeschriebene Müllantwort, kein Modellaufruf: 0 von 15 Textfeldern werden übernommen, der Rest ist Datentext; die Mechanik bleibt unverändert |
| [Was entfällt](bilder/08_was_entfaellt.jpg) | Vergleich heute gegen schlank: Brettprompt, Regelblöcke, Prüfstellen, Reparaturaufrufe, Wartezeit |

Die Kopfzeile der Seite zeigt die Planzeit im Browser, in den Bildern 0,50–13,30 ms einschließlich des ersten Aufbaus. Die 0,23–0,34 ms in Satz 1 sind Mittelwerte vieler Bretter in Node.

![Startbrett mit Engine-Ableitung](bilder/01_startbrett_f_engine_ableitung.jpg)

Bilder des Ausbau-Prototyps (historisch, mit [`prototyp/tools/bilder.sh`](prototyp/tools/bilder.sh) aus `Gildenbrett.html`): [Startbrett mit Lage](bilder/ausbau/01_startbrett_ashbridge.jpg) · [Aushang „Die Laternenfünf“](bilder/ausbau/02_aushang_laternen.jpg) · [Auftritt an der Hütte](bilder/ausbau/03_auftritt_an_der_huette.jpg) · [Erzählerbehauptung](bilder/ausbau/04_erzaehlerbehauptung_abgelehnt.jpg) · [Fremdräumung Mossback](bilder/ausbau/05_fremdraeumung_mossback.jpg) · [Entscheidungspaar Luchslinie](bilder/ausbau/06_entscheidungspaar_luchslinie.jpg) · [Rang E](bilder/ausbau/07_rang_e_ashbridge.jpg). Das letzte Bild ist nach einer Korrektur des alten Planers neu erzeugt; vorher hing dort „Das Siegelkästchen des Boten“ zweimal ([E11](arbeitsnotizen/E11_PAKET.md)).

## Inhalt

| Kapitel | Worum es geht |
|---|---|
| [01 · Bestand und Lehren](01_BESTAND_UND_LEHREN.md) | wie Brett und Auftrag heute entstehen und erfüllt werden, Fehlerklassen aus echten Läufen, Spielerstimmen, welche Einschränkungen bleiben, Nutzerwünsche gegen Bestand |
| [02 · Ansätze im Vergleich](02_ANSAETZE_UND_VERGLEICH.md) | freie Generierung, Baukasten, Handgefertigt, Weltlagen, Zuverlässigkeitskern, die Richterbewertung und was die Ergänzung an der Synthese vereinfacht hat |
| [03 · Der Erfüllungskern](03_ERFUELLUNGSKERN.md) | Bausteine und Stufen, die 11 Kernsätze, Zählung wie im Produkt, Erfüllbarkeit, ein Zahlweg, Fehlerklassen mit Tests, Bühnengesetz und Ausgang e2, RECOVER als Zustand bei Abgabe; Teil B: Kern v2.2 als Prüfstand |
| [04 · Das Gildenbrett](04_GILDENBRETT.md) | die vier Planerregeln, Startauftrag mit Kampfprobe, Abenteuerplatz, Fenster und Lohn aus .295, Räumungen und Zyklen, Angebotswechsel, Nachbarschaft, Geleit, kleine UI-Ergänzungen, **Beispielbretter**, Messwerte |
| [05 · Abenteuer](05_ABENTEUER.md) | 25 Module als Abenteuerbibliothek, was in welcher Stufe spielbar ist, Verankerung in .295, Durchgänge, Kampagnenvielfalt, Red Team, was die Produkt-Engine bräuchte |
| [06 · Empfehlung und Entscheidungen](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md) | Empfehlung, Stufenplan mit Messpunkten, 26 Entscheidungen, Registervorschläge, Risiken |
| [07 · Architekturvereinfachung](07_VEREINFACHUNG.md) | die sechs Fragen der Ergänzung, was die Engine ableitet, Stimme N/K/O, was in Brettgenerator, Planner, Extractor, Erzählervertrag und Lorebook entfällt, neue Mindesttexte |
| [08 · GPT-Review und Arbeitsteilung](08_GPT_REVIEW_UND_ARBEITSTEILUNG.md) | Gegenlesen der Forschung durch GPT, Arbeitsteilung für die Umsetzung |
| [09 · Fachplan Questarchitektur](09_FACHPLAN_QUESTARCHITEKTUR.md) | Befund am Produktcode, was bleibt und entfällt, Familien und Bausteine, Brettregeln, Lohn, Prüfplan |
| [10 · Umsetzung der Questarchitektur](10_UMSETZUNG_QUESTARCHITEKTUR.md) | was auf `experiment/quest-architecture` gebaut ist, Architekturentscheidungen, Messungen, Prüfungen, Einordnung der alten Tests, Grenzen |
| [11 · Codex-Anleitung Questfamilien](11_CODEX_ANLEITUNG_QUESTFAMILIEN.md) | Familie und Baustein hinzufügen, Zeitfenster, Kombinationen, die zwölf ausgewählten Familien mit neuen Bausteinen und fehlenden Weltfähigkeiten, Pakete für Codex |
| [`prototyp/`](prototyp/README.md) | `schlank/` (empfohlene Linie, Planer, Abenteuerplatz, Kern), Ausbau-Prototyp (Kern v2.2, Module), Weltdaten, Werkzeuge und Tests |
| [`entwuerfe/`](entwuerfe/README.md) | die fünf Entwürfe der ersten Runde und die Richterbewertung |
| [`arbeitsnotizen/`](arbeitsnotizen/README.md) | Notizen mit Datei- und Zeilenbelegen: R1–R8 (erste Runde), V1–V4 (Bestand .295), E1–E11 (Bau, Prüfungen und Nachmessung), [SYNTHESE](arbeitsnotizen/SYNTHESE.md) als bindende Linie |

**Lesehilfe:** P1–P4 sind die Planerregeln. T1, T2, T3 und T5 sind die neuen Mindesttexte für Erzähler und Lorebook; eine Nummer 4 gibt es nicht, und im Produkt heißt auch die Teilstufe T1. R1–R31 sind Regeln des Ausbau-Kerns v2.2, R0–R4 hinter einem Ort sind Ringe um die Halle. In den Notizen E1–E8 heißen Planerregeln und Mindesttexte noch R ([Lesehilfe](arbeitsnotizen/README.md)). „Umgesetzt“ heißt in diesem Bericht immer: im Prototyp mit Tests, nicht im Produkt.

## Stand je Auftragspunkt

| Auftragspunkt | Stand | Wo |
|---|---|---|
| Bisherige Questarchitektur, Probleme und Feedback untersuchen; alte Entscheidungen nicht ungeprüft übernehmen | **geprüft** | [01](01_BESTAND_UND_LEHREN.md), [`arbeitsnotizen/`](arbeitsnotizen/README.md) |
| Neues Konzept für Brett und Gildenquests, Fachpläne D, G, I und GPT-Ideen nur als Eingabe | **umgesetzt** (Prototyp), Empfehlung in 06; Fachpläne gelesen in [R3](arbeitsnotizen/R3_plan_D_history.md) und [R5](arbeitsnotizen/R5_plans_G_I_world.md) (erste Runde, .292) | [02](02_ANSAETZE_UND_VERGLEICH.md), [06 §1](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md), [07](07_VEREINFACHUNG.md) |
| Räumung nur, wenn im Zyklus räumbar; Fremdräumung, angenommene Aufträge, Clear-Credit | **umgesetzt**; Abnahme des Aushangs ist Entscheidung Nr. 12 | [03 §3](03_ERFUELLUNGSKERN.md), [04 §4](04_GILDENBRETT.md) |
| Mindestens ein weiterer Kampfauftrag | **umgesetzt** | [04 §2](04_GILDENBRETT.md) |
| Übrige Angebote freier und kreativer | **umgesetzt ab Stufe 1b**; Stufe 1a ist 100 % Kampf | [04 §2.3](04_GILDENBRETT.md), [05](05_ABENTEUER.md) |
| Etwa fünf Angebote, nicht als zwingende Anzahl | **umgesetzt mit Einschränkung**: in Rang F hat das Tagesbrett immer genau 5 Aushänge (`board.size`), die Größe schwankt nicht; ob sie schwanken soll, klärt der Spieltest (Nr. 2). Rang E braucht den Radius als Datenwert (Nr. 4) | [04 §1](04_GILDENBRETT.md), [04 §6](04_GILDENBRETT.md) |
| Größere zufällige Levelvarianz im Rang, keine Anpassung an die Spielerstufe | **abweichend umgesetzt**: keine Anpassung an die Spielerstufe; die Spanne kommt aus den Daten statt aus Zufall (über 4 Stufen bei 68–95 % der F-Bretter; in Rang E mit Radius 4 in Alderwatch und Crownheart nur 0–1 %), siehe Abweichungen unten; Questlevel nur 1, 4, 5, 8, 12 ist **offen** (Nr. 6) | [04 §3](04_GILDENBRETT.md) |
| Erstes Brett mit überschaubarem Kampf L1–4 | **umgesetzt**; Gruppenrisiko **offen** (Nr. 11) | [04 §2.2](04_GILDENBRETT.md) |
| Angebotswechsel, Verfügbarkeit, Erneuerung | **geprüft** (beide Varianten gemessen); Wahl **offen** (Nr. 2) | [04 §5](04_GILDENBRETT.md) |
| Abenteuer statt Aufsuchen, echte Ziele, Entscheidungen, mehrere Lösungen, nicht immer Kampf | **umgesetzt** im Prototyp (25 Module, Engine-Rahmen); Angebote ohne Kampf in 1b nur mit RECOVER als BRINGEN-Sache (Nr. 14 B), sonst erst ab Stufe 2; Lösungswege und Sonderformen **zurückgestellt** (Stufen 3 und 4) | [05](05_ABENTEUER.md), [04 §2.3](04_GILDENBRETT.md) |
| Atlaswelt: Gebiete, regionale Fauna, Dungeons und Etagen | **umgesetzt** (Planer aus .295-Daten) | [04 §3](04_GILDENBRETT.md), [04 §6](04_GILDENBRETT.md) |
| Kulturen und wiederkehrende Auftraggeber | **offen**: Kulturen kommen nur über Module auf älteren Daten vor; der Auftraggeber eines Aushangs ist eine Anlaufstelle aus den Daten oder kommt aus der Stimme N, ein Mechanismus für wiederkehrende Auftraggeber fehlt | [05 §3](05_ABENTEUER.md), [05 §11](05_ABENTEUER.md) |
| Reiche und Randgebiete ohne Gildenhalle | **offen** (Nr. 21): kein Brett hängt dort aus, und heute führt auch keines dorthin: Ringe enden an der Reichsgrenze, Atlas-Geleitlinien verlangen beide Orte im selben Land. Ein Zugang bräuchte reichsübergreifende Geleitlinien, Module mit eigener Verankerung oder eigene Hallen | [04 §3.4](04_GILDENBRETT.md) |
| Neue Orte entstehen organisch, keine starre Reisehierarchie | **eingehalten**: Ringe und Radius dienen nur der Auswahl am Brett und sperren keine Reise | [04 §6](04_GILDENBRETT.md) |
| Questmarker und Eskortenrouten des Atlas, keine zweite Questwelt | **zurückgestellt**: Geleit in Stufe 2; Marker **offen** (Nr. 19) | [04 §7](04_GILDENBRETT.md) |
| Zuverlässige Erfüllung: falsch oder nicht erkannt, Gegenstände, Doppelzahlung, Fremdräumung, Zyklen, Edit, Swipe, Regenerate, Reload | **umgesetzt** im Prototyp (Fehlerklassen mit Tests, Faltung aus dem Log); Gegenstände nur **teilweise**: getestet im Kern v2.2 mit R28, die empfohlene Regel „Sache als Zustand bei Abgabe“ lief nur in der Probe `s_recover`, die Abgabe im schlanken Abenteuerbuch ist ein Platzhalter; gegen das Produkt nicht getestet | [03 §5](03_ERFUELLUNGSKERN.md), [03 §6](03_ERFUELLUNGSKERN.md), [03 §8](03_ERFUELLUNGSKERN.md), [04 §10.6](04_GILDENBRETT.md) |
| Die Engine ist verbindlich; Erzählerbehauptungen umgehen nie die Mechanik | **umgesetzt** im Prototyp: nur Engine-Ereignisse der Befehlsphase zählen (Kernsatz 1), Mindesttext T1, Ereignisprobe der Demo; die Wächter des Produkts bleiben | [03 §5](03_ERFUELLUNGSKERN.md), [07 §6](07_VEREINFACHUNG.md) |
| Keine unnötigen Validatoren, festen Questquoten, Sonderregeln oder zusätzlichen Modellaufrufe | **umgesetzt mit Einschränkung**: ein Modellaufruf weniger (der Brettaufruf), keine Quote je Questfamilie; ab 1b ist in Rang F aber genau ein Platz ein Abenteuer (fester Platz, [04 §2.3](04_GILDENBRETT.md)). Neu sind wenige Prüfungen: `machbar` bei Aushang, Anzeige und Annahme, der Fähigkeitsfilter und ein Lint für Module (offline), die Ablehnung unvollständiger Kill-Ereignisse | [04 §1](04_GILDENBRETT.md), [06 §2.3](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md), [07 §6](07_VEREINFACHUNG.md) |
| Umfassende Performanceoptimierung später | **zurückgestellt**: nichts optimiert; die kürzere Wartezeit folgt aus der Vereinfachung | [06 §2.6](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md) |
| RECOVER-Pause | **geprüft**; Wiederaufnahme als Zustand bei Abgabe ab 1b ist **offen** (Nr. 14) | [03 §8](03_ERFUELLUNGSKERN.md) |
| Welche Einschränkungen bleiben | **geprüft** | [01 §5](01_BESTAND_UND_LEHREN.md), [07 §6](07_VEREINFACHUNG.md) |
| Spielerlebnis: Gefahr, Lohn, Anzeige, kleine UI-Ergänzungen, Prototypen | **umgesetzt** (zwei Demoseiten, Beispielbretter); Seltenheit **zurückgestellt** | [04 §3](04_GILDENBRETT.md), [04 §9](04_GILDENBRETT.md) |
| Freie Generierung, Baukasten, Handgefertigt, Hybrid, eigene Ansätze vergleichen | **geprüft** | [02](02_ANSAETZE_UND_VERGLEICH.md), [`entwuerfe/`](entwuerfe/README.md) |
| Beispielbretter und Spielverläufe | **teilweise**: Beispielbretter für 1a und 1b und ein gemessener Durchgang zweier Rahmen im Kern v2.2 (04 §10.6); die drei Modul-Durchgänge brauchen Stufe 2–4; ein Spielverlauf mit echter Erzählung fehlt | [04 §10](04_GILDENBRETT.md), [05 §7](05_ABENTEUER.md) |
| Kampagnen unterscheiden, mehrstufige Abenteuer und Folgeaufträge | **umgesetzt** im Ausbau-Prototyp; in der empfohlenen Linie ab 1b nur das Folgemodul [A], Entscheidungspaare und Lagen **zurückgestellt** (Stufe 4) | [05 §8](05_ABENTEUER.md), [04 §8](04_GILDENBRETT.md) |
| Abweichungen von der Nutzerdiskussion begründen | **umgesetzt** (Abschnitt unten) | dieses README |
| Bericht auf main, keine Produktimplementierung | **umgesetzt**; Produktimplementierung **zurückgestellt** (nicht beauftragt). Vor einer Integration steht die gesonderte Questabnahme; Stufe 1a ist mit der Testmodernisierung abzustimmen (Brett-Stub) | [06 §2](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md) |

## Die sechs Fragen der Ergänzung

| Frage | Antwort | Stand |
|---|---|---|
| Was muss das Modell kreativ erzeugen? | Am Brett kein Pflichtfeld. Stimme der Aushänge im Lesezug; Szenen, Figuren, Komplikationen; ab 1b die Ausgestaltung der Engine-Rahmen. Module schreibt ein Autor offline. | **geprüft** ([07 §2](07_VEREINFACHUNG.md)) |
| Was kann die Engine ableiten? | Alle mechanischen Felder. Vier Ableitungen sind neue Formeln (Questlevel, Anzahl, Lohn im Band, Questtyp); vier Produktlücken L1–L4. | **umgesetzt** im Prototyp (`auftrag.mjs`, 784 abgeleitete Aufträge; [07 §2](07_VEREINFACHUNG.md), [07 §4](07_VEREINFACHUNG.md)) |
| Welche JSON-Felder sind unnötig? | Mit Stimme N entfällt das Brett-JSON. Heute sind 51 von 109 Antwortfeldern ableitbar und 43 redundant; 57 von 98 Reparaturen betrafen erfundene Felder. | **geprüft** ([07 §2](07_VEREINFACHUNG.md), [07 §6](07_VEREINFACHUNG.md)) |
| Welche Regeln werden überflüssig? | Brettprompt (13.403 Zeichen), ≈ 82.600 Zeichen Brett-Code mit Reparaturschleife, 5 von 9 Planerregeln, 19 von 31 Kernregeln, Altvertragsregeln in Extractor, Planner und Erzählervertrag; Lorebook #28 von 1.077 auf 220 Zeichen (rollierende Fassung; zum Tagesbrett passt ein ungeprüfter Vorschlag mit 237) | **geprüft**; Altvertragsregeln fallen in Stufe 0, Brettprompt und Brett-Code in Stufe 1a ([07 §6](07_VEREINFACHUNG.md)) |
| Wenige gemeinsame Bausteine? | Ja: drei für das Brett (1a), sechs für Abenteuer (1b), vier davon gibt es im Produkt schon | **umgesetzt** im Prototyp ([03 §1](03_ERFUELLUNGSKERN.md), [07 §3](07_VEREINFACHUNG.md)) |
| Weniger ungültige Generierungen und Reparaturen? | Am Brett vollständig: kein Aufruf, also kein ungültiges Brett. Restfehler: Die Prosa kann der Karte widersprechen; dafür bleiben die Wächter. | **umgesetzt** im Prototyp; Restfehler **offen** (nur im Spieltest messbar) ([07 §2](07_VEREINFACHUNG.md)) |

## Wo der Bericht von der Nutzerdiskussion abweicht

Die [Nutzer-GPT-Diskussion](../DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215.md) war Eingabe, kein Plan. Hier weicht der Bericht ab, setzt eine eigene Reihenfolge oder hält einen Punkt ausdrücklich ein:

| Diskussion | Bericht | Begründung |
|---|---|---|
| Übrige Angebote „wesentlich freier und kreativer“ (§2.1) | erst mit Stufe 1b; 1a ist 100 % Kampf | 1a behebt zuerst Wartezeit und Reparaturen. Kreativ ohne Modellaufruf am Brett geht nur mit Rahmen und Modulen, und die brauchen Bausteine, die 1a noch nicht hat ([06 Nr. 1](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)). |
| Level „deutlich zufälliger“, F von 1 bis 12/13 (§2.4) | keine Zufallsstufe; Questlevel = Untergrenze des Fensters der Population, in F also nur 1, 4, 5, 8 oder 12 | Die Diskussion verlangt selbst, dass die echte Schwierigkeit nachvollziehbar ist. Die Spanne kommt aus den Daten: über 4 Stufen bei 68–95 % der F-Bretter. Die Stufenwerte sind Entscheidung Nr. 6. |
| Einstieg „unter Level 5, also Level 1–4“, „Kein fest erzwungener Level-1-Wolf“ (§2.4) | Fensterobergrenze ≤ 4, schwächster Körper zuerst; Empfehlung, den ersten Kampf auf ein Tier zu begrenzen. Folge: Der Startauftrag ist je Halle immer dieselbe Art (river slime, slate crow oder honey fox, Fenster L1–3, Questlevel 1). | Kampfprobe mit dem Produktcode: gegen eine Gruppe river slimes stirbt L1 in 17–19 %. Die Diskussion sagt selbst: „Ein niedriges Level allein macht eine große Gruppe nicht zu einem fairen Einstieg.“ Die feste Startart folgt aus P1 (schwächster Körper zuerst); eine abwechselnde Startwahl ist nicht geprüft ([04 §2.2](04_GILDENBRETT.md), [06 Nr. 11](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)). |
| vorgefertigte Questgeschichten „neben dynamisch generierten Aufträgen“ (§2.3) | dynamisch heißt hier: von der Engine aus Daten. Kein Modell erzeugt zur Laufzeit Aufträge. | Ergänzung „Architekturvereinfachung“: Das Modell erzählt, die Engine verwaltet. Der Kreativaufruf K bleibt Reserve ([07 §5](07_VEREINFACHUNG.md)). |
| Rettung, Eskorte, Lieferung als Richtungen (§2.3, Beispiel §2.4) | Geleit und Rettung erst mit Stufe 2; Bergung einer Sache ab 1b | Lieferungen scheiterten an Empfängern und Orten als Freitext (Run 11: 0 Quittungen, 13 Ablehnungen; [01 §3](01_BESTAND_UND_LEHREN.md), C3, C12). Geleit lief bisher nur in Tests. Personen als Ziel brauchen feste IDs (Bühnengesetz) und eine Kanonentscheidung (Nr. 17). Stufe 2 bekommt einen eigenen natürlichen Test. |
| RECOVER nicht ungefragt wieder aktivieren (§2.3) | Vorschlag, RECOVER ab 1b als Zustand bei der Abgabe wieder anzuschalten | als Entscheidung Nr. 14 vorgelegt. Die 1b-Zahlen für Angebote ohne Kampf setzen sie voraus; ohne Bergung sind es in F und E 0 %, erst Stufe 2 bringt in F 35 % (Geleit 33 %, Modul 2 %) ([E10](arbeitsnotizen/E10_NACHMESSUNG.md)). Die Bindungsfehler entstanden bei erzählten Funden; das Bühnengesetz setzt die Sache mit fester ID. |
| Räumung „soll grundsätzlich zur Verfügung stehen, wenn ein entsprechendes Dungeonziel im aktuellen Zyklus tatsächlich räumbar ist“ (§2.1) | nur im Umkreis der Halle: in Rang F bis Ring 2. Asterhall hat in F deshalb nie eine Räumung, weil Glimmerdeep und Singing Seam erst in Ring 3 liegen. | „räumbar“ ist als „räumbar im Umkreis der Halle“ gelesen [Einschätzung]. Der Radius ist ein Datenwert je Rang (Nr. 4) und lässt sich ändern ([06 Nr. 4](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)). |
| „Fünf Angebote … keine neue feste Quote für jede Questfamilie“ (§2.1) | eingehalten mit Einschränkung: keine Quote je Questfamilie; die Brettgröße bleibt in Rang F beim Tagesbrett aber 5 wie im Produkt (`board.size`), und in 1b ist dort immer genau ein Platz ein Abenteuer (rollierend 3.588 von 3.600) | Ob die Größe schwanken soll, ist eine Spieltestfrage ([06 Nr. 2](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)). |
| Abgabe und Vergütung bleiben erhalten (§2.2) | eingehalten: ein Zahlweg, Abgabe im Hallennetz wie heute | Entscheidung Nr. 13 schlägt keine Änderung vor. |

Abweichungen von der eigenen ersten Fassung (Build .292) stehen in [06 §1](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md) unter „Was aus der ersten Empfehlung wird“. Die wichtigsten: Tagesbrett statt rollierendem Brett, vier statt neun Planerregeln, 11 Kernsätze statt eines neuen Kerns.

## Prüfstand

Alle Zahlen vom 15.12.2026, offline gemessen [M].

| Prüfung | Ergebnis |
|---|---|
| volle Prototyp-Suite: `node --test kern/*.test.mjs brett/*.test.mjs abenteuer/*.test.mjs tools/autopilot.test.mjs schlank/*.test.mjs` in [`prototyp/`](prototyp/README.md) | 819 Tests, 787 bestanden, 0 fehlgeschlagen, 32 todo (bekannte Befunde des Kerns v2.2) |
| davon `schlank/` (empfohlene Linie) | 84 von 84 bestanden |
| davon Abenteuermodule mit Angriffstests (`abenteuer/`); Autopilot | 556 Tests, 544 bestanden, 12 todo; Autopilot 25 von 25 Modulen |
| dieselbe Suite im zusammengestellten Ordner, ohne .295-Checkout / mit `A295` | 783 bestanden und 4 mit Grund übersprungen / 787 bestanden; je 0 fehlgeschlagen |
| Brettsimulation `schlank/statistik.mjs`, Rang F und E, Tagesbrett und rollierend, je 6 Hallen × 20 Saaten × 30 Tage | 0 Verstöße gegen die Planerregeln |
| Abenteuerplatz `schlank/statistik1b.mjs`, auch mit E-Radius 4 und ohne Bergung ([E10](arbeitsnotizen/E10_NACHMESSUNG.md)) | F 1b: 3.600 von 3.600 Brettern mit 5 Aushängen und genau einem Abenteuer; 0 Verstöße |
| Robustheit der Zählung, 3 Hallenpaare × 20 Saaten × 30 Tage (falsches oder fehlendes pop, Nachbarteilgebiet, verspätete Erneuerung, bis zu 3 Verträge) | 947 wahre Erfüllungen, 0 falsche, 0 nicht erkannte; der Kern mit genauer Population: 41 falsche, 500 nicht erkannte |
| Demo `Schlankes-Brett.html` mit Playwright | 48 Schalterkombinationen, 504 Kartenklicks, 936 Probeknöpfe, 240 Reiterwechsel, 8 Störknöpfe: 0 Konsolenfehler, 0 Netzanfragen; Brett und Probe gleich wie in Node ([E9 §3, §8, §11](arbeitsnotizen/E9_DEMO.md)) |
| Gesamtkritik [E8](arbeitsnotizen/E8_BERICHTSKRITIK.md) und Gegenprüfung [E9](arbeitsnotizen/E9_DEMO.md) | Zahlenstichproben mit Nachlauf, alle Produktverweise im Prototyp gegen .295 gelesen, Linkprüfung |
| Produkttests | nicht ausgeführt; das Produkt wurde nur gelesen |

## Sorgfalt und Grenzen

- **Der Prototyp ist ein Modell, kein Produktcode.** Er nimmt Engine-Ereignisse an, wie sie die Produkt-Engine liefern würde. „0 Verstöße“ und „0 falsche Erfüllungen“ sind Selbstkonsistenz der Simulation, kein Produktbeweis. Gegen eine echte Erzählung ist nichts getestet.
- **Offline heißt: Spielwert ungemessen.** Ob die Stimme N, die Engine-Rahmen und die Wiederholungsraten sich gut anfühlen, zeigt nur ein natürlicher Spieltest mit Modellaufrufen. Dafür braucht es eine eigene Freigabe ([06 §2.6, §5](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)).
- **Brettmessungen stammen aus älteren Builds.** Wartezeit und Reparaturen sind auf .276 bis .290 gemessen. Brettprompt und Prüfungen sind in .295 unverändert; einen Lauf auf .295 gibt es nicht.
- **Produkttests liefen nicht.** main meldet für .295 `test:release` 5.141 von 5.141 ([Umsetzung .295](../AVERETH_LEBENDIGE_WELT/06_UMSETZUNG.md)). Diese Forschung hat das Produkt nur gelesen.
- **Weltdaten:** Der Planer liest Teilgebiete, Populationen, Landschaftsprofile, Dungeons und Etagen aus .295 ([`prototyp/data/`](prototyp/data/README.md)). Die Abenteuermodule wurden auf den älteren 3C-Daten geschrieben; alle fünf Module der Stufe 1b müssen auf .295 umgehängt werden ([05 §3](05_ABENTEUER.md)).
- **Zeilenangaben** zum Produkt beziehen sich auf .295 (A0 `c7958ede`). Die Gesamtkritik hat 47 Stichproben gegen Quelle oder Nachlauf geprüft und falsche Angaben behoben ([E8](arbeitsnotizen/E8_BERICHTSKRITIK.md)).
- **Lücken in Rang E:** Alderwatch und Crownheart haben auch mit Radius 4 keine Bergungsstätte; dort hat E 1b kein Angebot ohne Kampf ([E10](arbeitsnotizen/E10_NACHMESSUNG.md)). Der Ausbau-Planer kann in Rang E dieselbe Jagd zweimal zeigen (36 von 3.120 E-Brettern, etwa 1,2 %), weil seine Kampfgarantie die Wiederholungssperre umgeht; der empfohlene Planer hat diese Garantie nicht und zeigt keine Art doppelt (Nr. 3, [E11 §3](arbeitsnotizen/E11_PAKET.md)).
- **Das Ideenregister wurde nicht geändert.** Vorschläge stehen in [06 §4](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md).

## Wie der Bericht entstand

1. **Erste Runde auf .292:** Bestandsaufnahme (R1–R8), fünf konkurrierende Entwürfe mit Richterbewertung, ein Ausbau-Prototyp mit Erfüllungskern v2.2, Planer, 25 Abenteuermodulen, Red Teams und Autopilot.
2. **Ergänzung „Architekturvereinfachung“:** Prüfung des Bestands auf .295 (V1–V4), schlanker Prototyp (E1, E2), Kernaudit und Streichliste (E3, E4), unabhängige Kritik (E5), daraus die [SYNTHESE](arbeitsnotizen/SYNTHESE.md) als bindende Linie.
3. **Angleichung und Abenteuerplatz:** Zählung wie im Produkt, Startregel mit Kampfprobe, Ringe bis R4, Tagesbrett (E6); Abenteuerplatz mit Fähigkeitsfilter (E7); Gesamtkritik mit Stichproben, Linkprüfung und Abdeckungstabelle (E8); Demo und Benennung mit Gegenprüfung (E9).
4. **Endprüfung und Revision:** alle Zeilenverweise gegen .295 und den Prototyp nachgezogen; README, Paket und Abdeckung unabhängig geprüft; daraus Nachmessung für Rang E mit Radius 4 und Stufe 1b ohne Bergung (E10), Paketreparaturen (E11) und eine Kapitelrevision.

Bau und Text wurden in vier Runden unabhängig gegengeprüft (E5, E8, E9 §11 und die Endprüfung). Deren Befunde sind behoben oder als offen benannt.
