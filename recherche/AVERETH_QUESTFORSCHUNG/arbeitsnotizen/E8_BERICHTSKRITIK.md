# E8 · Berichtskritik vor der Abgabe

Stand 15.12.2026. Geprüft sind die Kapitel 01 bis 07 und die vier Ordner-READMEs (`_readmes/`) gegen [SYNTHESE](SYNTHESE.md), die Notizen E1 bis E7, V1 und V4, den Auftrag (00_USER_BRIEF) und die Ergänzung (00b_USER_ERGAENZUNG). Das Haupt-README des Berichts wurde nur gelesen, nicht geändert (§8).

Grundlage: Produkt .295 (A0 `c7958ede`), nur gelesen; main `c4b91557`, nur gelesen. Es gab keine Modell- und keine Netzaufrufe. Am Produkt und am Doku-Repo wurde nichts geändert.

**Kennzeichen:** [M] gemessen (Skript, Test oder Dateivergleich), [Q] gegen die Quelle gelesen, [S] Schätzung.

## 0 · Ergebnis in Kürze

- **Inhaltlich trägt der Bericht.** 40 von 47 Stichproben stimmen mit Quelle oder Nachlauf überein. 6 Zeilen- oder Pfadangaben zum Produkt waren falsch und sind behoben. Eine Laufzeit weicht je nach Maschine ab. 31 Stichproben stammen aus 17 Läufen (14 node-Skripte oder Tests, 3 Shell-Vergleiche).
- **25 Befunde** in den Kapiteln und READMEs. 23 sind behoben, 2 bleiben als Hinweis (§1 Nr. 12, §6). Dazu kommen 3 Befunde außerhalb meines Änderungsbereichs: Haupt-README, Bilderordner und Arbeitspfade in V1/V2 (§4, §8).
- **Größter Widerspruch:** Kapitel 07 nummerierte die 11 Kernsätze anders als Kapitel 03 und E3. Folgeverweise in 06 zeigten deshalb auf falsche Sätze. Jetzt gilt überall die Nummerierung aus E3 §4.
- **Veraltete Fakten:** In den Kapiteln ist jeder Altstand (.292, `2d6d393d`, 3C, 0,09 ms, zwölf Hallen) als historisch markiert. Das Haupt-README ist dagegen ganz auf dem Stand der ersten Runde (§8).
- **Links:** 354 relative Links in 67 Dateien des zusammengestellten Ordners (mit E8). Fehlerhaft sind nur die 8 Bildverweise im Haupt-README, weil `bilder_final/` fehlt.
- **assemble.sh bricht ab.** V1 und V2 enthalten Pfade, die mit dem Namen des Arbeitsordners beginnen, aber ohne den vollen Pfad davor. Die Schlussprüfung des Skripts meldet „Arbeitspfade übrig“ (§4).
- **Abdeckung:** Alle neun Abschnitte des Auftrags und alle sechs Fragen der Ergänzung sind beantwortet. Eine ausdrückliche Liste der Abweichungen von der Nutzerdiskussion fehlt (§7).

## 1 · Widersprüche zwischen Kapiteln

| Nr | Befund | Stelle | Status |
|---|---|---|---|
| 1 | Kernsätze in 07 §7.1 anders nummeriert als in 03 §2 und E3 §4 (07: 2 = Zählung, 7 = IDs; 03: 2 = IDs, 6 = Zählung) | 07 §7.1 | **behoben**: Nummern wie 03 und E3; Kopfzeile verweist auf 03 §2 |
| 2 | 06 §2.4 nannte für Stufe 1b „Kernsätze 7–11“ (07-Nummern) | 06 §2.4 | **behoben**: „Kernsätze 2–5 und 10“ |
| 3 | 06 §3.5 ordnete F12 (Jagdgutschrift) „Kernsatz 2“ zu | 06 §3.5 | **behoben**: Kernsatz 6 |
| 4 | 03 nannte den Abgabeort „Entscheidung F19“ (alte Nummer) | 03 §4, §11, §12 | **behoben**: „Nr. 13 (alt F19)“ |
| 5 | 03 §12 nannte „OFFEN wie in S6 annehmbar“ als Entscheidung, die es in 06 nicht gibt | 03 §12 | **behoben**: als Folge von e2 (Nr. 10) gekennzeichnet, dazu Nr. 7 |
| 6 | 04 §13 ohne Nummern aus 06; zwei Empfehlungen abweichend: Startauftrag „B oder C“ (06: C), Atlasmarker „offen“ (06: B) | 04 §13 | **behoben**: Nummern ergänzt, Empfehlungen wie 06 |
| 7 | 06 verwies für die Offline-Hilfe beim Modulschreiben auf „05 §11“ (Weltabschnitt) | 06 §1 | **behoben**: 05 §10, §14 |
| 8 | „R“ trägt mindestens vier Bedeutungen: Planerregeln R1–R4, Mindesttexte R1–R5, Kernregeln R1–R31, Ring R0–R4. In 04 und 07 stehen mehrere davon nebeneinander | 04, 07 | **behoben** mit einer Lesehilfe in 04 und 07; R5 in 06 und 07 §9 als „Lorebook-Text R5“ benannt. Umbenennung bleibt Sache des Hauptautors (§8) |
| 9 | 05 §14 verweist auf „E3 §4 Nr. 6“. E3 §4 hat zwei nummerierte Listen | 05 §14 | **behoben**: „E3 §4, Lehre Nr. 6“ |
| 10 | 07 Kopf: „sechs Prüffragen“ kollidiert mit den „vier Prüffragen“ des Kerns v2.2 | 07 Kopf | **behoben**: „sechs Fragen zur kritischen Prüfung“ |
| 11 | 04 zitierte den Auftrag mit „(§3)“, im Kapitel ist §3 ein eigener Abschnitt | 04 §4 | **behoben**: „(Auftrag §3)“ |
| 12 | SYNTHESE nennt „Spanne > 4 bei 64–90 %“. Das ist der rollierende Altwert. Die Kapitel nennen gemessen 68–95 % (Tagesbrett) und 63–90 % (rollierend) | SYNTHESE §4 | **Hinweis**: Kapitel sind richtig; SYNTHESE nicht geändert |
| 13 | 01 Z. 6 und das README der Arbeitsnotizen nennen verschiedene Listen byte-gleicher Dateien | 01, `_readmes/arbeitsnotizen.md` | **geprüft, kein Fehler**: alle 10 Dateien sind byte-gleich (§2 Nr. 31) |

Geprüft und widerspruchsfrei: Stufen 0 bis 4 und ihre Inhalte, die deutschen Bausteinnamen mit Produktnamen (ERLEGEN = DEFEAT, RÄUMEN = CLEAR, ERREICHEN = REACH, BRINGEN-Sache = RECOVER), Stimme N als Empfehlung, Zählung wie im Produkt (Familie und Landschaft, huntAllocation), Angebotswechsel Tagesbrett als Standard, die 25 Entscheidungsnummern in 01, 03, 04, 05 und 07.

## 2 · Zahlenstichproben

47 Stichproben. „Lauf“ heißt: Skript, Test oder Shell-Vergleich für E8 neu ausgeführt (Nr. 1–31). „Quelle“ heißt: gegen Code, Daten oder Notiz gelesen (Nr. 32–47).

| Nr | Wert im Bericht | Stelle | Prüfweg | Ergebnis |
|---|---|---|---|---|
| 1 | Suite 802 Tests, 770 bestanden, 0 fehlgeschlagen, 32 todo | 03 §12, 04 §11.4, 05 §15, 06 §5 | Lauf: Testbefehl unten | gleich, 6,8 s |
| 2 | `schlank/` 67/67; Kern 134, davon 114 grün, 20 todo | 03 §12 | Lauf: Teilsuiten | gleich |
| 3 | Module 556/544/0/12; Autopilot 25/25 | 05 §15 | Lauf: Teilsuiten | gleich |
| 4 | Kopie ohne .295-Checkout: 767 bestanden, 3 fehlgeschlagen | `_readmes/prototyp.md` | Lauf: Suite in einer Probe-Zusammenstellung | gleich (Tests 712, 721, 723) |
| 5 | Kopie mit gesetztem `A295`: 769 bestanden, 1 fehlgeschlagen | `_readmes/prototyp.md` | Lauf: wie 4, Konstante gesetzt | gleich (Test 712, Audit-Skript fehlt) |
| 6 | Spanne > 4 bei 68–95 % der F-Bretter (Tagesbrett) | 01 §7, 04 §5, 07 §3.4 | Lauf: `node schlank/statistik.mjs 20 F` | 80/85/87/68/95/84 % |
| 7 | Art binnen 7 Tagen wieder 73–83 %, Population 38–61 % | 04 §5, 06 Nr. 2 | Lauf: wie 6 | gleich |
| 8 | Zusammensetzung 75/17/7 % | 04 §5 | Lauf: wie 6 | gleich |
| 9 | Start: river slime in 3 Hallen, slate crow in 2, honey fox in 1 | 05 §1, 04 §2.2 | Lauf: wie 6 | gleich |
| 10 | Glassmere-Start „Siegelstraße bis Roofmarket, 1 Halt“ | 04 §2.2 | Lauf: wie 6 | gleich |
| 11 | planeBrett Ø 0,338 ms, p95 0,514 ms | 04 §0, §5 | Lauf: wie 6 | **abweichend**: 0,232 / 0,350 ms (Maschine); Hinweis in 04 §5 ergänzt |
| 12 | rollierend: 1,81–1,87 neu je Tag, 37–48 % Art, 12–31 % Population, Spanne 63–90 % | 04 §5, 06 Nr. 2 | Lauf: `20 F rollierend` | gleich; Laufzeit 0,108 / 0,218 statt 0,222 / 0,376 ms |
| 13 | Rang E bei Ring ≤ 2: Alderwatch 0,01, Crownheart 0,00 Aushänge | 06 Nr. 4, 07 §8 | Lauf: `20 E` | gleich |
| 14 | Rang E bei Ring ≤ 4: jede Halle mindestens 4,36 | 06 Nr. 4 | Lauf: `20 E - 4` | gleich |
| 15 | Robustheit neu 947/0/0, alt 41 falsch, 500 nicht erkannt (52,8 %) | 03 §1.1, 04 §11.3, 06 §1 | Lauf: Kopie von `e6/robust.mjs 20` | gleich, 31 s |
| 16 | 808 ERLEGEN, 129 RÄUMEN, 10 STELLEN | 03 §1.1 | Lauf: wie 15 | gleich |
| 17 | 7.714 gebundene Hallen-Tage | 06 Nr. 3 | Lauf: wie 15 | gleich |
| 18 | N-Block Ø 2.392 Zeichen (2.191–2.600); K-Eingabe 2.012 | 06 Nr. 9, 07 §5 | Lauf: `node tools/baue_schlank_html.mjs <ziel>` | gleich |
| 19 | O: Abdeckung 24–59 %, gleicher Haken 78–92 % | 06 Nr. 9, 07 §5 | Lauf: wie 18 | gleich |
| 20 | K kostet 40–52 s [S] | 06 Nr. 9, 07 §8 | Lauf: wie 18 | 39,7–51,5 s, als Schätzung gekennzeichnet |
| 21 | `Schlankes-Brett.html` ist das Ergebnis des Bauskripts | 04 Kopf | Lauf: wie 18, Byte-Vergleich | byte-gleich |
| 22 | F 1b: 100 % mit Abenteuer, 34 % ohne Kampf, Modul 7 %, Wiederholung 23 % | 01 §7, 04 §2.3, 06 Nr. 1 | Lauf: `node schlank/statistik1b.mjs --saaten 20 --beispiele` | gleich |
| 23 | Filter 0 / 5 (7) / 5 (10) / 6 (11) / 24 (73) | 05 §2 | Lauf: wie 22 | gleich |
| 24 | Fassung als Planerwahl: 5 → 6, 5 → 9, 6 → 12 | 06 Nr. 15 | Lauf: wie 22 | gleich |
| 25 | Verankerung 5 direkt, 19 umzuhängen, 1 ohne Gegenstück | 05 §3 | Lauf: wie 22 | gleich |
| 26 | Rang E auffüllen: 1b 36 %, Stufe 2 62 % (50 % ohne Kampf), Größe 1,55 → 2,17 | 04 §7, 06 Nr. 18 | Lauf: `statistik1b.mjs --saaten 20 --auffuellen` | gleich |
| 27 | `welt295.json`: 184 Teilgebiete, 368 Populationen, 66 Arten in 39 Familien, 6 Hallen, 107 Anlaufstellen, 13 Dungeons, 16 Etagen | 04 §3, `_readmes/data.md` | Lauf: Zählung mit node | gleich |
| 28 | Dateigrößen 230.573 und 241.594 Byte | `_readmes/data.md` | Lauf: `ls -l` | gleich |
| 29 | Zeilen: brett 62, brett1b 52, auftrag 124, kern 167, stimme 286, abenteuerplatz 508 | 04 Kopf, `_readmes/prototyp.md` | Lauf: `wc -l` | gleich |
| 30 | Ashbridge 19 von 29 Teilgebieten hoch oder sehr hoch; Crownheart 13 von 40 gering | 04 §6 | Lauf: `node e8/04_hallen.mjs` | gleich |
| 31 | 10 Produktdateien zwischen .292 und .295 byte-gleich | 01 Kopf, `_readmes/arbeitsnotizen.md` | Lauf: `cmp` über A0 .292 und .295 | gleich |
| 32 | huntWhyNot guild.js:368-401 | 01 §2, 06 Kopf, 07 | Quelle | **falsch**: 368-397; behoben |
| 33 | huntAllocation guild.js:428-465 | 04 §5, §11.5 | Quelle | **falsch**: 428-460; behoben |
| 34 | cullKind guild.js:1995-2000 | 03 §1.2, §9 | Quelle | **ungenau**: Funktion 1999-2000; behoben |
| 35 | REACH objectives.js:4-6, RECOVER :7-10 | 05 §12, 07 §7.3 | Quelle | **verschoben**: 5-7 und 8-11; behoben |
| 36 | Questlevel fehlt bei Jagden, commands.js:1004-1009 | 07 §6.8 | Quelle | **ungenau**: Zeile 1010 (`q.hunt?.area`); behoben |
| 37 | Verankerung gegen `src/habitats.js`, `data/monsters.json`, `data/npc_templates.json` | 05 §3 | Quelle | **falsche Pfade**: `src/v4/habitats.js`, `content/…`; behoben |
| 38 | Brettgröße 5, RECOVER pausiert (rules.json:559) | 04 §1 | Quelle | gleich |
| 39 | `quest.turn_in` commands.js:2818, „turned in at a Guild hall“ :2873 | 03 §4, 06 Nr. 13 | Quelle | gleich |
| 40 | Zyklusnotiz guild.js:545; Fremdräumung kein Abnahmegrund guild.js:2249-2257 | 04 §4 | Quelle | gleich |
| 41 | Einrasten in der Antwort world.js:600-610 | 02 §3 | Quelle | gleich |
| 42 | habitats.js: Landschaften :4-117, Spannen :149, regionalProfiles :157-163 | 04 §3.1, 07 §4.2 | Quelle | gleich |
| 43 | Brettprompt 13.403 Zeichen | 06 Nr. 9, 07 §1 | Quelle: V1 Z. 25 | gleich |
| 44 | 46 % zweiter Aufruf, Median 82 s, höchstens 190 s, 5,7 % ohne Brett | 01, 04 §1 | Quelle: V4 Z. 14, 18 | gleich |
| 45 | Kampfprobe: river slime 17–19 %, slate crow 1–3,5 %, honey fox 0–1,2 %, husk slime 0,1–0,8 % | 06 Nr. 11, 07 §8 | Quelle: `e6/kampfprobe.txt` (nicht neu gerechnet) | gleich |
| 46 | 17,8 % = 2.392 / 13.403; 6,8 % = 246 / 3.600; 84 % = 24 + 60 von 100 | 06, 05, 07 | Rechnung | gleich |
| 47 | `test:release` 5.141 von 5.141 auf `c7958ede` | 03 §12, 07 §8 | Quelle: main `recherche/AVERETH_LEBENDIGE_WELT/06_UMSETZUNG.md` Z. 119 | gleich |

Grenze: Die Läufe prüfen die Prototypzahlen gegen den Prototyp. Sie belegen nichts über das Produkt.

## 3 · Veraltete Fakten

Gesucht in 01 bis 07 und `_readmes/`: `2d6d393d`, `.292`, `3C`, „drei Dungeons“, „zwölf Hallen“, „12 Hallen“, „Neun von zwölf“, „versiegelt“, `test:release`, „0,09 ms“, „55–58 s“, „55 s“, `63d75bc7`, `851f6278`, „19 offene“, „vier Prüffragen“, „Einphasen“, „Startplatz E“, `789`, `757`.

| Muster | Ergebnis |
|---|---|
| `.292`, `2d6d393d`, 3C, zwölf Hallen, drei Dungeons | nur mit „historisch“, „erste Fassung“ oder „erste Runde“ |
| „versiegelt“, Siegel | nur im neuen Sinn (Old Crown 2 hinter dem Siegel) |
| `test:release` 5.141/5.141 | aktueller main-Stand (SYNTHESE §7) |
| 0,09 ms, 55–58 s | in den Kapiteln nur historisch (06 §1); **im Haupt-README aktuell formuliert** |
| vier Prüffragen, Einphasen-Regel | nur als Kern v2.2 oder als historischer Entwurf (02 §4 Bild, 03 §5, §10) |
| 789 / 757 (Suite aus E6) | nicht mehr in den Kapiteln |

## 4 · Links und Zusammenstellung

Prüfweg: Kopie von `assemble.sh` mit Ziel `<Arbeitsordner>/e8/z`, danach `node e8/links.mjs e8/z`. Das Skript löst jeden relativen Link gegen den späteren Ort `recherche/AVERETH_QUESTFORSCHUNG/` auf. Liegt das Ziel außerhalb, prüft es `git cat-file -e origin/main:<pfad>` im Doku-Repo. Anker gegen Überschriften prüft es ebenfalls.

| Größe | Wert |
|---|---|
| Dateien (.md) im zusammengestellten Ordner | 67 (mit E8) |
| relative Links | 354 |
| davon ins Doku-Repo (außerhalb des Ordners) | 7, alle vorhanden |
| fehlerhaft | 8, alle Bildverweise im Haupt-README (`bilder/01_…` bis `07_…`) |

**Zwei Befunde für die Zusammenstellung** (nicht in meinem Änderungsbereich):
1. `assemble.sh` kopiert `bilder_final/*.jpg`. Den Ordner gibt es nicht. Wegen `set -e` bricht das Skript an dieser Stelle ab. Die sieben Bilder liegen unter `bilder_probe/`.
2. Die Schlussprüfung meldet „Arbeitspfade übrig“: V1 Z. 3 und V2 Z. 3 und 4 schreiben die Pfade zu `a295/avereth-engine` und `verein/v2/` mit dem Ordnernamen des Arbeitsordners, aber ohne den vollen Pfad davor. Die sed-Ersetzungen greifen deshalb nicht.

## 5 · Platzhalter und Modellbezeichnungen

- `<!-- … -->` und `{N_…}`: keiner in 01 bis 07 und `_readmes/`. Im Haupt-README steht `<!-- PRUEFSTAND -->` (Z. 82).
- Modellbezeichnungen: In 01 bis 07 und `_readmes/` nur als Teil von Dateinamen oder Kennungen im Doku-Repo (Gegenreview-Datei, Arbeitsweise-Datei, Kennung `…-NAT-01/02`). Das Haupt-README nennt eine Modellbezeichnung als Autor (Z. 3).

## 6 · Stil

| Befund | Stelle | Status |
|---|---|---|
| Absätze über 700 Zeichen ohne Tabelle | 04 §4 (746), 05 §1 (824) | **Hinweis**: kurze Sätze, je ein Gedanke; nicht geteilt |
| „1 Halte“ statt „1 Halt“ | 07 §4.3 | **behoben**; der Prototyp gibt „1 Halte“ aus (`auftrag.mjs`), Kleinigkeit im Code |
| Zeitangabe der Suite „7 bis 8 s“ | `_readmes/prototyp.md` | **behoben**: 7 bis 10 s je nach Maschine (gemessen 6,8 s und 9,7 s) |
| V4-Spanne „Builds .276 bis .287“ | `_readmes/arbeitsnotizen.md` | **behoben**: „Harness .285/.287, Nutzerroute bis .290“ (V4 Z. 36, 48) |
| E8 fehlte in Tabelle und Rundenzeile, obwohl `assemble.sh` E1 bis E8 kopiert | `_readmes/arbeitsnotizen.md` | **behoben** |
| Verweis für Umhängungen auf „07 §8“ (Grenzen) | `_readmes/prototyp.md` | **behoben**: 05 §3 |

Übertreibungen fand ich keine. Messwerte tragen [M], Schätzungen [S]. Fachbegriffe sind beim ersten Auftreten erklärt (ERLEGEN, RÄUMEN, STELLEN, Instanz, Fenster, Ring, Siegel). Kürzel wie ENT-344 oder DQ1-B stehen immer mit ihrem Inhalt.

## 7 · Abdeckung von Auftrag und Ergänzung

Status: **umgesetzt** heißt im Prototyp mit Tests, nicht im Produkt. **geprüft** heißt untersucht und bewertet. **zurückgestellt** heißt bewusst auf eine spätere Stufe gelegt. **offen** heißt Entscheidung des Nutzers oder Lücke.

| Punkt | Kapitel und Abschnitt | Status |
|---|---|---|
| Auftrag §1 · neues Konzept für Brett und Gildenquests, eigene Ideen, Altes verwerfen dürfen | 02 §1–§3, 06 §1, 07 | umgesetzt (Prototyp), Empfehlung in 06 |
| Auftrag §2 · Grundlagen lesen, alte Entscheidungen nicht ungeprüft übernehmen | 01 §1–§6, Arbeitsnotizen R1–R8, V1–V4 | geprüft |
| Auftrag §3 · Räumung nur, wenn im Zyklus räumbar; Fremdräumung, angenommene Aufträge, Clear-Credit | 03 §3, 04 §4, 06 Nr. 12 | umgesetzt; Abnahme des Aushangs ist Entscheidung Nr. 12 |
| Auftrag §3 · mindestens ein weiterer Kampf | 04 §1 (R3), §2.1 | umgesetzt |
| Auftrag §3 · übrige Angebote freier und kreativer | 04 §2.3, 05, 07 §5 | umgesetzt ab Stufe 1b; Stufe 1a ist 100 % Kampf (06 Nr. 1) |
| Auftrag §3 · etwa fünf Angebote | 04 §1 (rules.json:559) | umgesetzt; Rang E braucht Radius als Datenwert (Nr. 4) |
| Auftrag §3 · größere Levelvarianz, keine Anpassung an die Spielerstufe | 04 §3, 07 §3.4 | umgesetzt (68–95 % Spanne > 4); Questlevel nur 1, 4, 5, 8, 12 ist offen (Nr. 6) |
| Auftrag §3 · erstes Brett mit Kampf L1–4 | 04 §2.2, 06 Nr. 11 | umgesetzt; Gruppenrisiko offen (Nr. 11) |
| Auftrag §3 · Angebotswechsel, Verfügbarkeit, Erneuerung | 04 §5, 06 Nr. 2 | geprüft (beide Varianten gemessen); offen (Nr. 2) |
| Auftrag §4 · Abenteuer statt Aufsuchen, Lösungswege, Kampagnen unterscheiden, nicht jede Quest mit Kampf | 05 §1–§9, 04 §2.3, 06 §2.5 | umgesetzt im Prototyp (25 Module, Rahmen); Lösungswege und Sonderformen zurückgestellt (Stufen 3 und 4) |
| Auftrag §5 · Atlas, regionale Populationen, Kulturen, Auftraggeber | 04 §3, §6, 05 §3, §11, `_readmes/data.md` | umgesetzt (Planer aus .295-Daten) |
| Auftrag §5 · Questmarker und Eskortenrouten des Atlas | 04 §7, 06 Nr. 19, Stufe 2 | Geleit zurückgestellt (Stufe 2); Marker offen (Nr. 19) |
| Auftrag §6 · Fehlerfälle: falsch erfüllt, nicht erkannt, Gegenstände, Doppelzahlung, Fremdräumung, Edit/Swipe/Reload | 01 §3, 03 §5, §6, 07 §7 | umgesetzt (947/0/0, Fehlerklassen mit Tests); gegen das Produkt nicht getestet |
| Auftrag §6 · RECOVER-Wiederaufnahme | 03 §8, 06 Nr. 14 | geprüft; Empfehlung B ab 1b, offen |
| Auftrag §6 · welche Einschränkungen bleiben | 01 §5, 07 §6 | geprüft |
| Auftrag §7 · Spielerlebnis: Gefahr, Lohn, Anzeige, kleine UI-Ergänzungen | 04 §3.2, §3.3, §9, §10 | umgesetzt (Demoseiten, Beispielbretter); Seltenheit zurückgestellt (keine Regel, 07 §3.4) |
| Auftrag §8 · mehrere Ansätze, Vergleich nach Kriterien | 02 §1–§2, `entwuerfe/` | geprüft |
| Auftrag §8 · Beispielbretter für Phasen, Ränge, Regionen | 04 §10 | umgesetzt |
| Auftrag §9 · Bericht mit Erkenntnissen, Konzepten, Beispielen, Bewertung, Lösungsrichtung, Empfehlung, offenen Entscheidungen | 01–07 | umgesetzt |
| Auftrag §9 · Abweichung von Vorschlägen der Nutzerdiskussion begründen | 01 §7, 02 §3, 06 §1, 07 §4.5 | **offen**: verteilt begründet, aber ohne eigene Liste (§8) |
| Auftrag §9 · Dokumentation auf main, keine Produktimplementierung | README, `assemble.sh` | offen (Aufgabe des Hauptautors); Produkt unverändert |
| Ergänzung Frage 1 · Was muss das Modell kreativ erzeugen? | 07 §2 Frage 1, 06 §1 | geprüft; Stimme N |
| Ergänzung Frage 2 · Was kann die Engine ableiten? | 07 §2 Frage 2, §4.2, V3 | umgesetzt (`auftrag.mjs`) |
| Ergänzung Frage 3 · Welche JSON-Felder sind unnötig? | 07 §2 Frage 3, §6, V1 | geprüft |
| Ergänzung Frage 4 · Welche Regeln werden überflüssig? | 07 §2 Frage 4, §6, §7, E4 | geprüft; Streichungen als Stufe 0 |
| Ergänzung Frage 5 · Wenige gemeinsame Bausteine? | 07 §2 Frage 5, 03 §1, §2 | umgesetzt (4 Bausteine, 11 Kernsätze) |
| Ergänzung Frage 6 · Weniger ungültige Generierungen und Reparaturen? | 07 §2 Frage 6, 04 §1 | umgesetzt (kein Modellaufruf am Brett ab 1a) |
| Ergänzung · feste Geografie, Populationen, Dungeonprofile nutzen | 04 §3, §6 | umgesetzt |
| Ergänzung · keine unnötigen Validatoren, Quoten, Sonderregeln, Zusatzaufrufe | 04 §1, 07 §3.4, §6 | umgesetzt (vier Planerregeln, keine Quote) |
| Ergänzung · alte Regeln in Brettgenerator, Planner, Extractor, Erzählervertrag, Lorebook streichen | 07 §6.2–§6.7 | geprüft; Wortlaut der Mindesttexte in 07 §6.8 |
| Ergänzung · bisherigen Auftrag fortführen, Entworfenes kritisch prüfen | 06 §1 („Was aus der ersten Empfehlung wird“), 03 §10 | geprüft |

## 8 · Offen für den Hauptautor

1. **Haupt-README neu schreiben.** Es steht ganz auf der ersten Runde: A0 `2d6d393d`, main `63d75bc7`, „vier Prüffragen“ als Kern, 0,09 ms und 55–58 s, Startplatz E, „19 offene Entscheidungen“ (heute 25), alte F-Nummern (F4, F7, F13), Zeilenbezug auf `2d6d393d`, 3C als Datengrundlage. Kapitel 07 fehlt in der Inhaltstabelle, die Arbeitsnotizen nennen nur R1–R8. Der Platzhalter `<!-- PRUEFSTAND -->` ist offen. Z. 3 nennt eine Modellbezeichnung als Autor.
2. **Bilder:** `bilder_final/` anlegen oder `assemble.sh` auf `bilder_probe/` umstellen. Vorher prüfen, ob die sieben Bilder den Ausbau-Prototyp zeigen. Dann gehören sie im README in einen historischen Abschnitt. Das Bild der empfohlenen Linie ist `bilder/00_schlankes_brett.png`.
3. **Arbeitspfade:** In V1 Z. 3 und V2 Z. 3–4 das kurze Präfix des Arbeitsordners durch `<Arbeitsordner>/` ersetzen, oder in `assemble.sh` eine Ersetzung für das kurze Muster ergänzen. Sonst bricht die Schlussprüfung ab.
4. **Abweichungen von der Nutzerdiskussion** im README kurz bündeln: Stufe 1a ohne kreativen Platz, Lohn setzt die Engine, Questlevel = Fensteruntergrenze (in F nur 1, 4, 5, 8, 12), Tagesbrett statt rollierend, Startkampf auf ein Tier begrenzt.
5. **README-Prüfstand** mit den Zahlen aus §2 Nr. 1–5 füllen: 802/770/0/32 im Arbeitsordner, 767/3 und 769/1 in der Kopie.
6. **Optional:** die vier Bedeutungen von „R“ dauerhaft trennen, etwa Planerregeln P1–P4 und Mindesttexte T1–T5. Das berührt SYNTHESE und E4.
7. **SYNTHESE §4** nennt für die Spanne > 4 noch 64–90 % (rollierender Altwert); die Kapitel sind richtig.

## 9 · Geänderte Dateien

| Datei | Änderungen |
|---|---|
| 01_BESTAND_UND_LEHREN.md | huntWhyNot-Zeilen |
| 03_ERFUELLUNGSKERN.md | cullKind-Zeilen (2×), Abgabeort Nr. 13 (4×), Entscheidungszeile §12 |
| 04_GILDENBRETT.md | Lesehilfe R, „Auftrag §3“, huntAllocation-Zeilen (2×), Laufzeithinweis §5, Nummern und zwei Empfehlungen in §13 |
| 05_ABENTEUER.md | Produktpfade §3, objectives.js-Zeilen (2×), „Lehre Nr. 6“ |
| 06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md | huntWhyNot-Zeilen, Verweis 05 §10/§14, Kernsätze in §2.4 und §3.5, „Lorebook-Text R5“ |
| 07_VEREINFACHUNG.md | „sechs Fragen“, Lesehilfe R, huntWhyNot-Zeilen (3×), „1 Halt“, commands.js:1010, objectives.js-Zeilen, Kernsatznummern §7.1, §9 Nr. 7 |
| _readmes/arbeitsnotizen.md | E1–E8, V4-Builds, Zeile für E8 |
| _readmes/prototyp.md | Verweis 05 §3, Laufzeit der Suite |

## 10 · Befehle

Alle aus `<Arbeitsordner>/proto`, sofern nicht anders genannt. Ausgaben unter `<Arbeitsordner>/e8/`.

| Befehl | Ausgabe |
|---|---|
| `node --test kern/*.test.mjs brett/*.test.mjs abenteuer/*.test.mjs tools/autopilot.test.mjs schlank/*.test.mjs` | Konsole: 802 / 770 / 0 / 32 |
| `node schlank/statistik.mjs 20 F`, `20 F rollierend`, `20 E`, `20 E - 4` | `stat_F.txt`, `stat_F_roll.txt`, `stat_E.txt`, `stat_E4.txt` |
| `node schlank/statistik1b.mjs --saaten 20 --beispiele` | `e8_stat1b.txt` (55 s) |
| `node schlank/statistik1b.mjs --saaten 20 --auffuellen` | `stat1b_auffuellen.txt` (58 s) |
| `node tools/baue_schlank_html.mjs <ziel>` | `schlank_probe.json`, `schlank_probe.html` |
| `node e8/robust_kopie.mjs 20` (Kopie von `e6/robust.mjs`, schreibt nicht nach `e6/`) | `robust20.txt` |
| `node e8/04_hallen.mjs` | Konsole |
| `sh e8/assemble_probe.sh` (Kopie von `assemble.sh` mit Ziel `e8/z`) | `e8/z/` |
| `node e8/links.mjs e8/z` | Konsole |
| Suite in `e8/z/prototyp` ohne und mit gesetztem `A295` | Konsole: 767 / 3 und 769 / 1 |
