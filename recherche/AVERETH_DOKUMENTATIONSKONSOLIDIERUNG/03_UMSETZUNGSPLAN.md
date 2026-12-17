# Avereth – Umsetzungsplan der Dokumentationsbereinigung

**Teil 3 der [Dokumentationskonsolidierung](README.md)** · Stand `main` `ae6ad48f` · Plan vor dem [GPT-Gegenreview](04_GPT_GEGENREVIEW.md). **Ausgeführt sind die Schritte 1–4 mit Änderungen; die Schritte 5–7 (Umzug, neue Indizes, Zusammenführungen) entfallen vorerst.** Siehe [Umsetzung](05_UMSETZUNG.md#7--abweichungen-vom-umsetzungsplan). IDs wie `R4-24` verweisen auf [02 · Bestand und Empfehlungen](02_BESTAND_UND_EMPFEHLUNGEN.md).

## Reihenfolge auf einen Blick

| Schritt | Inhalt | Wirkung | Risiko | braucht |
|---|---|---|---|---|
| 0 | Vorbereitung ohne Dateiänderung | Pfadabhängigkeiten und Commit-Erreichbarkeit gesichert | – | N1–N7 |
| 1 | Register und Kanon sichern | keine Erkenntnis geht beim Archivieren verloren | gering | N12, N13 |
| 2 | Einstieg sofort entlasten (README, 03, CHRONIK) | neue Chats lesen ab sofort nur noch Kern | gering | N11 |
| 3 | D1 entfernen: rekonstruierbare Kopien | −183 Dateien, −650 MiB | sehr gering | N2 |
| 4 | D2 und entschiedene F-Posten entfernen | bis −6.614 Dateien, bis −1.186 MiB | gering | N3–N7 |
| 5 | Strukturumzug per Skript | `recherche/`, `testrun_10b/` und `patch_plans_10b/` gehen in Bibliothek, Belege, Medien und Archiv auf | mittel (Verweise) | N1 |
| 6 | Neue Indizes | Bibliotheks-, Medien-, Beleg- und Archivindex | gering | – |
| 7 | Inhaltliche Zusammenführungen (E) | 02 gestrafft, 04–08 aufgelöst, wenige Fachtexte vereint | mittel (Regeltexte) | N8–N10 |
| 8 | Pflegeregeln in 01 verankern | Ballast entsteht nicht neu | gering | – |

Die Schritte 1–2 und 3–4 sind je eine kurze Sitzung. Die Schritte 5 und 6 sollten in einer gemeinsamen Sitzung als ein Commit laufen. Schritt 7 kann später und thematisch verteilt folgen. Die größte Wirkung bei geringstem Risiko haben Schritt 2 (Übersicht) und Schritt 3 (Speicher). Beide sind auch dann sinnvoll, wenn der Umzug in Schritt 5 nicht beschlossen wird.

**Parallel zur Codebereinigung:** Die Schritte 1–4 berühren keine Dokumente, auf die laufende Reviews angewiesen sind. Schritt 5 verschiebt dagegen auch die aktiven Berichte (Codekonsolidierung, Handel, Kampfregie, Testarchitektur 2.0). Er sollte deshalb in einem Zeitfenster ohne offene Dokumentationscommits anderer Chats auf `main` laufen, am besten direkt nach Abschluss der laufenden GPT-Gegenprüfung von .305. Commit-gebundene Links in offenen Reviews bleiben ohnehin gültig.

## Schritt 0 · Vorbereitung ohne Dateiänderung

1. Nutzerentscheidungen N1–N7 einholen ([unten](#nutzerentscheidungen)).
2. **Referenzstand pinnen:** Tag `doku-vor-konsolidierung` auf den dann aktuellen `main`-HEAD setzen (bei N1 bestätigen). Alle Hinweise „Rohdaten bis Commit …“ und `archiv/UMZUG.tsv` nennen diesen Tag.
3. **Pfadabhängigkeiten auf A0 prüfen** (nur lesend). Mit `git grep -n -e 'testrun_10b/' -e 'recherche/' -e 'patch_plans_10b/'` auf `experiment/211-openrouter-helper-single-runner` feststellen, welche Werkzeuge, Tests oder Dokumente feste `main`-Pfade erwarten. Bekannt aus den Archivindizes ist `tools/replay/build_modern.py`, das `testrun_10b/openrouter-20261127-*` und die Elternpfade User14–16 erwartet. Ergebnis entscheidet N5.
4. **Erreichbarkeit der Diff-Commits prüfen** (Voraussetzung für R1-27). Nach `git fetch --unshallow origin` und dem Holen der Archiv-Tags mit `git cat-file -e <sha>^{commit}` für alle Commits, die in `recherche/abnahme_27x–28x/README.md` als Diff-Grenzen genannt sind. Nicht erreichbare Diffs bleiben als C im Archiv.
5. **Basislinie der Registerprüfung:** `python3 -I ideenregister/register.py` auf vollständiger Historie, damit spätere Fehler eindeutig dem Umzug zuzuordnen sind.

## Schritt 1 · Register und Kanon sichern

Regel aus 01 „Nichts still verlieren“: Vor jeder Kürzung oder Archivierung muss jede Idee, Entscheidung und wichtige Belegquelle im Register stehen. Die Einordnung hat folgende Lücken gefunden:

| Lücke | Quelle | Vorschlag |
|---|---|---|
| Codekonsolidierung .305 und Testarchitektur 2.0 fehlen; TECH-03 „Altpfad-Rückbau“ steht auf „nicht umgesetzt“ | `AVERETH_CODEKONSOLIDIERUNG/05`, `AVERETH_TESTARCHITEKTUR_2/README.md` | TECH-03 auf „umgesetzt (.305)“; je ein ENT-Eintrag für TA 2.0 und .305 (einziges Protokoll V4 · Pfad C · Ruleset 2, Abweisung älterer Chats) |
| HANDEL-01 (Engine-Shops) und HANDEL-07 (Preis-/Planner-Belegpaket) nicht gegen .304 bewertet | Kanon „Preisautorität und lokaler Handel“, ENT-504–507 | Status und Rest neu setzen |
| Modellstandard GLM-5.3-Flash `low`, Übernahme von Streaming und Erinnerungsfilter (.302), Nicht-Übernahme von Rollenmodellen und Budget-Guard | 03, `AVERETH_KONTEXT_MODELLARCHITEKTUR/README.md` | ENT-Einträge (bisher nur in 03) |
| UX-Ideenkatalog UX-01–UX-126 und fünf Gesamtvisionen (0 Treffer in Register und Kanon) | `AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md` | ein Sammeleintrag UI-… mit Beleg auf den Katalog; keine 126 Einzeleinträge (N12) |
| Offene Wünsche aus der Welterweiterungsdiskussion: Dungeon-Reset-Zyklus, Schwierigkeitsvarianz, „Abenteuer statt Besichtigung“ | `DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215.md` §2.2–2.4 | zwei bis drei QUEST-/WELT-Einträge mit Entscheider „Nutzer (gewünscht)“ (N12) |
| 26 Questentscheidungen nur summarisch erfasst (ENT-494, Kanon „Gildenbrett seit .296“) | `AVERETH_QUESTFORSCHUNG/06_*` | prüfen, ob Einzelregeln mit Folgen für höhere Ränge eigene Einträge brauchen |
| Restfragen Feinschliff I (Gruppeninszenierung, Benennung Arcane Wave) und fünf Beobachtungspunkte Handel .291 | `AVERETH_FEINSCHLIFF_I/BESTAND.md`, `AVERETH_HANDEL_291/UEBERNAHME.md` | als Beobachtung bzw. offene Punkte ins Register, bevor beide ins Archiv gehen |
| Problemliste .298: AP-03, AP-12 ff. und offene Nutzerfragen im README .298 | `AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/` | mit dem Befund-Backlog der Codekonsolidierung (`befunde.json`) abgleichen (N13) |
| Kopf von 02 sagt „bis .286“ | 02 | Kopfzeile aktualisieren (ohne Regeländerung) |

Danach `python3 -I ideenregister/register.py --schreiben`, fehlerfrei. Ausführung durch Claude oder Codex, kurze GPT-Durchsicht der Registerdiffs.

## Schritt 2 · Einstieg sofort entlasten

Diese Änderungen hängen nicht vom Umzug ab und helfen neuen Chats sofort:

1. **README** zum Einstiegsindex umbauen, wie im [Konsolidierungs-README](README.md#inhalt-des-künftigen-einstiegsindex-readme) beschrieben: Build-Meldungen entfernen, Verbindlichkeitsrangfolge und Verzeichniskarte (vorerst mit heutigen Pfaden) ergänzen, Startnachricht für alle drei Rollen formulieren. Die falsche Aussage „01–07 sind die aktive Arbeitsgrundlage“ korrigieren.
2. **03** auf den Richtwert aus 01 kürzen (etwa 70 Zeilen, 6.000 Zeichen): letzter Stand, aktive Linien, offene Freigaben. Erledigte „Nächste Schritte“ (.301-Prüfung, .295-Installation) und den veralteten `main`-Snapshot entfernen.
3. **`CHRONIK.md`** anlegen aus 06, den README-Meldungen .295–.303, den älteren Kopfabsätzen von 03 und der Etappenfolge 1–7 aus 07. 06 danach durch einen Verweis ersetzen bzw. in Schritt 5 archivieren.
4. **`recherche/README.md`**: den Abschnitt „Aktuelle Entwicklungsgrundlage“ durch einen Verweis auf 03 ersetzen, fehlende Ordner ergänzen (mindestens `AVERETH_KREATIVE_QUESTWELT`), die abgelöste Codex-Vertiefung .287 aus „Fachquellen“ nehmen. Dieser Index wird in Schritt 6 ersetzt; hier nur die Korrekturen mit großem Nutzen.

## Schritt 3 · D1 entfernen: rekonstruierbare Kopien

183 Dateien, 650 MiB, ein Commit. Alle Inhalte liegen byte-gleich an anderer Stelle oder sind aus einem genannten Branch-Commit vollständig wiederherstellbar.

| IDs | Inhalt | MiB | Nachweis |
|---|---|---:|---|
| R4-01, R4-04, R4-06, R4-19, R4-24, R4-46 | ZIP-Pakete .291 (2), .292, .293, .294, UI-290-III, III-Medien, UI-290-IV, IV-Plus, IV-Plus-Abschluss | 563,1 | Commits in den jeweiligen READMEs; ~85–95 % identische Einträge zum Nachfolger |
| R4-20 | Animationsprüfstand III | 27,2 | 46 von 55 Dateien byte-identisch mit IV; Rest ist Vorgängercode |
| T-20 | Modern-Prompt-Dumps der Codex-Konsolidierung | 42,5 | drei davon byte-identisch (16,8 MiB doppelt), Ergebnis in Modern-JSON und Bericht |
| R1-27 | 22 ausgeschriebene `git diff` zwischen Builds .269–.282 | 5,9 | nur nach Schritt 0.4; in den READMEs durch GitHub-Compare-Links ersetzen |
| R4-39 | Kartentische Phase 3 und 3B | 7,4 | vollständig im 3C-Kartentisch enthalten (134 Zeichnungen) |
| R4-29 | Arbeitsstand Claude-Designforschung Phase II | 2,2 | Arbeitskopien eines angehaltenen Auftrags, kein Verweis |
| R3-02 | `Avereth-Ruestkammer.zip` | 1,3 | enthält nur `Sichtung.html`, MD5-gleich mit der Datei daneben |
| R3-45, T-35, T-36 | generierte Alt-`ZUORDNUNG.md` (Forschung H), `verify_batch_archive.py`, Weiterleitungsstub User29 | 0,1 | abgelöst bzw. funktionslos |

Begleitende Linkpflege: README (Zeilen zu Paket .294 und .295 nur bei N2 = entfernen), `recherche/MEDIENINDEX.md` (Pakete, Prüfstand III, Kartentische), `recherche/AVERETH_ATLAS/README.md` und die Abnahme-READMEs mit Diffverweisen. Paket-READMEs erhalten die Zeile „Paket bis Tag `doku-vor-konsolidierung`; Installation aus Commit `<sha>`“.

## Schritt 4 · D2 und entschiedene F-Posten entfernen

Ein Commit je Bereich, damit GPT die Diffs schnell prüfen kann. In jedem betroffenen Lauf-README eine Zeile ergänzen: „Rohdaten bis Tag `doku-vor-konsolidierung`, nur Git-Historie“. Manifeste (`MANIFEST.sha256`, `SOURCE_MANIFEST.json`, `ARCHIV_BATCHES.md`) bleiben unverändert stehen, damit Prüfsummen nachvollziehbar bleiben.

| Bereich | IDs | Dateien | MiB | Entscheidung |
|---|---|---:|---:|---|
| Testarchiv Okt./Nov.: Einzelrun-ZIPs, Batch-Archive, NPC-, Codex-.204-Rohdaten | T-27, T-29, T-31, T-33 | 58 | 316,3 | N3 |
| Modellserien 24.11. und 28.11.: Rohdaten | T-09, T-13 | 842 | 71,4 | N3 |
| OR282, Reiseexperimente, Architekturvergleich .287: Rohdaten | T-15, T-17, T-19 | 1.221 | 108,2 | N3 |
| Naturtests .287: Screens und Server-Logs | T-22 | 713 | 89,6 | N3 |
| Agentenproben des Gegenreviews .275 | R1-26 | 1.559 | 8,1 | N3 |
| PNG-Renderings Ortsblätter 3/3B/3C | R4-40 | 40 | 405,6 | N4 |
| ST-Paket .295 | R4-11 | 1 | 98,5 | N2 |
| Modern-Replay-Rohquellen 27.11. | T-11 | 1.590 | 45,2 | N5 |
| Prompt- und Chatkorpus Naturtests .287 | T-23 | 590 | 43,0 | N6 |

Bei Zustimmung zu allen Posten: 6.614 Dateien und 1.186 MiB, zusammen mit Schritt 3 also 6.797 Dateien und 1.835 MiB. Die kleinen strukturierten Metadaten (`calls.json.xz`, `run`, `evaluation`, `digest`) bleiben bei den Auswertungen, weil aktuelle Werkzeuge der Gesamtarchitektur .298 sie lesen.

## Schritt 5 · Strukturumzug per Skript

Ein einziger Commit, damit es keinen Zwischenstand mit halb umgezogenen Verweisen gibt.

1. **Umzugstabelle erzeugen:** `archiv/UMZUG.tsv` mit den Spalten `alt`, `neu` und `ID`, abgeleitet aus 02, auf Ordnerebene. Die Tabelle wird vor der Ausführung von GPT geprüft. Das ist der eigentliche Review dieses Schritts; der Diff des Umzugs selbst ist zu groß zum Lesen.
2. **Umzugsregeln:**
   - Ordner wandern geschlossen; ein Hauptbericht `recherche/<NAME>.md` wandert mit seinem Belegordner `recherche/<NAME>/` (rund 30 solche Paare).
   - Ordner mit SHA256-Manifest oder `Sichtung.html` mit Relativpfaden (Spielbühne .301, Atlas II/III, Kartentische) werden nie aufgeteilt.
   - Wo 02 einen Ordner auf mehrere Ziele verteilt, z. B. `UI_EXPERIMENT_IV` mit Bericht nach `archiv/` und Prüfstand nach `medien/`, wandert er im ersten Umzug geschlossen zum Ziel seines Hauptberichts, wenn das Skript die Relativlinks zwischen den Teilen nicht sicher mitzieht. Ausnahme ohne Bedingung: Die drei Nutzerfeedback-Originale aus `recherche/` gehen nach `belege/usertests/`.
   - Usertest-Ordner behalten ihre Namen `user-<datum>-<build>`.
   - Hat Schritt 0.3 ergeben, dass A0-Werkzeuge feste Pfade unter `testrun_10b/` erwarten und N5 = behalten gilt, dann bleiben diese Ordner zunächst am alten Ort, und `archiv/README.md` nennt den Grund.
3. **Skript** (Python, ohne Abhängigkeiten): `git mv` gemäß Tabelle. Danach in allen `.md`-, `.html`- und `.json`-Dateien jeden relativen Link auflösen und auf das neue Ziel umrechnen. Pfadfelder in `ideenregister/register.json` umschreiben, darunter `quellberichte` (INV, REG, HIS), `quellen.*.pfad` und die rund 2.460 Pfade in `belege`. Commit-gebundene Links (`blob/<sha>/…`, `tree/<sha>/…`) und externe URLs bleiben unverändert. Links auf `blob/main/<alter Pfad>` auf den neuen Pfad umschreiben.
4. **Prüfung:** `python3 -I ideenregister/register.py --schreiben` fehlerfrei, danach eine Linkprüfung aller relativen Links (Ziel 0 defekte; Ausgangswert vor dem Umzug ebenfalls messen). Außerdem gegen die Dateiliste prüfen, dass keine Datei verloren ging (Dateizahl vor = nach + Schritt-3/4-Löschungen).
5. `recherche/archiv/README.md` und `testrun_10b/archiv/README.md` gehen in `archiv/README.md` auf. Ihre Pflegewarnungen zur Pfadbindung werden als Abschnitt übernommen.

Aufwand: ein Skript mit etwa 200 Zeilen und eine Sitzung. Die Umzugstabelle ist danach dauerhaft der Schlüssel, mit dem sich alte Pfade aus Chats oder Permalinks auflösen lassen.

## Schritt 6 · Neue Indizes

| Index | Inhalt | Quelle |
|---|---|---|
| `README.md` | Einstieg nach Schritt 2, jetzt mit endgültiger Verzeichniskarte | Schritt 2 |
| `bibliothek/README.md` | je Thema: Dokumente, Register-IDs, Status (aktiv / Vorrat), Hinweis „Codeangaben vor .305 historisch“ | 02, Tabelle Zukunftsthemen im README; optional später aus `register.json` erzeugt (Feld `forschung`/Domäne), damit er nicht veraltet |
| `medien/README.md` | Asset → Originalcommit → Freigabe-ENT → Galerie | `recherche/MEDIENINDEX.md` (Leitlinien zur Archivpflege übernehmen, Umfangszahlen neu) |
| `belege/README.md` | nur Usertests und Messreihen, nach Epochen | `testrun_10b/README.md` (aktueller Teil) |
| `archiv/README.md` | Epochen e1/e2/e3, Abnahmen, Fachpläne, Testläufe, Verwaltung; Spalte „abgelöst durch“; Pflegehinweise | `recherche/archiv/README.md`, `testrun_10b/archiv/README.md`, `patch_plans_10b/README.md` |

Danach entfallen `recherche/README.md`, `recherche/MEDIENINDEX.md` und `06`.

## Schritt 7 · Inhaltliche Zusammenführungen

Nach Nutzen geordnet. Die ersten fünf sind klein und mechanisch, die übrigen optional und erst sinnvoll, wenn das Thema wieder bearbeitet wird.

| Nr. | Zusammenführung | IDs | Hinweis |
|---|---|---|---|
| 1 | 04 → `ideenregister/UEBERSICHT.md` (weiter erzeugt) | K-05 | `OUT_04` in `register.py` ändern, sieben Belege in `register.json` |
| 2 | 05: Dauerteil → 01 §Branches, Referenzbranches nur in 03, Bereinigung 02.12. → `archiv/verwaltung/` | K-06 | |
| 3 | 07 + 08 → `ROADMAP.md` | K-08 | Endgoal wörtlich als eigener Abschnitt (N11) |
| 4 | Preflight der Naturtests (`TESTKONSOLIDIERUNG/11`) → Testarchitektur-2.0-README bzw. 01 §Abnahmestrategie | R3-05 | einziges noch operativ zitiertes Kapitel der Testkonsolidierung |
| 5 | Abschlussfassung §13 und Nutzerfreigabe §14 der Architekturvereinfachung → Anhang von 02 | R2-20 | wörtlich (N9); danach Gesamtbericht ins Archiv |
| 6 | E-Fachentscheidungen .263 → 02 | R1-01 | 4 KB (N10) |
| 7 | 02 redaktionell neu gliedern | K-03 | eigener Auftrag, GPT-Regeldiff jeder Marke VERBINDLICH, GEPLANT und OFFEN; keine Regeländerung (N8) |
| 8 | .203-Kontext- und Performanceforschung → `bibliothek/llm_kontext_modelle/KONTEXT_PERFORMANCE_GRUNDLAGEN_203.md` | R1-07 | vier Berichte vom selben Tag; nur bei nächster Modellstudie |
| 9 | Animations- und Figurentexte III/IV → `bibliothek/ui_buehne/ANIMATION_UND_FIGUREN.md` | R4-22 | nur bei nächster Bühnenarbeit |
| 10 | Landesprofil, Landschaftsbuch und Ortsbuch je Reich → `bibliothek/welt_atlas_politik/reiche/<reich>.md` | R4-36 | nur bei nächster Weltarbeit; Originale bleiben im Archiv |
| 11 | `recherche/README` und `recherche/archiv/README` → neue Indizes | R2-01, R1-30 | erledigt mit Schritt 6 |

Die vielen Gegenreviews und Abnahmeberichte werden bewusst **nicht** zusammengelegt. Sie sind Originalbelege mit eigenem Datum und Entscheider und kosten im Archiv keine Aufmerksamkeit.

## Schritt 8 · Pflegeregeln in 01 verankern

1. Ablageregeln für neue Dokumente aus dem [README](README.md#ablageregeln-für-neue-dokumente) übernehmen; die Ordnerrollen-Tabelle in 01 entsprechend ersetzen.
2. **Keine ST-Pakete auf `main`.** Installation über Branch-Tag oder Release.
3. **Rohdaten automatisierter Läufe:** Nach Abschluss der Etappe aus dem Baum entfernen, sobald die Auswertung vorliegt. Manifest, Auswertung und kleine Metadaten bleiben.
4. **Statusmeldungen nur in 03.** Bei Etappenabschluss eine Zeile in `CHRONIK.md`. README und Indizes enthalten keine Build-Meldungen.
5. **Etappenabschluss:** abgeschlossene Abnahmen nach `archiv/abnahmen/`, Bibliotheksindex-Status aktualisieren, Register nachziehen. Das geschieht im ohnehin üblichen gebündelten Dokumentationscommit.
6. **Namensschema** für neue Ordner: `<Build>_<Thema>_<Typ>`, etwa `305_codekonsolidierung_fachplan`.
7. Das bisherige Prinzip „Originalpfade bleiben erhalten“ (01, `patch_plans_10b/README.md`, Archivindizes) wird ersetzt durch: „Pfade ändern sich nur mit Eintrag in `archiv/UMZUG.tsv`“.

## Nutzerentscheidungen

| Nr. | Frage | Empfehlung | vor Schritt | Umfang |
|---|---|---|---|---|
| **N1** | Soll `main` physisch in Kern, Bibliothek, Belege, Medien und Archiv umgebaut werden? Das ersetzt das bisherige Prinzip „Originalpfade bleiben“ durch die Umzugstabelle. Soll dazu der Tag `doku-vor-konsolidierung` gesetzt werden? | **Ja, einmalig per Skript.** Ohne Umzug bleibt nur die Verbesserung über Indizes (Schritte 2 und 6). Die flache Ablage mit 344 Einträgen in `recherche/` bliebe dann bestehen. | 5 | ganzer Baum |
| **N2** | Keine ST-Pakete mehr auf `main`, auch nicht .295? | **Ja.** Paket .295 entfernen, Installation über Branch-Tag oder Release; `INSTALLATION.md` bleibt als Anleitung. | 3 | 98,5 MiB (R4-11) |
| **N3** | Rohdaten abgeschlossener automatisierter Läufe (Okt.–Dez., .9x–.287) und die Agentenproben des Gegenreviews .275 aus dem Baum entfernen? | **Ja.** Auswertungen, Manifeste, Metadaten und alle persönlichen Usertests bleiben. | 4 | 4.393 Dateien, 593,6 MiB (D2) |
| **N4** | Hochaufgelöste PNG-Renderings der Ortsblätter Phase 3/3B/3C entfernen? SVG, Vorschauen und Kartentische bleiben. | **Ja.** Die SVG sind die Quelle, die Vorschauen genügen zur Sichtung. Phase 3 enthält zudem nur abgelöste Vergleichsvarianten. Die angenommenen Kontinent- und Landeskarten Phase 1/2 bleiben als PNG (ENT-480/482). | 4 | 40 Dateien, 405,6 MiB |
| **N5** | Rohquellen des Modern-Replay-Korpus (Serie 27.11.) entfernen? | **Ja, wenn Schritt 0.3 zeigt**, dass `build_modern.py` auf A0 seit Testarchitektur 2.0 nur noch historisch ist; dessen Doku verweist dann auf den Tag. Sonst bleiben sie unverändert am alten Pfad. | 4 | 1.590 Dateien, 45,2 MiB |
| **N6** | Prompt- und Chatkorpus der Naturtests .287 entfernen? | **Ja.** Kennzahlen stehen in `GESAMTARCHITEKTUR_298/MESSUNGEN.md`. Künftige Modellstudien sollten auf Läufen ab .298 messen. `bibliothek/llm_kontext_modelle/README.md` nennt den Tag für den Fall, dass der alte Korpus gebraucht wird. | 4 | 590 Dateien, 43,0 MiB |
| **N7** | Fünf Runner-ZIPs vom 24.11. (≈ 42 MB, nur auf deinem PC) noch importieren? | **Nein.** Das Quellenmanifest mit SHA-256 genügt; `import_helper_runs.ps1` kommt ins Archiv. | 4 | K-12 |
| **N8** | 02 rein redaktionell neu gliedern (Build-Abschnitte einordnen, Herkunft in Anhang, ENT-Liste durch Registerverweise ersetzen)? | **Ja, als eigener Auftrag** mit GPT-Regeldiff; alle Anker bleiben. | 7 | K-03 |
| **N9** | Architektur-Abschlussfassung §13 und Nutzerfreigabe §14 wörtlich als Anhang in 02 übernehmen, damit der 154-KB-Bericht ins Archiv kann? | **Ja.** | 7 | R2-20 |
| **N10** | E-Fachentscheidungen .263 in 02 übernehmen? | **Ja**, die Datei bleibt dann als Herleitung in der Bibliothek. | 7 | R1-01 |
| **N11** | Endgoal (08) eigenständig lassen oder als erster Abschnitt in `ROADMAP.md`? | **In `ROADMAP.md`**, Wortlaut unverändert und als unverbindliche Nutzervision gekennzeichnet. | 2 | K-08 |
| **N12** | UX-Katalog und die offenen Wünsche aus der Welterweiterungsdiskussion als Registereinträge sichern? | **Ja**, als wenige Sammeleinträge. | 1 | R2-05, R2-16 |
| **N13** | Offene Punkte der Problemliste .298 in den Befund-Backlog der Codekonsolidierung übernehmen oder als erledigt markieren? | **Im Rahmen der laufenden Codebereinigung abgleichen**, dann archivieren. | 1 | R3-24 |

**Nicht zur Entscheidung, weil eindeutig:** Usertest-Originale, Nutzerentscheidungsdokumente und bezahlte Messläufe bleiben im Baum. Die Git-Historie wird nicht umgeschrieben. Gegenreviews werden nicht zusammengelegt.

## Was diese Empfehlung nicht leistet

- Keine Prüfung der Produktbranches. Pfadabhängigkeiten auf A0 sind aus den Dokumenten auf `main` übernommen und in Schritt 0.3 zu bestätigen.
- Keine inhaltliche Neubewertung von Spielmechaniken. Die Kategorien B und C beruhen auf Register-, Kanon- und Indexstand, nicht auf neuer Forschung.
- Die Ziele auf Ordnerebene in 02 sind Vorschläge. Die verbindliche Fassung entsteht mit `archiv/UMZUG.tsv` in Schritt 5 und wird dort von GPT geprüft.
