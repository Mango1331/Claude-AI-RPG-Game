# Avereth .276 · Forschung H · Ideen- und Entscheidungsregister – Inventur und Vorschlag zur Ideenkatalogpflege

**ZWISCHENSTAND 30.11.2026** – Die Auswertungen der Fachpläne (Beleg B) und der Forschungsberichte (Beleg D) werden noch eingearbeitet. Bis zum Abschlussvermerk sind §3 und §4 vorläufig.

**Unabhängiger Forschungsauftrag D zum Thema H** aus dem [Forschungsvorrat](../07_ROADMAP_NACH_10B_ENTWURF.md#forschungsvorrat-ag-30112026). Parallel bearbeitet ein weiterer, unabhängiger Claude-Auftrag dasselbe Thema unter [`AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md`](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md) (Zwischenstand [`d950439d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d950439d)). Um dessen Arbeit nicht zu überschreiben, trägt dieser Bericht einen eigenen Dateinamen. Beide Untersuchungen sind ohne Abstimmung entstanden; Übereinstimmungen und Abweichungen sind deshalb selbst Evidenz. Das Dokument ist eine Forschungsinventur. Es ist kein Kanon, keine Roadmapänderung und keine Implementierungsfreigabe. `02`, `04`, `07` und der Produktcode bleiben unverändert. §6 enthält einen **Vorschlag** für die Pflege des Ideenkatalogs, über den der Nutzer entscheidet.

| Rahmen | Stand |
|---|---|
| Produktbasis | .276 = [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443), Version `4.3.0-c.6.6.276` im Manifest geprüft |
| Remote-HEADs bei Beginn | `main` [`3f74ac91`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3f74ac9145dbfb2087b0671ca10d31e6a491881d) · `experiment/211-openrouter-helper-single-runner` [`572fc297`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/572fc29714f4f3437ef6abf87d7eed1e41efb639) (unverändert, nur gelesen) |
| Arbeitsweise | lokaler, losgelöster Lese-Checkout von `d2a4ba58`; keine Produktänderung, kein Remote-Branch, kein Providerrequest, keine ST-Daten; drei reine Leseaufträge (Fachpläne, Forschungsberichte, Spielerfeedback) ohne Agenten-Gegenprüfkaskade |
| Belegordner | [`AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/`](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/README.md) |

## 0. Kurzfassung

1. **Die „141 Punkte“ sind als Einzelpunkte nicht rekonstruierbar.** Sie standen nie im Repository; schon die erste Fassung vom 21.10. ist ein Index aus zehn Themenblöcken plus 20 Kandidaten K01–K20, das Original lag in früheren ChatGPT-Chats. Klassifiziert wird daher auf Blockebene ([Beleg A §A.3](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/A_HISTORISCHE_LISTEN_33_K20_141.md#a3-die-141-punkte--nur-als-zehn-themenblöcke-erhalten)).
2. **Von den 33 Roadmap-Kandidaten (04.11.) sind 7 umgesetzt, 13 teilweise, 7 offen, 4 zurückgestellt und 2 als Prozess fortlaufend; keiner ist verworfen.** Der Hauptteil der Welt-, NPC- und UI-Ideen wurde zwischen .158 und .276 gebaut (PULSE, ROAD AHEAD, Rastgefahr, NPC E0–E3, Main/Minor, Monster A1/A2, Bossloot, E-Rang, UI E0–E10).
3. **Offen bleiben vor allem die „zweite Welle“:** NPC-Salienz/Pins und Eigeninitiative, Uhren, Gerüchte, Story Sifting, Spezialfähigkeiten/Bossphasen, Summons, neue Questfamilien, Engine-Shops, D–S-Ränge, Lebenszyklus-Kompression und Legacy-Aufräumen. Für B, C, D, E, F und G ist das der Ausgangsbestand.
4. **Status in den Übersichten veraltet schneller, als er gepflegt wird.** Beispiele: Main/Minor galt am 22.11. noch als „nicht implementiert“, war aber seit .208 verbindlich. Kanon §8 beschreibt die PULSE-Formel von .162, obwohl .269 eine additive Formel mit 40-%-Kappe eingeführt hat. World-Skills gelten als offen, `ability_world` existiert aber seit Patch 6.
5. **Durch Kürzungen gingen Ideen verloren.** Bei der Verdichtung am 22.11. ([f032fcb0](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f032fcb0)) fielen „Bossstärke“, „Tatenbuch“ und weitere Klassen-/Statprogression aus `07`. Zwölf Spielerwünsche aus User01–User20 stehen heute weder in `02`, `04` noch `07`, darunter First Strike/Gegnerinitiative, mobile schwache Gegner, Party-Onboarding, Mehrfacheinladung, mehrere Absichten pro Nachricht, Erstgebot direkt verbindlich und Wartezeitziele ([Beleg C](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/C_SPIELERWUENSCHE_USER01_USER20.md)).
6. **Kurzkennungen kollidieren systematisch.** `E4` bezeichnet eine NPC-Phase und eine UI-Etappe. `D1` hat mindestens vier Bedeutungen (Party, Ortsbuch, UI, NPC-E3), ebenso `B1`, `S1` und `S2`. `K1` (33er-Liste) ist nicht `K01` (141er-Kandidaten). Die Gegenprobe zählt z. B. `D1` in 43 und `B1` in 42 Markdown-Dateien ([Ausgabe](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/id_kollisionen_ausgabe.txt)).
7. **Empfehlung:** Ein **kanonisches Ideen- und Entscheidungsregister** mit domänengebundenen IDs (`WELT-`, `NPC-`, `KAMPF-` …), Aliasspalte für alle historischen Kennungen, Status und Beleg. Die Übersicht in `04` bleibt kurz und verweist darauf. Abgeschlossenes wandert in ein Entscheidungsgedächtnis statt still zu verschwinden. Pflegeregel: Kürzungen nur mit Abgleich gegen das Register. Details und Entscheidungsfragen in §6 und §7.

## 1. Quellen und Methode

### 1.1 Klassifizierte Ideenquellen

| Quelle | Stand / Commit | Umfang |
|---|---|---|
| 141er-Index + K01–K20 | [04 bei 0ebf449](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf449/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) §2–§6 (erste Fassung [5522d053](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5522d053/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md)) | 10 Blöcke, 20 Kandidaten, frühe Review-Entscheidungen |
| 33 Roadmap-Kandidaten W/Q/K/T | [07 bei 834fcd33](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) (.154) | 33 IDs + Batch28-Restpunkt + §4 Abdeckungsmatrix |
| Statusschnitt der IDs am 21./22.11. | [07 bei 292a4372](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/07_ROADMAP_NACH_10B_ENTWURF.md) (.204) | letzte vollständige ID-Liste |
| Ideenkataloge 05.11. und 19.11. | [55d20eaf](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/55d20eaf65f521a25ea3e85cfa3390e215270683/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [292a4372](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) | thematische Kandidaten, .200-Spielflussideen |
| Spielfluss-Zielbild .200 | [08 bei 292a4372](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/08_SPIELFLUSS_VEREINFACHUNG_200_ANALYSEBRIEF_2026-11-17.md) | sieben Prüfideen |
| Verdichtete Fassungen 22.11.–30.11. | `07`/`04` bei f032fcb0, b78cf02b, 629d3937, f8a2047e | Spur der Kürzungen |
| Aktueller Bestand | [04](../04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md), [07](../07_ROADMAP_NACH_10B_ENTWURF.md), [Kanon](../02_DESIGN_KANON.md) inkl. §10 | 6 Ideenzeilen, UI-I1–I8, Historientabelle, A–H |
| Historische Fachpläne | [`patch_plans_10b/`](../patch_plans_10b/README.md) | Beleg B (in Arbeit) |
| Forschungsberichte | `recherche/` | Beleg D (in Arbeit) |
| Spielerfeedback User01–User20 | `testrun_10b/**` | Beleg C |

### 1.2 Statuswörter und Beleggrade

**Status:** **umgesetzt** · **teilweise** (Kern oder Teilaspekt gebaut) · **offen** (gewollt oder ungeprüft, nichts gebaut) · **zurückgestellt** (ausdrücklich auf später oder auf Evidenz verschoben) · **verworfen** (Nutzer- oder Kanonentscheidung; Reviewer-Ablehnungen sind als solche gekennzeichnet) · **ersetzt** (durch andere Lösung abgelöst) · **ungeklärt** (kein Folgebeleg).

**Beleggrade:** **C** am .276-Code geprüft ([Skript](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/codebelege_276.sh), [Ausgabe](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/codebelege_276_ausgabe.txt)) · **K** im Kanon · **D** nur in Abnahme-/Projektdokumenten · **–** ohne Beleg. Codeprüfungen sind statische Fundstellen, keine Laufzeitabnahme. Ein fehlender Treffer belegt nur das Fehlen eines benannten Mechanismus, nicht dass kein ähnlicher Effekt erzählerisch entstehen kann.

## 2. Ist-Zustand der Ideenverwaltung

### 2.1 Wo Ideen heute liegen

| Ort | Rolle laut [Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md#dokumentation-nur-beim-etappenabschluss) | Befund |
|---|---|---|
| `04` | unpriorisierte Ideen, historische Entscheidungsspuren | 6 Themenzeilen + UI-I1–I8 + „Historische Ideen“-Tabelle mit 4 Themenfeldern; keine IDs außer UI-I*, kein Status je Einzelidee |
| `07` | Fachrichtungen, beauftragbare Forschung | Themen/Entscheidungsgates + A–H; die historischen W/Q/K/T-IDs werden seit 22.11. nicht mehr geführt |
| `02` §10 | ausdrücklich Unerwünschtes | knapp, aber ohne Herkunft je Punkt |
| `patch_plans_10b/` | historische Fachpläne | laut README werden „offene Restideen … in Forschung H abgeglichen; Archivierung bedeutet nicht Verwerfung“ |
| Runordner `testrun_10b/` | Spielerfeedback und Reviews | einzige Quelle für viele kleine Spielerentscheidungen |

### 2.2 Verlauf der Verdichtung

| Datum / Commit | `07` | `04` | Wirkung |
|---|---|---|---|
| 04.11. [834fcd33](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33/07_ROADMAP_NACH_10B_ENTWURF.md) | 250 Zeilen | (Langfassung) | 33 Kandidaten mit Aufwand, Abhängigkeiten, Sol-Review |
| 22.11. [292a4372](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372/07_ROADMAP_NACH_10B_ENTWURF.md) | 106 | 36 | IDs mit Kurzstatus (.204) |
| 22.11. [f032fcb0](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f032fcb0) | 16 | 13 | ID-Liste entfällt; Verweis nur noch auf Archivlinks |
| 28.11.–30.11. | 18–54 | 16–46 | neue Themen (E-Rang, Party, UI-I1–I8, A–H) und eine Historientabelle als „wiederauffindbare Kandidaten“ |

Die Verdichtung war gewollt und hat die Lesbarkeit stark verbessert. Sie hat aber ohne Abgleichliste stattgefunden: Was nur in der gekürzten Fassung stand, ist seitdem nur über Archivlinks auffindbar. Dazu gehören Bossstärke, Tatenbuch und die Status der W/Q/K/T-IDs.

### 2.3 Konkrete Inkonsistenzen (nur Befund, keine Änderung)

| # | Befund | Beleg | Vorschlag |
|---|---|---|---|
| I-1 | Kanon §8 beschreibt die PULSE-Chance als relative Serie `min(60 %, 1,75 × Basis, …)`. Seit .269 gilt außerhalb von Dungeons eine additive Formel: Grundwert 3, Umgebung, Tageszeit, +1 je Fehlwurf (max. +10), Kappe 40 %. | `src/v4/pulse.js:32, :336–344`; `content/rules.json` `pulse.additive`; [.269 AP1](AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md) | Kanon §8 beim nächsten Etappenabschluss nachführen; „Paket D [GEPLANT]“ als „teilweise durch .269“ kennzeichnen |
| I-2 | Kanon §6 nennt weiterhin einen „sinnvollen F-Einstieg“. Der Spieler hat bei User07 ein Sandbox-Board ohne Pflicht-L1-Quest gewünscht; laut Review ist das seit .205 umgesetzt. | [Beleg C #73](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/C_SPIELERWUENSCHE_USER01_USER20.md) | Formulierung klären (Nutzerentscheidung N5) |
| I-3 | `K1` (Main/Minor) stand am 22.11. in `07` als „nicht implementiert“, war aber ab .208 verbindlich (Kanon §5). Der Fehler ist durch die spätere Kürzung verschwunden, nicht korrigiert worden. | Kanon §5 | Status nur noch im Register führen |
| I-4 | `04` führt „kreative World-Skills“ als offen. Skill-Einsatz auf Hindernisse/Gefahren gibt es seit Patch 6 (`ability_world`); offen sind nur eigene Welteffektarten. | `src/engine.js:288`, `src/v4/planner.js:83` | Restumfang präzisieren (PROG-05) |
| I-5 | `02` Kopfzeile: „Kanon bis .265“. Die Abschnitte .271/.273/.276 sind ergänzt, die Kopfzeile nicht. | Kanon Z. 3 | redaktionell nachziehen |

### 2.4 Kennungskollisionen

Viele Fachpläne nummerieren ihre Entscheidungen und Pakete lokal. Ohne Präfix sind diese Kennungen dateiübergreifend mehrdeutig.

| Kennung | Bedeutungen (Auswahl, belegt) |
|---|---|
| `E0–E5` / `E0–E11` / `E` | NPC-Kontinuitätsphasen · UI-Masterplan-Etappen · E-Rang |
| `D1–D12` / `D1–D6` / `D1–D11` / `D2, D3, D13` / `D` | Party-Entscheidungen .217 · Ortsbuch .190 · UI-Entscheidungen · NPC-E3-Entscheidungen · D-Rang (dazu Forschung D) |
| `F1–F12` / `F1` / `F` | UI-Entscheidungen · Reise-/Rückwegfenster (Forschung B) · F-Rang (dazu Forschung F) |
| `S1/S2` | Stealth · Streaming .204 · Finanzschritte .144 |
| `B1`, `B2`, `B5` | Board-Slotrepair .203 · NPC-Kompaktkarten · Befunde B1–B8 .276 · Architekturreste B2/E · Dungeonabschnitte B5 |
| `C0–C3` / `C1–C3` / `C1, C4` | Chase-Varianten · Skill-Complexity · .276-Reviewbefunde |
| `A1/A2`, `A/B/C/D` | Monsterpakete · PULSE-Pakete · Fachpläne A/B/C (Ort, Dungeonraum, Bewegung) · User07 A/B/C · Formelvariante A2 (.269) · Forschung A–H |
| `U1–U11` / `U1–U3` | Bossloot-Entscheidungen · User01-UI-Paket |
| `R1–R4` / `R1, R3` | Reviewschweregrade · UI-Einzelpunkte der Etappe 1 |
| `K1–K9` / `K01–K20` | 33er-Liste Kampf · 141er-Kandidaten |
| `T1–T5` / `T7` | 33er-Liste Technik · User07-Forschungsfrage Tokenverbrauch |

**Gegenprobe:** [`id_kollisionen.py`](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/id_kollisionen.py) zählt die Kennungen über alle Markdown-Dateien außerhalb von `testrun_10b/` und `avereth-engine/`. Die Bedeutungsfamilie wird dabei nur heuristisch aus Kontextwörtern bestimmt, die Zahlen sind daher ein Indikator, keine exakte Zuordnung. Ergebnis: `E2` in 47 Dateien, `D1` in 43, `B1` in 42, `C1` in 39, `R1` in 48, jeweils mit mehreren Bedeutungsfamilien.

## 3. Kompakte aktuelle Übersicht – kanonisches Register (Vorschlag)

Jede Zeile ist **ein** kanonischer Eintrag. Die Spalte „Aliase“ enthält alle historischen Kennungen und Doppelungen, die auf ihn zeigen. Diese Doppelungen sind damit auf einen Eintrag reduziert. Belege stehen in Beleg A (Listen), C (Spielerwünsche) sowie B und D (in Arbeit). „→ X“ nennt das Forschungsthema A–H, in dem die Idee weiter untersucht werden kann.

### 3.1 Welt, PULSE, Orte

| ID | Idee | Status .276 | Aliase | Nächster Ort |
|---|---|---|---|---|
| WELT-01 | Ein gemeinsames PULSE-Ereignisfenster je geeignetem Zug; Abwechslung, Dichte | umgesetzt (.162–.168, .269); Feinjustierung/Vielfalt teilweise | W5, 6a, 141#44–56, PULSE A/B/C/D, U19-Wunsch additiv | → B |
| WELT-02 | ROAD AHEAD als Reiserahmen von PULSE, Reisehalt | umgesetzt; eigener Reisewurf ersetzt | W6, K12 | – |
| WELT-03 | Rast-/Wartegefahr außerhalb sicherer Unterkunft | umgesetzt (.164/.167) | W7, 6a | → B |
| WELT-04 | Begrenzte NPC-/Fraktionsuhren | offen, zurückgestellt bis Evidenz | W8, 141#57–70 „Fraktionsinteressen“ | → B/C |
| WELT-05 | Gerüchte und Informationsweitergabe aus legitimen Quellen | offen; Grundlage (Quellenwissen, Orte per Bericht) vorhanden | W9 | → B |
| WELT-06 | Story Sifting: Anschlusshinweise aus echten Events | offen | W10, „natürliche Anschlussgeschichten“ | → B |
| WELT-07 | Erkundungs- und Fundvielfalt außerhalb von Kämpfen; Campfunde ohne Ja/Nein-Wurf | teilweise (Patch 6 Features, Campsuche .204, Bodenfunde); L2 zurückgestellt | Q4-Teil, K13, L2, 04 „Erkundung und Beute“, U01/U02/U04/U07P2 | → G |
| WELT-08 | Monster-Sapienz, Kulturen, Populationsverhalten | teilweise (Sapienz ja/nein, Temperament, Kapitulation) | K3, Monsteranalyse C, 04 „Monster und lebendige Welt“ | → G/B |
| WELT-09 | Orts- und Bewegungsflexibilität (Standpunkt, größere Räume) | umgesetzt (.190, .221, .245, .264, .265); Strengeempfinden weiter beobachten | K10, U05C, U15–U20 | User21 |
| WELT-10 | Fail-forward bei Hindernissen | offen (nirgends geführt) | U09 | → G |

### 3.2 NPC und Party

| ID | Idee | Status .276 | Aliase | Nächster Ort |
|---|---|---|---|---|
| NPC-01 | siehe PROZ-01 | – | W1 | – |
| NPC-02 | Stabile Identität, Wiederbegegnung, Rollenwissen | umgesetzt (E0–E2, .158–.192) | W3-Kern, K09, 141#57–70 | – |
| NPC-03 | Persönlichkeitsanker voice/manner/interest | umgesetzt (.174/.183) | E3 | → C |
| NPC-04 | Salienz/Beziehungsentwicklung wichtiger NPCs (zweistufiges Gedächtnis) | offen, zurückgestellt bis Evidenz | W2-Rest, E4 (NPC), „NPC-Favoriten“, Zweistufen-Entwurf 27.10. | → C |
| NPC-05 | Spieler markiert wichtige NPCs (`#npc pin`) | offen, nicht entschieden | `#NPC Name` (27.10.), `#npc pin/unpin` (05.11.), U01 Z24 | → C, mit NPC-04 entscheiden |
| NPC-06 | NPC-Eigeninitiative mit kleinen Folgen | offen (`agenda` nur als Fakt) | W4, E5 (NPC) | → C/B |
| NPC-07 | Tagesroutinen | zurückgestellt (keine Vollsimulation) | W3-Option, 141#57–70 | → B |
| NPC-08 | Bearbeitbare NPC-Erinnerung mit Quelle | offen | .200-Zielbild §6 | → C |
| NPC-09 | NPC-Verzeichnis bekannter Personen | offen (Personenkarten nur für Anwesende) | UI-I3, U18_04 Z11 | → A/C |
| PARTY-01 | Dauerhafte Party, gemeinsamer Kampf, Teilung | umgesetzt (.217–.267) | U14, U18 | – |
| PARTY-02 | Party-Onboarding / Erklärung der Einladung | offen (nirgends geführt) | U18 Z3, Z15 | → A |
| PARTY-03 | Mehrfacheinladung | offen (nirgends geführt) | U18_02 Z1 | → A/C |

### 3.3 Kampf, Monster, Progression

| ID | Idee | Status .276 | Aliase | Nächster Ort |
|---|---|---|---|---|
| KAMPF-01 | Haupt-/Nebenaktion | umgesetzt (.208) | K1, U06, U11 | – |
| KAMPF-02 | Flucht und Verfolgung | Mechanik vorhanden; natürliche C0-Abnahme nicht eigens belegt; C1–C3 ungeplant | Q4-Teil, Chase-Fachplan Z1–Z14 | User21 |
| KAMPF-03 | Angriff mit Annäherung (Varianten A–D, .192) | in Klärung (Beleg B) | Fachplan .192 | – |
| KAMPF-04 | Spezialfähigkeiten, Status, Resistenzen, Bossphasen, angekündigte Angriffe | offen | K4, K17, Monsteranalyse B, 141#14–28/71–87, „Gegner-Intent“ | → G/E |
| KAMPF-05 | Summons | offen | K6 | → E/G |
| KAMPF-06 | Mehrband-/Sektor-AoE | Basis umgesetzt, Erweiterung zurückgestellt | K7, U01 Z14 (LONG in Höhlen) | – |
| KAMPF-07 | Zusatzwurf für situative Kapitulation | offen, ausdrücklich keine Freigabe | 04-Zeile, U13 | – |
| KAMPF-08 | Stealth S2: heimliche Suche/TAKE | offen | S2, 04 Historientabelle, U07P2 | → G |
| KAMPF-09 | Gegnerinitiative / First Strike / Tier- vs. Intelligenzverhalten | offen (nirgends geführt) | U02 Z7, U04 Z3, U18_04 Z5 | → G/E |
| KAMPF-10 | Mobile, verwundbare Gegner (Mages) | offen (nirgends geführt) | U05C Z3 | → E |
| MON-01 | Anatomie- und Bewaffnungsquelle | umgesetzt (.184/.186); A2-4 Rest | K2, A1/A2 | – |
| MON-02 | Besondere Belohnung Elite/Guardian/Boss | umgesetzt (.193/.194) | Bossloot V1, U1–U11, U02/U04 Lootbox | – |
| MON-03 | Lootqualität, Sammelverkauf, Wertbereiche | teilweise | 141#71–87 | → E |
| MON-04 | Stärkere Floor-Bosse | offen; seit 22.11. nicht mehr geführt | U04 Z13, 07 (292a4372) „Bossstärke“ | → E |
| PROG-01 | F→E-Balance, XP, Startwerte | umgesetzt als Fachentscheidung (.195, .263); Beobachtung offen | K8, U01 Z20, U04 Z13 | → E |
| PROG-02 | Ränge D–S | offen | K9 | → E |
| PROG-03 | Rang-/Qualitätskalibrierung der Ausrüstung | offen | Analyse .195 | → E |
| PROG-04 | Organische Skills, Klassen, Evolution | umgesetzt (Patch 9, .263) | K14, K15, 141#71–87 | – |
| PROG-05 | World-Skills mit eigenen Welteffekten | teilweise (`ability_world` auf Hindernisse) | K5, K16, 04 „kreative World-Skills“ | → G |
| PROG-06 | Startklassen umbauen (#71) | **verworfen** (Nutzer) | 141#71 | – |
| PROG-07 | Synergien, Elitefähigkeiten | offen (Detail unklar, nur Blockebene) | 141#71–87 | → E |
| PROG-08 | Tatenbuch: bedeutsame Taten (z. B. Solo-Bosssieg) als Entwicklungsbeleg | offen; seit 22.11. nicht mehr geführt | U04 Z13, 07 (292a4372) „Tatenbuch“; Kanon: `solo` nur historisch | → E |

### 3.4 Quests, Handel, Planung

| ID | Idee | Status .276 | Aliase | Nächster Ort |
|---|---|---|---|---|
| QUEST-01 | Neue Questfamilien, Meilensteine, alternative Lösungswege | offen (Verben im Generator vorhanden) | Q6, K07, 141#29–43, 04 „Neue Abenteuerfamilien“ | → D |
| QUEST-02 | Delivery/Escort reaktivieren | zurückgestellt (ruhend) | Q7, Kanon §0/§6 | → D |
| QUEST-03 | Überlappende Jagden ohne Doppelcredit | zurückgestellt („vorerst keine“) | Q8, §7e | → D |
| QUEST-04 | Dungeonvielfalt (Varianten, seltene Events, Resetvarianten) | teilweise | Q9, 141#14–28 | → D/G |
| QUEST-05 | Board-Zusammensetzung und Qualitätsfilter | teilweise; 4+1 offen zur Diskussion; L1-Pflicht entfallen | K08, U07 Z25–29 | – |
| QUEST-06 | Board bei Ankunft erzeugen, Gerüchte als Auftragsinspiration | offen | 04 „Gildenboard“, U18 Z11 | → D |
| QUEST-07 | Dungeon-Cull-Credit | umgesetzt | K03 | – |
| HANDEL-01 | Engine-Shops mit Katalog | offen; Alternativentwurf, nicht beschlossen | Q1, Fachplan Engine-Shops, 04 „Standard-Engine-Shops“, U08 Z11 | Nutzerentscheidung |
| HANDEL-02 | Bekannte Boards/Offerten ohne Erzählung | teilweise (ohne Planner; Erzählung bleibt; Dopplung toleriert) | Q2, K01 | → F |
| HANDEL-03 | Kleine Zahlungen, Standardtavernen | teilweise (`#pay`, Handels-HUD .207, Bett 24 h .185) | .200-Zielbild §3, 04 „Handel und kleine Zahlungen“ | → F |
| HANDEL-04 | Erstgebot direkt verbindlich, eine Preisquelle | offen (nirgends geführt) | U12 Z23–37 | → F/D |
| PLAN-01 | Mehrere Absichten in einer Nachricht zuverlässig | offen (nirgends geführt; U12-Review: „wichtigstes Signal“) | U12 Z25, Z35; U18_02 Z3 | User21 |
| PLAN-02 | Smalltalk nicht als Mechanik deuten | offen (nirgends geführt) | U02 Z30, Z32; U12 Z15 | User21 |

### 3.5 Bedienung

| ID | Idee | Status .276 | Aliase |
|---|---|---|---|
| UI-01 | Lesbares HUD, Kampf-/Skillanzeige, Designsystem | umgesetzt (.157–.276) | K05, Q5, 141#88–101, U01–U18 |
| UI-02 | Weltabgleich-/Speicherstatus | umgesetzt (.203); Ehrlichkeit der Anzeige bei User21 beobachten | .200-Zielbild §4, U05C Z9, U17 Z1 |
| UI-03 | Ereigniskarten (Quest bereit, Level-up, Tod) | teilweise; Zugkarte „Was hat sich geändert?“ | K04, `CHARACTER DEAD`-Idee |
| UI-04 | Ziel-/Fokuszeile | umgesetzt | K06 |
| UI-05 | Journal | teilweise (`#journal`); Erweiterung = UI-I2 | K11 |
| UI-06 | Karten | Dungeonkarte umgesetzt; Weltkarte = UI-I1 | Q5, 141#88–101 |
| UI-07 | Aktionsoberfläche, Entwürfe, typisierte Züge | umgesetzt (E0–E10); ST-Quick-Replies ersetzt | K20, .200-Zielbild §1, U02–U20 |
| UI-08 | Rast/Warten/Reise als Systemweg | teilweise (`#rest`, Wege & Ziele, `#go`, „Bis zum Abend“); Teleport verworfen | Q3, 141#44–56 |
| UI-09 | „So übernehmen / Bearbeiten“ für unsichere Weltfolgen | in Klärung (Beleg D) | .200-Zielbild §2 |
| UI-10…UI-17 | UI-I1–UI-I8 unverändert | offen | UI-I1…I8 |
| UI-18 | E11 grafische Charaktererstellung | offen, unbeauftragt | UI-Masterplan |
| UI-19 | Hintergrundbilder | umgesetzt (E5) | ST-UI-Analyse |
| UI-20 | TTS | **verworfen** (Nutzer 29.11.) | ST-UI-Analyse |

### 3.6 Technik und Prozess

| ID | Idee | Status .276 | Aliase | Nächster Ort |
|---|---|---|---|---|
| TECH-01 | Modellaufrufe, Latenz, Kosten je Handlung | teilweise, fortlaufend | T1, K19, 141#102–117, U05/U07 | → F |
| TECH-02 | Lebenszyklus-Kompression toter Gegner | zurückgestellt (nur bei Messung) | T2, §7c | → F |
| TECH-03 | Legacy-/Altstandcode aufräumen | offen; Abwägung durch 30.11.-Entscheidung verändert (§5.3) | T3, B2/E | Nutzerentscheidung |
| TECH-04 | Architekturvergleiche (Gen4, Craft, dyn. GM) | teilweise erforscht; dyn. GM als Produktpfad ersetzt | T5 | → F |
| TECH-05 | Kontextverdichtung, Tokenverbrauch je Zug | zurückgestellt | T7, „Kontextverdichtung“ | → F |
| TECH-06 | Combat-Extractor-lite A/B | offen/ungeklärt | K18 | → F |
| TECH-08 | Alte Einzelbefunde ohne Folgebeleg (Batch28-Hemd, K02-Promptregel) | ungeklärt; nur bei neuer Reproduktion aufgreifen | Batch28-P2, K02 | – |
| TECH-09 | Wartezeitziele je Zugart; Streaming ist keine Lösung | Wunschziel, nicht geführt | U07P2 Z3, U12 Z39, U07 Z8 | → F |
| PROZ-01 | Natürliche Langzeittests und Spielgefühl als Evidenz | teilweise, fortlaufend | W1, T4, U16 Z9 | User21 |
| PROZ-02 | QS-Praxis (Golden-/Replaytests, natürliche Läufe) | umgesetzt; seit 30.11. ohne Pflicht zu historischen Kampagnenvergleichen | 141#131–141 | – |

## 4. Entscheidungsgedächtnis: verworfen, ersetzt, festgelegt

Diese Punkte sind **keine offenen Ideen**. Sie sollen auffindbar bleiben, damit niemand sie unbemerkt wieder vorschlägt. Kanon §10 enthält nur einen Teil davon.

| ID | Entscheidung | Art | Quelle |
|---|---|---|---|
| VERW-01 | Harte Traglast, Hunger/Durst, Waffenhaltbarkeit | verworfen | 141#118–130; Kanon §4/§10 |
| VERW-02 | Komplett geskriptete Kampagne, feste Pflicht-Hauptquest, starres Dungeon-Drehbuch | verworfen | 141#118–130, §4.2; Kanon §7/§10 |
| VERW-03 | Feste Skill-/Klassenbäume, Startklassenumbau #71 | verworfen | Kanon §8; 141#71 |
| VERW-04 | PC-Level-Skalierung von NPCs/Monstern | verworfen | Kanon §5/§10 |
| VERW-05 | Formale Privatquests für jede Hilfe, Trophäennachweise | verworfen | Kanon §4/§6/§10 |
| VERW-06 | Pflichtmenüs, Autopilot-PC, Pflicht-Continues | verworfen | Kanon §1/§10; 33er §4 |
| VERW-07 | Überall laufende LLM-Agenten, NPC-Vollsimulation, zweite Zustands-/Memorybank | verworfen | Kanon §10; 33er §4 |
| VERW-08 | Persistentes `turn.mode`-Feld | verworfen (Reviewkonsens) | 141er §2 |
| VERW-09 | Starrer Narrator-Längen-Cap 150 Wörter | verworfen (Reviewkonsens) | 141er §4.2 |
| VERW-10 | Kostenlose Rettung beim PC-Tod | verworfen | 141er §4.2 |
| VERW-11 | PULSE nach Zeitexposition oder als Hybridmodell | verworfen (Nutzer 04.11.) | 33er §2 |
| VERW-12 | Eigenständiger ROAD-AHEAD-Encounterwurf | ersetzt durch PULSE (Nutzer 04.11.) | 33er §2; Kanon §8 |
| VERW-13 | Dynamischer GM / Architekturalpha als Produktpfad | ersetzt (17.11., archiviert) | [Experimentarchiv](ARCHITEKTUR_EXPERIMENTE_ARCHIV_2026-11-17.md) |
| VERW-14 | Teleport bzw. universelle Schnellreise | verworfen | Kanon §7; 141er §6 |
| VERW-15 | TTS; Bildgenerierung im Spielzug; Function Calling; parallele Tracker-Erweiterungen | verworfen (Nutzer bzw. Analyse 29.11.) | [ST-UI-Analyse](ST_UI_HUD_REISEN_ANALYSE_20261129.md) |
| VERW-16 | User15-D2 (P2-Regel für Basic Attack) | verworfen | Kanon §5 (.219) |
| VERW-17 | Gegner-Intent jeden Zug als Großumbau | verworfen (Reviewer); starke Angriffe ankündigen bleibt in KAMPF-04 | 141er §4.2 |
| FEST-01 | XP ist nicht zu wenig; kein Farmnerf ohne Beschluss | Spielerentscheidung | U01 Z20; Kanon §5 |
| FEST-02 | CLARIFY statt Narrator-Token bei Unklarheit beibehalten | Spielerentscheidung | U01 Z8 |
| FEST-03 | Board-Dopplung durch den Narrator tolerieren, solange keine relevante Zeit verloren geht | Spielerentscheidung | U07 Z10 |
| FEST-04 | Keine Mikrooptimierung für wenige Tokens; Streaming ist keine Wartezeitlösung | Spielerentscheidung | U07 Z8, Z12–13 |
| FEST-05 | Paraphrase der Spielerrede: beobachten | Spielerentscheidung | U12 Z11 |
| FEST-06 | Abnahme über natürliche Spielfolgen statt nur grüner Einzeltests | Arbeitsweise | U16 Z9; `01` |
| FEST-07 | Spielstände nur innerhalb eines Builds bis zur Beta | Nutzerentscheidung 30.11. | Kanon §0 |

## 5. Offene Probleme, Alternativen und Auswirkungen

### 5.1 Ideenverwaltung: vier Alternativen

| Variante | Beschreibung | Vorteile | Nachteile / Risiken |
|---|---|---|---|
| **A · Status quo** | `04` bleibt Themenliste, Historie per Archivlink | kein Aufwand, kurze Dateien | Verluste wie bei f032fcb0 wiederholen sich; IDs kollidieren weiter; jede Forschung muss die Historie neu erschließen |
| **B · Register im Belegordner, `04` als Kurzsicht** *(empfohlen)* | kanonisches Register (dieser §3/§4) als eigene Datei mit Domänen-IDs und Aliasen; `04` zeigt nur offene Einträge je Domäne mit Link | ein Ort für Status und Herkunft, Kürzungen prüfbar, `04` bleibt kurz, verträglich mit der Arbeitsweise („Dokumentation nur beim Etappenabschluss“) | Pflege bei Etappenabschluss nötig (ca. 10–20 Zeilen je Etappe); Register kann veralten, wenn niemand es pflegt |
| **C · Maschinenlesbares Register (CSV/JSON) + erzeugte Ansicht** | wie B, aber als Datentabelle mit kleinem Prüfskript (fehlende Quellen, doppelte IDs, Status ohne Beleg) | automatische Konsistenzprüfung, Filter nach Status/Domäne | zusätzliches Werkzeug, Markdown-Diffs schwerer zu reviewen; für die aktuelle Größe (≈ 90 Einträge) eher überdimensioniert |
| **D · Ideen bei den Forschungsthemen A–H** | jede Forschung führt ihre eigenen offenen Ideen | Nähe zur Fachplanung | Ideen ohne Forschungsthema (Party-Onboarding, PLAN-01/02) fallen durch; wieder verteilte Statusquellen |

**Kennungen:** Domänenpräfix plus laufende Nummer (`NPC-04`). Lokale Fachplankennungen (D1, F2 …) bleiben in ihren Dokumenten gültig. Bei dateiübergreifender Erwähnung werden sie qualifiziert, z. B. `UI-D9`, `PARTY-D3`, `NPC-E4`, `UI-E4`. Historische Texte werden **nicht** umgeschrieben; das Register übersetzt.

### 5.2 Inhaltliche Lücken mit Spielrelevanz

Die folgenden offenen Punkte sind aus Spielersicht am wahrscheinlichsten relevant für User21. Ihr Status sollte dort beobachtet werden, ohne daraus einen Patch abzuleiten.

1. **PLAN-01 mehrere Absichten pro Nachricht** – laut U12-Review das wichtigste Signal; hängt mit Spielerhoheit (Kanon §1) zusammen.
2. **KAMPF-09 Gegnerinitiative** – dreimal unabhängig berichtet (U02, U04, U18_04); die Frage „First Strike entfernen oder Gegner reagieren besser“ ist nie entschieden worden.
3. **MON-04/PROG-08 Bossstärke und Tatenbuch** – Spielerwunsch, bis 22.11. geführt, dann verloren; berührt Forschung E.
4. **UI-02 ehrliche Speicheranzeige** – zweimal berichtet; ob .276 das löst, ist ungeprüft.
5. **WELT-01 PULSE-Vielfalt** – „nicht immer Spuren / Reisestopp“ (U08, U12); Forschung B.

### 5.3 Neue Abwägung durch die Spielstandentscheidung vom 30.11.

TECH-03 (Legacy-Aufräumen) war bisher durch die Vorsicht „gemeinsam genutzte Funktionen nicht als vermeintlichen Legacy-Code entfernen“ (Kanon §0) gebremst. Seit 30.11. müssen ältere Spielstände nicht mehr geladen werden. Damit entfällt ein Teil der Gründe für Altpfade, insbesondere Sonderbehandlungen „älterer Spielstände“. Der Code enthält 117 Legacy-/Altstand-Verweise in `src` und den stillgelegten Interpreterpfad A.

- **Pro:** weniger Code und Promptverzweigungen; leichtere Reviews; Grundlage für Forschung F.
- **Contra:** Replay- und Regressionskorpora nutzen historische Daten. Gemeinsame Funktionen (Delivery/Escort, ruhend) sind ausdrücklich zu erhalten. Ein Aufräumen ist ein Produkteingriff mit eigenem Testbedarf.
- **Empfehlung:** Nur als eigenständiger, später beauftragter Schritt mit Nutzungsinventar. Kein Nebenprodukt eines Featurepatches (Kanon §10).

## 6. Vorschlag zur Ideenkatalogpflege (nicht ausgeführt)

**Umsetzung erst nach Nutzerentscheidung N1–N3, bevorzugt gebündelt beim nächsten Etappenabschluss nach User21.**

1. **Register anlegen:** §3 und §4 dieses Berichts als `IDEEN_UND_ENTSCHEIDUNGSREGISTER.md` (Ort nach N2). Die Forschungsthemen B–G übernehmen bei Abschluss ihre Statusänderungen dorthin.
2. **`04` verschlanken und präzisieren:**
   - Die Historientabelle „Historische Ideen und Entscheidungsgedächtnis“ durch einen Verweis auf das Register ersetzen.
   - Die sechs Themenzeilen in der jetzigen Form behalten, aber mit Register-IDs versehen: Gildenboard → QUEST-06, Erkundung → WELT-07, Handel → HANDEL-03/HANDEL-01, Monster → WELT-08/KAMPF-04, Kapitulation → KAMPF-07, Abenteuerfamilien → QUEST-01.
   - **Neu aufnehmen** (bisher nirgends geführt): PLAN-01, PLAN-02, KAMPF-09, KAMPF-10, MON-04, PROG-08, PARTY-02, PARTY-03, HANDEL-04, WELT-10, TECH-09.
   - UI-I1–I8 und A–G unverändert lassen (Auftrag).
   - „kreative World-Skills“ präzisieren: „eigene Welteffektarten über `ability_world` hinaus“.
3. **Kanon redaktionell (N4):** PULSE-Formel .269 in §8 (I-1), Kopfzeile (I-5), Board-Einstieg §6 (I-2). Keine Regeländerung, nur Nachführung bereits getroffener Entscheidungen.
4. **Pflegeregel in `01` (N3):** „Vor einer Kürzung von `04`/`07` werden entfallende Einträge mit dem Register abgeglichen. Ohne Registereintrag kein Entfernen.“ Dazu: dateiübergreifende Kennungen qualifizieren (§5.1).
5. **`patch_plans_10b/README.md`:** Der Satz „Offene Restideen … werden in Forschung H abgeglichen“ kann nach Übernahme des Registers auf dieses verweisen.

### 6.1 Abnahmeplan für die Pflege

| # | Prüfung | Erwartung | Werkzeug |
|---|---|---|---|
| P1 | Jede historische ID aus 33er-Liste, K01–K20, UI-I1–I8, A–H und den Fachplanresten ist im Register als Eintrag oder Alias auffindbar | 100 % | Textsuche; optional erweitertes [`id_kollisionen.py`](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/id_kollisionen.py) |
| P2 | Kein Registereintrag ohne Status und ohne mindestens eine Quelle | 0 Treffer | Sichtprüfung/Skript |
| P3 | Jede Statusangabe „umgesetzt/teilweise“ mit Build oder Codefundstelle | 0 fehlend | [`codebelege_276.sh`](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/codebelege_276.sh) für neue Builds anpassen |
| P4 | `04` enthält nur offene/zurückgestellte Einträge, jeweils mit Register-ID | ja | Diff-Review |
| P5 | Alle Links in `04`, `07`, Register und Bericht auflösbar | 0 tote Links | Linkprüfung |
| P6 | Unabhängige Gegenprüfung durch GPT gemäß Arbeitsweise | Befunde eingearbeitet | Review |

Aufwand für die einmalige Übernahme: klein (eine Dokumentationsrunde). Laufend: ein Registerabgleich je Etappenabschluss.

## 7. Empfehlungen und offene Nutzerentscheidungen

**Empfehlungen**

1. Variante B (§5.1): Register als Zielort für Ideenstatus; `04` als Kurzsicht.
2. Die elf bisher nirgends geführten Ideen (§6 Nr. 2) vor dem nächsten großen Kürzungsschritt aufnehmen.
3. Kanon-Nachführung I-1/I-2/I-5 bündeln, sobald ohnehin ein Etappenabschluss dokumentiert wird.
4. Bei User21 gezielt, aber ohne Testzwang, auf PLAN-01, KAMPF-09, UI-02 und WELT-01-Vielfalt achten.
5. TECH-03 erst nach eigener Abwägung beauftragen (§5.3).

**Offene Nutzerentscheidungen**

| # | Frage | Optionen |
|---|---|---|
| N1 | Soll ein kanonisches Ideen- und Entscheidungsregister eingeführt werden? | A Status quo · B Register + Kurzsicht (empfohlen) · C maschinenlesbar · D je Forschungsthema |
| N2 | Wo liegt das Register? | als eigene Datei im Wurzelverzeichnis neben `04` · als Anhang von `04` · im Belegordner dieses Berichts |
| N3 | Pflegeregel „keine Kürzung ohne Registerabgleich“ und qualifizierte Kennungen in `01` aufnehmen? | ja / nein |
| N4 | Kanon redaktionell nachführen (PULSE-Formel .269, Kopfzeile, Board-Einstieg)? | jetzt · beim nächsten Etappenabschluss · nicht |
| N5 | Board-Einstieg: gilt der Sandbox-Wunsch (keine Pflicht-L1-Quest) als Kanon? | ja / nein / anders |
| N6 | Welche der elf neu aufzunehmenden Ideen sind überhaupt noch gewünscht? | je Idee: aufnehmen / verwerfen |
| N7 | Gibt es den ursprünglichen 141er-Chatexport noch? Nur mit ihm ist eine Einzelpunktinventur möglich. | Export liefern / Blockebene genügt |
| N8 | Für ungeklärte Altbefunde (Batch28-Hemd, K02): als erledigt schließen oder bis zur Reproduktion offen halten? | schließen / offen halten |

## 8. Abschlussvermerk

*Folgt mit der Endfassung: Einarbeitung der Belege B (Fachpläne) und D (Forschungsberichte), Prüfung der Links und Statusangabe des Auftrags.*
