# E3 · Kernaudit: Erfüllungskern v2.2 und Planer unter der Nutzerergänzung

Stand 15.12.2026. Pfade sind relativ zu `<Arbeitsordner>/`. Produktpfade sind relativ zu `a295/avereth-engine/` und nur gelesen. In den Tabellen stehen sie verkürzt: `objectives.js`, `contract_terms.js`, `anchors.js`, `surrender.js`, `commands.js`, `guild.js` und `living.js` liegen unter `src/v4/`, `combat.js` unter `src/`. `proto/` bleibt unverändert. Alle Proben laufen auf Kopien unter `verein/audit/var/<variante>/`.

Maßstab ist die Nutzerergänzung (`research/00b_USER_ERGAENZUNG.md`): „so einfach wie möglich von Anfang an, keine Regel ohne konkreten fachlichen Bedarf“. Die Arbeitshypothese (`verein/00_ARBEITSHYPOTHESE.md`) wird hier geprüft, nicht vorausgesetzt.

## 0 · Ergebnis in Kürze

1. **Die Befunde kommen fast nur aus Ausbaumerkmalen.** Von 68 Kernbefunden (B1–B20, V1–V19, wf2- und wf3-Stapel; 4 davon Dubletten) liegen 11 (16 %) in Grundmechanik und Gerüst. 16 (24 %) liegen in BRINGEN, 41 (60 %) in Posten, verdeckten Schritten, WAHL/Ordnung, Wortbruch, Stätte/Feld, Tabu, `ausser`, Teilstufe sowie Paaren und Lagen (`audit/befunde_merkmal.txt`).
2. **Gespart wird an Regeln, kaum an Zeilen.** kern.mjs hat 495 Codezeilen. Grundmechanik und Gerüst brauchen davon 299, die Ausbaumerkmale 196 (`audit/zeilen_stufen.txt`). Aus 31 Regeln werden für Stufe 1 zehn bis elf Kernsätze (§4).
3. **Kein Modul kommt mit ERLEGEN, RÄUMEN und STELLEN allein aus.** In allen Vollwegen gelingt das 0 von 25 Modulen, in mindestens einem Vollweg nur dem Paarvertrag Kopfgeld von rufer_thornfell (1 von 25). Mit ORT als Auslöser sind es 9 (mindestens ein Vollweg), mit BRINGEN 17, mit BRINGEN und Tabu 21 (`audit/stufen_module.txt`).
4. **BRINGEN gehört nicht erst später dazu.** Sachen bringen steckt in 24 von 25 Modulen und im Planer-Rahmen „bergung“. Das Produkt hat dafür schon den Baustein RECOVER: Gelesen wird bei der Abgabe, nichts rastet ein (`src/v4/objectives.js:7-10`, `src/v4/contract_terms.js:29`). STELLEN dagegen hat im Freien kein Produktäquivalent (`src/v4/anchors.js:10`).
5. **ERREICHEN fehlt in der Hypothese.** Es löst das Bühnengesetz in 4 von 6 Planer-Rahmen und in 24 von 25 Modulen aus. Im Produkt ist REACH aktiv (`src/v4/objectives.js:4-6`).
6. **Für den Ausgang gewinnt Variante (e).** Tötet Alaric ein Wesen, zählt immer dieser Tod. Sonst zählt der erste Ausgang. Das ist eine Zeile und braucht keinen Begriff „Wortbruch“. Sie passt zum Produkt, das einen Tod nach der Kapitulation als Tötung mit XP wertet (`src/combat.js:511-512`). In der Szenenprobe besteht sie 6 von 7 Szenen; in S6 bleibt der Vertrag OFFEN, kann aber noch erfüllt werden. Der reine „Zustand bei Abgabe“ (b) kippt S3 (§3.1).
7. **Den Posten ersetzt ein Wachbefehl.** Die heutige Rekonstruktion aus Reisen und Zeitbuchungen urteilt in 4 von 9 Probeszenen falsch. Ein Befehl `wache` als Engine-Pause urteilt in 9 von 9 richtig (§3.2). Im Produkt gibt es dafür PAUSE_KINDS (`src/v4/commands.js:102`, `:3577`). Gebraucht wird der Posten nur in 2 Modulen.
8. **Verdeckte Schritte sind in Stufe 1 nur Anzeige.** Alle drei Planer-Rahmen mit verdeckten Schritten nutzen sie nur zur Anzeige. Die Reihenfolge entsteht dort aus dem Bühnengesetz: Das Ziel existiert erst nach dem Auslöser. In den Modulen wirken 38 verdeckte Schritte in 17 Modulen mechanisch (§3.3).
9. **Planer:** Erhalten bleiben vier Nutzerwünsche: räumbar, ein weiterer Kampf, etwa fünf Aushänge, Einstieg L1–4. Spreizung, „Old Crown versiegelt“, die Skalierung des Einstiegs, die Seltenheitsquote, die Frische von 6 Tagen und `kampfSoll 2` sind keine Nutzerwünsche. Sie entfallen oder sind sachlich falsch (§5).

## 1 · Regeln R1–R31 und Formatmerkmale

Legende für die Entscheidung:
- **S1** = Stufe 1
- **AB** = Ausbau bei konkretem Bedarf
- **X** = streichen
- **E** = durch Einfacheres ersetzen

„Module“ zählt die Module mit dem Merkmal in einem Weg (aus `audit/module_merkmale.txt`). „Rahmen“ meint die Planer-Rahmen in `proto/brett/planer.mjs:115-275`. Befunde sind nach Hauptursache zugeordnet (`audit/befunde_merkmal.mjs`). Die G- und H-Tests sind Regressionstests, keine Befunde.

### 1.1 Regeln

| Regel | braucht (Baustein, Module, Rahmen) | Befunde | Produkt .295 | Entscheidung |
|---|---|---|---|---|
| R1 erzählte Reise bewegt nichts (in R18) | ORT, Geleit, Abgabe; alle | B5, B14, wf2-S3-K1 | ja: REACH rastet nur bei `scene.moved` ein (objectives.js:16-18) | **S1**, mit R2 und R18 zu einem Satz verschmolzen |
| R2 Zeit nur durch die Engine | Fristen, Posten, Aushangdauer | V6 (NaN beim Reload) | ja: Uhr und PULSE gehören der Engine (commands.js:102) | **S1** ohne eigenen Code (kern.mjs:125 lehnt alles ab, was nicht in der Befehlsphase kommt) |
| R3 Reihenfolge, Ort rastet beim Wiederkommen ein | geordnete Schritte; Modultests: eidbrecher, start_alderwatch, zwei_fluten_bellwater; Rahmen: 0 | B6, V10, V11, V12 | nein: REACH gilt ab der Annahme, ohne Reihenfolge (objectives.js:16-19) | **X** in Stufe 1; Abfolge über das Bühnengesetz; **AB** als ausdrückliches `nach` |
| R4 Geleit prüft das Leben bei der Ankunft | ORT `mit`: 16 Module; Rahmen geleit | V8, V13, V16, wf2-S4-K5 | nein: keine Personenanker (anchors.js:10) | **AB** (BRINGEN Person) |
| R5 Posten `halten.ab` | 2 Module (singnacht, wachnacht_white_clutch); Rahmen 0 | B1, B8, B16, B17, V1, V2 | teilweise: Pausen rest/sleep/wait mit Unterbrechung (commands.js:102, :3577); DEFEND fehlt (contract_terms.js:29) | **E** Wachbefehl (§3.2), nur **AB** |
| R6 Wortbruch | `tabu.wortbruch` in 3 Modulen, `wortbruch:true` in 0 | B11, V3, V17, wf2-S1-KB2, wf2-S3-K4, wf2-S4-K2, wf3-S1-KB6, wf3-S1-KB8, wf3-S4-K1 | nein: wer nach der Kapitulation fällt, gibt einmal XP (combat.js:511-512) | **X**, ersetzt durch Ausgang (e) |
| R7 Übergabe (Tote nehmen nichts; Ablegen vor Ort; `gilde` nur in einer Halle) | SACHE: 19 Module; Rahmen bergung | B3, B13, wf2-S3-K2, wf2-S4-K1, wf3-S2-K6 | ja: RECOVER liest beim Abgeben Alarics Hand (objectives.js:7-10); Abgabe nur in einer Halle | **E**: Produktinventar und Abgabe in der Halle; `an` als **AB** |
| R8 SACHE als Zustand, `unberuehrt` | SACHE 19; `unberuehrt` 1 (weitergereichte_last) | B9 | ja: RECOVER „read at the turn-in, never latched“ | Zustand **S1**; `unberuehrt` **X** |
| R9 Preis einer Wahl | `wahl.preis` 1 (mud_king) | B7 (Preis vor der Aufdeckung), V12 | nein | **X**; **AB** erst mit einem zweiten Nutzer |
| R10 verdeckte Schritte zählen erst nach der Aufdeckung | 24 Module; Rahmen kopfgeld, einstieg, bergung nur als Anzeige | B7, V11, V15, wf2-S2-K1, wf2-S2-K3 | nein | **E**: verdeckt ist nur Anzeige (§3.3) |
| R11 bedingte Auftritte (`wahl`/`ausser`), nichts doppelt geschaffen | „nichts doppelt“: alle Verträge mit Bühne; `ausser` 3, `buehne.wahl` 2 | B12, V4, wf2-S1-KB4, wf2-S2-K2, wf2-S2-K5 | nein | „nichts doppelt“ **S1**; `wahl`/`ausser` **AB** |
| R12 NUR TEILSTUFE, Teilstufe mit Tabu | `teil` 18 Module, `teil.tabu` 0; Rahmen 0 | wf2-S1-KB3 | nicht gefunden | Teilstufe **AB**; Teilstufe mit Tabu **X** |
| R13 Abnahme je Weg | `mehrere_wege` 23; Rahmen kopfgeld (2 Wege) | – (G13) | teilweise: huntWhyNot (guild.js:368-401) | **S1** (`machbar`) |
| R14 Karte, Bühne und Schalter sehen dieselbe Population | Jagd; Rahmen jagd | V19 (Ortsweg verbraucht den Wolf) | ja: countShort (objectives.js:11) | **S1** |
| R15 Einmalstätte | 3 Module (white_kilns, zoellner, zwei_fluten_bellwater) | B2, B10, wf2-S1-KB5 (mit R23) | nein: Dungeonwurzeln haben Reset (`dungeon.reset`, living.js:314) | **AB** |
| R16 Feld als Tabu | 2 Module (white_kilns, zwei_fluten_bellwater) | – (G17) | nein | **X** |
| R17 Abgabeort | alle | – (G18) | ja: Hallennetz (laut kern.mjs:78 wie commands.js `quest.turn_in` → hallOf) | Netz **S1**; Option „aushang“ **X** |
| R18 nur Engine-Ankünfte zählen | alle ORT-Schritte | B4, B5, B14, wf2-S3-K1 | ja | **S1** |
| R19 Engine-Ort, `vorOrt`, `schon_dort` | STELLEN (Bühnenwesen), Geleit, Feld | B4, V14, wf3-S1-KB7, wf3-S3-KB3, wf3-S4-K2, wf3-S2-K7 | ja für Kampf (nur in der Szene) | Anwesenheit am Bühnenwesen und `schon_dort` **S1** (kern.mjs:106, :132); Gefolge **AB** |
| R20 Geber geprüft, `geber_wehrt_sich` | SACHE | B3, wf2-S3-K2, wf2-S4-K1 | Produktinventar (Plündern und Nehmen sind dort geregelt) | **AB**; im Produkt keine Kernregel |
| R21 reservierte IDs | STELLEN, BRINGEN | B13, V7 | teilweise | **S1** (eine Regex, kern.mjs:94); V7 verlangt zusätzlich die Atlas-Präfixe |
| R22 wirksamer Ausgang mit Wortbruch | STELLEN: 22 Module, `ergeben` 9, `geflohen` 16 | wf2-S1-KB1, wf2-S4-K3 sowie die ganze Wortbruchfamilie | DONE = dead ∥ fled ∥ surrendered_to (living.js:317) | **E** Ausgang (e), eine Zeile (§3.1) |
| R23 Kopplung Feld↔Wesen | `feldkopplung` 2 (white_kilns, zoellner) | B2, B10, B19, wf2-S4-K4 | nein | **X** (mit R15 als **AB**) |
| R24 Posten ab dem vorigen Schritt | 2 Module | B16, B17, V1, V2 | – | **E** Wachbefehl |
| R25 Ordnung für alle Prüffragen | geordnete Module; Rahmen 0 | B6, V10, V12 | nein | **X**; Ordnung nur auf ausdrücklichen Wunsch (`nach`) |
| R26 Aufdeckung | verdeckte Schritte | B7, B8, V15 | nein | **X** (folgt aus R10-E) |
| R27 Bühne je Eintrag | `buehne.mehrfach_je_ausloeser` 2 (mud_king, sechs_floesser); Ding umsetzen bei Folgeverträgen | B12, B18, V4, wf2-S2-K2, wf2-S2-K3, wf3-S3-KB1 | nein | **S1** in einfacher Form: je Eintrag gemerkt, feste IDs; Ding umsetzen **AB** |
| R28 SACHE als ununterbrochene Strecke, toter Empfänger | SACHE; `sache.an` 8 | B9, wf2-S3-K3 | RECOVER: Zustand bei der Abgabe | **E** (Probe `s_recover`: nur 2 Tests kippen, beide schreiben R28 selbst fest) |
| R29 Ziel-Tabus sehen den Weltzustand | `tabu.ziel` 14 | wf2-S2-K4 | nein | **AB** mit Tabu; in Stufe 1 bleibt nur `gesperrt()` mit `ziel_schon_bezwungen` (kern.mjs:505) |
| R30 Anzeige (Fenster vor Person, NUR TEILSTUFE am Aushang, eigene Räumung) | ORT `mit`+`bis`, Teilstufe, Einmalstätte | wf2-S1-KB3, wf2-S1-KB5, wf2-S4-K5 | – | **AB** (jeweils mit dem Merkmal) |
| R31 Robustheit (`schon_ausgehaengt`, `waehleSwipe`, `vertragFehler`) | alle | B15, B20, V5, V6, V18 | Swipe und Edit regelt das Produkt (revisions.js) | `schon_ausgehaengt` **S1**; `waehleSwipe` gehört zum Gerüst; `vertragFehler` **E**: Baut die Engine den Vertrag aus Daten, bleibt nur „Zahlen endlich“ (V6). V5 und V18 entfallen |

Verteilung der 31 Hauptentscheidungen: S1 12 (R1, R2, R8, R11, R13, R14, R17, R18, R19, R21, R27, R31, meist in verkleinerter Form), E 7 (R5, R6, R7, R10, R22, R24, R28), X 6 (R3, R9, R16, R23, R25, R26), AB 6 (R4, R12, R15, R20, R29, R30). S2-K5, der Sonst-Auftritt, bleibt **X**: In Stufe 1 gibt es keinen Bedarf.

### 1.2 Formatmerkmale

| Merkmal | braucht | Befunde | Produkt .295 | Entscheidung |
|---|---|---|---|---|
| Fassungen | 10 Module; Kern 0 Zeilen (nur Modulebene) | keine im Kern | nein | **X** für Stufe 1, denn die Vielfalt kommt aus den Daten (V3_WELTDATEN.md:27); **AB** mit der Modulbibliothek |
| Bühnengesetz | 25/25 Module schaffen Wesen, 20/25 schaffen Dinge; Rahmen kopfgeld, einstieg, geleit, bergung | B12, B18, V4, V18, wf2-S2-K2, wf2-S2-K3, wf3-S3-KB1 | nein: kein Einzelwesen im Freien (anchors.js:10); Bosse in Etagen nur über den Namen (guild.js:1999-2001) | **S1** in einfacher Form (ein Eintrag je Auslöser, feste IDs, `schafft` Wesen und Ding, ohne `zeigt`/`wahl`/`ausser`). Gebraucht wird es auch für Bergung und Einstieg, nicht nur für STELLEN |
| verdeckte Schritte | 24 Module; 81 Schritte nur Anzeige, 38 mechanisch (in 17 Modulen); Rahmen: 3, alle nur Anzeige | B7, B8, V11, V15, wf2-S2-K1, wf2-S2-K3 | nein | **E**: nur Anzeige; ein mechanischer Schutz der Reihenfolge nur als **AB** über `nach` |
| Posten `halten`/`ab`/`bis` | `posten` 2, `ort.bis` 3 (eid_ueber_wasser, sechs_floesser, wachnacht) | B1, B8, B16, B17, V1, V2, wf2-S4-K5 | teilweise (PAUSE_KINDS); keine Frist (`schedule` immer null, guild.js:2157) | Posten **E** Wachbefehl + **AB**; Frist `bis` **AB** |
| `mit`/`traegt` | `ort.mit` 16, `ort.traegt` 6; Rahmen geleit (`mit`) | V1, V8, V13, V16, wf2-S4-K5 | nein (keine Personen- oder Kreaturanker) | `mit` ist **AB** als zweite Stufe (Geleit). `traegt` wird **X**: eine SACHE am Ort (`an: ort`) leistet dasselbe |
| SACHE | 19 Module; Rahmen bergung | B3, B9, B13, B18, V7, V9, wf2-S3-K2, wf2-S3-K3, wf2-S4-K1, wf3-S2-K6, wf3-S3-KB1, wf3-S3-KB2 | ja: RECOVER (contract_terms.js:29, objectives.js:7-10); für neue Bretter pausiert (rules.json:559 laut V3_WELTDATEN.md §6) | **S1** als Zustand bei der Abgabe; die Abgabe verbraucht das Ding (schließt V9). `an` und `unberuehrt` sind **AB** bzw. **X** |
| WAHL mit Preis | WAHL 6 Module, Preis 1 | B6, B7, V12, wf2-S2-K3 | nein | WAHL **AB**; Preis **X** |
| Tabu | 15 Module, 42 verschiedene Tabus; Rahmen 0 | B14, wf2-S2-K4 (dazu V17 und B11 über Wortbruch) | nein | **AB**, aber als erstes Merkmal nach BRINGEN (§2). Unter (e) werden nur 3 von 42 überflüssig (`audit/tabu_analyse.txt`) |
| Wortbruch | `tabu.wortbruch` 3, `wortbruch:true` 0 | 9 Befunde (§0.1) | nein (combat.js:511-512) | **X** |
| Einmalstätten | 3 Module | B2, B10, B19, V14, wf2-S1-KB5, wf2-S4-K4, wf3-S1-KB7, wf3-S3-KB3, wf3-S4-K2 (mit Feld und Kopplung) | nein (Dungeonwurzeln mit Reset) | **AB**, und nur, wenn eine Produktetage nicht genügt |
| Feldkopplung | 2 Module | B2, B10, B19, wf2-S4-K4 | nein | **X** |
| `ausser` | 3 Module (eidbrecher, sechs_floesser, zoellner) | V4, V15, wf2-S1-KB4, wf2-S2-K5 | nein | **X**; **AB** erst, wenn ein Modul ohne `ausser` nicht spielbar ist |
| Teilstufe | 18 Module; Rahmen 0 | wf2-S1-KB3 | nicht gefunden | **AB** |
| Paare/Lagen | `paar` 1, `lage.gegenstueck` 2; lagen.mjs mit 86 Zeilen | wf2-S2-K2, wf3-S2-K7 | nein | **AB** |
| Exklusivschlüssel | alle Module (`person` 16, `ort` 10, `ding` 4, `wesen` 4, `ebene` 3, `lage` 3); Planer für die Räumung `ebene:` (planer.mjs:355) | – | nein: creditContracts schreibt jedem aktiven Räumungsvertrag derselben Etage gut (living.js:305-313) | `ebene:` **S1** (eine Zeile); alle übrigen **AB** mit den Modulen; `lage:` **AB** |

## 2 · Zählung aus den Modulverträgen (Code-Analyse, nicht geschätzt)

Methode: `audit/module_merkmale.mjs` lädt alle 25 Module unter `proto/abenteuer/` mit allen Fassungen und Paarfabriken. Es ordnet jeden Schritt eines Vollwegs einem Baustein zu:
- `AUSGANG familie` → ERLEGEN
- `AUSGANG ebene` → RÄUMEN bzw. RÄUMEN_EINMAL
- `AUSGANG ziel` → STELLEN
- einfacher `ORT` → ORT; `ORT bis` → ORT_FRIST
- `ORT mit`/`traegt` und `SACHE` → BRINGEN
- `halten` → POSTEN
- `WAHL` → WAHL

Dazu kommen je Weg TABU und VERDECKT. Ausgabe: `audit/module_merkmale.txt` (286 Zeilen). Stufen aus den Weglisten: `audit/stufen_module.txt` (88 Vollwege, Teilstufen nicht mitgezählt).

| Frage | Module | Quelle |
|---|---|---|
| alle Vollwege nur ERLEGEN/RÄUMEN/STELLEN (streng) | **0** | module_merkmale.txt:217 |
| mindestens ein Vollweg streng | 1 (rufer_thornfell, nur der Paarvertrag Kopfgeld) | :218 |
| mindestens ein Vollweg mit ORT als Auslöser und verdeckt als Anzeige | 9 (kristallbrut, luchslinie_folge, luchslinie_schaefer, marl_watch, mud_king, pegel_spill_house, rufer_thornfell, start_alderwatch, start_glassmere) | :222, stufen_module.txt |
| alle Vollwege mit ORT-Auslöser | 1 (luchslinie_schaefer) | :219 |
| zusätzlich BRINGEN: mindestens ein / alle Vollwege | **17 / 9** | stufen_module.txt |
| zusätzlich BRINGEN und TABU: mindestens ein / alle Vollwege | 21 / 16 | stufen_module.txt |
| zusätzlich BRINGEN, TABU und WAHL: alle Vollwege | 19 | stufen_module.txt |
| alle Bausteine einschließlich POSTEN, ORT_FRIST, RÄUMEN_EINMAL | 25 | stufen_module.txt |

Bausteine in Vollwegen oder Teilstufen (module_merkmale.txt:223-233):

| Baustein | Module | Bemerkung |
|---|---|---|
| ERLEGEN | 2 | |
| RÄUMEN auf einer Produktetage | **0** | |
| RÄUMEN_EINMAL | 3 | |
| STELLEN | 22 | |
| ORT | 24 | |
| ORT_FRIST | 2 | |
| **BRINGEN** | **24** | `sache` 19, `ort.mit` 16, `ort.traegt` 6 |
| POSTEN | 2 | |
| WAHL | 6 | |
| TABU | 15 | |
| VERDECKT | 24 | |

Merkmale (module_merkmale.txt:234-286):

| Merkmal | Module |
|---|---|
| Einmalstätte | 3 |
| Feldkopplung | 2 |
| `wahl.preis` | 1 |
| `ausser` | 3 |
| Fassungen | 10 |
| `tabu.wortbruch` | 3 |
| `wortbruch:true` | 0 |
| Teilstufe | 18 |
| mehrere Wege | 23 |
| `ausgang.ergeben` | 9 |
| `ausgang.geflohen` | 16 |

Die Antworten auf die Fragen der Aufgabe:
- **Nur mit ERLEGEN, RÄUMEN und STELLEN** kommen 0 von 25 aus (in einem Vollweg 1).
- **BRINGEN** brauchen 24 von 25. Nur luchslinie_schaefer kommt ohne aus.
- **Posten** brauchen 2: singnacht und wachnacht_white_clutch, dort jeweils in allen Vollwegen.
- **Tabu** brauchen 15.
- **Verdeckte Schritte** haben 24 Module. Mechanisch wirken sie in 17 (`audit/verdeckt_analyse.txt`).
- **WAHL** brauchen 6, mit Preis 1 (mud_king).
- **Einmalstätten** brauchen 3: white_kilns, zoellner und zwei_fluten_bellwater.

Folgerung: Die Module sind BRINGEN- und STELLEN-Abenteuer mit Lösungswegen. Kein Modul passt nach Stufe 1 der Hypothese. Module sind deshalb Ausbau. Den größten Sprung bringt BRINGEN: Die spielbaren Module steigen damit von 9 auf 17 (mindestens ein Vollweg). Tabu ist das zweitgrößte Merkmal, alle übrigen sind einstellig.

## 3 · Einfachere Semantiken, geprobt

Werkzeug: `audit/varianten.mjs` kopiert `proto/{kern,abenteuer,brett,data,tools}` nach `audit/var/<name>/` und patcht `kern.mjs` per exakter Ersetzung; jede Ersetzung muss genau einmal passen. Danach laufen alle 690 Kern- und Modultests, Ergebnis je Test in `audit/ergebnis/<name>.json`. `audit/vergleich.mjs` listet die gegenüber `basis` neu gescheiterten Tests und die todo-Tests, die jetzt grün sind.

Basis: 658 bestanden, 0 gescheitert, 32 todo.

Neu gescheiterte Tests sind hier kein Fehler der Variante. Sie zeigen, welche festgeschriebene Spielerwartung die einfachere Semantik aufgibt.

### 3.1 Ausgang

| Variante | Definition (kern.mjs:308-309 ersetzt) | neu gescheitert | todo grün |
|---|---|---|---|
| a heute | Wortbruch: Alaric tötet nach eigenem `ergeben`/`geflohen` → `wortbruch` | – | – |
| b Zustand bei Abgabe | `b.tot ? getötet(von) : b.ende`, Nachtod immer erlaubt | 31 | 5 |
| c erster Ausgang | `b.ende ?? (b.tot ? getötet : null)` | 27 | 4 |
| d erster + Tabu sieht jeden Tod durch Alaric | c, dazu Ziel- und Populations-Tabu über `tot.von==='pc'` | 25 | 5 |
| e Zustand, nur Alarics Tötung überschreibt | `b.tot?.von==='pc' ? getötet(pc) : b.ende ?? (b.tot ? getötet(fremd) : null)`, Nachtod immer erlaubt | 28 | 5 |
| **e2** wie e, Nachtod eng wie in v2.2 (kern.mjs:158 unverändert) | nur die `ausgangVon`-Zeile | **26** | 5 |

Neu gescheitert sind unter e2 ausschließlich Tests, die die Wortbruch- bzw. Hinrichtungserwartung von v2.2 festschreiben: 23 Modultests, dazu R6/R22 und G6 (`audit/vergleich_e2.txt`). Grün werden V3, V17 und die drei Modul-todos „Wortbruch an Tieren“ (marl_watch, singnacht, start_glassmere). Unter b und e kippen zusätzlich die „Fremde“-Angriffe von luchslinie_folge und pegel_spill_house: Vor Fremden Geflohenes könnte Alaric danach noch erschlagen. e2 behält dort `schon_beendet`.

Szenenprobe (`audit/probe_ausgang.txt`; Gold und Weg; e2 ist hier gleich e):

| Szene | a | b | c | d | e |
|---|---|---|---|---|---|
| S1 Kapitulation, Geleit, dann Hinrichtung | 0 | 150 beseitigt | 220 Gericht | 220 Gericht | 150 beseitigt |
| S2 Kapitulation, sofortige Hinrichtung | 0 | 150 | 100 Gnade (Lohn ohne Tat) | 0 | 150 |
| S3 Gefangener in der Halle von Fremden getötet | 220 | **0 (kippt)** | 220 | 220 | 220 |
| S4 Kreatur flieht, kehrt zurück, wird erlegt | 0 (V3) | 150 erlegt | 120 vertrieben | 0 | 150 erlegt |
| S5 Sammelschritt getötet/geflohen | 0 | 50 | 50 | 50 | 50 |
| S6 Reihenfolge: Hahn flieht, Hof erreicht, Hahn fällt | 0 | OFFEN | 50 | 50 | OFFEN (heilbar) |
| S7 V17: Bandit ergibt sich Fremden, Alaric richtet ihn | 90 (falsch) | 0 | 90 (falsch) | 0 | 0 |

Befund:
- **(a)** erzeugt die ganze Wortbruchfamilie (9 Befunde) und widerspricht dem Produkt.
- **(b)** wertet den Tod durch Fremde nach einer erfüllten Tat als Ausgang. In S3 wird so dem Spieler die Gerichtsprämie genommen.
- **(c)** zahlt „Gnade“ nach einer Hinrichtung (S2) und übersieht V17.
- **(d)** behebt das nur mit Zusatzregeln im Tabu.
- **(e/e2)** ist eine Zeile und braucht keinen Begriff „Wortbruch“. Es gilt „tot durch Alaric ist getötet durch Alaric“, wie im Produkt (combat.js:511-512, living.js:317).

Was dabei kippt:
- Die Wortbruch-Tabus von name_zu_viel, white_kilns und zoellner unterscheiden die Hinrichtung nicht mehr vom ehrlichen Kampftod. Eine Hinrichtung zahlt deshalb den Kampfweg („beseitigt“, S1/S2).
- S6 bleibt OFFEN, bis Alaric den Hof erneut erreicht. Mit R3 bleibt es heilbar, ohne R3 tritt der Fall gar nicht auf.

**Empfehlung: e2.**

### 3.2 Posten

| Variante | neu gescheitert | todo grün | Probe (9 Szenen) |
|---|---|---|---|
| basis (kern.mjs:415-435, aus Reisen und `zeit` rekonstruiert) | – | – | 5/9; falsch bei V1, V2a, V2b, V2c |
| p Wachbefehl `wache {bis}` (Befehlsphase, Engine-Ort; bucht Ort, Gefolge, Getragenes, Zeit) | 44 (alle Posten-Tests von singnacht und wachnacht sowie die Kern-Posten-Tests, die über `zeit` wachen; erwartbar) | 1 (V1) | **9/9** |

Belege: `audit/probe_posten.txt`, `audit/vergleich_p.txt`, `audit/wache_neu.txt` (14 Zeilen statt 21). Eine erzählte Wache in der Antwortphase wird mit `nur_befehlsphase` abgelehnt.

Einziger Mangel von p: Fällt der Schützling, meldet die Variante nur „Zeitfenster geschlossen“ statt „gefallen“. Das ist ein reiner Anzeigetext.

Drei Möglichkeiten im Vergleich:
- **Streichen** verliert 2 Module. Rahmen und Stufe 1 bleiben unberührt.
- **Vereinfachen** heißt: Posten = Engine-Pause am Ort, entsprechend PAUSE_KINDS und `rest interrupted` im Produkt (commands.js:102, :3577). Damit entfallen R5, R24 und die Befunde B1, B8, B16, B17, V1 und V2.

**Empfehlung:** In Stufe 1 streichen. Kommt ein Wachmodul, dann als Wachbefehl.

### 3.3 Verdeckte Schritte und Reihenfolge

| Variante | neu gescheitert | todo grün | was kippt |
|---|---|---|---|
| h verdeckt nur Anzeige (`auf = undefined`, Wahl auch vor der Aufdeckung) | 31 | 0 | fast nur Reihenfolge-Angriffe in Modulen: Wer die Orts-ID kennt, überspringt die Spur, z. B. rufer_thornfell Moosbau 480 ohne Rufer; dazu B7, R10, R26, H9 |
| o ohne Ordnung (`ab = angenommenAm`) | 13 | 1 (V2) | nur 3 Modultests (eidbrecher R3, start_alderwatch Köder vor der Flucht, zwei_fluten_bellwater Glocke vor Merrit); der Rest sind Kern-Tests zu R3, R24, R25, R28, G3, B6, B16, B17, H8, H13 |
| ho beides | 44 | 1 | Summe |

`audit/verdeckt_analyse.txt`:
- **Module:** 81 verdeckte Schritte sind reine Anzeige, das Ziel entsteht erst im aufdeckenden Bühneneintrag. 38 wirken mechanisch: ORT 16/16, WAHL 7/7, SACHE 5, Ziel 3, ORT `mit` 3, Ebene 2, ORT `traegt` 1, Population 1.
- **Planer-Rahmen:** kopfgeld, einstieg und bergung nutzen verdeckt nur zur Anzeige. jagd, raeumung und geleit haben keine verdeckten Schritte.

Damit gilt für Stufe 1: Das Bühnengesetz allein ordnet. Ziel und Ding existieren erst nach dem Auslöser. Für Module mit mechanisch verdeckten Orten wäre `nach: <schritt>` am Schritt die einfachere Ersatzregel. Diese Regel gilt dann für einen Schritt statt für alle Prüffragen (R25) und ohne Aufdeckungslogik (R26).

### 3.4 SACHE

Variante `s_recover`: SACHE rastet ab dem vorigen Schritt ein, solange das Ding bei einem gültigen Halter liegt. Die Strecke aus R28 entfällt (kern.mjs:395-396).

Ergebnis: 2 neu gescheitert (R28 selbst und rufer_thornfell „… verschiebt den Einrastpunkt nicht“), 0 todo grün (`audit/vergleich_s.txt`). B9 bleibt grün. Die Produktsemantik RECOVER genügt also.

## 4 · Gesamtbild: Regeln und Zeilen je Stufe

Zeilen kommen aus `audit/zeilen_stufen.txt`: Jede Codezeile in kern.mjs ist genau einem Merkmal zugeordnet. Das ist ein Prototypmaß, kein Produktmaß.

| Merkmal | Codezeilen | Befunde |
|---|---|---|
| BASIS | 248 | 10 |
| GERÜST (Chat, Swipe, Edit, Reload, Falten) | 51 | 1 |
| BRINGEN | 66 | 16 |
| Stätte/Feld | 42 | 9 |
| Posten | 24 | 6 |
| WAHL | 21 | 3 (mit Ordnung) |
| verdeckt | 18 | 5 |
| Wortbruch | 5 | 9 |
| Tabu | 5 | 2 |
| Exklusiv | 5 | 0 |
| Teilstufe | 4 | 1 |
| Ordnung | 3 | (in WAHL gezählt) |
| `ausser` | 3 | 4 |
| Paare/Lagen | 0 (Planer und Module) | 2 |
| **Summe** | **495** | **68** |

| Stufe | Kernsätze (Regeln) | Codezeilen (Prototypmaß) | Befunde im Bereich | Bausteine | Module mit ≥ 1 Vollweg |
|---|---|---|---|---|---|
| heute v2.2 | 31 (R1–R31) + S2-K5 | 495 (633 Zeilen) | 68 | alle | 25 |
| **1** | **11** (unten) | **≈ 300**: BASIS 248 + GERÜST 51, ohne `vertragFehler` (−14), plus SACHE als Zustand (≈ +15) | 11 (davon entfallen V5 und V18 mit Engine-Verträgen) | ERLEGEN, RÄUMEN, ERREICHEN (Auslöser), STELLEN, BRINGEN-Sache | 9 bzw. 17 mit Sache und Geleit |
| 2 Geleit | +4 | ≈ +50 (`gibt`, `folgt`, `halterArt`, `zugriff`, ORT `mit`) | +4 (V8, V13, V16, wf2-S4-K5) | BRINGEN-Person | 17 |
| 3 Lösungswege | +3 | ≈ +30 (Tabu 5, WAHL 21 ohne Preis, `nach` 3) | +5 | Tabu, WAHL, `nach` | 21 (Tabu), 19 alle Vollwege mit WAHL |
| 4 Sonderformen nach Bedarf | je Merkmal 1 | ≈ +95 (Stätte/Feld 42, verdeckt-mechanisch 18, Wache ≈ 14, Frist, Teilstufe 4, `ausser` 3, Exklusiv 5) | Rest | Posten, Frist, Einmalstätte, `ausser`, Teilstufe, Paare/Lagen, Fassungen | 25 |

Die Kernsätze der Stufe 1 (jeder mit dem Rahmen, der ihn braucht):

1. Nur Engine-Ereignisse der Befehlsphase zählen. Die Antwortphase ist Anzeige (R1, R2, R18; alle Rahmen).
2. Feste IDs: Bühnenwesen und -dinge heißen `q.<vertrag>.*`. Erzählte Figuren tragen nie reservierte oder Atlas-IDs (R21 + V7; kopfgeld, einstieg, bergung).
3. Bühnengesetz: Ist der Auslöser eingerastet, setzt die Engine die Einträge des Vertrags am Engine-Ort. Gemerkt wird je Eintrag, nichts entsteht doppelt (R11, R27 im Kern; kopfgeld, einstieg, bergung, geleit).
4. Anwesenheit: Einen Ausgang an einem Bühnenwesen bewirkt Alaric nur vor Ort. Eine Ankunft am eigenen Standort gibt es nicht (R19 im Kern; kopfgeld, einstieg).
5. Ausgang e2: Tötet Alaric ein Wesen, zählt immer diese Tötung, sonst der erste Ausgang. Tote melden `schon_tot` (ersetzt R6 und R22; kopfgeld, einstieg).
6. Population: Engine-Einzelmitglieder nach der Annahme zählen, jedes nur einmal. Karte, Bühne und Schalter zählen gleich (R14; jagd; Produkt countShort).
7. Räumung: Gutschrift wie im Produkt (`clearDone`), mit `raeumbar`, Fremdräumung und Erneuerung (C6; raeumung; living.js:305-313).
8. `machbar` gilt bei Aushang, Anzeige und Annahme. Abgenommen wird erst, wenn kein Weg mehr geht (R13; alle).
9. Ein einziger Zahlweg: Abgabe in einer Gildenhalle, Lohn je Weg, ein perf-Schlüssel verhindert doppelte XP (R17, C5; alle).
10. SACHE ist der Zustand bei der Abgabe: ein Ding mit fester ID in Alarics Hand oder an der Gilde. Die Abgabe verbraucht es (R8 ohne `unberuehrt`, ersetzt R28, schließt V9; bergung; Produkt RECOVER).
11. Determinismus: Kein Neuaushang über einen laufenden oder erledigten Vertrag. Swipe, Edit und Reload falten gleich (R31 teilweise, C7; Gerüst).

Im Produkt ist das weniger neuer Code, als die Zeilen nahelegen. ERLEGEN, RÄUMEN, ERREICHEN und BRINGEN-Sache gibt es dort als DEFEAT, CLEAR, REACH und RECOVER (contract_terms.js:29). Neu sind nur STELLEN mit dem Bühnengesetz (Sätze 3–5) und `machbar` am Aushang.

### Empfehlung: kein großes Regelwerk erst bauen und dann zurückschneiden

1. **Vom Produkt aus erweitern statt den Prototyp portieren.** Jede Regel entsteht als Erweiterung eines vorhandenen Bausteins in `src/v4/objectives.js`. Der Kern v2.2 bleibt Prüfstand und Ausbaukatalog, er wird nicht übernommen. Für Stufe 1 braucht es genau einen neuen Baustein (STELLEN) und `machbar` am Aushang.
2. **Eine Regel nur mit Bedarfsnachweis.** Jede neue Regel braucht einen Rahmen oder ein freigegebenes Modul, das sie in einem Vollweg nutzt, und einen Spieltest, der ohne sie kippt. Mit diesem Maßstab wären `wortbruch:true` (0 Nutzer), `teil.tabu` (0), `unberuehrt` (1), `wahl.preis` (1), Feldkopplung (2) und Posten (2) nie entstanden. Dazu gehören 9 + 4 + 6 Befunde (Wortbruch, Kopplung, Posten).
3. **Erst Zustand, Geschichte nur bei Bedarf.** Ausgang (e2), SACHE bei Abgabe und REACH ab der Annahme lesen den Zustand wie das Produkt (living.js:317, objectives.js:7-10). Wortbruch, Einrast-Strecke, Ordnung und Aufdeckung sind Geschichtsregeln. Gerade sie haben die meisten Befunde erzeugt.
4. **Die Reihenfolge entsteht aus dem Bühnengesetz, nicht aus einer Regel.** Ein Ziel, das erst nach dem Auslöser existiert, braucht weder R3/R25 noch R10/R26.
5. **Erst die Semantik proben, dann bauen.** Vor jeder Regel läuft eine einfachere Variante gegen die vorhandenen Spieltests (`audit/varianten.mjs`, eine Minute Laufzeit). Erst wenn eine benannte Spielerwartung kippt, die man behalten will, kommt die Regel.
6. **Der Planer filtert nach Fähigkeiten.** Er hängt nur Rahmen und Module aus, deren Bausteine schon gebaut sind. Ein Modul erzwingt so nie eine Regel. Es wartet, bis sein Baustein Stufe ist.
7. **Ausbau in der Reihenfolge des gemessenen Nutzens:**
   - BRINGEN-Person/Geleit
   - Tabu
   - WAHL ohne Preis und `nach`
   - erst danach Wachbefehl, Frist, Einmalstätte, Teilstufe, `ausser`, Paare/Lagen und Fassungen, jeweils nur mit dem auslösenden Modul.

## 5 · Planer (proto/brett/planer.mjs, 443 Zeilen; lagen.mjs, 86 Zeilen)

| Regel | Stelle | Nutzerwunsch? | Entscheidung |
|---|---|---|---|
| Richtgröße 4–6 Aushänge | planer.mjs:298 | ja (etwa fünf) | **S1** |
| Einstieg im ersten Brett, L1–4 | :344-349 | ja | **S1**, Kandidat aus den Populationsdaten (niedrigste in R ≤ 1). Die Skalierung „HP ≤ 45, atk ≤ 15“ (:194) wird **E**. Auch INTRO_HABITAT ist im Produkt nicht erfüllbar (V3_WELTDATEN.md:99, :210) |
| Räumung nur, wenn räumbar | :350-358 | ja | **S1**. `versiegelt: true` für Old Crown (:88-89) ist **falsch**: Ebene 1 ist räumbar (V3_WELTDATEN.md:179, :220). ENGINE_EBENEN (:84-90) kennt 5 Etagen, die Daten 13 Wurzeln (V3_WELTDATEN.md:43) |
| Kampf: mit Räumung 1, ohne Räumung 2 | :369-379 | nur „Räumung + ≥ 1 weiterer Kampf“ | **E**: immer ≥ 1 Kampf außer der Räumung; `kampfSoll 2` ist kein Wunsch |
| Spreizung | :389-400 | nein | **X** (Varianz aus R ≤ 2, V3_WELTDATEN.md:27, :218) |
| BAENDER und FENSTER_JE_GEFAHR | :31-41 | nein | **E**: Spannen der gebundenen Populationen |
| Frische 6 Tage | :302-304 | nein | **E**: nur „nicht zugleich am Brett oder aktiv“ |
| Selten-Platz 20 % | :363-368 | nein (Quote) | **AB** mit Modulen |
| Folge | :359-362 | nein | **AB** mit Modulen |
| `belegt`/Exklusiv, Lagen, Schonung | :315-318, :338; lagen.mjs | nein | **AB** mit Modulen; Stufe 1 nur `ebene:` (:355) |
| nie außerhalb des Rangs | :336 | Datenfolge | **S1** |
| Gewichte (kmod 0,35; jagd 0,7; Freipool) | :375, :378, :383-384 | nein | Stellgrößen, keine Regeln. In Stufe 1 gleichverteilt über die verfügbaren Rahmen |

## 6 · Widersprüche zur Arbeitshypothese

1. **„Später BRINGEN“:**
   - BRINGEN-Sache ist im Produkt vorhanden (RECOVER) und billiger als STELLEN.
   - Es steckt in 24 von 25 Modulen und im Rahmen bergung.
   - Mit BRINGEN steigen die spielbaren Module von 9 auf 17.
   - → BRINGEN-Sache als Zustand bei der Abgabe gehört in Stufe 1, nur Geleit kommt später.
2. **ERREICHEN fehlt:**
   - Es ist ein aktiver Produktbaustein.
   - Es ist der Auslöser des Bühnengesetzes in kopfgeld, einstieg, geleit und bergung.
3. **„STELLEN: Das Produkt hat surrender.js und Sonderrollen in Etagen“ trägt nur halb:**
   - Im Freien gibt es keine Einzelwesen (anchors.js:10).
   - Kapitulieren können nur feindliche, vernunftbegabte NPC (surrender.js:10).
   - Sonderrollen gibt es nur in Etagen, per Namensabgleich (guild.js:1999-2001).
   - → STELLEN ist der einzige Stufe-1-Baustein mit neuer Engine-Mechanik.
4. **„Ausgang = Zustand bei Abgabe“:**
   - Wörtlich (Variante b) kippt es S3: Der Gefangene, den Fremde in der Halle töten, bringt 0 statt 220.
   - Richtig ist e2: Alarics eigene Tötung überschreibt, sonst gilt der erste Ausgang.
5. **„Bühnengesetz nur für STELLEN“:**
   - Auch Bergung (Ding am Fundort) und Einstieg brauchen es.
   - Es genügt aber die einfache Form ohne `zeigt`, `wahl` und `ausser`.
6. **Befunde in „Ausbaumerkmalen der Module“:**
   - Das stimmt für 84 %.
   - Die größte Einzelquelle ist aber BRINGEN mit 16 Befunden.
   - V5, V6, V18 und V19 liegen in der Grundmechanik. V5 und V18 entfallen nur, wenn die Engine die Verträge selbst baut (totaler Parser), nicht durch Weglassen von Merkmalen.
7. **„Kleiner Kern“:**
   - Die Grundmechanik ist mit 248 Codezeilen größer als alle Ausbaumerkmale zusammen (196).
   - Stufe 1 spart Regeln (31 → 11) und Befunde (68 → 11), aber nur etwa 40 % der Zeilen.
8. **Tabu nur „bei Modulbedarf“:**
   - Tabu ist nach BRINGEN der meistgenutzte Ausbau (15 Module, 42 Tabus, davon unter e2 nur 3 überflüssig).
   - Kommen Module, kommt Tabu als zweites.
9. **Planer:**
   - `kampfSoll 2` ohne Räumung, Frische 6 Tage und Selten 20 % sind keine Nutzerwünsche.
   - „Old Crown versiegelt“ ist sachlich falsch.

## 7 · Offen

- STELLEN im Produkt ist nicht geprobt. Zwei Wege sind denkbar: ein Bühnen-Einzelwesen (neu) oder DEFEAT n = 1 mit Sonderrolle wie im Dungeon-Slot (vorhanden, aber nur in Etagen).
- Ob das Produkt bei `surrendered_to` + `dead` den Urheber des Todes speichert, ist nicht geprüft. e2 braucht ihn.
- RECOVER ist für neue Bretter pausiert (rules.json:559 laut V3_WELTDATEN.md §6). Der Grund ist nicht geprüft.
- Zwei Designentscheidungen stehen aus: Hinrichtung nach der Kapitulation zahlt unter e2 den Kampfweg (S1/S2), und ein OFFEN wie in S6 muss annehmbar sein.
- Die Zeilen für Stufe 1 sind ein Prototypmaß. Die Adapterzeilen in objectives.js sind nicht gemessen.
- Die Planer-Tests (brett, 20 Tests, basis grün) liefen nicht in den Varianten.
