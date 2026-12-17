# Dokumentationskonsolidierung – Umsetzung

**17.12.2026 · Basis `main` @ [`cedc7aef`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/cedc7aef047655cba55b608a4596893874ba9ac7)** (letzter Stand mit allen Dateien). Umgesetzt nach dem [GPT-Gegenreview](04_GPT_GEGENREVIEW.md) (DK-01 bis DK-06, Antworten zu N1–N13). Es gab keine Produktänderung, keine Tests, keine Modellaufrufe und keine Umschreibung der Git-Historie.

## 1 · Ergebnis

Der Dateibaum von `main` schrumpft von **16.643 Dateien (2.790 MiB) auf 9.879 Dateien (968 MiB)**. Entfernt sind **6.764 Dateien mit 1.822 MiB**. Jede Datei bleibt in der Historie erhalten. [`entfernt.tsv`](entfernt.tsv) nennt für jede Datei Satz, Entscheidung, Größe, Blob-SHA und Originalpfad.

Eine Datei lässt sich mit `git checkout cedc7aef -- <pfad>` oder `git show <blob_sha>` zurückholen. Im Browser liefert sie `https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/<pfad>`.

| Satz | Entscheidung | Dateien | MiB | Inhalt |
|---|---|---:|---:|---|
| D1-PAKETE | N2/D1 | 12 | 662,9 | ST-Pakete .291–.295, UI III/IV, Rüstkammer-ZIP (inhaltsgleich mit `Sichtung.html`) |
| D1-PRUEFSTAND-III | D1 | 55 | 27,2 | Prüfstand III; Nachfolger Prüfstand IV bleibt |
| D1-ARBEITSSTAND | D1 | 79 | 2,2 | Arbeitsstand der UI/UX-Designforschung II |
| D1-PROMPTDUMPS | D1 | 10 | 42,5 | Prompt-Dumps der Modern-Technik 07.12. |
| N4-KARTEN-PNG | N4 | 40 | 405,6 | PNG-Renderings der Ortsblätter 3/3B/3C; jede hat eine SVG-Quelle |
| N3-TESTARCHIV-OKT-NOV | N3 | 59 | 316,3 | Einzelrun-ZIPs, Batch-Archive, NPC- und Codex-.204-Rohdaten |
| N3-SERIE-2411 | N3 | 309 | 46,1 | Rohdaten der Modellserie 24.11. |
| N5-SERIE-2711 | N5 | 1.590 | 45,2 | Modern-Replay-Rohquellen 27.11. |
| N3-SERIE-2811 | N3 | 525 | 25,3 | Rohdaten der Modellserie 28.11. |
| N3-OR282 | N3 | 10 | 17,9 | Rohdaten der Naturserie .282 |
| N3-REISE-ABC-OPT | N3 | 83 | 25,0 | Reiseexperimente ABC, ABC2 und OPT |
| N3-ARCH-287 | N3 | 1.128 | 65,3 | Architekturvergleich .287 (K1, A/B, Konsolidierung) |
| N6-NATURTEST-287-KORPUS | N6 | 590 | 43,0 | Prompt- und Chatkorpus der Naturtests .287 |
| N3-NATURTEST-287-SCREENS-LOGS | N3 | 713 | 89,6 | Screens und Server-Logs der Naturtests .287 |
| N3-GEGENREVIEW-275-PROBEN | N3 | 1.559 | 7,7 | Agentenproben des Gegenreviews .275 (`proben/lead/` bleibt) |
| D1-STUB-USER29 | D1 | 2 | 0,0 | leerer Vorbereitungsordner User29 |

## 2 · Was bewusst bleibt

- **Belege, die nie entfernt werden:**
  - alle persönlichen Usertests `testrun_10b/user-*` und `archiv/user-*`, darunter User31, der als Architekturfreigabe weiter sichtbar ist;
  - `durchschnittsmessungen/`;
  - II-B (`openrouter-20261216-ui-naturtest`) und alle Läufe ab .298;
  - die bezahlten Messdaten der Kontext- und Handelsforschung.
- **Was in jedem Lauf bleibt:** Auswertung, Manifest, Prüfsummen und kleine Metadaten. Nur Rohdaten (Archive, Logs, Screens, Korpora) sind entfernt. Die SHA-256-Listen in den REVIEW-Dateien sind unverändert.
- **Karten:**
  - alle SVG-Quellen, die Kontinent- und Landeskarten Phase 1 und 2 (ENT-480/482) und die Kartentische;
  - der Renderweg in den WERKSTATT-Dateien. Die Kartentische laden keine PNG.
- **Ausdrücklich nicht entfernt:** Build-Diffs der Abnahmen (R1-27) und die Kartentische 3/3B. Für die Diffs ist im flachen Klon nicht nachweisbar, dass ihre Commits erreichbar sind; die Kartentische bringen nur einen kleinen Gewinn.

## 3 · Pfad-, Link- und Registerschutz

- **A0-Verbraucher (DK-01):**
  - `tools/atlas/bake.py` liest `recherche/AVERETH_ATLAS/quelle`.
  - `tools/atlas/world.mjs` liest `PHASE_3C/gebiete` und `beschreibungen`.
  - Beide Pfade sind unberührt; die PNG liest kein Werkzeug.
  - Der Modern-Builder existiert auf A0 nicht mehr (N5).
- **Skripte auf `main`:** Historische Auswertungsskripte lesen Rohdaten der entfernten Läufe. Das betrifft Ordner wie:
  - `GESAMTARCHITEKTUR_298_CLAUDE/werkzeuge`, `claude_251_analyse`, `claude_261_*`;
  - `kontinuitaet_210/211`, `ortssteuerung_245`, `openrouter_party_222`;
  - `LEBENDIGE_WELT/labor` sowie die Werkzeuge der Läufe vom 07.12.

  Sie dienen nur der Reproduktion abgeschlossener Berichte. Dafür `cedc7aef` auschecken; viele verwenden ohnehin absolute Pfade. `tools/maintenance` ist nicht betroffen.
- **Links:** 282 Verweise in 84 Dateien sind umgestellt:
  - 139 auf die SVG neben dem entfernten PNG;
  - 136 auf Blob-Permalinks in `cedc7aef`;
  - 7 auf Ordner-Permalinks.

  103 Ordner-READMEs haben am Ende einen Hinweis mit Anzahl, Umfang und Wiederherstellung. Commit-gebundene Quellen (`quellen.*` im Register) und SHA-Manifeste sind unverändert (DK-02).
- **Register:** Kein Beleg zeigte auf eine entfernte Datei.

## 4 · Register (DK-03, N12)

| Kennung | Änderung |
|---|---|
| TECH-03 | **teilweise**. Besitzstand: der Altpfad-Rückbau in .305. Rest: Entflechtung von world.js (Befund Z-03, AP-32) und weitere Phase-2-Punkte; Phase 2 ist nicht beauftragt. |
| HANDEL-01 | **teilweise**. Engine-Preis, Angebotsbuch und Ankauf seit .303/.304 (ENT-504, ENT-507). Rest: Katalog-Shop als Alternativentwurf und endliche Lager. |
| HANDEL-07 | Rest neu gefasst: weitgehend durch ENT-505/507 abgelöst; Einzelabgleich P1a–e/P1g nicht dokumentiert. |
| UI-32 (neu) | Sammeleintrag UX-Katalog .289: Visionen und UX-01–UX-126. Status *ungeklärt*, *vorgeschlagen* von Claude. |
| QUEST-19 (neu) | Sammeleintrag Kreative Questwelt und Restwünsche aus der Diskussion vom 15.12. Status *nicht umgesetzt*, Nutzer *gewünscht*. |

Es gibt keine neuen ENT-Einträge, weil für .305 und Testarchitektur 2.0 keine eigenständige Nutzerentscheidung über die Aufträge hinaus belegt ist. Die Restfragen von Feinschliff I und die Beobachtungspunkte von Handel .291 sind bereits über ihre Berichte im Register belegt (12 und 5 Belege); sie wurden nicht doppelt erfasst. `python3 -I ideenregister/register.py --schreiben --ohne-git` meldet OK. Der Klon ist flach, deshalb lief die Commitprüfung nicht.

## 5 · Einstieg (in-place, N1 ohne physischen Umzug)

- **[README](../../README.md):**
  - ohne Build-Meldungen;
  - mit Rangfolge der Verbindlichkeit und Verweis auf 06 und Medienindex;
  - Startnachricht und Anker unverändert;
  - die Aussage „01–07 aktive Grundlage“ ist korrigiert.
- **[03](../../03_AKTUELLER_PROJEKTSTAND.md):** 49 Zeilen statt 90, etwa 6.400 statt 25.500 Zeichen. Der vorige Stand ist per Commit verlinkt. Erledigte Schritte (.301-Prüfung, .295-Installation) sind entfernt. 08 ist als unverbindliche Vision verlinkt (N11).
- **[06](../../06_PATCH10B_MASTERPLAN_UND_REVIEWS.md):** sieben Zeilen für .303 bis .305, Testarchitektur 2.0, Ausrüstung und diese Konsolidierung. 06 ersetzt die geplante `CHRONIK.md`.
- **[Forschungsindex](../README.md):** neuer Abschnitt „Thematischer Zugang“ mit zwölf Themen, darunter die bisher nicht indizierte Kreative Questwelt.
- **[Medienindex](../MEDIENINDEX.md):** Umfang vor und nach der Konsolidierung.

<a id="abgleich-problemliste-298-n13"></a>

## 6 · Abgleich Problemliste .298 (N13)

„Aufgegriffen“ heißt: Die spätere Arbeit nennt die AP-Kennung. Das ist keine Aussage darüber, ob der Punkt vollständig behoben ist; maßgeblich bleiben der jeweilige Bericht und das Register. Abgeschlossene Prüfungen wurden nicht wieder geöffnet (GPT N13).

| AP | Prio | Problem | Aufgegriffen in |
|---|---|---|---|
| AP-01 | P1 | Erzählte Ankunft ohne Ortsbuchung | .300, .301, Handel .303/.304 |
| AP-02 | P1 | SUPPLY über den empfohlenen Kauf nicht erfüllbar | .300, Handel .303/.304 |
| AP-03 | P1 | Attributverteiler verliert den Entwurf | .301, Kampf .303 |
| AP-04 / 04b | P2 | Systemzüge fehlen der Erzählung; doppelte Inventaranzeige | .300–.304 |
| AP-05 bis AP-11 | P2 | Auftragsnotizen, erstes Brett, Orts-ID, Feldfamilien, Preise an den Erzähler, Aufkäufer, Erzählerkontext | .300; teils .301, Kontext .302, Handel, .305 |
| AP-12 / AP-13 | P2 | Wartezeit und Streaming; Hybrid-Kampf | Kontext .302, Kampf .303 |
| AP-14 | P2 | Replay- und Runner-Zuverlässigkeit | **nicht nachverfolgt**. Replay-Korpus mit Testarchitektur 2.0 archiviert; die Runner-Frage ist offen. |
| AP-15 | P2 | Altpfade und Release-Gate | .300; Altpfade in .305 entfernt (TECH-03 teilweise) |
| AP-16 / AP-17 | P2 | Interne IDs in Panels; Standardorte | .300, .301 |
| AP-18, 20, 21, 23–26, 29–31, 33 | P3 | Balance, Personenverschmelzung, SUPPLY-Lohn, Geld ohne Buchung, Handelseingänge, `hud_free`, Kosten, Resolver, Prosa-Validatoren, Promptgröße, Kampfcode | Kampf .303, Kontext .302, Handel .303/.304 |
| AP-19 | P3 | Inhalte höherer Ränge | **nicht nachverfolgt**. Später (N11 der .298-Liste); Forschung J. |
| AP-22 | P3 | Vertragsnachlauf an vier Stellen | **nicht nachverfolgt** |
| AP-27 / AP-28 | P3 | Persistenz-Signaturen; Faktenabfragen ohne Index | **nicht nachverfolgt** |
| AP-32 | P3 | `applyWorld`-Monolith | Befund-Backlog **Z-03** (Phase 2), TECH-03-Rest |
| AP-34 | P3 | Schema-Doku, Kupferstellen, `purse_cp` | **nicht nachverfolgt**. Berührt den 02-Absatz zur Währung (DK-04). |
| AP-35 / AP-36 | P3 | Abnahmeziele für Naturtests; gekoppelte Beuteziehung | **nicht nachverfolgt** |
| AP-37 | P3 | Lebendige Bühne | .301 |

**Folge:** Der Ordner `AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/` bleibt als Quelle der nicht nachverfolgten Punkte in der Bibliothek („Test, Qualität, Code“) und wird nicht archiviert. Diese Punkte gehören in die Planung von Phase 2 der Codekonsolidierung, nicht in einen neuen Auftrag.

## 7 · Abweichungen vom Umsetzungsplan

- **Kein physischer Umzug** in `bibliothek/`, `belege/` und `archiv/` (N1, DK-06). Der thematische Index ersetzt ihn vorerst.
- **Kein Tag** `doku-vor-konsolidierung`. Der feste Commit `cedc7aef` genügt. Ein Tag braucht die Zustimmung des Nutzers.
- **02 unverändert.** Es gab keine Übernahme von §13/§14 und keine E-Fachentscheidungen (N9/N10), keine Neugliederung (N8) und keine Änderung des Kopfes. Der Absatz, der die alte Einheitswährung als geplant nennt (DK-04), braucht eine Kanonpflege mit Blick auf ENT-504–507. Das ist eine Regeländerung und gehört nicht in diesen Auftrag.
- **N7:** Die alten Helfer-ZIPs werden nicht nachträglich importiert. Fehlende Originale bleiben als fehlend gekennzeichnet.
- **04, 05 und 07 bleiben** als Dateien bestehen. 04 wird weiter erzeugt.

## 8 · Prüfungen

| Prüfung | Ergebnis |
|---|---|
| Entfernung gegen gepinntes Inventar | 6.764 Zeilen in `entfernt.tsv`. Alle Blob-SHA und Größen stimmen mit `cedc7aef` überein. Keine Datei fehlt in der Liste, keine ist zusätzlich gelöscht. |
| Schutzliste | Keine entfernte Datei liegt unter Usertests, Messungen, II-B, bezahlten Messdaten, `ATLAS/quelle`, `3C/gebiete` oder `3C/beschreibungen`. Keine SVG ist entfernt. |
| Relative Links (`.md`, `.html`, `.json`) | Vorher und nachher 188 eindeutige kaputte Links, alle vorbestehend. Keine neuen; Links auf entfernte Dateien: 0. Die vorbestehenden wurden nach DK-06 nicht repariert. |
| Register | `register.py` OK; 213 Einträge, 507 Entscheidungen |

## 9 · Offen

- Kanonpflege 02: Kopfzeile und Währungsabsatz (DK-04), mit Nutzerentscheidung.
- Optional ein Tag auf `cedc7aef`, nach Zustimmung des Nutzers.
- Physischer Strukturumzug nur auf ausdrücklichen Wunsch und ohne parallele Schreibzugriffe auf `main`.
- Die 188 vorbestehenden kaputten Links, falls gewünscht als eigener kleiner Auftrag.
- Die oben nicht nachverfolgten Punkte der Problemliste .298 bei der Planung von Phase 2.
