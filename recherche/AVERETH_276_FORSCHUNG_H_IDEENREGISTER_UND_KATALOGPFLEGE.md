# Avereth .276 · Forschung H · Ideen- und Entscheidungsregister – Inventur und Vorschlag zur Ideenkatalogpflege

**Abschlussbericht 30.11.2026 · unabhängiger Forschungsauftrag D zum Thema H** aus dem [Forschungsvorrat](../07_ROADMAP_NACH_10B_ENTWURF.md#forschungsvorrat-ag-30112026).

**Parallele Berichte:** Mindestens zwei weitere, unabhängige Claude-Aufträge bearbeiten dasselbe Thema: [`AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md`](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md) und der Belegordner [`AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/`](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/README.md). Damit deren Arbeit nicht überschrieben wird, trägt dieser Bericht einen eigenen Dateinamen. Alle sind ohne Abstimmung entstanden. Ein kurzer Abgleich steht in §8; er wurde erst nach Abschluss der eigenen Klassifikation vorgenommen.

**Verbindlichkeit:** Dies ist eine Forschungsinventur. Sie ist kein Kanon, keine Roadmapänderung und keine Implementierungsfreigabe. `02`, `04`, `07` und der Produktcode bleiben unverändert. §6 ist ein **Vorschlag** zur Pflege des Ideenkatalogs; darüber entscheidet der Nutzer (§7).

| Rahmen | Stand |
|---|---|
| Produktbasis | .276 = [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443); Version `4.3.0-c.6.6.276` im Manifest geprüft |
| Remote-HEADs bei Beginn | `main` [`3f74ac91`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3f74ac9145dbfb2087b0671ca10d31e6a491881d) · `experiment/211-openrouter-helper-single-runner` [`572fc297`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/572fc29714f4f3437ef6abf87d7eed1e41efb639) (nur gelesen) |
| Zwischenstände auf `main` | fremde H-Zwischenstände [`d950439d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d950439d) und [`5459eab8`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5459eab8) übernommen, nicht verändert; eigener Zwischenstand [`6c96667d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6c96667d) |
| Arbeitsweise | lokaler, losgelöster Lese-Checkout von `d2a4ba58`; keine Produktänderung, kein Remote-Branch, kein Providerrequest, keine ST-Daten; drei einstufige Leseaufträge (Fachpläne, Forschungsberichte, Spielerfeedback), deren Kernaussagen stichprobenartig gegen Originaldateien und Code geprüft wurden |
| Belegordner | [`AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/`](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/README.md): A Altlisten · B Fachpläne · C Spielerwünsche · D Forschungsberichte · Codebeleg- und ID-Skripte |

## 0. Kurzfassung

1. **Die „141 Punkte“ sind als Einzelpunkte nicht rekonstruierbar.** Sie standen nie im Repository. Schon die erste Fassung vom 21.10. ist ein Index aus zehn Themenblöcken plus 20 Kandidaten K01–K20; das Original lag in früheren ChatGPT-Chats. Klassifiziert wird deshalb auf Blockebene ([Beleg A §A.3](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/A_HISTORISCHE_LISTEN_33_K20_141.md#a3-die-141-punkte--nur-als-zehn-themenblöcke-erhalten)).
2. **33 Roadmap-Kandidaten (04.11.):** 7 umgesetzt, 13 teilweise, 4 offen, 7 zurückgestellt, 2 fortlaufende Prozesse, 0 verworfen. Gebaut wurden zwischen .158 und .276 der Großteil der Welt-, NPC- und UI-Ideen: PULSE, ROAD AHEAD, Rastgefahr, NPC E0–E3, Main/Minor, Monster A1/A2, Bossloot, E-Rang und UI E0–E10.
3. **Offen ist vor allem eine „zweite Welle“.** Dazu gehören NPC-Salienz und Eigeninitiative, Uhren, Gerüchte außerhalb der Szene und Story Sifting. Ebenso Signaturfähigkeiten und Bossphasen, Summons, neue Questfamilien, Engine-Shops, D–S-Ränge, Kompression und Legacy-Aufräumen. Für die Forschungen B–G ist das der Ausgangsbestand.
4. **Eine vom Nutzer bestätigte Richtung ist nie umgesetzt und nirgends mehr geführt:** „einsehbares und gezielt korrigierbares NPC-Memory“ ([.200-Analyse §9](ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md#9-bestätigtes-ziel-und-noch-offene-ausgestaltung)). UI-I3 ist ausdrücklich nur lesend. Registereintrag NPC-08.
5. **Status veraltet schneller, als er gepflegt wird.**
   - Main/Minor galt am 22.11. noch als „nicht implementiert“, war aber seit .208 verbindlich.
   - Kanon §8 beschreibt die PULSE-Formel von .162. Seit .269 gilt außerhalb von Dungeons eine additive Formel mit 40-%-Kappe.
   - `04` führt „kreative World-Skills“ als offen, obwohl `ability_world` seit Patch 6 existiert.
   - Die Fachpläne „PULSE-NPC A“ und „NPC-B1 Kompaktkarten“ haben keinen Umsetzungsvermerk, sind laut Code aber gebaut.
6. **Durch Kürzungen gingen Ideen verloren.**
   - Bei der Verdichtung am 22.11. ([f032fcb0](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f032fcb0)) fielen „Bossstärke“ und „Tatenbuch“ aus `07`.
   - Zwölf Spielerwünsche aus User01–User20 stehen heute weder in `02`, `04` noch `07` ([Beleg C](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/C_SPIELERWUENSCHE_USER01_USER20.md)).
   - Weitere 20 Restpunkte und offen gelassene Nutzerentscheidungen stehen nur in Einzelberichten oder Fachplänen ([Beleg B](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/B_FACHPLAENE_RESTPUNKTE.md), [Beleg D](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/D_FORSCHUNGSBERICHTE_RESTIDEEN.md)).
7. **Kurzkennungen kollidieren systematisch.** `E4` ist eine NPC-Phase und eine UI-Etappe, `D1` hat mindestens vier Bedeutungen. Selbst die NPC-Phasen wurden umnummeriert: In der Originalanalyse war E5 der „Beziehungsverlauf“, heute ist E5 „Eigenleben“. Die Gegenprobe findet `D1` in 43 und `B1` in 42 Markdown-Dateien.
8. **Empfehlung:** ein **kanonisches Ideen- und Entscheidungsregister**. Es enthält Domänen-IDs, eine Aliasspalte für alle historischen Kennungen, Status mit Beleg sowie Reviewer-Einwände getrennt von Nutzerentscheidungen. `04` wird zur Kurzsicht auf die offenen Einträge. Verworfenes und Festgelegtes stehen in einem Entscheidungsgedächtnis. Kürzungen erfolgen nur nach Registerabgleich. Der Registerentwurf steht in §3/§4, der Pflegeplan mit Abnahme in §6, die Entscheidungsfragen in §7.

## 1. Quellen und Methode

### 1.1 Klassifizierte Quellen

| Quelle | Stand / Commit | Umfang | Beleg |
|---|---|---|---|
| 141er-Index + K01–K20 + frühe Reviewentscheidungen | [04 bei 0ebf449](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf449/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) §2–§6; Erstfassung [5522d053](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5522d053/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) | 10 Blöcke, 20 Kandidaten | A |
| 33 Roadmap-Kandidaten W/Q/K/T | [07 bei 834fcd33](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) (.154) | 33 IDs, Batch28-Restpunkt, Abdeckungsmatrix | A |
| Letzter vollständiger ID-Status | [07 bei 292a4372](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/07_ROADMAP_NACH_10B_ENTWURF.md) (.204) | W/Q/K/T mit Kurzstatus | A |
| Ideenkataloge 05.11. und 19.11., Spielfluss-Zielbild .200 | [55d20eaf](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/55d20eaf65f521a25ea3e85cfa3390e215270683/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [292a4372](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [08](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/08_SPIELFLUSS_VEREINFACHUNG_200_ANALYSEBRIEF_2026-11-17.md) | thematische Kandidaten, sieben Prüfideen | A, D |
| Verdichtete Fassungen 22.11.–30.11. | `07`/`04` bei f032fcb0, b78cf02b, 629d3937, f8a2047e | Spur der Kürzungen | §2.2 |
| Aktueller Bestand | [04](../04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md), [07](../07_ROADMAP_NACH_10B_ENTWURF.md), [Kanon](../02_DESIGN_KANON.md) inkl. §10 | 6 Ideenzeilen, UI-I1–I8, Historientabelle, A–H | §3 |
| Historische Fachpläne | [`patch_plans_10b/`](../patch_plans_10b/README.md), 30 Plandateien | Varianten und Restpunkte | B |
| Spielerfeedback User01–User20 | `testrun_10b/**` (Originaltexte vor Reviewdeutung) | 95 Wünsche/Entscheidungen | C |
| Forschungsberichte | `recherche/` inkl. gelöschter Craft-Notiz | 122 Restideen/Entscheidungen | D |

### 1.2 Statuswörter, Beleggrade, Grenzen

**Status:**
- **umgesetzt:** gebaut.
- **teilweise:** Kern oder Teilaspekt gebaut.
- **offen:** gewünscht oder vorgeschlagen, ohne Entscheidung und ohne Bau.
- **zurückgestellt:** Es gibt eine ausdrückliche Verschiebung durch Nutzer, Kanon, Roadmap oder Katalog.
- **verworfen:** Nutzer- oder Kanonentscheidung. Reviewer-Ablehnungen sind als „Reviewer“ gekennzeichnet.
- **ersetzt:** durch eine andere Lösung abgelöst.
- **ungeklärt:** kein Folgebeleg.

**Beleggrade:**
- **C:** am .276-Code geprüft ([Skript](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/codebelege_276.sh), [Ausgabe](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/codebelege_276_ausgabe.txt)).
- **K:** im Kanon belegt.
- **D:** in Abnahme- oder Projektdokumenten belegt.

**Grenzen:**
- Codeprüfungen sind statische Fundstellen, keine Laufzeitabnahme. Ein fehlender Treffer belegt nur, dass ein benannter Mechanismus fehlt, nicht dass ein ähnlicher Effekt nie erzählt werden kann.
- Die Leseaufträge B–D wurden nicht vollständig nachgeprüft, nur ihre tragenden Aussagen (Stichproben in den Belegen genannt).
- Historische Spielstände wurden nicht verwendet.

## 2. Ist-Zustand der Ideenverwaltung

### 2.1 Wo Ideen heute liegen

| Ort | Rolle laut [Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md#dokumentation-nur-beim-etappenabschluss) | Befund |
|---|---|---|
| `04` | unpriorisierte Ideen, historische Entscheidungsspuren | 6 Themenzeilen, UI-I1–I8 und eine Historientabelle mit vier Themenfeldern. Außer UI-I* gibt es keine IDs und keinen Status je Einzelidee. |
| `07` | Fachrichtungen, beauftragbare Forschung | Themen und Entscheidungsgates sowie A–H. Die W/Q/K/T-IDs werden seit dem 22.11. nicht mehr geführt. |
| `02` §10 | ausdrücklich Unerwünschtes | knapp, ohne Herkunft je Punkt; viele Reviewer- und Nutzerablehnungen fehlen (§4) |
| `patch_plans_10b/` | historische Fachpläne | Restpunkte stehen nur im jeweiligen Plan. Laut README werden sie „in Forschung H abgeglichen“. |
| `recherche/` | Berichte | Offene Nutzerentscheidungen sind über Einzelberichte verteilt (Monsteranalyse 3–8, PULSE §10, .200-Analyse §9, UI-F-Punkte). |
| `testrun_10b/` | Spielerfeedback | einzige Quelle für viele kleine Spielerentscheidungen |

### 2.2 Verlauf der Verdichtung

| Datum / Commit | `07` | `04` | Wirkung |
|---|---|---|---|
| 04.11. [834fcd33](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33/07_ROADMAP_NACH_10B_ENTWURF.md) | 250 Zeilen | Langfassung | 33 Kandidaten mit Aufwand, Abhängigkeiten, Sol-Review |
| 22.11. [292a4372](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372/07_ROADMAP_NACH_10B_ENTWURF.md) | 106 | 36 | IDs mit Kurzstatus (.204) |
| 22.11. [f032fcb0](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f032fcb0) | 16 | 13 | ID-Liste entfällt; nur noch Archivlinks |
| 28.11.–30.11. | 18–54 | 16–46 | neue Themen (E-Rang, Party, UI-I1–I8, A–H) und eine Historientabelle „wiederauffindbarer Kandidaten“ |

Die Verdichtung war gewollt und hat die Lesbarkeit stark verbessert. Sie geschah aber ohne Abgleichliste. Was nur in der gekürzten Fassung stand, ist seither nur noch über Archivlinks auffindbar.

### 2.3 Konkrete Inkonsistenzen (Befund, keine Änderung)

| # | Befund | Beleg | Vorschlag |
|---|---|---|---|
| I-1 | Kanon §8 beschreibt die PULSE-Chance als relative Serie `min(60 %, 1,75 × Basis, …)`. Seit .269 gilt außerhalb von Dungeons: Grundwert 3 + Umgebung + Tageszeit + 1 je Fehlwurf (max. +10), Kappe 40 %. Die alte Formel gilt nur noch im Dungeon. | `src/v4/pulse.js:32, :329–344`; `rules.json` `pulse.additive`; [.269 AP1](AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md) | §8 nachführen; Paket D als „teilweise durch .269“ kennzeichnen |
| I-2 | Kanon §6 nennt einen „sinnvollen F-Einstieg“. Seit .205 gilt der Spielerwunsch „Sandbox-Board ohne Pflicht-L1-Quest“ als umgesetzt. | [Beleg C #73](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/C_SPIELERWUENSCHE_USER01_USER20.md) | Formulierung klären (N5) |
| I-3 | `07` meldete am 22.11. Main/Minor als „nicht implementiert“; verbindlich war es seit .208. Der Fehler verschwand durch Kürzung, nicht durch Korrektur. | Kanon §5 | Status nur im Register führen |
| I-4 | `04` führt „kreative World-Skills“ als offen. Skill-Einsatz auf Hindernisse und Gefahren gibt es seit Patch 6 (`ability_world`); offen sind nur eigene Welteffektarten. | `src/engine.js:288`, `src/v4/planner.js:83` | Restumfang präzisieren (PROG-05) |
| I-5 | Die Kopfzeile von `02` nennt „Kanon bis .265“, obwohl .271/.273/.276-Abschnitte ergänzt sind. | Kanon Z. 3 | redaktionell nachziehen |
| I-6 | `04` führt „plausible Tagesroutinen“ als wiederaufzugreifende Idee. Zwei Reviewer haben Tagesabläufe als Engine-Zustand abgelehnt. Das ist keine Nutzerentscheidung, wird aber nicht erwähnt. | V251G Z. 95; NKA Z. 271 ([Beleg D](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/D_FORSCHUNGSBERICHTE_RESTIDEEN.md)) | Einwand im Register zeigen (N9) |
| I-7 | Fachpläne A (PULSE-NPC-Begegnung) und B1 (Kompaktkarten) haben keinen Umsetzungsvermerk, sind aber im Code vorhanden. | `src/v4/world.js:293–295, :2423`; `src/context.js:1149` | beim Archivieren „Restpunkte → Register“ vermerken |

### 2.4 Kennungskollisionen

Viele Fachpläne nummerieren lokal. Dateiübergreifend sind diese Kennungen mehrdeutig.

| Kennung | Bedeutungen (Auswahl, belegt) |
|---|---|
| `E0–E6` / `E0–E11` / `E` | NPC-Kontinuitätsphasen (zudem umnummeriert: E5 Beziehung → E5 Eigenleben) · UI-Masterplan-Etappen · E-Rang |
| `D1–D12` / `D1–D6` / `D1–D11` / `D2, D3, D13` / `D` | Party .217 · Ortsbuch .190 · UI-Entscheidungen · NPC-E3 · D-Rang · Forschung D |
| `F1–F12` / `F1` / `F` | UI-Entscheidungen · Reise-/Rückwegfenster (Forschung B) · F-Rang · Forschung F |
| `S1/S2` | Stealth · Streaming .204 · Finanzschritte .144 |
| `B1`, `B2`, `B5` | Board-Slotrepair .203 · NPC-Kompaktkarten · Befunde B1–B8 .276 · Architekturreste B2/E · Dungeonabschnitte · Monster-Signaturbaukasten B1 |
| `C0–C3` / `C1–C4` | Chase-Varianten · Skill-Complexity · .276-Reviewbefunde · Monster-Sapienz C1–C4 |
| `A1/A2`, `A/B/C/D` | Monsterpakete · PULSE-Pakete · Fachpläne A/B/C · User07 A/B/C · PULSE-NPC-Plan A · Formelvariante A2 · Forschung A–H |
| `U1–U11` / `U1–U3` | Bossloot-Entscheidungen · User01-UI-Paket |
| `R1–R4` / `R1, R3` | Reviewschweregrade · UI-Einzelpunkte Etappe 1 |
| `K1–K9` / `K01–K20` / `K1–K7` | 33er-Liste Kampf · 141er-Kandidaten · Monster-A1/A2-Prüfregeln |
| `T1–T5` / `T4–T7` | 33er-Liste Technik · User07-Fragen |
| `P1–P9` | Performance-Review 8.2 · Preisbelege P1a–P1e · Validierungsetappen P7–P9 · Schweregrade |

**Gegenprobe:** [`id_kollisionen.py`](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/id_kollisionen.py) zählt Kennungen über alle Markdown-Dateien außerhalb von `testrun_10b/` und `avereth-engine/`. Die Bedeutungsfamilie wird nur heuristisch zugeordnet, die Zahlen sind ein Indikator ([Ausgabe](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/id_kollisionen_ausgabe.txt)). Beispiele: `E2` in 47 Dateien, `R1` in 48, `D1` in 43, `B1` in 42, `C1` in 39.

## 3. Kompakte aktuelle Übersicht – kanonisches Register (Entwurf)

**Regeln des Entwurfs:**
- Je Idee gibt es **einen** Eintrag. „Aliase“ sammelt alle historischen Kennungen und Doppelungen.
- IDs werden nie wiederverwendet. Zusammengeführte Einträge bleiben als Verweis stehen.
- „→ X“ nennt das Forschungsthema A–H oder den Ort der nächsten Klärung.
- **fett** markiert Einträge, die heute in `02`/`04`/`07` fehlen.
- Belege stehen in A–D.

### 3.1 Welt, PULSE, Orte

| ID | Idee | Status .276 | Aliase | → |
|---|---|---|---|---|
| WELT-01 | Ein PULSE-Fenster je geeignetem Zug; Dichte, Abwechslung, Abklingzeit | umgesetzt (.162–.168, Formel .269); Vielfalt/Feinjustierung (Paket D, §10-2/-7, F1-b) teilweise | W5, 6a, 141#44–56, PULSE A/B/C/D, U08/U12/U19 | B |
| WELT-02 | ROAD AHEAD als Reiserahmen, Reisehalt | umgesetzt; eigener Reisewurf ersetzt | W6, K12 | – |
| WELT-03 | Rast-/Wartegefahr außerhalb sicherer Unterkunft | umgesetzt (.164/.167) | W7, 6a, U02/U04/U08 | – |
| WELT-04 | Begrenzte NPC-/Fraktionsuhren | zurückgestellt bis E2/E3-/PULSE-Evidenz | W8, AIR §4.2 | B/C |
| WELT-05 | Gerüchte, Wissensweitergabe außerhalb der Szene | teilweise (Quellenarten `told`/`rumor`/`inferred` in der Szene) | W9, AIR §4.3 | B |
| WELT-06 | Story Sifting / Storylets: Anschlusshinweise aus echten Events | offen (Threadbuchung verworfen) | W10, AIR §4.5, FB203 §8 | B |
| WELT-07 | Erkundungs- und Fundvielfalt; Campfunde ohne Ja/Nein-Wurf | teilweise (Patch 6, Campsuche, Bodenfunde); L2 zurückgestellt | Q4-Teil, K13, L2, U01/U02/U04/U07P2 | G |
| WELT-08 | Monster-Sapienz, Lageanlässe statt Moral, Populationen, sapiente Anführer | teilweise (Sapienz ja/nein, Temperament, Kapitulation); Monster-Nutzerentscheidungen 3/4 offen | K3, MON C1–C4 | G/B |
| WELT-09 | Orts- und Bewegungsflexibilität | umgesetzt (.190–.265); Strengeempfinden bei .270 weiter berichtet | K10, U05C–U20, O1/O2 | User21 |
| **WELT-10** | Fail-forward bei Hindernissen, faire Sturz-/Naturgefahren | offen | U09, Fachplan .208 §2 | G |
| **WELT-11** | Vorsichtsmaßnahmen (Wache, versteckter Lagerplatz) senken das Rastrisiko | offen (in Paket C nur „Dach“) | AIR Z. 64 | B |
| **WELT-12** | PULSE: bekannte Personen bevorzugen; Gesprächsschutz vor neuen Anlässen | offene Nutzerentscheidungen | PUL §10.1/10.2, NPC-B1-Plan | B |
| **WELT-13** | Stadtgenerator (Nutzeridee: Mauer + Distrikte); Offline-Prüfung des Ortsgraphen | offen | DOR, CRAFT #4 | G |
| **WELT-14** | Obhut von Bodenobjekten als Zustand (Diebstahl, Fundsachen, Lager) | offen (Architekturfrage) | F275 §9 | G |

### 3.2 NPC und Party

| ID | Idee | Status .276 | Aliase | → |
|---|---|---|---|---|
| NPC-01 | *zusammengeführt in PROZ-01* | – | W1 | – |
| NPC-02 | Stabile Identität, Wiederbegegnung, Rollenwissen | umgesetzt (E0–E2, .158–.192); D12 `enter`-Pfad offen | W3-Kern, K09, U16, U79 | – |
| NPC-03 | Persönlichkeitsanker voice/manner/interest | umgesetzt (.174/.183); V-1 Extractor-Hinweis offen | E3 | C |
| NPC-04 | Salienz und Beziehungsentwicklung wichtiger NPCs (zweistufiges Gedächtnis) | zurückgestellt bis Evidenz | W2-Rest, E4 (NPC), „NPC-Favoriten“, Entwurf 27.10., NKA §5.9 | C |
| NPC-05 | Spieler markiert wichtige NPCs (`#npc pin`) | offene Nutzerentscheidung | `#NPC Name`, D7, U01 Z24 | C (mit NPC-04) |
| NPC-06 | NPC-Eigeninitiative mit kleinen gebuchten Folgen | zurückgestellt | W4, E5 (heute), E6 (NKA) | C/B |
| NPC-07 | Tagesroutinen | zurückgestellt; Reviewer: nicht als Engine-Zustand | W3-Option, 141#57–70 | N9 |
| **NPC-08** | **NPC-Gedächtnis einsehbar und gezielt korrigierbar** (Quelle, Alt→Neu, „nicht so passiert“) | offen; **Richtung vom Nutzer bestätigt** (A200 §9); Umfang offen | .200-Zielbild §6, A200 §5/§9 | C/A |
| NPC-09 | *zusammengeführt in UI-I3* | – | U18_04 Z11 | – |
| PARTY-01 | Dauerhafte Party, gemeinsamer Kampf, Teilung | umgesetzt (.217–.267) | U14, U18 | – |
| **PARTY-02** | Party-Onboarding: wann und wie einladen | offen | U18 Z3, Z15 | A |
| **PARTY-03** | Mehrfacheinladung | offen | U18_02 Z1 | A/C |
| **PARTY-04** | P7: Party-Akte im X-Vertrag vereinfachen | zurückgestellt (Nutzer) bis natürliche E-Kampagne | V252C Z. 126 | F/C |
| **PARTY-05** | Begleiter: Abfangen, „ich warte auf X“, Obergrenze, eigenes Wachstum, Nachlass | offen | PSF §4/§10/§12, Party-Fachplan Z. 138/148 | C |

### 3.3 Kampf, Monster, Progression

| ID | Idee | Status .276 | Aliase | → |
|---|---|---|---|---|
| KAMPF-01 | Haupt-/Nebenaktion inkl. Charge-Extraband, NPC-Taktik | umgesetzt (.208) | K1, .192-D, U06/U11 | – |
| KAMPF-02 | Flucht und Verfolgung | Mechanik vorhanden; natürliche C0-Abnahme nicht eigens belegt; C1–C3 ungeplant | Q4-Teil, Chase-Plan Z1–Z14 | User21 |
| KAMPF-04 | Signaturbaukasten: Status, Resistenz/Schwäche, angekündigte Angriffe, Bossphasen | offen; Voraussetzungen (Main/Minor, F→E) erfüllt; Monster-Nutzerentscheidungen 5–7 offen | K4, K17, MON B1/B3/B4, 141#14–28/71–87 | G/E |
| KAMPF-05 | Summons | offen | K6, AIR §4.7 | E/G |
| KAMPF-06 | Mehrband-/Sektor-AoE | Basis umgesetzt; Erweiterung zurückgestellt | K7, U01 Z4/Z14, U05B | – |
| KAMPF-07 | Zusatzwurf für situative Kapitulation | offen; ausdrücklich keine Freigabe | 04-Zeile, U13 | – |
| KAMPF-08 | Stealth S2: heimliche Suche/TAKE, `attempt` mit Detection | offen | S2, U07P2 | G |
| **KAMPF-09** | Gegnerinitiative / First Strike / Tier- vs. Intelligenzverhalten | offen; nie entschieden | U02 Z7, U04 Z3, U18_04 Z5 | G/E |
| **KAMPF-10** | Mobile, verwundbare Gegner (Mages) | offen | U05C Z3 | E |
| **KAMPF-11** | Sidestep als dominante Wahl, Zweck von Blink, Solo-Aktionsverhältnis | offene Designfragen | MM208 §2 | E |
| **KAMPF-12** | Konter/Lauer, Teilbewegung außerhalb des Kampfes, volle Ambush-Kombination | offen (.192-A durch .208 entschärft) | .192-A/B/C, Main/Minor-Plan Z. 174 | E |
| **KAMPF-13** | Fluchtmalus −10 → −5 je Verfolger; Gruppen-Burst | nicht umgesetzt; historischer Balancekandidat | PATCH_KAMPFWERTE Schritt 3/4 | E |
| **KAMPF-14** | Echte ortsgebundene Deckung als Minor | offen | Fachplan .208 Z. 54 | E |
| MON-01 | Anatomie- und Bewaffnungsquelle | umgesetzt (.184/.186); A1-β, A2-4, Kreatur-Fernkampf D2 offen | K2, A1/A2 | – |
| MON-02 | Besondere Belohnung Elite/Guardian/Boss | umgesetzt (.193/.194) | Bossloot V1, U1–U11 | – |
| MON-03 | Lootqualität, Sammelverkauf, Wertbereiche | teilweise | 141#71–87 | E |
| **MON-04** | Stärkere Floor-Bosse | offen; seit 22.11. nicht geführt; pauschaler Bossbuff (Reviewer) ohne klaren Nutzen | U04 Z13, AK195 | E |
| **MON-05** | Artkonsistenz, Artkarte, Content-Ehrlichkeit | offen; Artkarte = Monster-Nutzerentscheidung 8 | MON A3/A4/M-E, A1-γ | G |
| **MON-06** | Bossloot-Erweiterungen: Schatzkammer, benannte Unikate, Passive Stone ab E, Hort | offen | Bossloot-Varianten C/E, Plan Z. 377–382 | E/G |
| PROG-01 | F→E-Balance, XP, Startwerte | umgesetzt als Fachentscheidung (.195, .263); Beobachtung offen | K8, U01 Z20, U04 Z13 | E |
| PROG-02 | Ränge D–S, B+-Passivkapazität | zurückgestellt bis E-Spielerfahrung | K9, C261 §10.9 | E |
| PROG-03 | Rang-/Qualitätskalibrierung der Ausrüstung | offen (inkl. F-exceptional 22 > E-exceptional 20, F-fine-Schild) | Analyse .195, Bossloot-Gegenreview Z. 71 | E |
| PROG-04 | Organische Skills, Klassen, Evolution | umgesetzt (Patch 9, .263; `effect_scale` E) | K14, K15, S-B | – |
| PROG-05 | Eigene Welteffektarten für Skills | teilweise (`ability_world` auf Hindernisse) | K5, K16, AIR §4.6 | G |
| PROG-06 | Startklassen umbauen | **verworfen** (Nutzer) → VERW-03 | 141#71 | – |
| PROG-07 | Synergien, Elitefähigkeiten | offen (nur Blockebene) | 141#71–87 | E |
| **PROG-08** | Tatenbuch: bedeutsame Taten als Entwicklungsbeleg | offen; seit 22.11. nicht geführt | U04 Z13, 07 (292a4372), Bossloot-Plan | E |
| **PROG-09** | E-Einstiege je Startstadt (Glassmere, Alderwatch, Ashbridge) | offen; Kanonentscheidung | C261 §10.6 | E |

### 3.4 Quests, Handel, Planung

| ID | Idee | Status .276 | Aliase | → |
|---|---|---|---|---|
| QUEST-01 | Neue Questfamilien, Meilensteine, alternative Lösungswege, E-Auftragsfamilien | offen (Verben im Generator vorhanden) | Q6, K07, 141#29–43, C261 §9 | D |
| QUEST-02 | Delivery/Escort reaktivieren | zurückgestellt (ruhend) | Q7 | D |
| QUEST-03 | Überlappende Jagden ohne Doppelcredit | zurückgestellt | Q8 | D |
| QUEST-04 | Dungeonvielfalt (Varianten, seltene Events, Resetvarianten) | teilweise | Q9, 141#14–28 | D/G |
| QUEST-05 | Boardzusammensetzung, Qualitätsfilter, Folgetag | teilweise; 4+1 zur Diskussion; L1-Pflicht entfallen | K08, U07 Z25–29 | N5 |
| QUEST-06 | Board bei Ankunft erzeugen; Gerüchte als Auftragsinspiration | offen | 04 „Gildenboard“, U18 Z11 | D |
| QUEST-07 | Dungeon-Cull-Credit | umgesetzt | K03 | – |
| HANDEL-01 | Engine-Shops mit Katalog; eine Angebotsquelle | zurückgestellt (Alternativentwurf) | Q1, Board-/Offer-Plan B, U08 Z11 | N10 |
| HANDEL-02 | Bekannte Boards/Offerten ohne Erzählung | teilweise (ohne Planner; Erzählung bleibt, Dopplung toleriert) | Q2, K01, Board-Plan A | F |
| HANDEL-03 | Kleinzahlungen ohne zweite Bestätigung, Ausgabengrenze, Standardtavernen | teilweise (`#pay`, Handels-HUD, Bett 24 h); Richtung bestätigt, Zahlen offen | .200-Zielbild §3, A200 §4/§9 | F |
| **HANDEL-04** | Erstgebot direkt verbindlich; eine Preisquelle/Preistransparenz | offen | U12 Z23–37, R263 | F/D |
| **HANDEL-05** | Mengenwahl: mehrere freie Mengen, Stapel, Teilmengen | offen (teils F2) | Handels-HUD-Plan, U08H §6.2, GPT-04 | A |
| **HANDEL-06** | Engine-Ankauf für Standardloot; native Kaufkarte | offen | Finanzplan „Später“ | F |
| **PLAN-01** | Mehrere Absichten in einer Nachricht zuverlässig | offen; laut U12-Review „wichtigstes Signal“ | U12 Z25/Z35, U18_02 Z3 | User21 |
| **PLAN-02** | Smalltalk nicht als Mechanik deuten („rest“, Verkauf) | offen | U02 Z30/32, U12 Z15 | User21 |
| PLAN-03 | G1 Planner-Regeln (fehlender GO, Halt an der Schwelle) | zurückgestellt (Nutzer); in `03` als unbeauftragt genannt | G1, „vierte Richtung“ U11E | – |

### 3.5 Bedienung

| ID | Idee | Status .276 | Aliase |
|---|---|---|---|
| UI-01 | Lesbares HUD, Kampf-/Skillanzeige, Designsystem | umgesetzt (.157–.276) | K05, Q5, 141#88–101, U01–U18 |
| UI-02 | Weltabgleich-/Speicherstatus | umgesetzt (.203); Ehrlichkeit der Anzeige bei User21 beobachten | .200-Zielbild §4, U05C Z9, U17 Z1 |
| UI-03 | Ereigniskarten (Quest bereit, Level-up, Tod) | teilweise (Zugkarte); eigene Todeskarte nicht gefunden | K04 |
| UI-04 | Ziel-/Fokuszeile | umgesetzt | K06 |
| UI-05 | Journal | teilweise (`#journal`) → Erweiterung UI-I2 | K11 |
| UI-06 | Karten | Dungeonkarte umgesetzt → Weltkarte UI-I1 | Q5 |
| UI-07 | Aktionsoberfläche, Entwürfe, typisierte Züge | umgesetzt (E0–E10); ST-Quick-Replies ersetzt | K20, .200-Zielbild §1 |
| UI-08 | Rast/Warten/Reise als Systemweg | teilweise (`#rest`, Wege & Ziele, `#go`, „Bis zum Abend“); Teleport verworfen | Q3 |
| UI-09 | „So übernehmen / Bearbeiten“ für unsichere Weltfolgen | weitgehend ersetzt durch .265-Gewichtung (Swipe statt Bestätigung); als Ausnahmewerkzeug offen | .200-Zielbild §2, A200 §5 |
| UI-I1…UI-I8 | Weltkarte, Journal, NPC-Verzeichnis, Bestiarium, Ausrüstungsvergleich, konfigurierbare HUDs (F4), Musik/Ambient, Inventarsuche (+ Skillfilter) | offen, unverändert aus `04` | UI-I*, F4, Dynamic Audio, C261 §12.3 |
| UI-18 | E11 grafische Charaktererstellung | offen, unbeauftragt (F10) | UI-Masterplan |
| UI-19 | Hintergrundbilder je Ort | umgesetzt (E5) | ST-UI-Analyse |
| UI-20 | *zusammengeführt in VERW-15* | – | TTS |
| **UI-21** | Welt-Swipe-Semantik: „Letzte Antwort ersetzen“ vs. „Anders erzählen“, sichtbarer Rücksprung | offene Nutzerentscheidung | A200 §7/§9 |
| **UI-22** | .276-Restpunkte für User21: C5, N1, N2, N5, N7, C11 und GPT-01 bis GPT-05 | „nach Spieltest“, kein Auftrag | K276 §6, G276, F275 |
| **UI-23** | Aktionsverzeichnis als Grundlage für UI-I1–I8; Turn-Inspector (Debug-Ansicht) | offen | F275 §9, CRAFT #2 |
| **UI-24** | Kampf als Vorrang-Panel (F3-b), Popup-Dialog, typisiertes „Untersuchen“, Engine-Angebot als Auswahltyp | offen, „bei Bedarf“ | UIF, UI01, UI3 §3.4–3.5 |

### 3.6 Technik und Prozess

| ID | Idee | Status .276 | Aliase | → |
|---|---|---|---|---|
| TECH-01 | Modellaufrufe, Latenz, Kosten je Handlung | teilweise, fortlaufend | T1, K19, 141#102–117, U05/U07 | F |
| TECH-02 | Lebenszyklus-Kompression toter Gegner | zurückgestellt (nur bei Messung) | T2 | F |
| TECH-03 | Legacy-/Altstandcode aufräumen, `world.js` entflechten | offen; durch Entscheidung vom 30.11. neu abzuwägen (§5.3) | T3, B2/E, B261 | N10 |
| TECH-04 | Architekturvergleiche (Gen4, Craft, dynamischer GM) | erforscht; dynamischer GM als Produktpfad ersetzt | T5 | – |
| TECH-05 | Kontextverdichtung, Bogen-Gedächtnis, Fold-Cache, Save-Verschlankung | zurückgestellt bis Engpass | T7, AIR §4.4, Arch. 126 Z. 171 | F |
| TECH-06 | Extractor-Skip / Combat-Extractor-lite | offen; nur als kontrollierter Versuch mit Nutzerzustimmung | K18, A200 §6.4 | F |
| TECH-07 | Provider-Caching A/B | erforscht (.203); Ergebnis in Forschung F weiterführen | 141#102–117, P5 | F |
| TECH-08 | Alte Einzelbefunde ohne Folgebeleg (Batch28-Hemd, K02, Finanz-Audit §11-2/3/5) | ungeklärt | – | N8 |
| **TECH-09** | Wartezeitziele je Zugart (20/30/40/< 60 s, Durchschnitt) | Spielerwunsch, nicht geführt | U07P2 Z3, U12 Z39, User07 T5 | F |
| TECH-10 | Vergleichstest mit anderer KI-RPG-Plattform | optional | AIR §6 | F |
| TECH-11 | Kleineres Modell je Rolle; Narration und Deltas in einem Aufruf | optional A/B; Ein-Aufruf von Claude nicht empfohlen | B261, V251G | F |
| TECH-12 | Eigenständige App statt ST-Erweiterung | „allenfalls, wenn ST-Grenzen real stören“ | B261 | – |
| TECH-13 | AGENTS.md für Content-Arbeit mit Coding-Agents | Vorschlag | CRAFT #9 | – |
| PROZ-01 | Natürliche Langzeittests, Spielgefühl-Metriken | teilweise, fortlaufend; Metriken (unsichtbare Wände je 100 Eingaben, Wiederholungsmaß) nicht umgesetzt | W1, T4, AIR §4.9, U16 Z9 | F/User21 |
| PROZ-02 | QS-Praxis (Golden-/Replaytests, Hidden-State-Differenzproben) | umgesetzt; seit 30.11. ohne Pflicht zu historischen Kampagnenvergleichen | 141#131–141, F275 §9 | – |

**Umfang (per Skript gezählt):** 104 Registerzeilen, davon 3 zusammengeführte Verweise; die Zeile UI-I1…UI-I8 steht für acht Ideen. Von den 101 Einträgen sind 19 umgesetzt, 20 teilweise umgesetzt oder erforscht, 61 offen, zurückgestellt, ungeklärt oder als Nutzerentscheidung offen und einer verworfen (PROG-06 → VERW-03). 31 Einträge sind heute in `02`/`04`/`07` nicht geführt (fett).

## 4. Entscheidungsgedächtnis: verworfen, ersetzt, festgelegt

Diese Punkte sind **keine offenen Ideen**. Sie sollen auffindbar bleiben, damit niemand sie unbemerkt wieder vorschlägt. Kanon §10 enthält nur einen Teil.

| ID | Entscheidung | Art | Quelle |
|---|---|---|---|
| VERW-01 | Harte Traglast, Hunger/Durst, Waffenhaltbarkeit | verworfen | 141#118–130; Kanon §4/§10 |
| VERW-02 | Komplett geskriptete Kampagne, Pflicht-Hauptquest, starres Dungeon-Drehbuch | verworfen | 141 §4.2; Kanon §7/§10 |
| VERW-03 | Feste Skill-/Klassenbäume; Startklassenumbau #71 | verworfen (Nutzer) | Kanon §8; 141#71 |
| VERW-04 | PC-Level-Skalierung von NPCs/Monstern | verworfen | Kanon §5/§10 |
| VERW-05 | Formale Privatquests, Arbeitsnachweise, Trophäen | verworfen | Kanon §4/§6; PATCH_PRIVATJOB |
| VERW-06 | Pflichtmenüs, Autopilot-PC, Pflicht-Continues; Bestätigung jeder unsicheren Weltfolge | verworfen | Kanon §1/§10; FB203 §9 |
| VERW-07 | Laufende LLM-Agenten, NPC-Vollsimulation, zweite Zustands-/Memorybank; Beziehungspunktsystem; Vektor-DB als Pflicht | verworfen (Kanon) bzw. nicht verfolgt (Reviewerkonsens) | Kanon §10; NPC-Fachplan; AIR §5 |
| VERW-08 | Persistentes `turn.mode`-Feld | verworfen (Reviewer) | 141 §2 |
| VERW-09 | Narrator-Längen-Cap 150 Wörter | verworfen (Reviewer) | 141 §4.2 |
| VERW-10 | Kostenlose Rettung beim PC-Tod; Wiederbelebung, Downed-Zustand, Ersatzheld | verworfen (vom Nutzer bestätigt) | 141 §4.2; PSF D7 |
| VERW-11 | PULSE nach Zeitexposition, Hybrid, λ-Zeitrate; Reisegate ausweiten | verworfen (Nutzer 04.11.) | 33er §2; W5/W6-Plan |
| VERW-12 | Eigenständiger ROAD-AHEAD-Encounterwurf | ersetzt durch PULSE (Nutzer 04.11.) | Kanon §8 |
| VERW-13 | Dynamischer GM / Architekturalpha, Hybrid B/C1 als Produktpfad | ersetzt (17.11., archiviert) | AEX |
| VERW-14 | Teleport bzw. universelle Schnellreise | verworfen | Kanon §7 |
| VERW-15 | TTS; Bildgenerierung im Zug; Function Calling; ST-Quick-Replies; modellbefüllte Tracker; Spielerwürfe per Knopf | verworfen (TTS: Nutzer 29.11.; übrige Analyse) | [ST-UI-Analyse](ST_UI_HUD_REISEN_ANALYSE_20261129.md) |
| VERW-16 | User15-D2 (P2-Regel für Basic Attack) | verworfen (Nutzer) | Kanon §5 |
| VERW-17 | Gegner-Intent jeden Zug als Großumbau | verworfen (Reviewer); Ankündigen starker Angriffe bleibt in KAMPF-04 | 141 §4.2 |
| VERW-18 | Gerüchte-Stufenabstieg/globaler Ruf; Story Sifting als gebuchter Thread | verworfen (Reviewkorrektur) | AIR §4.3/§4.5 |
| VERW-19 | Planner abschaffen, Rollen zusammenlegen, Ein-Agent mit Tool-Calls, DB statt Event-Sourcing, zweiter Prosa-Pass | nicht empfohlen (Reviewer) | B261 §10; CRAFT #7 |
| VERW-20 | Ökosimulation, LLM-Statblock je Art, Moral-/Temperamentzahl | nicht empfohlen; Temperamentloops Kanon §10 | MON Z. 35–40 |
| VERW-21 | Endliche Händlerlager; Bank, Kredit, Tausch, NPC-Börsen, Marktsimulation | nicht empfohlen / Nichtziel | Shops-Plan Z. 40; Finanzplan Z. 109–121 |
| VERW-22 | „Engine bucht zuerst“: Vorabbuchung, Umkehr der Ankunftsregel, Ankunft vor Erzählung, Auto-Swipe bei no_go | **abgelehnt (Nutzer)**: Architektur A bleibt; Wiedervorlage nur bei ≥ 3 Verlusten je 100 GO | G23 Z. 7–10; DOR; FA–FC |
| VERW-23 | Layout B (Seitenpanel); Engine-Tag für Ortsfunktionen (F7-c); räumliche Dungeonkarte (F8-b); Anker/Haltung auf NPC-Karten (F9-b/c) | entfällt bzw. Nutzer wählte jeweils Variante a | UIM D1; UIF |
| FEST-01 | XP ist nicht zu wenig; kein Farmnerf ohne Beschluss | Spielerentscheidung | U01 Z20; Kanon §5 |
| FEST-02 | CLARIFY statt Narrator-Token bei Unklarheit beibehalten | Spielerentscheidung | U01 Z8 |
| FEST-03 | Board-Dopplung durch den Narrator tolerieren, solange keine relevante Zeit verloren geht | Spielerentscheidung | U07 Z10 |
| FEST-04 | Keine Mikrooptimierung für wenige Tokens; Streaming ist keine Wartezeitlösung | Spielerentscheidung | U07 Z8, Z12–13 |
| FEST-05 | Paraphrase der Spielerrede: beobachten | Spielerentscheidung | U12 Z11 |
| FEST-06 | Abnahme über natürliche Spielfolgen statt nur grüner Einzeltests | Arbeitsweise | U16 Z9; `01` |
| FEST-07 | Spielstände nur innerhalb eines Builds bis zur Beta | Nutzerentscheidung 30.11. | Kanon §0 |
| FEST-08 | Keine eigene Smartphone-/Touch-Optimierung | Nutzerentscheidung (F11) | UIM; K276 §6 |

## 5. Offene Probleme, Alternativen und Auswirkungen

### 5.1 Ideenverwaltung: vier Alternativen

| Variante | Beschreibung | Vorteile | Nachteile / Risiken |
|---|---|---|---|
| **A · Status quo** | `04` bleibt Themenliste, Historie per Archivlink | kein Aufwand, kurze Dateien | Verluste wie bei f032fcb0 wiederholen sich; IDs kollidieren weiter; jede Forschung muss die Historie neu erschließen (diese Untersuchung brauchte dafür drei breite Leseaufträge) |
| **B · Register als eigene Datei, `04` als Kurzsicht** *(empfohlen)* | §3/§4 als Registerdatei mit Domänen-IDs und Aliasen; `04` zeigt nur offene/zurückgestellte Einträge mit Link | ein Ort für Status und Herkunft; Kürzungen prüfbar; `04` bleibt kurz; passt zu „Dokumentation nur beim Etappenabschluss“ | Pflege je Etappe (geschätzt 10–20 Zeilen); kann ohne Pflegeregel wieder veralten |
| **C · Maschinenlesbares Register + erzeugte Ansicht** | wie B, als CSV/JSON mit Prüfskript (Status ohne Beleg, doppelte IDs, tote Aliase) | automatische Konsistenzprüfung, Filter; liegt im parallelen Ordner `…_IDEEN_UND_ENTSCHEIDUNGSINVENTUR` bereits als Prototyp vor (`inventar.json`, `pruefe_inventar.py`) | zusätzliches Werkzeug; JSON-Diffs schwerer zu reviewen als Markdown; bei rund 100 Einträgen nur lohnend, wenn die Prüfung regelmäßig läuft |
| **D · Ideen je Forschungsthema A–H** | jede Forschung führt eigene offene Ideen | Nähe zur Fachplanung | Querschnittsideen (Party-Onboarding, PLAN-01/02, NPC-08) fallen durch; wieder verteilte Statusquellen |

**Kennungen:** Domänenpräfix plus laufende Nummer (`NPC-04`). Lokale Fachplankennungen (D1, F2 …) bleiben in ihren Dokumenten gültig. Bei dateiübergreifender Erwähnung werden sie qualifiziert, z. B. `UI-D9`, `PARTY-D3`, `NPC-E4`, `UI-E4`. Historische Texte werden **nicht** umgeschrieben; das Register übersetzt.

**Reviewer-Einwände:** Das Register sollte eine Spalte „Einwand“ führen. Dort steht etwa „Tagesroutinen: zweimal als Engine-Zustand abgelehnt (Reviewer)“. Ein Einwand ist keine Nutzerentscheidung und darf nicht stillschweigend als Verwerfung gelten.

### 5.2 Inhaltliche Lücken mit Spielrelevanz für User21

Diese Punkte sind aus Spielersicht am wahrscheinlichsten relevant. Sie sollten beobachtet werden, ohne Testzwang und ohne automatischen Patch:

1. **PLAN-01 mehrere Absichten pro Nachricht** – laut U12-Review das wichtigste Signal; berührt Spielerhoheit (Kanon §1).
2. **KAMPF-09 Gegnerinitiative** – dreimal unabhängig berichtet (U02, U04, U18_04). Die Frage „First Strike entfernen oder Gegner reagieren besser“ wurde nie entschieden.
3. **NPC-08 korrigierbares NPC-Gedächtnis** – bestätigte Richtung; bei Erinnerungsfehlern in User21 ist das die vorgesehene Antwort statt neuer Validatoren.
4. **UI-02 ehrliche Speicheranzeige** – zweimal berichtet; ob .276 sie löst, ist ungeprüft.
5. **WELT-01 Vielfalt** – „nicht immer Spuren/Reisestopp“ (U08, U12); Forschung B.
6. **MON-04/PROG-08 Bossstärke und Tatenbuch** – Spielerwunsch, am 22.11. verloren; berührt Forschung E.

### 5.3 Neue Abwägung durch die Spielstandentscheidung vom 30.11.

TECH-03 (Legacy-Aufräumen) war durch die Vorsicht „gemeinsam genutzte Funktionen nicht als vermeintlichen Legacy-Code entfernen“ (Kanon §0) gebremst. Seit 30.11. müssen ältere Spielstände nicht mehr geladen werden. Damit entfällt ein Teil der Gründe für Altpfade, besonders für Sonderbehandlungen „älterer Spielstände“. Der Code enthält 117 Legacy-/Altstand-Verweise in `src`, den stillgelegten Interpreterpfad A und eine `world.js` mit 4168 Zeilen.

- **Pro:** weniger Code und Verzweigungen; leichtere Reviews; Grundlage für Forschung F.
- **Contra:** Replay- und Regressionskorpora nutzen historische Daten. Delivery/Escort sind ausdrücklich zu erhalten. Aufräumen ist ein Produkteingriff mit eigenem Testbedarf.
- **Empfehlung:** nur als eigener, später beauftragter Schritt mit Nutzungsinventar, nie als Nebenprodukt eines Featurepatches (Kanon §10). Entscheidung N10.

### 5.4 Entscheidungsrückstand

Neben den Ideen gibt es einen Rückstand **ausdrücklich offen gelassener Nutzerentscheidungen**, die bisher nur in Einzelberichten stehen:
- Monsteranalyse: Nutzerentscheidungen 3–8 (WELT-08, KAMPF-04, MON-05)
- PULSE: §10.1/10.2 (WELT-12) und F1-b (WELT-01)
- Welt-Swipe-Semantik (UI-21)
- Umfang der Memorykorrektur (NPC-08)
- Kleinzahlungsgrenze (HANDEL-03)
- `#npc pin` (NPC-05)
- Engine-Shops (HANDEL-01)

Das Register macht diesen Rückstand sichtbar. Er muss nicht sofort abgebaut werden; die Forschungen B–G können ihn als Eingangsliste nutzen.

## 6. Vorschlag zur Ideenkatalogpflege und Umsetzungsplan (nicht ausgeführt)

**Umsetzung erst nach Nutzerentscheidung N1–N4, bevorzugt gebündelt mit dem nächsten Etappenabschluss nach User21.** Es handelt sich ausschließlich um Dokumentationspflege; Produktcode bleibt unberührt.

### 6.1 Schritte

| # | Schritt | Ergebnis | Aufwand |
|---|---|---|---|
| S1 | Registerdatei anlegen (Ort nach N2): §3 und §4 dieses Berichts, ergänzt um die Spalte „Einwand“ | `IDEEN_UND_ENTSCHEIDUNGSREGISTER.md` | eine Dokumentationsrunde |
| S2 | Die parallelen H-Berichte zusammenführen (§8): ein Register, abgestimmte Statuswörter, Entscheidung B oder C nach Ansicht beider Prototypen | ein abgestimmter Status je Eintrag | klein bis mittel |
| S3 | `04` umstellen: Historientabelle durch Registerverweis ersetzen; die sechs Themenzeilen mit Register-IDs versehen (Gildenboard → QUEST-06, Erkundung → WELT-07, Handel → HANDEL-03/01, Monster → WELT-08/KAMPF-04, Kapitulation → KAMPF-07, Abenteuerfamilien → QUEST-01); fett markierte Einträge je Domäne als Kurzliste aufnehmen; UI-I1–I8 und A–G unverändert; „kreative World-Skills“ präzisieren | `04` bleibt etwa gleich lang, verliert nichts | klein |
| S4 | Kanon redaktionell nachführen (N4): I-1 PULSE-Formel .269, I-5 Kopfzeile, I-2 Board-Einstieg nach N5 | keine Regeländerung, nur Nachführung | klein |
| S5 | Pflegeregel in `01` (N3): „Vor einer Kürzung von `04`/`07` werden entfallende Einträge mit dem Register abgeglichen. Ohne Registereintrag kein Entfernen. Dateiübergreifende Kennungen werden qualifiziert.“ | Verluste wie f032fcb0 vermeiden | sehr klein |
| S6 | `patch_plans_10b/README.md`: Restpunkte-Satz auf das Register umstellen; bei künftigem Archivieren eines Plans Restpunkte → Register-ID vermerken | I-7 vermeiden | sehr klein |
| S7 | Forschungen B–G: bei Abschluss Statusänderungen ins Register übernehmen | Register bleibt aktuell | laufend |

### 6.2 Abnahmeplan

| # | Prüfung | Erwartung | Werkzeug |
|---|---|---|---|
| P1 | Jede historische ID aus der 33er-Liste, K01–K20, UI-I1–I8, A–H sowie den Restpunkten in B und D ist im Register als Eintrag oder Alias auffindbar | 100 % | Textsuche; optional Alias-Prüfung analog [`id_kollisionen.py`](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/id_kollisionen.py) |
| P2 | Kein Registereintrag ohne Status und ohne mindestens eine Quelle | 0 Treffer | Sichtprüfung/Skript |
| P3 | Jeder Status „umgesetzt/teilweise“ hat Build oder Codefundstelle | 0 fehlend | [`codebelege_276.sh`](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/codebelege_276.sh) je Build anpassen |
| P4 | `04` enthält nur offene/zurückgestellte Einträge, jeweils mit Register-ID; UI-I1–I8 und A–G unverändert | ja | Diff-Review |
| P5 | Keine fett markierte Idee aus §3 fehlt nach der Umstellung | 0 fehlend | Abgleichliste |
| P6 | Alle relativen Links in `04`, `07`, Register und Bericht lösen auf | 0 tote Links | Linkprüfung (z. B. das Werkzeug des parallelen H-Berichts) |
| P7 | Unabhängiger GPT-Gegenreview gemäß Arbeitsweise | Befunde eingearbeitet | Review |

## 7. Empfehlungen und offene Nutzerentscheidungen

**Empfehlungen**

1. Variante B (§5.1): Register als Zielort für Ideenstatus; `04` als Kurzsicht. Wenn die regelmäßige Prüfung gewünscht ist, ist C (paralleler Prototyp) die Erweiterung. Alle H-Berichte vor der Übernahme zusammenführen (S2).
2. Die 31 bisher nirgends geführten Einträge (fett in §3) vor dem nächsten Kürzungsschritt aufnehmen, besonders NPC-08, PLAN-01, KAMPF-09, MON-04, PROG-08 und PARTY-02/03.
3. Kanon-Nachführungen I-1, I-2 und I-5 beim nächsten Etappenabschluss bündeln.
4. Bei User21 ohne Testzwang auf die sechs Punkte aus §5.2 achten.
5. TECH-03 erst nach eigener Abwägung beauftragen (§5.3).
6. Forschungen B–G nutzen das Register und den Entscheidungsrückstand (§5.4) als Eingangsliste.

**Offene Nutzerentscheidungen**

| # | Frage | Optionen |
|---|---|---|
| N1 | Soll ein kanonisches Ideen- und Entscheidungsregister eingeführt werden? | A Status quo · B Register + Kurzsicht (empfohlen) · C maschinenlesbar · D je Forschungsthema |
| N2 | Wo liegt das Register? | eigene Datei im Wurzelverzeichnis neben `04` (empfohlen) · Anhang von `04` · Belegordner |
| N3 | Pflegeregel „keine Kürzung ohne Registerabgleich“ und qualifizierte Kennungen in `01` aufnehmen? | ja / nein |
| N4 | Kanon redaktionell nachführen (PULSE-Formel .269, Kopfzeile, Board-Einstieg)? | jetzt · beim nächsten Etappenabschluss (empfohlen) · nicht |
| N5 | Board-Einstieg: Gilt der Sandbox-Wunsch (keine Pflicht-L1-Quest) als Kanon? Bleibt 4+1? | je ja / nein |
| N6 | Welche der 31 neu aufzunehmenden Einträge sind überhaupt noch gewünscht? | je Eintrag aufnehmen / verwerfen |
| N7 | Gibt es den ursprünglichen 141er-Chatexport noch? Nur damit ist eine Einzelpunktinventur möglich. | Export liefern / Blockebene genügt |
| N8 | Ungeklärte Altbefunde (TECH-08: Batch28-Hemd, K02, Finanz-Audit §11-2/3/5) | schließen / bis zur Reproduktion offen halten |
| N9 | Tagesroutinen (NPC-07): trotz zweifacher Reviewer-Ablehnung als Engine-Zustand weiter als Idee führen? | weiter führen (nur erzählerisch) / verwerfen |
| N10 | Zwei zurückgestellte Grundsatzthemen: Engine-Shops (HANDEL-01) und Legacy-Aufräumen (TECH-03) – wann wieder vorlegen? | nach User21 · nach E-Erfahrung · nicht |

## 8. Abgleich mit dem parallelen H-Bericht

Gelesen wurde nur Beleg 01 des Berichts `…_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN` im Stand von `d950439d` (Altlisten gegen .276), und zwar erst nach Abschluss der eigenen Klassifikation. Der dritte Bericht (`…_IDEEN_UND_ENTSCHEIDUNGSINVENTUR`, Zwischenstand `5459eab8`) wurde inhaltlich nicht gelesen; laut Commitnachricht enthält er ein maschinenlesbares Register mit 393 historischen Kennungen, 96 Einträgen und 37 Entscheidungen. Beide können sich seither weiterentwickelt haben.

- **Substanz:** Für die 33 Kandidaten stimmen beide Untersuchungen in der Sache überein: was gebaut ist, was fehlt, mit weitgehend denselben Codefundstellen. Unabhängig voneinander kommen beide zu denselben Kernbefunden: Board-Lesen bleibt erzählt, `ability_world` ist ein Teilstand, es gibt keinen Summon- und keinen Signaturcode, und der Batch28-Restpunkt ist ungeklärt.
- **Abweichende Statuswörter:** Vor dem Abgleich wichen 8 von 33 Kandidaten ab (W1, W3, W4, W9, Q1, K8, K9, T5), dazu 3 der ersten 8 K0x-Kandidaten (K02, K04, K08). Alle Abweichungen liegen zwischen benachbarten Kategorien (umgesetzt/teilweise, offen/zurückgestellt, ersetzt/ungeklärt). Nach dem Abgleich wurden hier vier Einstufungen an den Quellen nachgeprüft und angepasst: W4, Q1 und K9 auf „zurückgestellt“, weil eine ausdrückliche Verschiebung belegt ist, und W9 auf „teilweise“ nach Codeprüfung (`delta.js`). Aus derselben Definition wurde W8 auf „zurückgestellt“ gesetzt und weicht deshalb jetzt ab. Verbleibende Abweichungen: W1, W3, W8, K8, T5.
- **Folgerung:** Zwei unabhängige Inventuren waren sich bei etwa einem Viertel der Kandidaten über die Nachbarkategorie uneinig, nicht über die Sache. Die Statuswörter brauchen deshalb eine harte Definition; besonders „zurückgestellt“ darf nur bei ausdrücklicher Verschiebung gelten (§1.2). Die verbleibenden Abweichungen sollten bei S2 gemeinsam festgelegt werden. Beide Berichte zusammen geben Nutzer und GPT eine belastbarere Grundlage als einer allein.

## 9. Abschlussvermerk

| Teil | Status |
|---|---|
| 33 Roadmap-Kandidaten, K01–K20 | vollständig klassifiziert und am Code geprüft (Beleg A) |
| 141 Punkte | nur auf Blockebene möglich, Einzelpunkte nicht im Repository (Datenlücke, N7) |
| Ideenkataloge, Spielfluss-Zielbild, Kanon §10 | vollständig abgeglichen (§3, §4, Beleg A/D) |
| Fachpläne `patch_plans_10b/` | vollständig inventarisiert, ungeklärte Punkte am Code nachgeprüft (Beleg B) |
| Forschungsberichte `recherche/` | Hauptberichte vollständig, übrige per Stichwortsuche (Beleg D); Stichproben geprüft |
| Spielerfeedback User01–User20 | vollständig für die Spielertexte, Stichproben geprüft (Beleg C); User03/User10 ohne Feedbackdatei |
| Register, Entscheidungsgedächtnis, Pflegeplan, Abnahmeplan | als Entwurf vorgelegt; **nicht ausgeführt** (Nutzerentscheidung N1–N10) |
| Produkt, Kanon, Roadmap, `04` | unverändert |

**Gesamtstatus: abgeschlossen als Forschung; Umsetzung offen bis zur Nutzerentscheidung.**
