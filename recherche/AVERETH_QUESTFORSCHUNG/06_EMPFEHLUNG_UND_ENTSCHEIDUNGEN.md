# 06 · Empfehlung und offene Entscheidungen

Grundlage ist Produkt .295 (A0 `c7958ede`, nur gelesen) und main `c4b91557`. Die verbindliche Linie steht in [SYNTHESE](arbeitsnotizen/SYNTHESE.md). Die Herleitung steht in [Kapitel 07](07_VEREINFACHUNG.md).

**Kennzeichen:** [M] gemessen (Skript oder Test), [Q] gegen Quelle gelesen, [S] Schätzung, [A] Annahme des Prototyps. Produktstellen stehen als Text, zum Beispiel guild.js:368-397.

**Was sich gegenüber der ersten Fassung geändert hat.** Die erste Fassung entstand auf Build .292 (A0 `2d6d393d`) vor der Nutzerergänzung „Architekturvereinfachung“. Diese Fassung ersetzt sie:
- Die Empfehlung folgt dem Grundsatz der Ergänzung (§1).
- Der Stufenplan 0–8 wird zu 0 / 1a / 1b / 2 / 3 / 4 (§2).
- Die Entscheidungen sind neu nummeriert. Nr. 1–10 entsprechen SYNTHESE §5 und den Verweisen in [04](04_GILDENBRETT.md) und [07](07_VEREINFACHUNG.md). Wo die alten Fragen F1–F19 geblieben sind, steht §3.5.

## 1 · Empfehlung in Kürze

> **Die Engine wählt, bindet, prüft und zahlt. Das Modell erzählt.**

1. **Kein Brettaufruf.** Ein Planer soll das Brett aus den Weltdaten von .295 anlegen. Er hat vier Regeln: erstes Brett, Räumung, Auffüllen bis etwa fünf, Angebotswechsel. Die Spielerstufe ist kein Eingang. Es gibt keine Quote je Questfamilie. Die Brettgröße bleibt in Rang F bei 5 wie im Produkt (`board.size`), in Rang E mit Radius 4 sind es im Mittel 4,78 (3–5) [M, E10 §5]. Ab Stufe 1b ist ein Platz ein Abenteuerplatz, der in Rang F beim Tagesbrett immer belegt ist (3.600 von 3.600; rollierend 3.588 von 3.600) [M, E10 §5] ([04](04_GILDENBRETT.md)).
2. **Vom Produkt aus erweitern.** Das Produkt hat schon vier gemeinsame Bausteine: DEFEAT, CLEAR, REACH und RECOVER (contract_terms.js:29). Sie sollen erweitert werden, statt einen neuen Kern zu portieren. Der Kern v2.2 mit 31 Regeln bleibt Prüfstand und Ausbaukatalog. Ins Produkt sollen 11 Kernsätze kommen ([03](03_ERFUELLUNGSKERN.md)).
3. **Erst Stufe 1a, direkt danach 1b (Vorschlag Nr. 1).**
   - **1a** ist das Engine-Brett mit ERLEGEN, RÄUMEN und STELLEN an einer Etage. Es beseitigt den Brettaufruf, heute im Median 82 s je Brett. Der erzählte Lesezug bleibt.
   - **1b** ist der Abenteuerplatz. Er bringt Abenteuer und Angebote ohne Kampf. Die Angebote ohne Kampf kommen in 1b ganz aus dem Rahmen Bergung. Sie setzen voraus, dass RECOVER als BRINGEN-Sache wieder angeschaltet wird (Nr. 14 B). Ohne Bergung hat 1b in Rang F 0 % Bretter mit einem Angebot ohne Kampf; erst Stufe 2 bringt 35 % (Geleit 33 %, Modul 2 %) ([E10](arbeitsnotizen/E10_NACHMESSUNG.md) §4.1) [M].
   - 1a allein ist **nicht** kreativ. Es liefert die alte Zusammensetzung aus Räumung und Jagden.
4. **Neue Regeln über Stufe 1b hinaus nur mit Bedarfsnachweis.** Das gilt für jede neue Regel der Stufen 2 bis 4: Ein Rahmen oder ein freigegebenes Modul nutzt die Regel in einem Vollweg, und ein Spieltest kippt ohne sie. Vorher läuft die einfachere Variante gegen die Tests (E3 §3).
   - Stufe 1b selbst begründet der Auftrag: freiere Angebote, nicht nur Kampf. Ihre Bausteine haben Vollwege in Rahmen und Modulen ([E7](arbeitsnotizen/E7_ABENTEUERPLATZ.md) §2, §4).
   - Vor Stufe 2 steht ein natürlicher Spieltest von 1a und 1b.
   - Die Lohnanteile der Rahmen (0,8 · 0,5 · 0,4 · 0,3) sind eine Annahme [A].

Ein **Vollweg** ist ein vollständiger Lösungsweg von der Annahme bis zur Abgabe. Ein **Rahmen** ist ein kleiner Engine-Vertrag `{rahmen, ort, ziel}`, den der Erzähler ausgestaltet (Kopfgeld, Bergung, Einstieg, ab Stufe 2 Geleit). **Kopfgeld** heißt nur der Rahmen gegen ein Tier im Freien (STELLEN im Freien). Die Karte für den Kopf einer Etage (STELLEN-Etage) heißt in der Demo **Stellung**.

### Die Gründe

| Grund | Zahl | Quelle |
|---|---|---|
| Das Brett ist heute ein großer Wartepunkt, meist der erste der Kampagne. | Median 82 s je Brett auf der Nutzerroute (15 Anlässe ab .276), höchstens 190 s; im Harness brauchten 46 % von 212 Brettanlässen einen zweiten Aufruf, 5,7 % endeten ohne Brett (Nutzerroute: 6 von 15 und 0) [M] | [V4](arbeitsnotizen/V4_BRETTLAEUFE.md) §0, §2.2 |
| Ohne Brettaufruf steht das Brett sofort fest. Der erzählte Lesezug bleibt; seine Eingabe wird kürzer (N-Block ≈ 2.400 statt ≈ 4.240 Zeichen), wie lange er dann dauert, ist ungemessen. | Planer im Mittel 0,23–0,34 ms je Brett, je nach Maschine, p95 0,51 ms (Rang F, Tagesbrett) [M, Prototyp] | [E6](arbeitsnotizen/E6_ANGLEICH.md) §7, [E8](arbeitsnotizen/E8_BERICHTSKRITIK.md) §2 Nr. 11 |
| Die Fehler liegen in den Verwaltungsfeldern, nicht im Text. | 57 von 98 Reparaturen wegen erfundener Zusatzfelder; 47 Ablehnungen wegen Levelfenster, 28 wegen zu starker Einstiegsgegner; **0** wegen Titel, Auftraggeber oder Anlass [M] | V4 §0, §4.2 |
| Zählen wie das Produkt ist robust. | 0 falsche und 0 nicht erkannte Erfüllungen bei 947 wahren. Der alte Prototypkern mit exakter Population: 41 falsche, 500 nicht erkannte (52,8 %) [M] | E6 §8 |
| Kreativität kommt erst mit 1b. | 1a: 100 % Kampf. 1b in Rang F: 100 % der Bretter mit genau einem Abenteuer, 34 % mit einem Angebot ohne Kampf. Die 34 % kommen ganz aus dem Rahmen Bergung (1.228 von 1.228 Brettern) und setzen Nr. 14 B voraus; ohne Bergung 0 % [M] | [E7](arbeitsnotizen/E7_ABENTEUERPLATZ.md) §5.1, E10 §4.1, §5 |
| Weniger Regeln, weniger Befunde. | 31 Regeln → 11 Kernsätze; 84 % der 68 Kernbefunde kamen aus BRINGEN und Ausbaumerkmalen, nicht aus der Grundmechanik [M] | [E3](arbeitsnotizen/E3_KERNAUDIT.md) §0, §4 |

**Grenze:** Die Brettmessungen stammen aus Läufen auf den Builds .276 bis .290. Prompt und Prüfungen sind in .295 unverändert (V1, Einordnung). „0 Verstöße“ und „0 falsche Erfüllungen“ sind Selbstkonsistenz der Simulation, kein Produktbeweis (SYNTHESE §7).

### Was das Modell tut und was nicht

Die erste Fassung sagte: „Nicht empfohlen: Generierung durch ein Modell zur Laufzeit.“ Das war zu grob. Genauer:

| | Aufgabe des Modells | Beleg |
|---|---|---|
| **nein** | Verwaltungsfelder: Ort, Art, Fenster, Stufe, Anzahl, Lohn, Bedingung. Kein eigener Brettaufruf. | SYNTHESE §1, V1 §2 |
| **ja** | Stimme der Aushänge im ohnehin laufenden Lesezug (Variante N). Die Karte trägt die Datentexte. | [07 §5](07_VEREINFACHUNG.md) |
| **ja** | Szenen, Figuren, Komplikationen (QUEST FRICTION bleibt) und Lösungswege im Spiel | [E4](arbeitsnotizen/E4_STREICHLISTE.md) §4 |
| **ja, ab 1b** | Engine-Rahmen ausgestalten: Kopfgeld, Bergung, Einstieg | E7 §4 |
| **offline** | Hilfe beim Schreiben von Modulen. Jedes Modul besteht dieselben Pflichttests, Angriffstests, den Autopiloten und den Lint wie ein handgeschriebenes. | [05 §10, §14](05_ABENTEUER.md) |
| **Reserve** | Variante K: ein schlanker Kreativaufruf für Titel, Auftraggeber und Anlass. Nur mit Cache, Texten im Log, totalem Parser und ohne Reparaturaufruf. | SYNTHESE §3 |

### Was aus der ersten Empfehlung wird

| Erste Fassung (.292) | Jetzt |
|---|---|
| D5-Kern als Unterbau: vier Prüffragen, Bühnengesetz, Erfüllbarkeit, ein Zahlweg | Kern v2.2 bleibt Prüfstand und Ausbaukatalog. Ins Produkt sollen 11 Kernsätze kommen, als Erweiterung von objectives.js und contract_terms.js. |
| deterministisches Brett ohne Modellaufruf (F2 C) | bestätigt und gemessen (Gründe oben) |
| Planer mit Plätzen E/R/K/F/S, Spreizung, Frische, Seltenheitsquote | vier Planerregeln und ein Abenteuerplatz. Spreizung, Frische 6 Tage, Seltenheitsquote 20 % und `kampfSoll` 2 entfallen. |
| Rahmen für den Alltag, Module für Höhepunkte | Abenteuerplatz mit Fähigkeitsfilter (1b). In Rang F kommen 93 % der Abenteuer aus Rahmen, 7 % aus Modulen [M]. |
| leichte Lagen als Kampagnengedächtnis | Stufe 4, nur mit auslösendem Modul |
| „0,09 ms statt 55 s“ | historisch (Ausbau-Planer auf .292, 12 Hallen). Heute: Planer 0,23–0,34 ms im Mittel; der Brettaufruf mit 82 s im Median entfällt. Der erzählte Lesezug bleibt. |

## 2 · Stufenplan

Der Plan ersetzt den alten Stufenplan 0–8 (SYNTHESE §4). Jede Stufe ist einzeln nutzbar und messbar.

**Die alte Stufe 0 „Prüfbasis“ ist erledigt.** Sie verlangte, `test:release` wieder grün zu bekommen. main `c4b91557` meldet für .295 (`c7958ede`) 5.141 von 5.141 bestandenen Tests ([Umsetzung .295](../AVERETH_LEBENDIGE_WELT/06_UMSETZUNG.md)). Die Produkttests liefen in dieser Forschung nicht.

### 2.1 Übersicht

| Stufe | Inhalt | wirkt auf | Aufwand grob [S] |
|---|---|---|---|
| **0** | Streichungen ohne neue Architektur (S0) | Promptgröße, Altlasten | klein |
| **1a** | Engine-Brett: Planer, ERLEGEN, RÄUMEN, STELLEN-Etage, Stimme N | Wartezeit, Reparaturen, Zuverlässigkeit | mittel |
| **1b** | Abenteuerplatz: Rahmen und Module, Bühnengesetz, Ausgang e2 | Kreativität, Angebote ohne Kampf (diese nur mit Nr. 14 B) | mittel |
| **2** | Geleit auf den Eskortenrouten des Atlas | Brief §4 und §5 | mittel bis groß |
| **3** | Lösungswege: Tabu, WAHL ohne Preis, `nach` | Entscheidungen | klein bis mittel |
| **4** | Sonderformen, je nur mit auslösendem Modul | Rest | je Merkmal klein |

Der Aufwand ist eine grobe Einschätzung. Zeilenzahlen aus dem Prototyp sind Prototypmaß, kein Produktmaß. Zwischen Stufe 1b und Stufe 2 steht ein natürlicher Spieltest von 1a und 1b (§1 Nr. 4).

### 2.2 Stufe 0 · Streichungen (S0)

- **Inhalt:** Erfüllungsregeln, die im unterstützten Pfad nur noch Altverträge bedienen, fallen weg. Voraussetzung ist, CONTRACT_SINCE anzuheben (runtime.js:109, eine Zeile). Die Pre-Beta-Regel erlaubt das ([Arbeitsweise](../../01_ARBEITSWEISE_GPT_CODEX.md), „Spielstände vor der Beta“).
- **Wirkung je Aufruf** [M, E4]: Extractor −3.086 Zeichen, Planner −976, Erzählervertrag −779 (dazu ≈ −270 in QUEST FRICTION), Brettprompt −437.
- **Code** [M, E4]: questClaim und finishReady (13.122 Zeichen), private_jobs.js (3.970), Questzweig von journeyWork (4.168). E4 stuft auch recovery.js (6.153) als S0 ein. Vorschlag: es erst zusammen mit Entscheidung Nr. 14 streichen oder umbauen, weil Stufe 1b BRINGEN-Sache braucht.
- **Tests:** `test:release` bleibt grün. Der Replay-Korpus darf nur in den gestrichenen Altpfaden abweichen.

### 2.3 Stufe 1a · Engine-Brett

- **Inhalt:**
  - Planer mit vier Regeln aus .295-Daten (Prototyp [`brett.mjs`](prototyp/schlank/brett.mjs), 63 Zeilen).
  - Bausteine ERLEGEN (zählt wie das Produkt), RÄUMEN, STELLEN an einer Etage ([`auftrag.mjs`](prototyp/schlank/auftrag.mjs), [`kern.mjs`](prototyp/schlank/kern.mjs)).
  - Stimme N. Erzählerregeln T1 (244 Zeichen) und T3 (175). Lorebook-Eintrag #28 wird T5 (statt 1.077 Zeichen: 220 in der rollierenden Fassung, 237 in der Fassung zum Tagesbrett, diese ungeprüft). T steht für die neuen Mindesttexte in [07 §6.8](07_VEREINFACHUNG.md).
- **Es entfällt** [M, E4]: der Brettprompt (13.403 Zeichen je Aufruf), ≈ 82.600 Zeichen Brett-Code mit Prüf- und Reparaturschleife, `board_availability` und `board.failed`. Dazu Extractor −677, Planner ≈ −300, Erzählervertrag −610 im Saldo, Lorebook −857 (T5 rollierend; zum Tagesbrett −840) und −168, Inhaltsdateien −1.814.
- **Wirkung** [M, Prototyp]: Das Brett braucht keinen Aufruf und keine Reparatur. Die Zusammensetzung bleibt alt: 75 % 1 Räumung + 4 Jagden, 17 % 5 Jagden, 100 % Kampf (E6 §7).
- **Produktlücken** ([04 §12](04_GILDENBRETT.md)):
  - L1 Atlas-Ortszeile beim Aushang.
  - L2 regionale Dungeons für die Gilde. Ohne L2 sind 10 von 13 Dungeonwurzeln nicht aushängbar.
  - L4 Lohnbänder als Zahlen.
  - L3 Ring und Weg als Datenfeld (optional).
  - `machbar` am Aushang, das STELLEN-Prädikat und ein vollständiges Kill-Ereignis mit Level, Alter und Kampfende.
- **Tests:**
  - Die Prüfliste des Prototyps als Produkttests: `machbar`, Zählung, Zuteilung, Zahlweg, Determinismus.
  - Gegenprobe von huntAllocation auf echtem Zustand. Zählgebiet gegen einen materialisierten Zustand (E6 §12).
  - Kampfprobe des Startauftrags mit der Begegnungsfabrik des Produkts.
  - Natürlicher Spieltest (braucht Modellaufrufe und Freigabe): Wartezeit, Länge des Lesezugs, Prosa gegen Karte (Ziel 0).
  - **Abstimmung mit der Testmodernisierung** [Q]. Der [Projektstand](../../03_AKTUELLER_PROJEKTSTAND.md) auf main (Z. 3) sagt: „Die Testmodernisierung liegt getrennt auf `experiment/test-modernisierung`. Integration erst nach gesonderter Questabnahme.“ Der [Abschluss Phase I](../AVERETH_TESTKONSOLIDIERUNG/08_ABSCHLUSS_PHASE_I.md) beschreibt den Brett-Stub (Z. 40): „Der allgemeine lokale Board-Stub liefert zweimal eine leere Liste. `board.failed` wird in Aufnahme und Wiedergabe sichtbar“. Seine Checkliste verlangt nach der Questabnahme (Z. 63): „Gildenproben gegen das neue Brett ersetzen oder anpassen.“ Stufe 1a beseitigt `board.failed` und den Brettaufruf. Damit wird der Stub unnötig. Das ist vor der Integration mit der Testmodernisierung abzustimmen.

### 2.4 Stufe 1b · Abenteuerplatz

- **Inhalt:**
  - ERREICHEN nur als Auslöser, nie als ganzer Auftrag.
  - BRINGEN-Sache als Zustand bei der Abgabe.
  - STELLEN im Freien und Ausgang e2 für Bühnenwesen.
  - Einfaches Bühnengesetz: Nach dem Auslöser setzt die Engine die Wesen und Dinge des Vertrags mit fester ID an den Engine-Ort.
  - Fähigkeitsfilter über Bibliothek und Rahmen ([`brett1b.mjs`](prototyp/schlank/brett1b.mjs), 52 Zeilen).
  - Folgemodul: Ein Modul kann ein abgeschlossenes anderes voraussetzen (`voraussetzung`). Das ist eine einfache Planerprüfung beim Aushang [A, wie E7]. Entscheidungspaare und leichte Lagen bleiben Stufe 4 ([04 §8](04_GILDENBRETT.md), [05 §8](05_ABENTEUER.md)).
- **Wirkung** [M, E7 §5.1, [E10](arbeitsnotizen/E10_NACHMESSUNG.md) §3.1, §4.1, §5]. Je Spalte 6 Hallen × 20 Saaten × 30 Tage, Tagesbrett. Der Radius ist der größte Ring, aus dem ein Brett Aushänge zieht (Nr. 4).

| | Rang F | Rang E, Radius 4 (Vorschlag Nr. 4) | Rang E, bei Radius 2 |
|---|---|---|---|
| Bretter mit Abenteuer | 100 % | 100 % | 42 % |
| Bretter mit Angebot ohne Kampf | 34 % | 33 % | 15 % |
| dasselbe ohne Bergung (Nr. 14 A) | **0 %** | **0 %** | **0 %** |
| Herkunft | Rahmen 93 %, Module 7 % | Rahmen 100 % | Rahmen 100 % |
| gleiches Abenteuer binnen 7 Tagen | 23 % | 40 % | 68 % |
| Aushänge je Brett, Mittel (Spanne) | 5,00 (5–5) | 4,78 (3–5) | 1,55 (0–4) |
| spielbare Module (Vollwege), streng / mit Fassung als Planerwahl | 5 (7) / 6 (11) | 0 | 0 |

- **Angebote ohne Kampf hängen an der Bergung.** In Stufe 1b ist der Rahmen Bergung die einzige Quelle, in Rang F und in Rang E. Er braucht BRINGEN-Sache, also Nr. 14 B. Kein 1b-Modul ohne BRINGEN-Sache füllt den Platz, auch nicht mit Fassung als Planerwahl. Erst Stufe 2 bringt Angebote ohne Kampf über Geleit und Module: in F auf 35 % der Bretter ohne Bergung (Geleit 33 %, Modul 2 %), 51 % mit [M, E10 §4].
- **Rang E:** Alderwatch und Crownheart haben auch mit Radius 4 keine Bergungsstätte. Dort hat E 1b kein Angebot ohne Kampf, die übrigen vier Hallen haben 46–53 % [M, E10 §3.2].
- **Brettgröße:** In Rang F hat jedes Brett genau 5 Aushänge und in 1b genau ein Abenteuer (3.600 von 3.600 Brettern, Tagesbrett) [M, E10 §5].
- **Aufwand:** Zur Laufzeit etwa 200–250 Zeilen für Stufentabelle, Rahmen, Auswahl und Buch [S, E7 §9], dazu das Bühnengesetz. Alle 5 Module der Stufe 1b müssen auf Orte, Hallen oder Stufen von .295 umgehängt werden (E7 §3).
- **Produktlücken:**
  - STELLEN im Freien ist im Produkt nicht geprobt (03 §12).
  - Ob das Produkt nach `surrendered_to` den Urheber eines Todes speichert, ist vor e2 zu klären.
  - RECOVER ist heute ein erzählter Fund und pausiert; recovery.js wird neu bewertet.
  - Im Produkt gibt es einen Kern, nicht zwei Faltungen wie im Prototyp.
- **Tests:** Modultests (Pflicht, Red Team, Autopilot) und Lint der Bibliothek; Kernsätze 2–5 und 10 ([03 §2](03_ERFUELLUNGSKERN.md)); `abenteuerplatz.test.mjs` (13 Tests) und `statistik1b.test.mjs` (7 Tests, E10). Natürlicher Spieltest von 1a und 1b vor Stufe 2: Sind die Rahmen spielenswert, oder wirken sie wie das alte Aufsuchen (§5)? Zählt ein erzählter Doppelgänger nie?

### 2.5 Stufen 2 bis 4

| Stufe | Inhalt | Wirkung [M, E7] | Aufwand und Lücken | Tests |
|---|---|---|---|---|
| **2 · Geleit** | BRINGEN-Person: Ankunft am Halt, die Person lebt und folgt; Eskortenrouten des Atlas (journeyWork) | F: Angebote ohne Kampf 34 % → 51 %, ohne Bergung 0 % → 35 %. E bei Radius 4: 33 % → 62 % (E10). Module streng 5 (10 Wege), mit Fassung 9 (28) | Kern ≈ +50 Zeilen [Prototypmaß, E3 §4]; L3 mit Reisezeiten. Geleit lief bisher nur in Tests; Lieferungen scheiterten an Freitextempfängern ([01 §3](01_BESTAND_UND_LEHREN.md), C3, C12) | eigener natürlicher Test für Geleit, nach dem Spieltest von 1a und 1b |
| **3 · Lösungswege** | Tabu, WAHL ohne Preis, `nach` | streng 6 Module (11 Wege), mit Fassung 12 (39); Anteil ohne Kampf in F bleibt 51 % | ≈ +30 Zeilen [Prototypmaß] | einfachere Variante zuerst; Bedarfsnachweis |
| **4 · Sonderformen** | Wachbefehl, Frist, Einmalstätte, Teilstufe, `ausser`, Paare und Lagen, Fassungen (falls nicht schon Planerwahl) | 24 Module (73 Wege) | ≈ +95 Zeilen [Prototypmaß]; je Merkmal nur mit auslösendem Modul | je Merkmal Bedarfsnachweis |

### 2.6 Messpunkte für jede Stufe

| Messpunkt | heute | Ziel |
|---|---|---|
| Brettaufruf | Median 82 s je Brett (V4) | entfällt |
| Länge des Lesezugs (erzählter Zug beim Lesen des Bretts, mit N-Block ≈ 2.400 Zeichen) | ungemessen; eine Erzählung dauert heute im Median 24 s (V4 §2.2) | im Spieltest messen |
| Brettanlässe mit zweitem Aufruf | 46 % (V4) | 0 |
| Prosa nennt Zahl, Ort, Stufe, Lohn oder Bedingung anders als die Karte | ungemessen | 0 |
| Vorfälle der Fehlerklassen C1–C6 im natürlichen Test | [01 §3](01_BESTAND_UND_LEHREN.md) | 0 |
| Bretter mit Abenteuer, Bretter mit Angebot ohne Kampf | 1b-Prototyp F: 100 % / 34 % (mit Nr. 14 B; ohne Bergung 0 %); E bei Radius 4: 100 % / 33 % | im Spieltest bestätigen |
| Wiederholung binnen 7 Tagen | Tagesbrett F: Art 73–83 %, Abenteuer 23 %; E bei Radius 4: Abenteuer 40 % | Spielerurteil |
| Annahmequote je Platzart und je Rahmenart, Spielerurteil zum Brett und zu jeder Rahmenart | – | Spieltest (Risiko „Rahmen wie Aufsuchen“, §5) |

## 3 · Offene Entscheidungen

Jede Entscheidung nennt Optionen, Messung und eine Empfehlung. Die Empfehlungen sind Vorschläge für die gemeinsame Diskussion. Fett ist die empfohlene Option.

Es gibt 26 Entscheidungen. 12 davon stehen vor Stufe 1a (§3.1). Nr. 14 (§3.2, vor 1b) wird zusammen mit Nr. 1 besprochen: Ohne 14 B bringt 1b kein Angebot ohne Kampf (03 §12, E10 §4.1).
- Nr. 1–10 entsprechen SYNTHESE §5.
- Nr. 11–21 kommen aus [E6](arbeitsnotizen/E6_ANGLEICH.md) §12, [E7](arbeitsnotizen/E7_ABENTEUERPLATZ.md) §8 und den alten Fragen, die offen geblieben sind.
- Nr. 22–25 sind zurückgestellt, bis ihre Stufe kommt.
- Nr. 26 ist neu. Sie kommt aus der Endprüfung ([01 §6](01_BESTAND_UND_LEHREN.md) Nr. 7) und gehört vor Stufe 1a.

### 3.1 Vor Stufe 1a

| Nr. | Frage | Optionen | Messung | Empfehlung |
|---|---|---|---|---|
| **1** | Umfang des ersten Schritts | A 1a allein · B 1a und 1b zusammen | 1a: 100 % Kampf; 1b: 100 % mit Abenteuer, 34 % ohne Kampf (F) [M]. Die 34 % kommen ganz aus dem Rahmen Bergung und setzen Nr. 14 B voraus. Ohne Bergung hat 1b 0 % ohne Kampf, erst Stufe 2 bringt 35 % [M, E10 §4.1] | **1a zuerst**, weil es den Brettaufruf sofort beseitigt; 1b direkt danach. 1a nicht als „kreativ“ darstellen. Wer 1b mit „nicht nur Kampf“ begründet, setzt Nr. 14 B voraus. |
| **2** | Angebotswechsel | **A Tagesbrett wie im Produkt** (guild.js:2243-2246, ohne neue Regel) · B rollierend: ein Aushang hängt einen Takt (F 3, E 4 Tage) | A: 5,00 neue Aushänge je Tag, eine Art kehrt binnen 7 Tagen in 73–83 % zurück. B: 1,81–1,87 neue, 37–48 %. Abenteuer F 1b: 23 % gegen 7 %. Beide 0 Verstöße [M, E6 §7, E7 §5.3]. Brettgröße in F: 5 Aushänge auf 3.600 von 3.600 Brettern, in 1b davon genau ein Abenteuer; rollierend 16 Bretter mit 6 [M, E10 §5] | **A**; B erst nach einem Spieltest. Abenteuer folgen dem Schalter. Der Wortlaut des Lorebook-Texts T5 muss zum Tagesbrett passen (07 §6.8). Offen für den Spieltest: Soll die Brettgröße schwanken? Heute bleibt sie in F fest bei 5 (`board.size`, rules.json:559). |
| **3** | Bindung am Brett | **A je Art** (keine Art hängt zweimal) · B je Population | A: 0 % Doppelarten, B: 22–36 % (SYNTHESE §5). Gleiche Familie und Landschaft: F 0–6 %, E mit Ring ≥ 3 in Alderwatch und Crownheart 100 % [M, E6 §3] | **A**, nur als Anzeigeregel. Gezählt wird wie im Produkt, mit huntAllocation. Offen: Gilt die Bindung auch über Hallen hinweg? (7.714 Fälle in der Simulation, E6 §8) |
| **4** | Radius je Rang | A Ring ≤ 2 für alle Ränge · **B Datenwert je Rang** | E-Brett mit Ring ≤ 2: Alderwatch 0,01, Crownheart 0,00 Aushänge; mit Ring ≤ 4: jede Halle mindestens 4,36 [M, E6 §6]. Stufe 1b mit E = 4: 100 % der E-Bretter mit Abenteuer, 33 % ohne Kampf, Wiederholung 40 %, 4,78 Aushänge (bei Radius 2: 42 %, 15 %, 68 %, 1,55). Stufe 2 mit E = 4: 100 % / 62 % / 34 % [M, E10 §3.1] | **B mit F = 2, E = 4** (Vorschlag E6, nachgemessen in E10). Rang F bleibt davon unberührt. Lücke auch mit E = 4: Alderwatch und Crownheart haben in E 1b kein Angebot ohne Kampf (keine Bergungsstätte). Folge von F = 2: Asterhall hat in F keine Räumung, weil Glimmerdeep und Singing Seam erst in Ring 3 liegen. Das passt zum Wunsch „sofern räumbar“, wenn räumbar den Umkreis der Halle meint [Einschätzung]. Der Radius wählt nur aus, was am Brett hängt; er sperrt keine Reise. |
| **6** | Lohnbänder und neue Formeln | Lohnbänder als Zahlen statt Prosa (rules.json:538, :545). Neue Formeln: Questlevel = Fensteruntergrenze, Anzahl = Mittel der Gruppe, Lohn linear im Band, Jagd immer `standard` | E 15–17 zahlt 100–200 Gold, F 12–14 zahlt 350–600. Questlevel in F nur 1, 4, 5, 8 und 12 [M, 04 §3.2] | Bänder als Daten (Lücke L4). Ob E 15–17 weniger zahlen darf als F 12–14, entscheidet der Nutzer. Jagd = `standard` beantwortet die alte F9 (XP-Bremse) für Jagden; Typfaktoren erst nach Messung. |
| **7** | Sonderrollennamen als Gildenwissen (STELLEN-Etage) | A Karte nennt den Kopf, etwa „the Split Ear“ · B Karte nennt nur die Rolle | STELLEN sind 0–3 % der F-Aushänge [M] | keine Empfehlung der Forschung; die Wirkung ist klein |
| **8** | Völkerfilter (ENT-293/301) | A goblin-Arten bleiben jagdbar · B Planer filtert die 8 Populationen mit Anker goblin | grain imp oder hedge kobold hängen in jeder Halle aus ([04 §13](04_GILDENBRETT.md)). Der Blackgate-Start mit grain imp entfiel mit der neuen Startregel [M, E6 §4] | keine Empfehlung; Kanonfrage. Hängt mit Nr. 17 zusammen. |
| **9** | Stimme der Aushänge | **N** im Lesezug · O Hakenpakete (offline geschrieben) · K schlanker Kreativaufruf | N: kein Aufruf, N-Block im Mittel 2.392 Zeichen (17,8 % des heutigen Brettprompts). K: +40–52 s je Brett [S]. O: 78–92 % gleicher Haken binnen 7 Tagen [M, 07 §5] | **N**. O nur, wenn ein Spieltest fade Datentitel zeigt. K bleibt Reserve. Bestätigt zugleich die alte F2 C. |
| **11** | Startauftrag gegen Gruppen | A wie gebaut: Anzahl 1, Gruppe nach huntGroupSize · B Sortierschlüssel um Fensterobergrenze und größte Gruppe erweitern · **C ersten Kampf auf ein Tier begrenzen** | Gegen ein Tier gewinnt L1 immer. Gegen eine Gruppe stirbt er beim river slime (3 Hallen) in 17–19 %, bei slate crow in 1–3,5 %, bei honey fox in 0–1,2 %. B wählt nur in Ashbridge und Blackgate husk slime (0,1–0,8 %) [M, E6 §5] | **C** [Einschätzung]: Nur C sichert alle Hallen ab. Der Kanon verspricht schon „ein schwaches Level-1-Individuum“ (Kanon §6, Startbrett). Ob das Produkt für einen Auftrag mit Anzahl 1 eine Gruppe aufstellt, prüft die Umsetzung. |
| **12** | Nimmt eine Fremdräumung einen nicht angenommenen Räumungsaushang ab? (ändert ENT-344 / DQ1-B für Aushänge; alt F1) | A wie heute: Aushang bleibt mit Zyklusnotiz (guild.js:545) · **B abnehmen; angenommene Verträge bleiben und gelten ab der nächsten Instanz** · C wie B, plus Vorrangfrist für angenommene | Prototyp: `machbar` bei Aushang, Anzeige und Annahme; Tests `kern.test.mjs:156`, `brett.test.mjs:97` [M] | **B**, wie der Auftrag verlangt. Beim Tagesbrett wirkt es nur bis zum Abend. C wäre eine Reservierung gegen Kanon §7. |
| **13** | Wo wird ein Vertrag abgegeben? (alt F19) | **A Hallennetz wie heute** (`quest.turn_in` in jeder Halle, commands.js:2818-2874) · B nur in der aushängenden Halle · C Netz, aber Bühnenschritte an der Gilde nur in der aushängenden Halle | Die Red Teams der ersten Runde meldeten die Abgabe in einer fremden Halle als Angriff. Der schlanke Prototyp bildet den Abgabeort nicht ab; der Kern v2.2 prüft ihn ([03 §4](03_ERFUELLUNGSKERN.md)). | **A**. Spielerfreundlich und ohne Produktänderung. Den Ort der Tat verlangen die Abenteuer schon über ERREICHEN. |
| **26** | ENT-420 an die Produktzählung anpassen? (neu, aus der Endprüfung) | A Beschluss bleibt: besondere Aufträge behalten ihre konkrete Bedingung · **B anpassen: besondere Ziele einer Jagd zählen nach Familie und Landschaft wie der Code (huntWhyNot), nicht nach genauer Population** | Der Code zählt schon so: Die Population oder Stelle auf dem Aushang ist nur der Sichtungsort, „never a further condition“ (guild.js:577-591, huntWhyNot guild.js:368-397) [Q]. Robustheitssimulation: Zählung wie der Code 947 wahre Erfüllungen, 0 falsche, 0 nicht erkannte; genaue Population 41 falsche, 500 nicht erkannte (52,8 %) [M, E6 §8] | **Ja, B.** Es ändert sich der Registertext, nicht der Code. Einzelwesen mit fester ID (STELLEN, ab 1b) zählen weiter nach ihrer ID. Folge für den Registervorschlag Q-Zählung (§4). |

### 3.2 Vor Stufe 1b

| Nr. | Frage | Optionen | Messung | Empfehlung |
|---|---|---|---|---|
| **10** | Ausgang für Bühnenwesen | **e2**: Tötet Alaric ein Wesen, zählt immer diese Tötung, sonst der erste Ausgang (tot, geflohen, ergeben) · alt: Wortbruch-Regel (R6, R22) | Wortbruch erzeugte 9 Kernbefunde. e2 macht 5 offene Befunde grün; in der Szenenprobe 6 von 7 richtig [M, E3 §3] | **e2**. Folge: Eine Hinrichtung nach der Kapitulation zahlt den Kampfweg. Passt zu combat.js:511-512. |
| **14** | RECOVER als BRINGEN-Sache wieder an? (ENT-442, ENT-436, ENT-440, QUEST-16 bis QUEST-18; alt F4) | A Pause bleibt · **B ab 1b als Zustand bei der Abgabe**: ein Ding mit fester ID aus dem Bühnengesetz, nichts rastet vorher ein | Der Rahmen Bergung stellt 34 % der F-Abenteuer in 1b. Im vollen Filter bringt BRINGEN-Sache zusätzliche Wege, aber kein zusätzliches Modul [M, E7 §2.3, §5.1]. Die Bergung ist in 1b die einzige Quelle für Angebote ohne Kampf, in F und in E. Ohne sie: F 1b 34 % → 0 %, E 1b bei Radius 4 33 % → 0 %. Kein 1b-Modul ohne BRINGEN-Sache füllt den Platz, auch nicht mit Fassung als Planerwahl (Nr. 15 B). Erst Stufe 2 bringt in F auf 35 % der Bretter ein Angebot ohne Kampf (Geleit 33 %, Modul 2 %) [M, E10 §4] | **B**. Sie trägt die ganze Begründung von 1b als „nicht nur Kampf“ (Nr. 1). Mit A bringt 1b andere Formen (Kopfgeld, Einstieg, Module), aber kein Angebot ohne Kampf. recovery.js wird dabei neu bewertet, weil RECOVER heute ein erzählter Fund ist (E4). |
| **15** | Fassung als Planerwahl ab 1b? | A erst in Stufe 4 (SYNTHESE §2) · **B der Planer zieht die Fassung beim Aushang aus der Saat** | spielbare Module 1b: 5 → 6; Stufe 2: 5 → 9; Stufe 3: 6 → 12; 0 neue Kernzeilen [M, E7 §8] | **B**. Der Kern sieht nur einen Vertrag. |
| **16** | Abenteuerbibliothek: Umhängung, Umfang, Sprache, Gewichte (alt F15) | Module auf .295 umhängen oder nur direkt passende zulassen; Module je Halle; Sprache der Modultexte; Gewichte für Seltenheit | Alle 5 Module der Stufe 1b brauchen eine Umhängung. „Nur direkt“ heißt 0 Module in 1b. Module stellen 7 % der F-Abenteuer; Rang E hat kein Modul [M, E7 §3, §5] | Umhängung von ID und Region im Autorenprozess (Daten, kein Code). Stufenabweichungen (Startmodule L2 gegen leaf wolf 4–7) brauchen eine Kanonentscheidung. Gewichte offen bis zum Spieltest, keine Quote. Vorrang hätten Module für Rang E [Einschätzung]. Die alte Empfehlung „3 je Halle, Deutsch“ ist nicht neu geprüft. |

### 3.3 Später

| Nr. | Frage | Optionen | Messung | Empfehlung |
|---|---|---|---|---|
| **5** | Rang D und höher | A Brett leer · B alter Generator nur für D+ · C zuerst D-Daten | Es gibt keine Populationsdaten über L25; `welt295.json` hat 0 D-Populationen [M, E4 §0] | keine Empfehlung der Forschung. Einschätzung: C, weil B Brettprompt und Prüfschleife behalten müsste [S]. Entscheiden, bevor ein Spieler Rang D erreicht. |
| **17** | Personen als Vertragsziele (ENT-212; alt F3) | A Promptverbot bleibt · **B wie ENT-212**: Gesetzlose und Eidbrecher mit Kanoneintrag und gewaltfreiem Weg, anerkannte Völker geschützt · C frei | für 1b ohne Wirkung; Stufe 2: +1 Modul (name_zu_viel), Stufe 3: +2 (faehrmann, white_kilns), Stufe 4: 24 → 25 [M, E7 §2.2] | **B**, mit der Kanonentscheidung vor Stufe 2 |
| **18** | Rang E: Abenteuer zusätzlich statt ersetzend? Nur zu entscheiden, wenn Nr. 4 = A (Radius 2 auch in E) | A ersetzen wie in F · **B auffüllen als Datenparameter** (nur bei Nr. 4 = A) | Bei Radius 2: Stufe 2: 45 % → 62 % der E-Bretter mit Abenteuer, Größe 1,55 → 2,17. In 1b sinkt der Anteil dagegen auf 36 % [M, E7 §5.3, §8]. Bei Radius 4: mit und ohne Auffüllen 100 % mit Abenteuer. Auffüllen hebt in 1b „ohne Kampf“ von 33 auf 37 % und die Größe von 4,78 auf 5,00; aufgefüllt wird in 22 % der Bretter, fast nur in Glassmere und Asterhall [M, E10 §3.3] | Mit Nr. 4 = B entfällt der Anlass. Nur bei Nr. 4 = A: **B** ab Stufe 2. Sonst bleibt eine Feinfrage zu P3: Darf das Abenteuer bei 4 Aushängen den fünften Platz füllen, statt eine Jagd zu verdrängen? |
| **19** | Atlasmarker für gelesene, nicht angenommene Aushänge (ENT-485/488; alt F13) | A nur angenommene · **B kurz hervorheben** | setzt L1 voraus (Ortszeile beim Aushang) | **B**, wenn das UI es leicht zulässt |
| **20** | Räumungsstufe auf Ebenen mit einer Wache als Kopf (ENT-169; alt F8) | A L5 wie im Code · B L4 · **C nach dem Kopf der Ebene** | Jede F-Räumung ist L5, weil `spansFor` immer eine Bossspanne liefert (living.js:91-101, :1151-1157). Old Crown 1, Mossback 1 und Howling Cleft 1 haben einen Wachkopf L4 [M, 04 §3.4] | **C**. Unabhängig von dieser Architektur; 1a übernimmt den Produktwert. |
| **21** | Hallen in den Reichen ohne Halle (alt F14) | **A keine** · B eigene Hallen | 4 Dungeonwurzeln liegen dort; kein Brett hängt sie aus, und heute führt auch keines dorthin: Ringe enden an der Reichsgrenze (04 §6), Atlas-Geleitlinien verlangen beide Orte im selben Land (04 §7). Ein Zugang bräuchte reichsübergreifende Geleitlinien oder Module mit eigener Verankerung [M, 04 §3.4] | **A** jetzt; die vier Reiche bleiben damit vorerst ohne Gildenaufträge. B oder reichsübergreifende Geleitlinien mit einem Weltfachplan |

### 3.4 Zurückgestellt

Diese Fragen bleiben offen. Sie brauchen keine Antwort, bevor ihre Stufe kommt.

| Nr. | Frage (alt) | kommt mit | bisheriger Vorschlag |
|---|---|---|---|
| **22** | Wie werden Entscheidungen im Abenteuer getroffen? (F6) | Stufe 3 (WAHL ohne Preis) | Weltzustände; WAHL nur als getippter Befehl für echte Fragen der Gilde oder eines Gegners; keine Rätselmenüs |
| **23** | Zeit in Abenteuern und Lagen (F7; ENT-65, WELT-04/ENT-66) | Stufe 4 (Frist, Lagen) | Zeit schließt Wege, tötet nie; Lagen ohne Uhr |
| **24** | Lore gegen Engine: Kapitulation humanoider Kreaturen (F16) | Stufe 3 (Lösungswege) | Kapitulation für humanoide Kreaturen mit Fachplan. Bis dahin keine Verhandlungswege mit Kreaturen; der Rahmen Kopfgeld kennt nur „erlegt“ und „vertrieben“. |
| **25** | Örtliche Anliegen als Folgeauftrag nach ENT-82 (F17) | frühestens nach 1b; braucht Bühnenfiguren mit fester ID | ein „Gesuch“ aus Bühnenfiguren abgeschlossener Abenteuer; Folgen kehren als Modulgewicht zurück, nicht als Planerregel |

### 3.5 Was aus den alten Fragen F1–F19 wurde

| alt | Stand | jetzt |
|---|---|---|
| F1 Abnahme nach Fremdräumung | offen | Nr. 12 |
| F2 Brett ohne Modellaufruf | **beantwortet:** C bestätigt und gemessen (V4, E6) | Nr. 1 und Nr. 9 |
| F3 Personen als Vertragsziele | offen | Nr. 17 |
| F4 RECOVER wiederbeleben | offen, jetzt für 1b statt nach Stufe 4 | Nr. 14 |
| F5 Zahlt bloßes Aufsuchen? | **beantwortet:** ERREICHEN nur als Auslöser, nie als ganzer Auftrag (Brief §4, SYNTHESE §2). Registerfolge für ENT-85 in §4. | – |
| F6 Entscheidungen | zurückgestellt | Nr. 22 |
| F7 Zeit | zurückgestellt | Nr. 23 |
| F8 Räumungsstufe | offen, unabhängig | Nr. 20 |
| F9 XP-Bremse | **teilweise beantwortet:** Jagd immer `standard`, Questlevel = Fensteruntergrenze | in Nr. 6 |
| F10 Atlas als Engine-Inhalt | **beantwortet:** Teil von Stufe 1a (Lücken L1 und L3) | – |
| F11 Mehr räumbare F-Ziele | **veraltet:** „nur drei Dungeons“ galt für .292. .295 hat 13 Wurzeln mit 16 Etagen; Lücke L2 macht 10 davon aushängbar. Rest: Asterhall ohne F-Räumung (Nr. 4); Einmalstätten in Stufe 4. | – |
| F12 Jagdgutschrift für Arten und Gebiete | **beantwortet:** ERLEGEN zählt wie das Produkt nach Familie und Landschaft (E6 §2). Registerfolge für ENT-420: Nr. 26 | Kernsatz 6, Nr. 26 |
| F13 Atlasmarker | offen | Nr. 19 |
| F14 Hallen in Randgebieten | offen | Nr. 21 |
| F15 Autorenbudget und Sprache | offen, erweitert um Umhängung | Nr. 16 |
| F16 Kapitulation von Kreaturen | zurückgestellt | Nr. 24 |
| F17 Gesuch-Platz | zurückgestellt | Nr. 25 |
| F18 Arbeit im Rang E | **beantwortet durch .295:** Die E-Fenster stehen in den Landschaftsprofilen (18 Profile, 8 Familien, 04 §3.1). Offen ist nur der Radius. | Nr. 4 |
| F19 Abgabeort | offen, Empfehlung wie Produkt | Nr. 13 |

## 4 · Vorschläge für das Ideenregister

Diese Einträge sind **Vorschläge**. Das Register wurde nicht geändert. Nummern vergibt die spätere Entscheidung. Die Spalte „früher“ nennt den Vorschlag der ersten Fassung.

| Vorschlag | Inhalt | berührt | Stufe | früher |
|---|---|---|---|---|
| **Q-Engine-Brett** (neu) | Das Brett entsteht ohne Modellaufruf. Ein Planer aus Weltdaten mit vier Regeln: erstes Brett, Räumung, Auffüllen, Angebotswechsel. Keine Spielerstufe, keine Quote je Questfamilie, keine Spreizung, Frische oder Seltenheit. Die Brettgröße bleibt in Rang F 5 (`board.size`). Stimme N im Lesezug. Brettprompt und Prüf- und Reparaturschleife entfallen. | Kanon §6, ENT-117, ENT-377/384, ENT-406 | 1a | ersetzt Q-Brett |
| **Q-Kern** (überarbeitet) | Schlanker Kern aus 11 Kernsätzen als Erweiterung von objectives.js und contract_terms.js. Der Kern v2.2 bleibt Prüfstand und Ausbaukatalog. | Fachplan D §3 | 1a, 1b | vier Prüffragen als einzige Fortschrittsquelle |
| **Q-Zählung** (neu) | ERLEGEN zählt wie das Produkt (huntWhyNot, huntAllocation) und wird nie auf die genaue Population verschärft. Die Karte nennt die Landschaft. Ein Kill-Ereignis trägt Level, Alter und Kampfende. ENT-420 wird entsprechend angepasst: Besondere Ziele einer Jagd zählen nach Familie und Landschaft (Nr. 26). | ENT-420 (anpassen, Nr. 26), CLAUDE-NAT-01/02 | 1a | – |
| **Q-Machbar** (aktualisiert) | `machbar` bei Aushang, Anzeige und Annahme. Gründe: abgelaufen, gebunden, geräumt, nicht mehr gutschreibbar, versiegelt. Eine Fremdräumung nimmt einen nicht angenommenen Aushang ab (Nr. 12). | ENT-344 | 1a | Q-Machbar |
| **Q-Start** (aktualisiert) | Erstes Brett: ERLEGEN mit Fensterobergrenze ≤ 4, schwächster Körper zuerst, dann der nächste Ring. Ersetzt die Einstiegsjagd mit Fenster 1–1. Gruppenfrage: Nr. 11. | ENT-377/384 | 1a | Startplatz L1–4 mit Wertgrenzen |
| **Q-Lohnband** (neu) | Lohnbänder als Zahlen; Questlevel, Questtyp und Anzahl aus Daten | Fachplan E, rules.json:538, :545 | 1a | ersetzt Q-Typ |
| **Q-Streichung** (neu) | Altvertragsregeln in Extractor, Planner, Erzählervertrag und Inhaltsdateien streichen (S0); CONTRACT_SINCE anheben | Pre-Beta-Regel (Arbeitsweise), Kanon §6 „Vertrag v2“ | 0 | – |
| **Q-Erzählgrenze → T1** (überarbeitet) | Erzählerregel T1 (244 Zeichen): Nur Engine-Zeilen nennen Zählung, READY, Abschluss, Scheitern und Lohn. Dazu Kernsatz 1: Nur Engine-Ereignisse der Befehlsphase zählen. | ENT-411 | 1a | Q-Erzählgrenze |
| **Q-Abenteuerplatz** (neu) | Ein Brettplatz kommt aus der Bibliothek oder aus einem Engine-Rahmen `{rahmen, ort, ziel}`. Der Fähigkeitsfilter lässt nur Inhalte zu, deren Bausteine gebaut sind. Passt nichts, bleibt der Kampf. Keine Quote je Questfamilie; Seltenheit ist ein Gewicht. In Rang F ist der Platz beim Tagesbrett immer belegt, rollierend auf 3.588 von 3.600 Brettern. ERREICHEN nur als Auslöser. Folgemodul als einfache Planerprüfung [A]. | ENT-73/117 (variabler Vertrag), ENT-85 | 1b | – |
| **Q-Bühne** (überarbeitet) | Einfaches Bühnengesetz ab 1b: Nach dem Auslöser setzt die Engine die Einträge des Vertrags mit fester ID; gemerkt je Eintrag, nichts entsteht doppelt. Kein `zeigt`, kein `wahl`, kein `ausser`. | ENT-74, ENT-409 §13 | 1b | Bühnengesetz mit Einphasen-Regel und Präfix-Schutz |
| **Q-Ausgang e2** (überarbeitet) | Tötet Alaric ein Bühnenwesen, zählt die Tötung, sonst der erste Ausgang. Kein Begriff „Wortbruch“. | ENT-212 | 1b | ersetzt Q-Wortbruch |
| **Q-Sache** (aktualisiert) | RECOVER als Zustand bei der Abgabe: ein Ding mit fester ID in Alarics Hand; die Abgabe verbraucht es. Voraussetzung für Angebote ohne Kampf in 1b (Nr. 14) | ENT-442, ENT-436, ENT-440 | 1b | RECOVER 2 über SACHE |
| **Q-Fassung** (aktualisiert) | Fassung als Planerwahl beim Aushang (Nr. 15); keine Rätselmenüs | neu | 1b | Q-Fassung |
| **Q-Prüfstand** (ergänzt) | Ein Modul kommt erst ans Brett, wenn Pflichttests, Red-Team-Angriffe, Autopilot und Lint grün sind und es in .295 verankert ist | neu | 1b | Q-Prüfstand |
| **Q-Bedarfsnachweis** (neu) | Arbeitsregel für jede neue Regel über den Umfang von Stufe 1b hinaus: Sie braucht einen Rahmen oder ein freigegebenes Modul, das sie in einem Vollweg nutzt, und einen Spieltest, der ohne sie kippt. Die einfachere Variante läuft vorher gegen die Tests. Stufe 1b begründet der Auftrag; vor Stufe 2 steht ein natürlicher Spieltest von 1a und 1b. | Fachplan D, Arbeitsweise | 2–4 | – |
| **Ausbaukatalog** (zusammengefasst) | Q-Wege (Tabu, WAHL ohne Preis, `nach` in Stufe 3; Teilstufe in Stufe 4), Q-Lage, Q-Paar, Q-Einmalstätte, Posten als Wachbefehl. Jeweils nur mit auslösendem Modul. | ENT-75, ENT-123, WELT-04, ENT-213 | 3, 4 | einzelne Vorschläge |

## 5 · Risiken

| Risiko | Wirkung | Gegenmittel | Stufe |
|---|---|---|---|
| **1a ist nur Kampf** | Der Nutzer erwartet freiere Angebote. 1a liefert 75 % 1 Räumung + 4 Jagden, 17 % 5 Jagden, 100 % Kampf [M]. | offen so benennen; 1b direkt danach (Nr. 1) mit RECOVER als BRINGEN-Sache (Nr. 14 B); ohne 14 B bleibt auch 1b reiner Kampf, erst Stufe 2 bringt in F auf 35 % der Bretter ein Angebot ohne Kampf | 1a |
| **Zählung zu streng** | Wer nur die genaue Population zählt, übersieht echte Erfüllungen: im alten Prototypkern 500 von 947 (52,8 %) [M]. Das ist die Fehlerklasse der Naturtest-Blocker NAT-01 und NAT-02. | wie das Produkt zählen; vollständiges Kill-Ereignis verlangen; Gegenprobe mit huntAllocation; Zählgebiet am Umland prüfen | 1a |
| **Startauftrag gegen Gruppen** | river slime in der Gruppe: 17–19 % Tod für L1 [M] | Nr. 11 | 1a |
| **Rang E ist bei Radius 2 fast leer** | Bei Radius 2: Alderwatch 0,01, Crownheart 0,00 Aushänge; in 1b haben 42 % der E-Bretter ein Abenteuer, und es wiederholt sich zu 68 % binnen 7 Tagen. Mit Radius 4: 4,78 Aushänge, 100 % mit Abenteuer, 33 % ohne Kampf, 40 % Wiederholung [M, E10 §3.1]. Kein Modul für Rang E. Alderwatch und Crownheart haben in E keine Bergungsstätte und damit in 1b kein Angebot ohne Kampf. | Radius als Datenwert, E = 4 (Nr. 4); Module für Rang E (Nr. 16); auffüllen (Nr. 18) nur, wenn Nr. 4 = A | 1a, 1b |
| **Rang D und höher ohne Daten** | 0 Populationen über L25 | Nr. 5 | vor Rang D |
| **Spieltests brauchen Modellaufrufe** | Stimme N, Prosa gegen Karte, Länge des Lesezugs, Spielwert der Rahmen und das Empfinden von Wiederholung sind offline nicht messbar. | Freigabe für bezahlte Aufrufe einholen; Messliste aus 07 §5 und [E2](arbeitsnotizen/E2_SCHLANK_STIMME.md) §8 | 1a, 1b |
| **Erzähler widerspricht der Karte oder der Bühne** | „Tamsin ist tot“, die Engine sagt „lebt“. Ein erfundener Aushang in der Prosa. Unter N ungemessen. | Engine gewinnt; Erzählerregel T1; Wächter `guild_listing` und „Verträge nur vom Brett“ bleiben (E4 W5, W10); Korrekturtext wie heute bei „NOT READY“ | 1a |
| **Module passen nicht zu .295** | Alle 5 Module der Stufe 1b brauchen eine Umhängung; streng wären es 0 Module [M]. | Umhängung im Autorenprozess mit Lint (Nr. 16) | 1b |
| **Autorenaufwand** | Module altern, Kampagnen ähneln sich | Rahmen tragen den Alltag (93 % in F); Module nur als Höhepunkte; Pflichttests verhindern kaputte Module | 1b |
| **Rahmen fühlen sich wie das alte Aufsuchen an** | Bergung heißt: hingehen, Ding nehmen, zurückbringen. 93 % der F-Abenteuer in 1b sind Rahmen [M]. Die Rahmentitel sind ein roher Datenrückfall mit englischen Artnamen und Grammatikfehlern, zum Beispiel „Ärger bei ein Weiler in Silt Tongue“ ([04 §10.4](04_GILDENBRETT.md)). | QUEST FRICTION für Komplikationen; Module als Höhepunkte; Hakenpakete O (Nr. 9), falls Datentitel fade wirken. Messpunkt: Annahmequote und Spielerurteil je Rahmenart (§2.6) | 1b |
| **Spieler versucht ungeplante Lösungen** | „Ich habe ihn doch überredet!“ | genug Wege je Modul; Ablehnung mit Grund statt stillem Nichts; Lösungswege in Stufe 3 | 1b, 3 |
| **Geleit ist im echten Spiel unerprobt** | Geleit lief bisher nur in Tests. Lieferungen scheiterten an Freitextempfängern (Run 11: 0 Quittungen, 13 Ablehnungen; [01 §3](01_BESTAND_UND_LEHREN.md), C3, C12). U21 und U22 waren dagegen Lohnteilungsfehler (C5), keine Geleitfehler. | Stufe 2 erst nach dem Spieltest von 1a und 1b, mit eigenem natürlichen Test; Personen mit fester ID (Bühnengesetz) und Kanonentscheidung (Nr. 17) | 2 |
| **Testmodernisierung erwartet das alte Brett** | Der lokale Board-Stub der Testmodernisierung liefert eine leere Liste; `board.failed` erscheint in Aufnahme und Wiedergabe. Die Gildenproben sollen gegen das neue Brett ersetzt werden ([08_ABSCHLUSS_PHASE_I](../AVERETH_TESTKONSOLIDIERUNG/08_ABSCHLUSS_PHASE_I.md), Z. 40, 63) [Q]. | Stufe 1a beseitigt `board.failed` und macht den Stub unnötig. Vor der Integration abstimmen; die Integration kommt erst nach gesonderter Questabnahme (§2.3) | 1a |
| **S0-Streichungen und alte Spielstände** | Altverträge verlieren ihre Erfüllungsregeln. | nur mit Pre-Beta-Regel und angehobenem CONTRACT_SINCE; Replay-Korpus prüfen | 0 |
| **Mehr Ereignisarten** | mehr Fläche für Replay-Fehler | 1a braucht keine neue Ereignisart; alles über `foldChat`; neue Invarianten im Replay-Prüfer | 1b–4 |
| **Prototyp gegen Produkt** | Modellierte Ereignisse statt echter Erzählung. „0 Verstöße“ ist Selbstkonsistenz. Die Produkttests von .295 liefen hier nicht. | Der erste Schritt jeder Stufe ist ein natürlicher Test auf einem Produktstand. | alle |

**Prüfstand des Prototyps:** Die volle Suite hat 819 Tests: 787 bestanden, 0 fehlgeschlagen, 32 als todo markiert (`node --test kern/*.test.mjs brett/*.test.mjs abenteuer/*.test.mjs tools/autopilot.test.mjs schlank/*.test.mjs`, Lauf vom 15.12.2026) [M]. Die 32 todo sind bekannte Befunde des Kerns v2.2 aus E3 und den Modulprüfungen. Davon `schlank/` 84 von 84: kern 23, auftrag 11, brett 12, stimme 9, abenteuerplatz 13, demo 9, statistik1b 7 (neu mit E10). In einer Kopie ohne .295-Checkout bestehen 783, 4 sind mit Grund übersprungen (sie brauchen den Atlas); mit `A295` bestehen 787.
