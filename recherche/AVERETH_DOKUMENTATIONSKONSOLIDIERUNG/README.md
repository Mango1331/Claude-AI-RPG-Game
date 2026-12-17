# Avereth – Konsolidierung der Projektdokumentation

**Umgesetzt am 17.12.2026** nach dem [GPT-Gegenreview](04_GPT_GEGENREVIEW.md): 6.764 Dateien mit 1.822 MiB aus dem Dateibaum entfernt, Einstieg verschlankt, ohne physischen Umzug. Das Ergebnis steht in der [Umsetzung](05_UMSETZUNG.md), die Liste in [`entfernt.tsv`](entfernt.tsv). Der folgende Text ist die Empfehlung (Stand `main` `ae6ad48f`).

| Teil | Inhalt |
|---|---|
| **README** (diese Datei) | Befund, Empfehlungen, künftige Struktur |
| [02 · Bestand und Empfehlungen](02_BESTAND_UND_EMPFEHLUNGEN.md) | 226 Dokumentgruppen mit Kategorie, Ziel, Begründung, Verweisen; jede der 16.637 Dateien genau einmal zugeordnet |
| [03 · Umsetzungsplan](03_UMSETZUNGSPLAN.md) | Reihenfolge der Bereinigung, Prüfungen, Nutzerentscheidungen |
| [04 · GPT-Gegenreview](04_GPT_GEGENREVIEW.md) | Prüfung der Empfehlung, Antworten zu N1–N13 |
| [05 · Umsetzung](05_UMSETZUNG.md) · [`entfernt.tsv`](entfernt.tsv) | Was entfernt wurde, Schutz der Pfade und Links, Register, Prüfungen, Abgleich .298 |

## Kurzfassung

- **`main` ist 2.789 MiB groß, davon sind rund 84 % Binärdateien** (ZIP, Bilder, Filme, komprimierte Rohdaten). Das eigentliche Projektwissen (Markdown) umfasst 1.964 Dateien mit 54 MiB. Der Ballast besteht vor allem aus elf ZIP-Paketen der SillyTavern- und Bühnenstände (662 MiB), Rohdaten automatisierter Testläufe einschließlich der Archiv-ZIPs aus Oktober und November (rund 680 MiB) und hochaufgelösten PNG-Renderings neben ihren SVG-Quellen (406 MiB).
- **1.243 MiB (4.576 Dateien) können aus dem aktuellen Baum entfernt werden**, ohne Erkenntnisse zu verlieren: 650 MiB sind byte-identisch oder vollständig aus Branch-Commits rekonstruierbar (D1, 183 Dateien), 594 MiB sind Rohdaten abgeschlossener automatisierter Läufe mit vorliegender Auswertung (D2, 4.393 Dateien). Weitere 592 MiB (2.223 Dateien) hängen von fünf Nutzerentscheidungen ab (F).
- **Archivieren statt löschen: 7.820 Dateien mit 370 MiB** gehen nach `archiv/` (abgeschlossene Forschung, Abnahmen, Fachpläne, Auswertungen alter Testläufe). Insgesamt sind 8.419 Dateien (507 MiB) als abgeschlossen eingestuft (C). Davon wandern die persönlichen Usertest-Originale nicht ins Archiv, sondern nach `belege/usertests/`.
- **Die Forschungsbibliothek bleibt vollständig erhalten.** Fachpläne und Forschungen B–J, Ausrüstung, Kampfregie, Handel, Kontext- und Modellforschung, Questforschung samt 25 Abenteuermodulen und die Kreative Questwelt werden nicht archiviert. In jedem dieser Bereiche sind 40–70 % der Registereinträge noch offen.
- **Die aktive Lesefläche schrumpft auf wenige Dokumente:** README, 01, 02, 03 und `ideenregister/` (3 MiB) sowie ein thematischer Bibliotheksindex. Heute konkurrieren vier Stellen mit Statusmeldungen (README-Kopf, 03-Kopf, 06, `recherche/README`), und drei davon sind schon veraltet.
- **Hauptrisiko ist kein Datenverlust, sondern sind gebrochene Verweise.** `register.py` prüft jeden der rund 2.460 Pfadbelege in `register.json` auf Existenz. Berichte verlinken relativ auf Belegordner, SHA256-Manifeste nennen relative Pfade, und `tools/replay/build_modern.py` auf A0 erwartet laut Archivindex die Pfade `testrun_10b/openrouter-20261127-*`. Deshalb gilt: einmaliger, skriptgestützter Umzug mit Umzugstabelle, kein schrittweises Verschieben von Hand.
- **Git-Historie bleibt unverändert.** Der Klon bleibt so groß wie heute (Pack 1,84 GiB). Nur der ausgecheckte Baum schrumpft von 2,8 GB auf etwa 1,0–1,6 GB, und vor allem wird er übersichtlich ([Abschnitt Git](#aktueller-baum-und-git-historie)).

## Befund

### Bilanz nach Kategorien

| Kategorie | Dateien | MiB | Bedeutung |
|---|---:|---:|---|
| A · Aktiv | 367 | 47,0 | Kerndokumente, aktive Fachlinien (Handel, Kampfregie, Ausrüstung, Codekonsolidierung, Testarchitektur 2.0, Questkern, Spielbühne .301), aktuelle Usertests und Naturtest .298 |
| B · Zukunft | 1.008 | 401,1 | Forschungsbibliothek und einzigartige kreative Assets (Karten, Prüfstand IV, Heldenatelier, Abenteuermodule) |
| C · Archivieren | 8.419 | 506,9 | abgeschlossen; darunter 601 Usertest-Originaldateien (137 MiB), die nach `belege/` gehen |
| D1 · Löschen, redundant | 183 | 649,6 | zehn ZIP-Pakete (563 MiB), Rüstkammer-ZIP, Prüfstand-III-Duplikate, Build-Diffs, Kartentische 3/3B, doppelte Prompt-Dumps |
| D2 · Löschen, Rohdaten | 4.393 | 593,6 | Rohdaten automatisierter Läufe .9x–.287 und Agentenproben des Gegenreviews .275 |
| E · Zusammenführen | 44 | 0,9 | Indizes, Statusdokumente 04–08, wenige Fachtexte |
| F · Unklar | 2.223 | 592,3 | PNG-Renderings, ST-Paket .295, zwei Rohkorpora, ein Importskript |
| **Summe** | **16.637** | **2.791,5** | |

Nach D1 und D2 bleiben 12.061 Dateien mit rund 1.550 MiB. Werden auch die F-Posten nach Empfehlung entfernt, sind es 9.840 Dateien mit rund 956 MiB. Davon entfallen auf `medien/` 380 MiB (fast nur Karten), auf `archiv/` 370 MiB, auf `belege/` 148 MiB, auf `bibliothek/` 55 MiB und auf den Kern 3 MiB.

### Was den Überblick heute kostet

1. **Status dreifach gepflegt und veraltet.** Der README-Kopf meldet für .301 noch „GPT-Gegenreview steht aus“. 06 endet bei .302. „Nächste Schritte“ in 03 nennt noch die Prüfung von .301 und die Installation von .295. `recherche/README` nennt die Codekonsolidierung „reine Analyse“ und Handel nur bis Stufe 2.
2. **Generierte Dubletten im Kern.** 04 ist eine vollständige Teilmenge von `ideenregister/REGISTER.md`. 05 doppelt die Referenzbranches aus 03. 07 mischt eine abgeschlossene Etappenfolge mit dem strategischen Vorrat.
3. **Fehlende Indexeinträge.** Rund 39 Ordner erscheinen in keinem Index, darunter `AVERETH_KREATIVE_QUESTWELT` (Quelle der Questfamilien .296). Forschungen B–G und I stehen nur im Archivindex, ihre Fachpläne dagegen unter „Fachquellen“.
4. **Keine sichtbare Trennung aktiv, Bibliothek und Archiv.** Die bisherige Archivierung ist „logisch in-place“: Alles liegt flach in `recherche/` (234 lose Dateien und 110 Ordner), und ob etwas abgeschlossen ist, steht nur in Indizes.
5. **Register und Kanon hinken teilweise hinterher.** .305 und Testarchitektur 2.0 fehlen im Register. TECH-03 „Altpfad-Rückbau“ steht noch auf „nicht umgesetzt“. Der UX-Katalog UX-01–UX-126 und die Wünsche aus der Welterweiterungsdiskussion sind nirgends maschinenlesbar erfasst. Der Modellstandard GLM-5.3-Flash steht nur in 03. Der Kopf von 02 sagt „bis .286“.
6. **02 ist auf 117 KB gewachsen.** Sieben build-bezogene Abschnitte (rund 21 KB) stehen vor §0, die Party-Regeln sind doppelt geführt, und die ENT-Liste in §9 läuft parallel zum Register.

## Empfehlungen

1. **Drei Schichten plus zwei Ablagen.** *Kern* (verbindlich, wenige Dateien) · *Bibliothek* (Fachwissen nach Themen, aktiv oder für später) · *Archiv* (abgeschlossen, Herleitung), dazu *Belege* (Originale, nie löschen) und *Medien* (einzigartige kreative Assets). Die Struktur folgt im nächsten Abschnitt.
2. **Aktive Fachlinien liegen in der Bibliothek, nicht in einem eigenen Ordner `aktiv/`.** Handel, Kampfregie, Ausrüstung, Questkern, Codekonsolidierung und Testarchitektur 2.0 bekommen ihren Themenordner sofort und tragen dort den Status „aktiv“ im Bibliotheksindex. So muss nach Etappenende nichts ein zweites Mal verschoben werden; welche Linie gerade aktiv ist, sagt allein 03.
3. **Keine ST-Pakete mehr auf `main`.** Jedes Paket stammt aus einem Branch-Commit, und für .301–.305 liegt ohnehin keines auf `main`. Installierbare Stände künftig als Branch-Tag oder GitHub-Release-Anhang; die Installationsanleitung bleibt als Text.
4. **Rohdaten automatisierter Läufe nach Etappenabschluss aus dem Baum nehmen.** Bericht, Auswertung, kleine strukturierte Metadaten und Manifest bleiben; im README steht dann „Rohdaten bis Commit `<sha>`“. Persönliche Usertest-Originale und einmalige bezahlte Messläufe (Kontext- und Modellforschung) bleiben immer im Baum.
5. **Ein Statusort, eine Chronik, ein Register.** 03 ist der einzige Ist-Stand (Richtwert 70 Zeilen, wie in 01 vorgesehen). Eine neue `CHRONIK.md` nimmt 06, die Build-Meldungen aus README und die älteren Kopfabsätze von 03 auf. 04 wird als `ideenregister/UEBERSICHT.md` weiter erzeugt. 07 und 08 werden zu `ROADMAP.md`. Der Dauerteil von 05 geht in 01 auf.
6. **Vor jedem Archivieren das Register nachziehen** (Regel „Nichts still verlieren“ aus 01). Die konkreten Lücken stehen in [03 · Schritt 1](03_UMSETZUNGSPLAN.md#schritt-1--register-und-kanon-sichern).
7. **Umzug einmalig per Skript mit Umzugstabelle** (`archiv/UMZUG.tsv`, alt → neu). Dabei werden alle relativen Links und die Pfadfelder in `register.json` umgeschrieben, `register.py --schreiben` ausgeführt und eine Linkprüfung ohne Fehler abgeschlossen. Commit-gebundene Links (`blob/<sha>/…`) bleiben unverändert gültig. Ordner wandern geschlossen, Hauptbericht und Belegordner gemeinsam.
8. **02 redaktionell straffen, aber getrennt und mit Regeldiff.** Build-Abschnitte in die thematischen Paragraphen einordnen, Herkunftsangaben in einen Anhang, ENT-Liste durch Registerverweise ersetzen. Keine Regeländerung, alle Anker bleiben (Nutzerentscheidung N8).

### Schutzliste: nie löschen, nur mit Bedacht verschieben

- Nutzerentscheidungen im Wortlaut: `DISKUSSION_USER_GPT_*` (4), `AVERETH_276_FORSCHUNG_*_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md` (5), `AUSRUESTUNGSFORSCHUNG/08_GEGENREVIEW_UND_ENTSCHEIDUNGEN.md`, `AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md`, §13/§14 des Berichts zur Architekturvereinfachung, `AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md`
- Originales Nutzerfeedback außerhalb von `testrun_10b/`: `UI_UX_LABOR_CODEX/USERFEEDBACK_01.md`, `UI_EXPERIMENT_III/USERFEEDBACK_PRUEFSTAND/`, `UI_EXPERIMENT_IV/USERFEEDBACK_ABNAHME.md`
- alle `testrun_10b/user-*/` und `testrun_10b/archiv/user-*/` (persönliche Usertests User01–User34) sowie `archiv/ursprung_v1/` (frühe Chatexporte)
- einmalige bezahlte Messungen: `AVERETH_KONTEXT_MODELLARCHITEKTUR/daten/`, `AVERETH_HANDELSARCHITEKTUR/daten/` (OpenRouter-Vergleiche), `testrun_10b/durchschnittsmessungen/`
- einzigartige kreative Assets: Kontinent- und Landeskarten Phase 1/2 (ENT-480/482 verlangen dauerhaften Erhalt beider Ansichten), SVG-Blätter 3B/3C, Atlas- und 3C-Kartentisch, Prüfstand IV, `Heldenatelier.html`, `Avereth-Handel.html`, `Sichtung.html` (Rüstkammer, Kampfregie), 25 Abenteuermodule, `AVERETH_KREATIVE_QUESTWELT`, Gildenbrett-Prototypen

### Zukunftsthemen: wo das Wissen künftig liegt

| Thema | Wichtigste Quellen (heutiger Ort) | künftig |
|---|---|---|
| Ausrüstung, Handwerk | `AVERETH_AUSRUESTUNGSFORSCHUNG/` (aktiv, Fachplan ausstehend), `AUSRUESTUNG_KAMPFBALANCE_ANALYSE_195`, Fachplan Monster-Anatomie (MON-01-Rest), 276-G/03–04 (Funde) | `bibliothek/ausruestung_handwerk/` |
| NPC-Kampf-KI, Kampf | `AVERETH_HYBRIDE_KAMPFARCHITEKTUR/` (Kampfregie), `LEBENDIGE_WELT/01_KAMPF_UND_DUNGEONS` (9.840 Kämpfe), Monsterdesign-Analyse (MON-05 offen), `AVERETH_208_MAJOR_MINOR…`, Stealth S2 (KAMPF-08) | `bibliothek/kampf_npc_ki/` |
| Feldschlachten | `DISKUSSION_USER_GPT_FELDSCHLACHTEN_20261217` (KAMPF-26) | `bibliothek/kampf_npc_ki/` |
| Höhere Ränge D–S | Forschung J (D–S), Forschung E und Fachplan E, Simulator v2, E-bis-S-Berichte 261/262 mit Simulatoren, E-Fachentscheidungen 263 | `bibliothek/progression_raenge/` |
| Wirtschaft, Handel | `AVERETH_HANDELSARCHITEKTUR/` (aktiv), `HANDEL_291/PRUEFBERICHT`, 276-E/05 | `bibliothek/wirtschaft_handel/` |
| Weltentwicklung, Politik, PULSE | Forschung und Fachplan B, Forschung und Fachplan I, `DISKUSSION_USER_GPT_WELTPULSE_POLITIK` (WELT-34), Welterweiterung 1 bis 3C (Texte), `LEBENDIGE_WELT/04_POPULATIONEN` | `bibliothek/welt_atlas_politik/` |
| Dungeons, Quests | Questforschung 01–14 mit Abenteuermodulen, Kreative Questwelt, Forschung und Fachplan D und G, `LEBENDIGE_WELT/07–08`, Fachplan I 06/07 | `bibliothek/quests_dungeons/` |
| NPC, Beziehungen, Begleiter | Forschung und Fachplan C, `EXTERNE_RECHERCHE` | `bibliothek/npc_beziehungen/` |
| Modell- und Kontextoptimierung | `AVERETH_KONTEXT_MODELLARCHITEKTUR/` mit bezahlten Messdaten, Forschung und Fachplan F, Vertiefungen 283, gemeinsame Fassung der .203-Grundlagen, `AI_RPG_RECHERCHE` | `bibliothek/llm_kontext_modelle/` |
| UI, Bühne, Animation | UX-Katalog (Designforschung I), Codex-Labor (Befunde), Animations- und Figurentexte III/IV, Heldenatelier-Auswertung, Spielbühne .301 | `bibliothek/ui_buehne/` |
| Audiovisuell | Fachplan IMM mit Assetkatalog (Medienprüfung offen) | `bibliothek/audiovisuell/` |
| Test und Qualität | Testarchitektur 2.0, Codekonsolidierung (aktiv) | `bibliothek/test_und_qualitaet/` |

Jede Themen-README nennt die zugehörigen Register-IDs und vermerkt: „Umsetzungsstand nur laut Register; Codeangaben in Berichten vor .305 sind historisch (Runtime V3, Pfad A)“.

## Künftige Struktur

```text
/
├─ README.md                     Einstieg: Verzeichniskarte, Verbindlichkeit, Lesepfade, Startnachricht
├─ 01_ARBEITSWEISE_GPT_CODEX.md  Prozess und Pflegeregeln (+ Dauerteil aus 05)
├─ 02_DESIGN_KANON.md            verbindliche Spielregeln
├─ 03_AKTUELLER_PROJEKTSTAND.md  einziger Ist-Stand (≈ 70 Zeilen)
├─ ROADMAP.md                    aus 07 + 08: Vision, strategischer Vorrat, Forschungsvorrat
├─ CHRONIK.md                    aus 06 + README-Meldungen + alten 03-Absätzen
├─ ideenregister/                register.json (einzige Ideenquelle), register.py, generierte Sichten
│                                REGISTER.md, ZUORDNUNG.md, UEBERSICHT.md (bisher 04)
├─ bibliothek/                   Fachwissen nach Themen, aktiv oder für später
│   ├─ README.md                 Thema → Dokumente → Register-IDs → Status (aktiv / Vorrat)
│   └─ ausruestung_handwerk/ kampf_npc_ki/ progression_raenge/ wirtschaft_handel/
│      welt_atlas_politik/ quests_dungeons/ npc_beziehungen/ ui_buehne/
│      llm_kontext_modelle/ audiovisuell/ test_und_qualitaet/
├─ belege/                       Originale, die nie gelöscht werden
│   ├─ README.md
│   ├─ usertests/                persönliche Usertests (Ordnernamen unverändert), Nutzerfeedback-Originale
│   └─ messungen/                Durchschnittsmessungen, Naturtest .298, künftige Referenzläufe
├─ medien/                       einzigartige kreative Assets mit Freigabestatus
│   ├─ README.md                 (aus MEDIENINDEX)
│   ├─ karten/                   Kontinent, Landeskarten, Ortsblätter 3B/3C, Atlas-Kartentisch
│   └─ ui_buehne/                Prüfstand IV, Heldenatelier, Handelsprüfstand
└─ archiv/                       abgeschlossen; „archiviert“ heißt nicht „verworfen“, der Status steht im Register
    ├─ README.md                 Epochenindex mit Spalte „abgelöst durch“
    ├─ UMZUG.tsv                 alter Pfad → neuer Pfad (dauerhaft, für alte Links und Permalinks)
    ├─ forschung/e1_bis_250/  e2_251_bis_289/  e3_290_bis_305/
    ├─ abnahmen/  fachplaene/  testlaeufe/  verwaltung/
    └─ ursprung_v1/              unverändert
```

`recherche/`, `testrun_10b/` und `patch_plans_10b/` gehen vollständig in dieser Struktur auf. Die Dateinamen 01–03 bleiben, weil über 60 Stellen auf sie verweisen. Die freiwerdenden Nummern 04–08 werden nicht neu vergeben, damit alte relative Links nicht auf fremde Inhalte zeigen.

### Verbindlichkeit, sichtbar für jeden neuen Chat

Der neue README-Einstieg nennt die Rangfolge ausdrücklich:

1. jüngste ausdrückliche Nutzerentscheidung
2. `02_DESIGN_KANON.md` und `ideenregister/register.json` (ENT-Einträge mit Entscheider „Nutzer“ oder „Kanon“)
3. `01_ARBEITSWEISE_GPT_CODEX.md` (Prozess)
4. `03_AKTUELLER_PROJEKTSTAND.md` (Ist-Stand, aktive Linien)
5. `bibliothek/`: Fachpläne und Forschung sind Vorschläge und Grundlagen, keine Freigaben
6. `belege/`, `medien/`, `archiv/`: Belege und Herleitung; nur gezielt lesen

### Inhalt des künftigen Einstiegsindex (README)

1. Avereth in drei bis fünf Sätzen, Rollen von Nutzer, GPT, Claude und Codex.
2. Eine Zeile Ist-Stand (Branch A0, Build, Protokoll), sonst Verweis auf 03.
3. Die Verbindlichkeitsrangfolge oben.
4. Lesepfade nach Auftragsart: Review, Fachplan, Usertest-Auswertung, Forschungsauftrag, Dokumentationspflege, jeweils mit höchstens drei Pflichtquellen.
5. Verzeichniskarte mit einem Satz Zweck je Ordner.
6. Die bestehende Startnachricht für neue Chats, für GPT, Claude und Codex gleichermaßen formuliert.

Keine Build-Meldungen im README; sie stehen in 03 (aktuell) und in der CHRONIK (vergangen).

### Ablageregeln für neue Dokumente

| Neues Material | Ablage |
|---|---|
| Forschung, Fachplan, Gegenreview zu einem Thema | `bibliothek/<thema>/<Build>_<Kurzname>/` mit README; im Bibliotheksindex eine Zeile |
| Abnahme eines Builds | zunächst neben dem Fachplan; bei Etappenabschluss nach `archiv/abnahmen/` |
| Persönlicher Usertest | `belege/usertests/user-<datum>-<build>/` (Ablauf nach 01 unverändert) |
| Automatisierter Lauf | Auswertung nach `belege/messungen/` bzw. zum Bericht; Rohdaten nach Etappenabschluss nur noch per Commit |
| Freigegebenes kreatives Asset | `medien/<thema>/` mit Freigabe-ENT im Medienindex |
| ST-Paket | nicht auf `main`; Branch-Tag oder Release |
| Neue Idee, Entscheidung | nur `ideenregister/register.json` |

## Aktueller Baum und Git-Historie

- **Der Baum wird schlank, die Historie bleibt vollständig.** Alles, was hier zum Entfernen empfohlen wird, bleibt über jeden früheren Commit abrufbar, etwa `git show ae6ad48f:<pfad>` oder `git restore --source=ae6ad48f -- <pfad>`. Für die Herleitung empfiehlt sich ein Tag auf den letzten Stand vor der Bereinigung (Nutzerentscheidung N1).
- **Keine Historienumschreibung.** Eine Umschreibung (etwa per `git filter-repo`) würde den Klon um bis zu 1,8 GiB verkleinern, aber alle Commit-SHAs ändern. Damit würden die Hunderte commit-gebundenen Links in Berichten, im Register (`quellen.*.commit`) und in den Archiv-Tags ungültig. Sie wird ausdrücklich nicht empfohlen.
- **Für schnelle Agentenklone ohne Historienänderung:** `git clone --filter=blob:none` lädt Dateiinhalte erst bei Bedarf. Ein Sparse-Checkout auf Kern und `bibliothek/` hält den Arbeitsbaum klein. Das betrifft nur die Werkzeuge, nicht das Repository.
- **Effekt der Bereinigung:** Ein frischer Checkout von `main` sinkt von 2,8 GB auf etwa 1,6 GB (nur D1 und D2) bzw. etwa 1,0 GB (zusätzlich F nach Empfehlung). Die Zahl der Dateien sinkt von 16.637 auf 12.061 bzw. 9.840. Entscheidend für neue Chats ist aber die Trennung: Die verbindliche und aktive Lesefläche umfasst dann Kern und Bibliothek mit rund 790 Dateien und 58 MiB.

## Methode

Sechs parallele, rein lesende Einordnungen über disjunkte Teilbestände (Kern, frühe Einzelberichte, thematische Einzelberichte, Fachforschung, Medien/UI/Welt, Testläufe). Grundlage waren die vollständige Dateiliste mit Größen, eine Skriptanalyse eingehender Verweise, SHA-1-Dublettensuche (51 Gruppen über 256 KB, 44,5 MiB), ZIP-Inhaltsvergleiche und Stichproben gegen Kanon und Register. Volltexte wurden nur gelesen, wo die Einordnung es verlangte. Details und Grenzen: [02 · Methode](02_BESTAND_UND_EMPFEHLUNGEN.md#methode-und-grenzen).
