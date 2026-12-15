# V4 · Brettläufe: Was der heutige Brettgenerator kostet und woran er scheitert

Stand 15.12.2026. Nur lokale Auswertung vorhandener Originale, keine Modell- oder Netzwerkaufrufe.
Skript: `<Arbeitsordner>/verein/laeufe.py` (`python3 -I laeufe.py`, etwa 15 s).
Ausgaben: `<Arbeitsordner>/verein/laeufe_out/` (`zusammenfassung.json`, `aufrufe_A.csv`, `anlaesse_A.csv`, `anlaesse_A2.json`, `anlaesse_D.json`, `reparaturen_E.json`, `aufrufe_B.json`); zusätzlich mit `xzcat | jq` entnommen: `reparaturtexte_A.txt` (98 Reparaturtexte), `dateien_chat_completions.txt`, Promptprobe `prompt_board_287_system.txt`/`_user.txt` (erster Brettaufruf aus `openrouter-20261211-nutzertest/kampagnen/phase1_nutzerprofil/N1-H-41004/…`).

Kennzeichnung: **[M]** Messung aus Originalen · **[S]** Schätzung (Rechenweg genannt) · **[A]** Annahme.
Pfade unter `testrun_10b/` beziehen sich auf `<Doku-Repo>/testrun_10b` (Commit 63d75bc7; `git diff 63d75bc7 origin/main -- testrun_10b` ist leer). Codezeilen `a295:` beziehen sich auf `<A0-Checkout .295>` (.295).

---

## 0 · Ergebnis in zehn Sätzen

1. **[M]** In 155 Harnessläufen (Dez., .285/.287, GLM-5.3-Flash über OpenRouter/Wafer) gab es 212 Brettanlässe mit 310 Brettaufrufen: **98 Anlässe (46 %) brauchten einen zweiten Aufruf**, 12 (5,7 %) endeten ohne Brett, 33 der 200 gültigen Bretter hatten nur 4 statt 5 Aushänge.
2. **[M]** Alle 12 Fehlschläge betreffen das **Startbrett** (12/164); Folgebretter 0/48. Startbretter brauchen zu 51 % eine Reparatur, Folgebretter zu 29 %.
3. **[M]** Hauptursache der 98 Reparaturen: **Schema 61** (57 davon nur erfundene Zusatzfelder), Inhalt 35, JSON 1, Brettgröße 1. Die Zusatzfelder sind fast nur **Orts- und Verwaltungsfelder**: `habitat.where/place/site/parent/level/site_key/scope/population_id/body_plan…` und `objectives[].id/block`.
4. **[M]** Inhaltliche Ablehnungen (87 in 35 Reparaturen): **Levelfenster 47, Einstiegsgegner zu stark 28**, Habitat am falschen Aushangtyp 7, Anker/Körperplan 3, Lebensalter 1, `partial` 1. **Menge, Duplikat, Etage: 0.** Titel, Auftraggeber und Anlass verursachen keine Ablehnung.
5. **[M]** Die Nutzerroute ist das Problem bei der Dauer: Ab .276 (15 Brettanlässe in persönlichen Tests) dauert ein Brett **im Median 82 s, im Mittel 100 s, maximal 190 s**; 6 von 15 brauchten zwei Aufrufe. Ein Brettaufruf (Median 71 s ab .283) dauert etwa das **Dreifache einer Erzählung** (24 s) und das Vierfache einer Extraktion (17 s).
6. **[M]** Reparaturaufrufe kosten **22 % der Brettzeit im Harness und 34 % auf der Nutzerroute** (ab .276); jede Reparatur schickt den ganzen Prompt plus alte Antwort erneut (Eingabe +42 %).
7. **[M]** Eine Brettantwort hat im Median 1.598 Ausgabetokens (davon 267 Reasoning) und 4.145 Zeichen Text; Eingabe 3.341 Tokens (Systemprompt 12,7 Tsd. Zeichen).
8. **[M/A]** Nach Zeichen sind nur **27 % der Antwort kreativer Text** (Titel, Auftraggeber, Anlass, Auftragstext); 27 % sind Werte, die die Engine aus Ort, Population und Regeln bestimmen kann; 18 % sind Kopien oder Konstanten; 28 % JSON-Syntax und Leerraum. Ein reiner Kreativvertrag hätte etwa **20 %** der heutigen Antwortlänge [S].
9. **[S]** Auf der Nutzerroute ergibt die Regression Dauer ≈ 26 s + 36 ms je Ausgabetoken (r = 0,44, schwach). Ein schlanker Kreativaufruf ohne Reparatur läge danach bei etwa **35–45 s statt 100 s im Mittel**; ein Brett ohne Modellaufruf bei Engine-Millisekunden.
10. **[Folgerung]** Die Fehler liegen genau in den Feldern, die die Nutzerergänzung der Engine zuweist (Ort, Fenster, Körper, Einstieg, Zielform). Die 61 Schemafälle betreffen Felder, die ein Kreativvertrag nicht mehr enthält, und alle 87 inhaltlichen Ablehnungen hängen an Werten, die die Engine dann selbst setzt [A]. Damit entfallen Reparaturaufruf, Intro-Reparaturhinweis, Kopienbereinigung und Ersatzjagd.

---

## 1 · Quellen und Methode

| Kürzel | Quelle | Inhalt | Umfang [M] |
|---|---|---|---|
| A | `testrun_10b/openrouter-2026120{4,5,7}-*/…/chat-completions.jsonl.xz`, `openrouter-2026121{0,1}-*/…/chat-completions.jsonl.xz` | Jeder Modellaufruf: `role`, `repair`, `ms`, vollständige `request`/`response` mit `usage` | 197 Dateien, 155 mit Brettaufruf, 310 Brettaufrufe |
| A2 | `chat.jsonl.xz` derselben Läufe, `extra.avereth.board` | Produkteigener `boardRecord` (a295 `src/v4/runtime.js:937-941`): `ms`, `listings`, `failed`, `llm[]`, `answers` | 212 Brettanlässe |
| A-Ereignis | `avereth-events.json.xz` derselben Läufe | `board.refreshed` (was gebucht wurde) | Abgleich |
| B | `requests.jsonl.gz`, `provider-journal.jsonl.gz` (Nov.) | start/end, `elapsedMs`, `usage` | nur 7 Brettaufrufe |
| C | `provider-attempts.jsonl.xz` (07.12.) | Transportversuche | 90 Brettversuche |
| D | Nutzer-Chat-JSONL `testrun_10b/user-*/…`, `archiv/…` | `extra.avereth.board` wie A2 | 66 Anlässe (33 Läufe, .153–.290), davon 29 in `user-*`, 15 ab .276 |
| E | ST-Logs der Nutzerläufe (UTF-8 und UTF-16, Teile zusammengesetzt) | wörtliche Reparaturtexte | 8 Reparaturen |

Methode:
- **Anlass** = erster Aufruf (`repair:false`) plus ggf. sein Reparaturaufruf im selben Zug. A und A2 stimmen in Zahl und Reihenfolge je Lauf überein (212 = 212; Abgleichsskript in `laeufe.py`, Funktion `join_A_A2`).
- **Ergebnis** aus A2 (Produktsicht: `failed`, `listings`). Gegenprobe über Titelslug (a295 `src/util.js:69-71`) in `board.refreshed`: 13 nicht gebucht = 12 `failed` + 1 gültiges, aber nie gebuchtes Brett (`openrouter-20261205-opt-reise/K1-seed288-explorativ`, Zug 49: Gang zur Halle abgelehnt, Brett erst in Zug 51 gebucht).
- **Ablehnungsgründe** aus dem wörtlichen Reparaturtext (`messages[3]` des Reparaturaufrufs; Erzeugung a295 `src/v4/runtime.js:887-890`, `:918`), Endgründe aus `boardRecord.failed` (auf 200 Zeichen gekürzt, a295 `runtime.js:933`).
- **JSON-Lesen** wie das Produkt (Port von a295 `src/v4/json.js:8-22` und `src/delta.js:47-92`).
- **Feldklassen** nach Zeichen je Schlüssel-Wert-Paar im kompakten JSON; Rest = Syntax/Leerraum/Codezaun. Zuordnung zu den neuen Kategorien ist eine **Annahme** (Tabelle §6).
- **Dauer**: Harness `ms` je Aufruf (Wanduhr des Harness); Nutzer `boardRecord.ms` und `llm[].ms` (Engine). Keine Zeit bis zum ersten Token, alle Aufrufe `stream:false`.

Grenzen:
- Harnessläufe laufen auf .285 (18 Anlässe) und .287-Experimentzweigen (194 Anlässe), schnelle Route Wafer; Nutzerläufe auf einer anderen Route (ST-Log `user-20261213-083903-288/originals/st_log_01/part-01.txt:138-142`: `model: 'zai-org/GLM-5.3-Flash'`). **Kein Lauf auf .291–.295.** Die Ablehnungsprüfungen bestehen in .295 unverändert (Belege §4).
- Nur Novice-Bretter (212/212 `RANK: Novice`), keine Teilnachfüllung (0/212), alle mit `WRITE: 4 new listings, the variable contract and the fallback hunt.`

---

## 2 · Wie oft und wie lange

### 2.1 Harness (schnelle Route) [M]

| Größe | Wert | Quelle |
|---|---|---|
| Läufe mit Brett / alle Läufe | 155 / 197 | A |
| Brettanlässe / Aufrufe | 212 / 310 (1,46 je Anlass) | A, A2 |
| Ankunftsbretter (`arrival:true`) | 150/212 | A2 |
| Aufruf, erster Versuch | Median 8,1 s · p90 16,1 s · max 43,9 s | A |
| Aufruf, Reparatur | Median 5,2 s · p90 9,4 s · max 26,0 s | A |
| Anlass gesamt (Produkt) | Median 10,7 s · p90 23,7 s · max 103,5 s (Providerabbruch) | A2 |
| Anlass mit 1 Aufruf / mit 2 Aufrufen | Median 8,2 s / 14,0 s | A2 |
| Zug mit Brett / ohne Brett (Summe aller Modellaufrufe) | Median 21,7 s / 10,1 s · p90 46,7 s / 20,7 s | A |
| Rollenvergleich je Aufruf (Median) | Brett 7,2 s · Erzähler 4,2 s · Extraktor 3,9 s · Planer 1,2 s | A |
| langsamste 1 % der Züge (74) | 9 mit Brett (Brettzüge sind 2,8 % aller Züge) | A |

Auf der schnellen Route ist das Brett teuer, aber nicht der größte Einzelausreißer (längster Zug ohne Brett 229 s).

### 2.2 Nutzerroute (persönliche Tests) [M]

| Größe | ab .276 (15 Anlässe, 21 Aufrufe) | alle `user-*` .205–.290 (29) |
|---|---|---|
| Anlass Median / Mittel / max | **82,3 s / 100,3 s / 190,2 s** | 80,2 s / 90,6 s / 190,2 s |
| Anlässe mit 2 Aufrufen | 6/15 | 10/29 |
| ohne Brett geendet | 0 | 1 (U10 .207: 54,8 + 50,8 = 105,6 s, kein Brett) |
| Aufruf Median | 68,4 s | |
| Ausgabetokens Median | 1.317 | |
| Eingabe erster / zweiter Aufruf Median | 3.264 / 4.601 Tokens | |
| Anteil zweiter Aufrufe an Brettzeit | **33,7 %** (506,8 von 1.504,2 s) | 27,8 % |
| ms je Ausgabetoken Median | 52,7 (Spanne 36,6–110,5) | |
| Regression Dauer ~ Ausgabetokens | 26,0 s + 36,1 ms/Token, r = 0,44 | r = 0,28 (alle 96 Aufrufe) |

Rollenvergleich ab .283 je Aufruf (Median / p90 / max): **Brett 71,1 / 88,0 / 135,3 s** · Erzählung 23,9 / 38,3 / 214,9 s · Extraktion 16,6 / 36,9 / 94,6 s · Planer 5,8 / 16,7 / 44,5 s (D, `ms_je_zweck_nutzer_ab_283`).

Einzelbelege (Datei:Zeile im entpackten Chat):

| Test | Build | Anlass | Aufrufe (ms) | Beleg |
|---|---|---|---|---|
| U23 | .283 | 112,8 s | 58.392 + 54.391 | `user-20261202-141141-283/originals/chat.jsonl:13`; Zerlegung `user-20261202-141141-283/PERFORMANCE.md:25-36` (Zug gesamt 197,3 s) |
| U24 | .283 | 162,1 s | 88.111 + 74.036 | `user-20261202-204327-283/originals/chat.jsonl:13` |
| U26 | .286 | 167,5 s | 79.473 + 88.019 | `user-20261207-020724-286/originals/chat.jsonl:13` |
| U28 | .287 | 125,5 s (Tageswechsel) | 67.915 + 57.630 | `user-20261212-025145-287/originals/chat_02.jsonl:103` (R4 nennt ≈151 s; `boardRecord.ms` sagt 125,5 s) |
| U29 | .287 | **190,2 s** | 54.864 + 135.305 | `user-20261212-092111-287/originals/chat.jsonl:7` |
| U32 | .290 | 82,3 s | 82.285 | `user-20261214-180151-290/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms.jsonl:7` |
| U33 | .290 | 47,6 s (Ankunft) | 47.558 | `user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl:7` |

Ein Nutzer liest im Test nur 1–3 Bretter; das erste kommt fast immer beim ersten Gildenbesuch. Das Brett ist damit der erste große Wartepunkt der Kampagne.

---

## 3 · Größe und Kosten [M]

| Größe (Harness) | Median | Mittel | Summe |
|---|---|---|---|
| Systemprompt erster Aufruf (Zeichen) | 12.684 | 12.705 | – |
| Nutzerprompt erster Aufruf (Zeichen) | 1.442 (800–3.266) | 1.660 | – |
| Eingabetokens erster Aufruf | 3.341 | 3.393 | 715.968 |
| Eingabetokens Reparatur | 4.737 (+42 %) | 4.726 | 458.442 (**39 %** aller Brett-Eingabetokens) |
| Reparaturanfrage (Zeichen) | 19.038 | 18.970 | – |
| Ausgabetokens erster Aufruf | 1.598 (780–2.433) | 1.582 | 333.887 |
| Ausgabetokens Reparatur | 1.271 | 1.230 | 119.293 (26 %) |
| davon Reasoning (alle Aufrufe) | 267 (0–1.012) | 280 | 86.081 |
| Antworttext (Zeichen) | 4.145 | 4.064 | 1.259.851 |
| Kosten (Wafer) | – | – | 0,132 USD, davon Reparatur 0,041 (31 %) |
| Cache-Treffer Eingabe | – | 54,8 % | (A2 `cached`) |

- Systemprompt-Varianten nach Build: .285 13.202/13.328 Zeichen, .287 12.538–12.684 Zeichen (Promptprobe `laeufe_out/prompt_board_287_system.txt`). Produkt .295 baut ihn in a295 `src/v4/guild.js:1464-1568` (`boardRequest`); Aufrufparameter a295 `src/v4/runtime.js:78` (`board: { temperature: 0.6, maxTokens: 3000 }`).
- Nutzerroute ab .283: Eingabe 3.093–5.075 Tokens, Cache 0 (D `cached`), Ausgabe 752–1.726. Ein Aufruf (.157, archiv) lief in die Kappe 3.000 (`finish: length`).
- Kosten sind auf beiden Routen kein Engpass; Zeit und Fehlversuche sind es.

---

## 4 · Reparatur und Scheitern [M]

### 4.1 Ausgang je Anlass (Harness, Produktsicht A2)

| Ausgang | Anzahl | Anteil |
|---|---|---|
| gültig im ersten Aufruf | 113 | 53,3 % |
| gültig nach zweitem Aufruf | 87 | 41,0 % |
| ohne Brett nach zwei Aufrufen | 11 | 5,2 % |
| ohne Brett nach Providerabbruch im ersten Aufruf (103,5 s) | 1 | 0,5 % |
| **gültig mit nur 4 statt 5 Aushängen** | 33 von 200 | 16,5 % der gültigen |

| | Anlässe | zweiter Aufruf | ohne Brett |
|---|---|---|---|
| Startbrett (Prompt enthält `- Start board:`; a295 `guild.js:1524`) | 164 | 84 (51 %) | **12 (7,3 %)** |
| Folgebrett | 48 | 14 (29 %) | 0 |

Transport (C): 5 von 64 ersten Brettversuchen bekamen HTTP 429 und wurden vom Harness wiederholt; keine Engine-Reparatur.

Codezaun: 153 von 310 Antworten (49 %) stehen in ```` ```json ```` trotz „no code fences“ (a295 `guild.js:1537`); das Produkt liest sie tolerant (a295 `src/v4/json.js:11-12`). JSON unlesbar auch tolerant: 1 Antwort (`openrouter-20261210-architektur-naturtest/kampagnen/phase2/P2-M-24042/…`, n=83), dazu 2 Providerausfälle ohne Antwort.

### 4.2 Warum repariert wird (98 Reparaturtexte, Harness)

Hauptursache je Reparatur (eine je Fall; Schema geht vor, weil a295 `guild.js:1706-1707` bei einem einzigen Schemafehler das ganze Brett ohne Inhaltsprüfung verwirft):

| Hauptursache | Fälle |
|---|---|
| Schema | **61** (57 nur unbekannte Zusatzfelder, 4 mit fehlenden Pflichtfeldern) |
| Inhalt: Einstieg und weitere Ablehnungen | 27 |
| Inhalt ohne Einstieg | 7 |
| Inhalt: nur Einstieg | 1 |
| JSON unlesbar | 1 |
| Brett mehrdeutig/zu groß (a295 `guild.js:1761`) | 1 |

Schemafehler nach Vorkommen: Zusatzfeld in `habitat` 172, Zusatzfeld in `objectives[]` 51, Pflichtfeld fehlt 12 (`objectives[].verb` 6, `habitat.min_level`/`max_level` je 3).

Erfundene Zusatzfelder (Vorkommen; Fehlertext aus a295 `src/validate.js:606`):

| Feld | n | Deutung |
|---|---|---|
| `objectives[].id` | 46 | Form des variablen Vertrags (`{id, block, anchor}`) in Jagdziele übertragen |
| `habitat.where` | 34 | Ort ein zweites Mal, mit anderem Wortlaut |
| `habitat.place` | 34 | dto. (Produkt löscht nur wortgleiche Kopien, a295 `guild.js:1681-1688`) |
| `habitat.site` | 30 | dto. |
| `habitat.parent` | 12 | Ortskennung aus der Ankerform des variablen Vertrags |
| `habitat.level` | 11 | Stufe ein zweites Mal |
| `habitat.scope` / `site_key` / `key` | 6 / 6 / 4 | Ankerform |
| `objectives[].block` | 5 | Ankerform |
| `habitat.species_level/_min_level/_max_level/_family/_search`, `population_id`, `body_plan`, `counted`, `label`, `site_label` | je 3 | Populationsverwaltung |
| `habitat.qty`, `level_window`, `name` | 2 / 2 / 1 | dto. |

Inhaltliche Ablehnungen (87 in den 35 Fällen „N valid listings of the 5 asked for“; Texte a295 `guild.js:1281`, `:1313`, `:1736`):

| Grund | n |
|---|---|
| Levelfenster nicht 1-1/1-3/4-7/8-11/12-14 oder Stufe außerhalb | **47** |
| Einstiegsgegner nicht schwach genug (HP ≤ 35, ATK ≤ 10, L1) | **28** |
| Habitat an Räumung oder Nicht-Jagd | 7 |
| Anker widerspricht Körperplan / Art | 3 |
| Lebensalter `young` ohne Jungtiere im Ziel | 1 |
| `partial` des variablen Vertrags | 1 |
| Menge · Duplikat · Etage/Räumung · Rang | **0** |

Gültige von 5: drei 22-mal, zwei 10-mal, einer 3-mal. 28 Reparaturen trugen zusätzlich den Hinweis „INTRO REPAIR …“ (a295 `guild.js:1276`).

### 4.3 Warum am Ende kein Brett kam (12 Fälle, `boardRecord.failed`)

- Schema 4: In allen vier Fällen hat die Reparatur das Zusatzfeld nur **umbenannt** (`site`→`where` zweimal, `place`→`where`, `site`→`place`; erste Reparaturtexte in `chat-completions.jsonl.xz` der Läufe B1-19018, M4-G-31027, M3-R-32053, K2-24041). Beispiel `openrouter-20261207-claude-k1-abschluss/kampagnen/K2-24041`: Aufruf 1 `chat-completions.jsonl.xz:5` mit `habitat.site`, Reparatur `:6` mit `habitat.where` und Fenster 2-6, Ergebnis `chat.jsonl.xz:9` `failed … unexpected property "where"`.
- Inhalt 5: Fenster, Einstieg, „new hunt needs exactly one numeric DEFEAT objective“ (a295 `guild.js:1414`).
- Brettgröße 1, Provider 2 („Remote completion is unknown“, einmal nach 103,5 s).

### 4.4 Nutzerroute (E, 8 Reparaturtexte aus ST-Logs)

6 × Schema (`habitat.where`, `place`, `species_id`, `species_level`), 1 × nur Einstieg (U23), 1 × Einstieg plus Fenster (U21 .276).
Belege: `user-20261207-020724-286/originals/st_log_01.txt:5977`, `user-20261212-092111-287/originals/st_log_01/part-01.txt:563`, `user-20261212-025145-287/originals/st_log_02.txt:38144`, `user-20261130-143042-276/originals/st_log_02.txt:404`, dazu UTF-16-Logs 220/265/283/283 (in `laeufe_out/reparaturen_E.json`).
Jeder zweite Aufruf ab .276 hat einen solchen Text; keiner betrifft Titel, Auftraggeber oder Anlass.

---

## 5 · Was das Modell tatsächlich schreibt [M, Zuordnung A]

### 5.1 Zeichenanteile der Antworten (308 lesbare Antworten, 1,256 Mio. Zeichen)

| Klasse | Anteil Antworttext | Beispiel |
|---|---|---|
| kreativ (Titel, Auftraggeber, `what`, Jagdort-`where`, `task`, `desired_end_state`, Ankername/-beschreibung) | 38,6 % | „Adder at the Sheep Ford“, „Elderine Moss, shepherd …“ |
| technisch (Stufe, qtype, Lohn, Menge, Anker, Fenster, Lebensalter, Elternort, Etagenverweis) | 15,4 % | `"level": 3`, `"min_level": 1` |
| redundant/konstant (Rang, `verb`, `proof`, `delivery`, `unit`, Habitatkopien, Ankerform) | 18,2 % | `"verb": "DEFEAT"`, `"proof": []` |
| JSON-Syntax, Einrückung, Codezaun | 27,7 % | |

### 5.2 Nach der neuen Rollenverteilung (Annahme: Ort, Population, Lohn, Ziel aus Engine)

| neue Kategorie | Felder | Anteil Antworttext |
|---|---|---|
| modell_kreativ | `title`, `client`, `what`, `task`, `anchors.desc` | **27,3 %** |
| engine_ableitbar | `where` (Jagdort), `anchors.name/parent`, `desired_end_state`, `level`, `qtype`, `payout_gold`, `qty`, `habitat.anchor/min_level/max_level/life_stage` | 26,6 % |
| redundant | `rank`, `verb`, `proof`, `delivery`, `unit`, `habitat.species/where/place/site/parent`, `family`, `anchors.key/kind/scope`, `objectives.id/block/anchor`, `partial`, `habitat:null` | 18,4 % |
| Syntax | | 27,7 % |

Größte Einzelfelder (Zeichen, Summe über alle Antworten): `client` 85 k · `task` 83 k · `title` 81 k · `where` 73 k · `what` 66 k · `desired_end_state` 52 k · `qtype` 31 k · `habitat.species` 28 k · `rank` 28 k · `anchors.desc` 26 k · `habitat.life_stage` 25 k · `delivery` 23 k · `verb` 23 k · `unit` 21 k · `habitat.anchor` 21 k · `payout_gold` 19 k · `habitat.where` 17 k.

**[S]** Ein kompakter Kreativvertrag je Aushang `{"t","c","x"}` (Titel, Auftraggeber, Anlass) hätte für dieselben Antworten 254 k statt 1.256 k Zeichen = **20,3 %**. Bei gleicher Zeichen-je-Token-Rate (3,4 Zeichen je Inhaltstoken aus 1.256 k Zeichen / 367 k Inhaltstoken) wären das etwa 270 statt 1.300 Inhaltstokens, plus Reasoning.

---

## 6 · Bewertung für die Vereinfachung

| Ort | Was | Kategorie | Beleg aus Läufen |
|---|---|---|---|
| a295 `guild.js:1508` | `habitat.species` als Kopie von `DEFEAT.what` | redundant | 28 k Zeichen; Anker-/Artkonflikte 3 |
| a295 `guild.js:1508`, `:1313` | Fenster und Stufe vom Modell wählen | engine_ableitbar (Population) / Prüfung entfaellt | 47 Ablehnungen, häufigster Inhaltsgrund |
| a295 `guild.js:1510` | Regel „no duplicate place field in habitat“ | entfaellt | wirkungslos: 98 `where/place/site`-Felder trotzdem |
| a295 `guild.js:1681-1688` | Löschen wortgleicher Habitatkopien | entfaellt | Behelf für Modellkopien; nicht wortgleiche führen weiter zu Ablehnungen |
| a295 `guild.js:1706-1707`, `validate.js:606` | ein unbekanntes Feld verwirft das ganze Brett | vereinfachen | 61/98 Reparaturen; 57 nur Zusatzfelder |
| a295 `runtime.js:887-890`, `:918` | Reparaturaufruf mit ganzem Prompt | entfaellt | 22 %/34 % der Brettzeit, +42 % Eingabe; 4 von 11 Endfehlern: Zusatzfeld nur umbenannt |
| a295 `guild.js:1276`, `:1281`, `runtime.js:903-912` | Einstiegsprüfung, INTRO REPAIR, Intro-Ersatz | engine_ableitbar | 28 Ablehnungen; alle 12 Fehlschläge auf Startbrettern |
| a295 `guild.js:1736`, `:1414` | Habitat nur an neuer Außenjagd; genau ein DEFEAT | entfaellt | 7 Ablehnungen + Endfehler; Zielform baut die Engine |
| a295 `guild.js:1761` | Brett mehrdeutig oder zu groß | entfaellt | 2 Fälle; Platzzahl setzt die Engine |
| `fallback_hunt`, variabler Slot | Ersatzjagd im selben Aufruf | entfaellt | 33 Bretter trotzdem nur 4 Aushänge |
| a295 `guild.js:1537` | JSON-Vorlage, „no code fences“ | vereinfachen | 49 % Codezaun; tolerante Lesung reicht |
| a295 `src/v4/json.js:8-22` | tolerante JSON-Lesung | bleibt | fängt Zaun und Klammerfehler (1 Fall) |
| a295 `runtime.js:78` | `maxTokens 3000`, Temperatur 0,6 | vereinfachen | genutzt Median 1.598; Kreativvertrag braucht einen Bruchteil |
| a295 `runtime.js:937-941` | `boardRecord` mit `ms`, `llm`, `failed`, `answers` | bleibt | einzige verlässliche Laufzeit- und Ausgangsquelle |
| Antwortfelder `title`, `client`, `what`, `task` | Erzähltext | modell_kreativ | 0 Ablehnungen |

---

## 7 · Schätzungen zur Wirkung [S]

Rechenweg mit der Nutzerroute ab .276 (Regression 26,0 s + 36,1 ms je Ausgabetoken, r = 0,44):

| Variante | Ausgabe | Aufrufe je Anlass | geschätzte Brettzeit |
|---|---|---|---|
| heute (gemessen) | Median 1.317 Tokens | 1,40 | **Mittel 100 s, Median 82 s** [M] |
| schlanker Kreativaufruf, totaler Parser (K) | 300–500 Tokens inkl. Reasoning [A] | 1,00 | 26 + 11…18 ≈ **37–44 s** |
| Brett ohne Modellaufruf, Stimme im Erzählzug (N) | 0 | 0 | Engine-ms; die Erzählung wächst um wenige Sätze |

Unsicherheit: Der Zusammenhang Dauer–Ausgabe ist schwach (r = 0,28–0,44); ein großer fester Anteil (26 s) bleibt bei jedem eigenen Aufruf. Der sichere Gewinn ist der Wegfall der zweiten Aufrufe (gemessen 34 % der Brettzeit) und der Fehlschläge (12/212 im Harness).

---

## 8 · Offene Punkte

1. Kein Brettlauf auf .291–.295; die Prüfungen sind im Code gleich, Prompt und Route können abweichen.
2. Startbrett-Anteil im Harness (164/212) ist durch viele kurze Kampagnen überhöht; Folgebretter sind mit 48 Fällen dünn belegt.
3. Gründe der zweiten Antworten nur aus dem auf 200 Zeichen gekürzten `failed`.
4. Ob Variante K oder N reicht, zeigen die Daten nicht; dafür bräuchte es eine Spielprobe (nicht in diesem Auftrag).
5. U28-Abweichung: R4 nennt ≈151 s, `boardRecord.ms` ergibt 125,5 s.
6. Die Zuordnung von `where` und `anchors.name` zu engine_ableitbar setzt voraus, dass jeder Aushang einen Ort aus dem Ortsindex bekommt; für freie Nebenorte des variablen Vertrags ist das noch nicht entschieden.
